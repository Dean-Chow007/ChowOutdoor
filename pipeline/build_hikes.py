#!/usr/bin/env python3
"""Build ChowOutdoor's auto-added hike lists (data/<state>.json) from public data.

Candidates : named hiking route relations from OpenStreetMap (via the Overpass API).
Elevation  : USGS 3DEP / NED data through the free OpenTopoData API (or your own copy of it).
Output     : data/<state>.json plus data/index.json, which the planner loads in the browser.

Usage:  python3 pipeline/build_hikes.py WA OR --out data --limit 300
Offline test: python3 pipeline/build_hikes.py WA --from-file overpass_sample.json --fake-elevation

Standard library only. Data is © OpenStreetMap contributors (ODbL); keep the credit on the site.
"""
import argparse, json, math, os, sys, time, urllib.parse, urllib.request, urllib.error
from collections import Counter

STATES = {"AL":"Alabama","AZ":"Arizona","AR":"Arkansas","CA":"California","CO":"Colorado","CT":"Connecticut","DE":"Delaware",
"FL":"Florida","GA":"Georgia","ID":"Idaho","IL":"Illinois","IN":"Indiana","IA":"Iowa","KS":"Kansas","KY":"Kentucky","LA":"Louisiana",
"ME":"Maine","MD":"Maryland","MA":"Massachusetts","MI":"Michigan","MN":"Minnesota","MS":"Mississippi","MO":"Missouri","MT":"Montana",
"NE":"Nebraska","NV":"Nevada","NH":"New Hampshire","NJ":"New Jersey","NM":"New Mexico","NY":"New York","NC":"North Carolina",
"ND":"North Dakota","OH":"Ohio","OK":"Oklahoma","OR":"Oregon","PA":"Pennsylvania","RI":"Rhode Island","SC":"South Carolina",
"SD":"South Dakota","TN":"Tennessee","TX":"Texas","UT":"Utah","VT":"Vermont","VA":"Virginia","WA":"Washington","WV":"West Virginia",
"WI":"Wisconsin","WY":"Wyoming"}
CONTACT = os.environ.get("CONTACT", "dachow007@gmail.com")
UA = "ChowOutdoor-hike-builder/1.0 (" + CONTACT + ")"
OVERPASS = os.environ.get("OVERPASS_URL", "https://overpass-api.de/api/interpreter")
ELEV_URL = os.environ.get("ELEV_URL", "https://api.opentopodata.org/v1/ned10m")
M_PER_MI, FT_PER_M = 1609.344, 3.28084

# ---------- geometry ----------
def hav(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2-la1)/2)**2 + math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 12742000 * math.asin(math.sqrt(h))

def plen(p): return sum(hav(a, b) for a, b in zip(p, p[1:]))
def key(p): return (round(p[0], 5), round(p[1], 5))

def chain(ways):
    """Join way geometries end to end. Returns (path, metres of ways left unused)."""
    ways = [w for w in ways if len(w) >= 2]
    if not ways: return None, 0
    c = Counter()
    for w in ways: c[key(w[0])] += 1; c[key(w[-1])] += 1
    start = next((i for i, w in enumerate(ways) if c[key(w[0])] == 1 or c[key(w[-1])] == 1), 0)
    w = ways[start]
    if c[key(w[0])] != 1 and c[key(w[-1])] == 1: w = w[::-1]
    path, used = list(w), {start}
    while True:
        end, found = key(path[-1]), None
        for i, v in enumerate(ways):
            if i in used: continue
            if key(v[0]) == end: found = (i, v); break
            if key(v[-1]) == end: found = (i, v[::-1]); break
        if not found: break
        used.add(found[0]); path.extend(found[1][1:])
    return path, sum(plen(v) for i, v in enumerate(ways) if i not in used)

def resample(path, step):
    """Points spaced about `step` metres apart along the path (always includes both ends)."""
    out, acc, nxt = [path[0]], 0.0, step
    for a, b in zip(path, path[1:]):
        d = hav(a, b)
        while d > 0 and acc + d >= nxt:
            t = (nxt - acc) / d
            out.append((a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t)); nxt += step
        acc += d
    if out[-1] != path[-1]: out.append(path[-1])
    return out

def smooth(v, k=2):
    """Moving average whose window shrinks near the ends, so the start and end heights stay true."""
    n, out = len(v), []
    for i in range(n):
        w = min(k, i, n - 1 - i)
        out.append(sum(v[i-w:i+w+1]) / (2*w + 1))
    return out

def up_down(el):
    s = smooth(el); up = dn = 0.0
    for a, b in zip(s, s[1:]):
        if b > a: up += b - a
        else: dn += a - b
    return up, dn, max(s)

