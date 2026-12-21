# Auto-added hikes

`build_hikes.py` makes the files in `data/` that the planner loads. It reads named hiking routes from
OpenStreetMap, looks up elevations from USGS data, and writes one JSON file per state.

Run it from GitHub: Actions > "Build auto-added hikes" > Run workflow, then enter state codes like `WA OR CO`.
Or run it on your own computer: `python3 pipeline/build_hikes.py WA --out data`.

Notes
- The public elevation service allows about one request per second and about 1,000 per day, so a big state can take
  several runs. Results are cached in `pipeline/elev_cache.json`, so a rerun picks up where it stopped. For a whole
  country, run your own copy of OpenTopoData and set `ELEV_URL`.
- Auto-added hikes carry a "verify details" warning. Distance assumes a loop, or an out-and-back if the ends are far apart.
- Credit OpenStreetMap contributors (ODbL) on the site.