# ---------- elevation ----------
def elevations(points, cache):
    """Elevation in metres for each (lat, lon). Calls the elevation API in batches of 100."""
    out = []
    for i in range(0, len(points), 100):
        batch = points[i:i+100]
        keys = ["%.5f,%.5f" % p for p in batch]
        if all(k in cache for k in keys):
            out += [cache[k] for k in keys]; continue
        body = json.dumps({"locations": "|".join(keys)}).encode()
        for attempt in range(5):
            try:
                req = urllib.request.Request(ELEV_URL, body, {"Content-Type": "application/json", "User-Agent": UA})
                res = json.load(urllib.request.urlopen(req, timeout=60))
                vals = [r["elevation"] for r in res["results"]]
                break
            except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, KeyError, ValueError) as e:
                print("  elevation retry", attempt + 1, e, file=sys.stderr); time.sleep(3 * (attempt + 1))
        else:
            raise RuntimeError("elevation service failed")
        for k, v in zip(keys, vals): cache[k] = v
        out += vals; time.sleep(1.2)  # the public service allows about one call per second
    if any(v is None for v in out):
        good = [v for v in out if v is not None]
        if not good: raise RuntimeError("no elevation data for this route")
        out = [v if v is not None else good[0] for v in out]
    return out

# ---------- OpenStreetMap ----------
MIRRORS = [OVERPASS] + [m for m in ("https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter") if m != OVERPASS]

def overpass_try(q, attempts=2):
    """Run one Overpass query. Returns parsed JSON, or None if every mirror and retry failed."""
    body = ("data=" + urllib.parse.quote(q)).encode()
    for attempt in range(attempts):
        for url in MIRRORS:
            try:
                req = urllib.request.Request(url, body, {"User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded"})
                res = json.load(urllib.request.urlopen(req, timeout=300))
                if res.get("remark") and not res.get("elements"): raise ValueError("remark: " + str(res["remark"])[:200])
                return res
            except urllib.error.HTTPError as e:
                print("  %s -> HTTP %s" % (url.split("/")[2], e.code), file=sys.stderr)
            except (urllib.error.URLError, TimeoutError, ValueError) as e:
                print("  %s -> %s" % (url.split("/")[2], str(e)[:150]), file=sys.stderr)
        time.sleep(20 * (attempt + 1))
    return None

def state_bbox(code):
    res = overpass_try('[out:json][timeout:60];relation["ISO3166-2"="US-%s"]["boundary"="administrative"];out bb;' % code, attempts=4)
    bs = [e["bounds"] for e in (res or {}).get("elements", []) if "bounds" in e]
    if not bs: sys.exit("Could not look up the outline of %s. Please run the workflow again in a few minutes." % code)
    return (min(b["minlat"] for b in bs), min(b["minlon"] for b in bs), max(b["maxlat"] for b in bs), max(b["maxlon"] for b in bs))

def fetch_cell(code, box, depth, found, stats):
    s, w, n, e = box
    q = ('[out:json][timeout:180];area["ISO3166-2"="US-%s"]->.a;'
         '(relation["route"="hiking"]["name"]["network"!~"^(iwn|nwn)$"](area.a)(%f,%f,%f,%f););out geom tags;' % (code, s, w, n, e))
    res = overpass_try(q)
    if res is None:
        if depth >= 3:
            stats["skipped"] += 1; print("  gave up on one small area", box, file=sys.stderr); return
        ms, mw = (s + n) / 2, (w + e) / 2
        for sub in ((s, w, ms, mw), (s, mw, ms, e), (ms, w, n, mw), (ms, mw, n, e)):
            fetch_cell(code, sub, depth + 1, found, stats)
        return
    stats["ok"] += 1
    for el in res.get("elements", []):
        if el.get("type") == "relation": found[el["id"]] = el
    time.sleep(3)  # be gentle with the free server

def fetch_relations(code, cell_deg=1.0):
    s, w, n, e = state_bbox(code)
    found, stats = {}, {"ok": 0, "skipped": 0}
    lat = s
    while lat < n:
        lon = w
        while lon < e:
            fetch_cell(code, (lat, lon, min(lat + cell_deg, n), min(lon + cell_deg, e)), 0, found, stats)
            lon += cell_deg
        lat += cell_deg
    print("%s: downloaded %d routes (%d squares ok, %d given up)" % (code, len(found), stats["ok"], stats["skipped"]))
    if not found: sys.exit("No routes downloaded for %s. The data server may be busy; try again later." % code)
    return {"elements": list(found.values())}

def score(t):
    s = 0
    if "wikipedia" in t or "wikidata" in t: s += 3
    if t.get("network") in ("nwn", "rwn", "iwn"): s += 2
    if t.get("network") == "lwn": s += 1
    s += sum(1 for k in ("ref", "website", "description", "operator") if k in t)
    return s

def process(rel, state_name, elev_fn, step_m=100, max_pts=200):
    """Turn one OSM route relation into a hike dict, or (None, reason)."""
    t = rel.get("tags", {}); name = t.get("name", "").strip()
    if not any(ch.isalpha() for ch in name): return None, "no name"
    ways = [[(p["lat"], p["lon"]) for p in m["geometry"]] for m in rel.get("members", []) if m.get("type") == "way" and m.get("geometry")]
    path, left = chain(ways)
    if not path: return None, "no geometry"
    total = plen(path)
    if left > 0.15 * (total + left): return None, "fragmented"
    loop = hav(path[0], path[-1]) < 400
    one_way_mi = total / M_PER_MI
    rt_mi = one_way_mi if loop else 2 * one_way_mi
    if not (1 <= rt_mi <= 30): return None, "length %.1f mi" % rt_mi
    step = max(step_m, total / max_pts)
    pts = resample(path, step)
    el = elev_fn(pts)
    up, dn, hi = up_down(el)
    gain_ft = (up if loop else up + dn) * FT_PER_M
    low_i = 0 if el[0] <= el[-1] else len(el) - 1
    th = pts[low_i]
    sac = t.get("sac_scale", "")
    h = {"area": state_name + " (auto-added)", "n": name, "mi": round(rt_mi, 1), "gain": int(round(gain_ft, -1)),
         "alt": int(round(hi * FT_PER_M, -1)), "days": 1 if rt_mi <= 14 and gain_ft <= 4000 else (2 if rt_mi <= 30 else 3),
         "ll": [round(th[0], 5), round(th[1], 5)], "fees": [], "auto": 1, "osm": rel.get("id")}
    if sac == "demanding_mountain_hiking": h["helmet"] = 1
    if sac in ("alpine_hiking", "demanding_alpine_hiking", "difficult_alpine_hiking"): h["rock"] = 1
    mgr = ("Managed by %s. " % t["operator"]) if t.get("operator") else ""
    h["note"] = ("Added automatically from OpenStreetMap trail data and USGS elevation data. Distance and gain are estimates "
                 "(assumed %s). %sCheck conditions, permits and fees with the land manager before you go." % ("a loop" if loop else "an out-and-back hike", mgr))
    return h, ""

def build(code, data, elev_fn, limit):
    state = STATES[code]
    rels = [r for r in data.get("elements", []) if r.get("type") == "relation"]
    rels.sort(key=lambda r: (-score(r.get("tags", {})), r.get("tags", {}).get("name", "")))
    out, seen, why = [], set(), Counter()
    for r in rels:
        if len(out) >= limit: break
        nm = "".join(ch for ch in r.get("tags", {}).get("name", "").lower() if ch.isalnum())
        if nm in seen: why["duplicate"] += 1; continue
        try: h, reason = process(r, state, elev_fn)
        except RuntimeError as e: h, reason = None, str(e)
        if h: out.append(h); seen.add(nm)
        else: why[reason.split(" ")[0]] += 1
    print("%s: %d candidates, %d hikes kept; skipped: %s" % (code, len(rels), len(out), dict(why)))
    return sorted(out, key=lambda h: h["n"])

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("states", nargs="+"); ap.add_argument("--out", default="data"); ap.add_argument("--limit", type=int, default=300)
    ap.add_argument("--cache", default="pipeline/elev_cache.json"); ap.add_argument("--from-file"); ap.add_argument("--fake-elevation", action="store_true")
    a = ap.parse_args()
    cache = {}
    if os.path.exists(a.cache):
        try: cache = json.load(open(a.cache))
        except ValueError: pass
    os.makedirs(a.out, exist_ok=True)
    elev_fn = (lambda pts: [100 + 400 * math.sin(i / 8) ** 2 for i in range(len(pts))]) if a.fake_elevation else (lambda pts: elevations(pts, cache))
    idx_path = os.path.join(a.out, "index.json")
    try: files = set(json.load(open(idx_path)).get("files", []))
    except (OSError, ValueError): files = set()
    for code in [s.upper() for s in a.states]:
        if code not in STATES: sys.exit("Unknown state code " + code)
        data = json.load(open(a.from_file)) if a.from_file else fetch_relations(code)
        hikes = build(code, data, elev_fn, a.limit)
        fn = code.lower() + ".json"
        json.dump(hikes, open(os.path.join(a.out, fn), "w"), separators=(",", ":"))
        if hikes: files.add(fn)
        if not a.fake_elevation and cache:
            os.makedirs(os.path.dirname(a.cache) or ".", exist_ok=True); json.dump(cache, open(a.cache, "w"))
    json.dump({"files": sorted(files), "updated": time.strftime("%Y-%m-%d")}, open(idx_path, "w"))

if __name__ == "__main__": main()
