// Fee types: per = vehicle | person | pn (person per night) | pd (person per day) | trip.
// ov:1 = only charged on overnight trips (days > 1). s = seasons the fee applies.
const NWFP={n:"Northwest Forest Pass (day pass)",c:5,per:"vehicle",note:"Annual pass is $30. The America the Beautiful pass also works."};
const DISC={n:"Discover Pass (day pass)",c:10,per:"vehicle",note:"Annual pass is $45. Online purchases add a small processing fee."};
const MORA={n:"Mount Rainier entrance fee",c:30,per:"vehicle",note:"Valid for 7 days. Covered by the $80 America the Beautiful pass or the $55 park annual pass."};
const OLYM={n:"Olympic National Park entrance fee",c:30,per:"vehicle",note:"Valid for 7 days. Covered by the $80 America the Beautiful pass or the $55 park annual pass."};
const OLYM_W=[{n:"Olympic wilderness camping permit",c:8,per:"pn",ov:1,note:"$8 per person per night; ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",ov:1}];
const NOCA_W=[{n:"North Cascades backcountry camping permit",c:10,per:"person",ov:1,note:"$10 per person for the trip (not per night); ages 15 and under are free."},{n:"Permit reservation fee",c:6,per:"trip",ov:1}];
const ENCH=[{n:"Enchantments permit application fee",c:6,per:"trip",ov:1,s:["summer","fall"],note:"Non-refundable, even if the lottery doesn't pick you."},{n:"Enchantments overnight permit",c:5,per:"pd",ov:1,s:["summer","fall"],note:"$5 per person per day, May 15 to Oct 31. Awarded by lottery."}];
const MORA_W=[{n:"Mount Rainier wilderness permit",c:12,per:"pn",ov:1,note:"$12 per person per night; ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",ov:1}];
const FREE_WILD={n:"Self-issued wilderness permit (free)",c:0,per:"trip",note:"Fill it out at the trailhead."};

const YOSE={n:"Yosemite entrance fee",c:35,per:"vehicle",note:"Valid for 7 days. The annual pass is $70 and the America the Beautiful pass is $80. Non-US residents 16 and older pay an extra $100 each unless they hold an annual or America the Beautiful pass."};
const YOSE_W=[{n:"Yosemite wilderness permit application fee",c:10,per:"trip",ov:1,note:"Non-refundable. Overnight trips need a permit year-round, and reservations are offered for May through October."},{n:"Yosemite wilderness permit (per person)",c:5,per:"person",ov:1,note:"Charged only if you receive a permit."}];
const HALFDOME=[{n:"Half Dome permit application fee",c:10,per:"trip",dayonly:1,s:["spring","summer","fall"],note:"$10 per application, not per person. Non-refundable."},{n:"Half Dome permit (per person)",c:10,per:"person",dayonly:1,s:["spring","summer","fall"],note:"Charged only if you win a permit. Refundable if you cancel by 11:59 pm the day before."}];
const CRLA=[{n:"Crater Lake entrance fee",c:30,per:"vehicle",s:["summer","fall"],note:"The park lists $30 from May 22 to Oct 31 and $20 the rest of the year. Valid for 7 days. Annual pass is $55."},{n:"Crater Lake entrance fee",c:20,per:"vehicle",s:["winter","spring"],note:"The park lists $20 from Nov 1 to May 21. Valid for 7 days. Annual pass is $55. Most high trails are snowed in from December to June."}];
const LAVO=[{n:"Lassen Volcanic entrance fee",c:30,per:"vehicle",s:["spring","summer","fall"],note:"The park lists $30 from Apr 16 to Nov 30 and $10 from Dec 1 to Apr 15. Valid for 7 days. Annual pass is $55."},{n:"Lassen Volcanic entrance fee",c:10,per:"vehicle",s:["winter"],note:"The park lists $10 from Dec 1 to Apr 15. Valid for 7 days. Annual pass is $55."}];
const ORSP={n:"Oregon State Parks day-use parking permit",c:10,per:"vehicle",note:"$10 a day for Oregon residents and $12 for nonresidents. Confirm this park still charges, since Oregon has been adding fee parks."};
const WHIT=[{n:"Mount Whitney permit (per person)",c:15,per:"person",note:"The $15 per person fee applies to anyone entering the Whitney Zone, day or overnight. Permits are by lottery (apply Feb 1 to Mar 1), with leftover dates released April 22."},{n:"Mount Whitney reservation fee",c:6,per:"trip",note:"Non-refundable reservation fee on Recreation.gov."}];
const CCW_D={n:"Central Cascades Wilderness day-use permit (booking fee)",c:1,per:"trip",dayonly:1,s:["summer","fall"],note:"The Forest Service lists $1 per person for a day-use outing at quota trailheads, and the Recreation.gov listing shows a $1 processing fee. Required June 15 to Oct 15 at about 19 of the 79 trailheads; the others need only a free self-issued permit."};
const CCW_O={n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists $6 per group (up to 12 people) for an overnight permit, plus a Recreation.gov fee. Required June 15 to Oct 15."};
// Where to buy each permit or pass: [link, label]. Matched by the fee name.
const ROMO={n:"Rocky Mountain entrance fee",c:35,per:"vehicle",note:"$35 covers 7 days and one day is $30. On foot or by bike it is $15 to $20 per person. The annual park pass is $70 and the America the Beautiful pass is $80. Non-US residents 16 and older pay an extra $100 each unless they hold an annual or America the Beautiful pass."};
const ROMO_TE={n:"Rocky Mountain timed entry reservation",c:2,per:"trip",s:["summer","fall"],note:"Only a $2 Recreation.gov processing fee. In 2026 general entry is needed 9 am to 2 pm and the Bear Lake Road corridor 5 am to 6 pm, both from May 22 (general ends Oct 12, Bear Lake Oct 18). Longs Peak and Wild Basin use general entry. Entering before the window needs no reservation, and Longs Peak climbers usually start long before 9 am."};
const ROMO_W={n:"Rocky Mountain wilderness permit (overnight)",c:10,per:"trip",ov:1,note:"A $10 administrative fee per permit, booked through a Recreation.gov account. Check the park for any extra camping charges."};
const GRTE={n:"Grand Teton entrance fee",c:35,per:"vehicle",note:"Valid for 7 days, or $20 per person on foot or by bike. Non-US residents 16 and older pay an extra $100 each unless they hold an annual or America the Beautiful pass."};
const GRTE_W=[{n:"Grand Teton backcountry permit fee",c:20,per:"trip",ov:1,note:"A flat, non-refundable $20. Day hiking and day climbing need no permit."},{n:"Grand Teton backcountry camping (per person per night)",c:7,per:"pn",ov:1,note:"Peak season is May 1 to Oct 31 and permits are on Recreation.gov, with some walk-up permits. Garnet Canyon camping (mid-June to mid-September) needs an in-person permit at the Craig Thomas Discovery and Visitor Center or the Jenny Lake Ranger Station."}];
const YELL={n:"Yellowstone entrance fee",c:35,per:"vehicle",note:"Valid for 7 days, or $20 per person on foot or by bike. Non-US residents 16 and older pay an extra $100 each unless they hold an annual or America the Beautiful pass."};
const DETO={n:"Devils Tower entrance fee",c:25,per:"vehicle",note:"The annual pass is $45."};
const QUAN={n:"Quandary Peak parking reservation",c:30,per:"vehicle",s:["summer"],note:"Required June 13 to Sept 13 in 2026. Full-day parking (5 am to 3 pm) is $30 Monday to Thursday and $55 Friday to Sunday and holidays. Four-hour spots are $10 or $20, and a shuttle from Breckenridge is $7 round trip."};
const MABE={n:"Maroon Bells shuttle or parking reservation",c:16,per:"person",s:["summer","fall"],note:"About $16 per person for the shuttle from Aspen Highlands, or about $10 for parking in an early or late window. Private cars are barred 8 am to 5 pm, May 22 to Oct 18. These amounts come from a visitor guide, so confirm them when you book."};
const ELK_O={n:"Maroon Bells-Snowmass overnight permit",c:0,per:"trip",ov:1,note:"Required for Capitol Lake, Crater Lake, Conundrum and other permit zones, booked on Recreation.gov. I could not confirm the per-person amount, so check it when you book. Day climbs need no permit."};
const LINKS={
"Rocky Mountain entrance fee":["https://www.nps.gov/romo/planyourvisit/fees.htm","Park info"],
"Rocky Mountain timed entry reservation":["https://www.nps.gov/romo/planyourvisit/timed-entry-permit-system.htm","Reserve"],
"Rocky Mountain wilderness permit (overnight)":["https://www.recreation.gov/permits/4675320","Reserve"],
"Grand Teton entrance fee":["https://www.nps.gov/grte/planyourvisit/fees.htm","Park info"],
"Grand Teton backcountry permit fee":["https://www.nps.gov/grte/planyourvisit/backcountry-camping.htm","Permit info"],
"Grand Teton backcountry camping (per person per night)":["https://www.nps.gov/grte/planyourvisit/backcountry-camping.htm","Permit info"],
"Yellowstone entrance fee":["https://www.nps.gov/yell/planyourvisit/fees.htm","Park info"],
"Devils Tower entrance fee":["https://www.nps.gov/deto/planyourvisit/fees.htm","Park info"],
"Quandary Peak parking reservation":["https://hikequandary.com","Reserve"],
"Maroon Bells shuttle or parking reservation":["https://www.visitmaroonbells.com","Reserve"],
"Maroon Bells-Snowmass overnight permit":["https://www.recreation.gov/permits/4675333","Reserve"],
"Northwest Forest Pass (day pass)":["https://www.fs.usda.gov/r06/passes/digital-northwest-forest-pass","Buy online"],
"Discover Pass (day pass)":["https://discoverpass.wa.gov","Buy online"],
"Mount Rainier entrance fee":["https://www.nps.gov/mora/planyourvisit/permitsandreservations.htm","Park info"],
"Mount Rainier wilderness permit":["https://www.nps.gov/mora/planyourvisit/wilderness-camping-and-hiking.htm","Reserve"],
"Permit reservation fee (Recreation.gov)":["https://www.nps.gov/mora/planyourvisit/wilderness-camping-and-hiking.htm","Reserve"],
"Mount Rainier climbing fee":["https://www.nps.gov/mora/planyourvisit/climbing.htm","Climbing permits"],
"Olympic National Park entrance fee":["https://www.nps.gov/olym/planyourvisit/fees.htm","Park info"],
"Olympic wilderness camping permit":["https://www.recreation.gov/permits/4098362","Reserve"],
"North Cascades backcountry camping permit":["https://www.recreation.gov/permits/4675322","Reserve"],
"Permit reservation fee":["https://www.recreation.gov/permits/4675322","Reserve"],
"Enchantments permit application fee":["https://www.recreation.gov/permits/233273","Apply"],
"Enchantments overnight permit":["https://www.recreation.gov/permits/233273","Apply"],
"Mt. Adams Climbing Pass":["https://www.recreation.gov/activitypass/mt-adams-climb","Buy online"],
"Mount St. Helens climbing permit":["https://www.recreation.gov/permits/4675309","Buy online"],
"Mt. Hood Climbing Permit (3-day)":["https://www.recreation.gov/activitypass/AP21894","Buy online"],
"Central Cascades Wilderness day-use permit (booking fee)":["https://www.recreation.gov/ticket/facility/300009","Reserve"],
"Central Cascades Wilderness overnight permit (booking fee)":["https://www.fs.usda.gov/r06/willamette/permits/central-cascades-wilderness-permits","Reserve"],
"Mt. Shasta Summit Pass":["https://www.fs.usda.gov/r05/shasta-trinity/permits","Buy online"],
"Yosemite entrance fee":["https://www.nps.gov/yose/planyourvisit/fees.htm","Park info"],
"Half Dome permit application fee":["https://www.recreation.gov/permits/234652","Apply"],
"Half Dome permit (per person)":["https://www.recreation.gov/permits/234652","Apply"],
"Yosemite wilderness permit application fee":["https://www.recreation.gov/permits/445859","Reserve"],
"Yosemite wilderness permit (per person)":["https://www.recreation.gov/permits/445859","Reserve"],
"Crater Lake entrance fee":["https://www.nps.gov/crla/planyourvisit/fees.htm","Park info"],
"Lassen Volcanic entrance fee":["https://www.nps.gov/lavo/planyourvisit/fees.htm","Park info"],
"Oregon State Parks day-use parking permit":["https://stateparks.oregon.gov/index.cfm?do=visit.day-use","Park info"],
"Mount Whitney permit (per person)":["https://www.recreation.gov/permits/445860","Apply"],
"Mount Whitney reservation fee":["https://www.recreation.gov/permits/445860","Apply"],
"Multnomah Falls timed-use permit":["https://www.recreation.gov/timed-entry/10089144","Reserve"],
"Desolation Wilderness overnight permit":["https://recreation.gov/permits/233261","Reserve"]};

const HIKES=[
{area:"Mount Rainier National Park",n:"Skyline Trail Loop (Paradise)",mi:5.5,gain:1700,alt:6800,days:1,note:"Snow lingers into July; winter road access to Paradise may require tire chains.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Grove of the Patriarchs",mi:1.3,gain:50,alt:2000,days:1,note:"Short, flat boardwalk loop. Check road and trail status first.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Tolmie Peak Lookout (Mowich Lake)",mi:5.6,gain:1100,alt:5900,days:1,note:"Mowich Lake Road is gravel and often closes late in the season.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Spray Park (Mowich Lake)",mi:7,gain:1700,alt:6400,days:1,note:"Wildflower meadows in summer; snow can last into July.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Burroughs Mountain (Sunrise)",mi:7,gain:2500,alt:7800,days:1,note:"Exposed alpine tundra with little shade. Distances vary by which Burroughs you reach.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Camp Muir",mi:9,gain:4600,alt:10080,days:1,permSnow:1,note:"The route is the Muir Snowfield, which has snow year-round. Day hikers who stop at Camp Muir generally don't need a climbing permit; confirm with the park. Roped glacier travel begins beyond the camp. Overnight stays need a wilderness permit.",fees:[MORA,...MORA_W]},
{area:"Mount Rainier National Park",n:"Mount Rainier Summit (Disappointment Cleaver)",mi:16,gain:9000,alt:14411,days:2,glacier:1,note:"Technical glacier climb with crevasse and rockfall hazards. Go with an experienced team or a guide. A climbing permit is picked up in person at the park.",fees:[MORA,{n:"Mount Rainier climbing fee",c:82,per:"person",note:"2026 fee, per person per climb. Pay online at Pay.gov before you arrive."},{n:"Mount Rainier wilderness permit",c:12,per:"pn",note:"$12 per person per night; required even for a single-push climb. Ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip"}]},
{area:"Olympic National Park",n:"Hall of Mosses and Spruce Nature Trail (Hoh)",mi:1.5,gain:100,alt:800,days:1,note:"Easy, family-friendly rainforest loops.",fees:[OLYM]},
{area:"Olympic National Park",n:"Marymere Falls (Lake Crescent)",mi:1.8,gain:500,alt:900,days:1,note:"Short forest walk to a waterfall; slippery when wet.",fees:[OLYM]},
{area:"Olympic National Park",n:"Sol Duc Falls",mi:1.6,gain:200,alt:2000,days:1,note:"Easy walk to a waterfall; the trail can be muddy.",fees:[OLYM]},
{area:"Olympic National Park",n:"Hurricane Hill",mi:3.2,gain:700,alt:5757,days:1,note:"Mountain views and wildflowers; the road can close for snow.",fees:[OLYM]},
{area:"Olympic National Park",n:"Mount Storm King",mi:4.2,gain:2100,alt:4090,days:1,note:"Steep, with a rope-assisted section near the top and big drop-offs.",fees:[OLYM]},
{area:"Olympic National Park",n:"Ozette Triangle (coast loop)",mi:9.4,gain:400,alt:100,days:1,note:"Boardwalk and beach loop; check tide tables. Overnight camping needs a wilderness permit.",fees:[OLYM,...OLYM_W]},
{area:"Olympic National Park",n:"Enchanted Valley (Quinault)",mi:26,gain:1500,alt:1800,days:3,note:"Long river-valley trek to a historic chalet. Check bridge and trail conditions.",fees:[OLYM,...OLYM_W]},
{area:"Olympic National Park",n:"High Divide and Seven Lakes Basin Loop",mi:18.5,gain:3900,alt:5050,days:3,note:"Popular loop with lakes and ridge views; permits are limited.",fees:[OLYM,...OLYM_W]},
{area:"North Cascades",n:"Cascade Pass",mi:7.4,gain:1800,alt:5400,days:1,note:"Steady switchbacks to a pass with glacier views; the road is closed in winter.",fees:NOCA_W},
{area:"North Cascades",n:"Maple Pass Loop (Rainy Pass)",mi:7.2,gain:2000,alt:6600,days:1,note:"Popular loop with alpine views, especially good in fall color.",fees:[{...NWFP,note:"The Mountaineers lists a Northwest Forest Pass or interagency pass for Maple Pass parking. Annual pass is $30."}]},
{area:"North Cascades",n:"Sourdough Mountain Lookout",mi:10.5,gain:5100,alt:5985,days:1,note:"Very steep with little water; hot in summer.",fees:NOCA_W},
{area:"Mount Baker Area",n:"Heliotrope Ridge (Coleman Glacier view)",mi:5.5,gain:1400,alt:5600,days:1,note:"Stream crossings and a close-up view of the Coleman Glacier.",fees:[NWFP]},
{area:"Mount Baker Area",n:"Easton Glacier, Mt. Baker",mi:14,gain:7500,alt:10778,days:2,glacier:1,note:"Roped glacier travel with crevasse hazards. Go with experienced partners or a guide. Baker has no climbing fee.",fees:[NWFP,FREE_WILD]},
{area:"Highway 2 and Mountain Loop",n:"Mount Pilchuck",mi:5.4,gain:2300,alt:5300,days:1,note:"The final scramble to the lookout is rocky and can be icy early and late in the season.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Lake Twenty-Two",mi:5.4,gain:1350,alt:2400,days:1,note:"Old-growth forest to a lake under a cliff face; avalanche paths in winter.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Lake Serene (Bridal Veil Falls)",mi:7.2,gain:2000,alt:2500,days:1,note:"Steep stairs near the end; winter avalanche risk above the lake.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Wallace Falls",mi:5.6,gain:1300,alt:1600,days:1,note:"State park with several waterfall viewpoints.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Rattlesnake Ledge",mi:4,gain:1160,alt:1700,days:1,note:"Popular and crowded; start early on weekends. Parking rules at the lake can change, so confirm before you go.",fees:[]},
{area:"Snoqualmie and I-90",n:"Mount Si",mi:8,gain:3150,alt:3900,days:1,note:"Steep and rocky; the upper trail can ice over in cold snaps.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Mailbox Peak",mi:9.4,gain:4000,alt:4822,days:1,note:"Very steep; snow and ice make it much harder in winter.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Snow Lake (Alpental)",mi:7.2,gain:1800,alt:4400,days:1,note:"Rocky trail to a large lake; avalanche terrain in winter.",fees:[NWFP]},
{area:"Enchantments and Leavenworth",n:"Colchuck Lake",mi:8.5,gain:2200,alt:5600,days:1,note:"Day use needs a free self-issued permit. Overnight stays are by lottery.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Enchantments Core Zone (Aasgard Pass)",mi:19,gain:4500,alt:7800,days:2,note:"Overnight permits are by lottery; check Recreation.gov. Aasgard Pass is a steep climb or descent.",fees:[NWFP,...ENCH]},
{area:"Mount Adams",n:"Mount Adams South Climb",mi:12,gain:6700,alt:12276,days:2,permSnow:1,note:"Long non-technical climb on snow; many climbers camp at Lunch Counter. A helmet, ice axe and crampons are advised.",fees:[{n:"Mt. Adams Climbing Pass",c:15,per:"person",s:["summer"],note:"Required above 7,000 ft from May 1 to Sept 30. This price comes from older Forest Service pages, so confirm the current price on Recreation.gov."},NWFP]},
{area:"Mount St. Helens",n:"Mount St. Helens Summit",mi:10,gain:4500,alt:8330,days:1,note:"Climbing permits are required year-round above 4,800 ft, with a quota April 1 to Oct 31.",fees:[{n:"Mount St. Helens climbing permit",c:20,per:"person",s:["spring","summer","fall"],note:"Quota season fee on Recreation.gov. Some sources still list $15."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",s:["spring","summer","fall"]}]},
{area:"Highway 2 and Mountain Loop",n:"Mount Dickerman",mi:8.2,gain:3950,alt:5760,days:1,note:"Steady climb to a summit with big views and a sheer drop on its north side. Spring runoff makes a muddy stretch, and the Mountain Loop Highway closes short of the trailhead in late fall, which turns it into a snowshoe trip.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Mount Pugh",mi:11,gain:5300,alt:7201,days:1,note:"Steep and exposed above Stujack Pass, with a razorback ridge and a permanent snowfield. The upper scramble is non-technical but can be treacherous in snow or bad weather; Stujack Pass is a good turnaround if heights bother you. Check recent trip reports for snow on the ridge and add traction or an ice axe from the gear list if needed.",fees:[]},
{area:"Highway 2 and Mountain Loop",n:"Gunn Peak",mi:7.5,gain:4900,alt:6240,days:1,helmet:1,note:"A Class 3-4 climbing route, not a maintained trail, rated hard and meant for experienced climbers. WTA notes numerous search and rescue missions here. The Mountaineers lists it at 8.0 mi and 4,000 ft gain from the end of Forest Road 6024 (2,300 ft), reached from Baring, and rates it Strenuous 5, Technical 4. The area is environmentally sensitive: pack out all waste and stay on durable surfaces.",fees:[{...NWFP,note:"The Mountaineers says a Northwest Forest Pass is required; WTA lists no pass. Confirm before you go."}]},
{area:"Highway 2 and Mountain Loop",n:"Sloan Peak (Corkscrew Route)",mi:12,gain:5900,alt:7835,days:2,glacier:1,note:"Glacier climb with a Class 3 summit scramble, usually done July through September, and you may need to camp on snow through June. Bedal Creek trailhead is 3 miles up Forest Road 4096 (high-clearance 4WD recommended). Distance and gain vary by approach (Bedal Creek is about 5,100 ft, Cougar Creek about 5,900 ft). WTA's 9-mile, 2,900 ft figures cover only the hike to the base.",fees:[{...NWFP,note:"WTA lists no pass for this trailhead, but The Mountaineers says a Northwest Forest Pass is required. Confirm before you go."}]},
{area:"Highway 2 and Mountain Loop",n:"Vesper Peak",mi:8,gain:4000,alt:6214,days:1,note:"A scramble with route-finding, some falls of 10-20 feet, exposed edges, and a steep snowfield that often lingers just below the summit. There are no bridges at the water crossings. The Mountain Loop Highway closes for the winter.",fees:[{...NWFP,note:"WTA lists the America the Beautiful Pass or a Northwest Forest Pass."}]},
{area:"North Cascades",n:"Eldorado Peak",mi:10,gain:6716,alt:8876,days:2,glacier:1,note:"Long climb to a knife-edge summit. WTA says it isn't technically difficult but needs climbing experience and equipment, and The Mountaineers lists it as the Inspiration Glacier route, so glacier gear is included. The trailhead is on Cascade River Road at Mile Marker 20, reached by about 10 miles of gravel that often washes out.",fees:[NWFP,...NOCA_W]},
{area:"North Cascades",n:"Black Peak",mi:12,gain:5100,alt:8970,days:1,note:"WTA rates this hike Hard, and The Mountaineers lists the South Ridge as an alpine scramble. It starts near Rainy Pass. Check recent trip reports for snow and route conditions.",fees:[{...NWFP,note:"WTA lists no pass for this hike, but the Rainy Pass area trailheads (such as Maple Pass) list a Northwest Forest Pass or interagency pass. Confirm before you go."}]},
{area:"Lake Chelan and Holden",n:"Bonanza Peak (Mary Green Glacier)",mi:14,gain:6300,alt:9511,days:2,glacier:1,note:"The Mountaineers lists this as an Intermediate Mountaineering Climb with standard glacier gear, June to August. You reach Holden Village by the Lady of the Lake boat to Lucerne and a bus. WTA calls the route a Class 4 scramble and marked the trail closed until further notice because of the Martin Fire (noted Aug 29, 2025), so check current status before you plan. Boat and bus fares are not included here.",fees:[NWFP]},
{area:"Enchantments and Leavenworth",n:"Dragontail Peak (Aasgard Pass)",mi:16,gain:5300,alt:8840,days:1,note:"A strenuous scramble (Technical 5) up Aasgard Pass, which is snow-covered early in the season (watch for avalanche danger) and talus later. The Mountaineers lists May to August and standard alpine equipment including crampons. Day trips need a parking pass and the free self-issued permit; overnight trips need an Enchantments permit.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",dayonly:1,note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Colchuck Peak (East Route)",mi:13,gain:5100,alt:8705,days:1,permSnow:1,note:"A basic alpine climb or scramble (Strenuous 4, Technical 4) past Colchuck Lake. The route climbs snow early in the season or talus to the Colchuck Glacier, which has no crevasses but can be icy by mid-season, so crampons are planned in. The Mountaineers lists May to August.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",dayonly:1,note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Mount Stuart (Cascadian Couloir)",mi:11.1,gain:8000,alt:9415,days:2,permSnow:1,note:"The Mountaineers lists this route as Technical 5, Strenuous 5, usually with a base camp near Ingalls Creek, from a road-end trailhead (4,243 ft) up the Teanaway River Road, which may be snowed in into June. Expect steep snow early in the season and rockfall after snowmelt; standard alpine equipment and crampons are recommended. Distance is from WTA; gain is from The Mountaineers (WTA lists 6,309 ft). Their page doesn't mention Enchantments permits for this route, but camping in an Enchantments permit zone would need one.",fees:[NWFP]},
{area:"Oregon Cascades",n:"Mount Hood (South Side)",mi:8,gain:5235,alt:11235,days:1,glacier:1,note:"A Grade II basic glacier climb (Strenuous 1, Technical 2) from Timberline Lodge, listed by The Mountaineers for May to June. Watch for the bergschrund and crevasses near the top, the sulfur fumaroles at Devil's Kitchen, and rockfall (check with the ranger station after July). An early start avoids soft snow and rockfall near the summit. Oregon Sno-Park permits are required in the Timberline lots from Nov 1 to Apr 30.",fees:[{n:"Mt. Hood Climbing Permit (3-day)",c:20,per:"person",note:"Required above 9,500 ft. An annual permit is $50. Buy on Recreation.gov before you climb."}]},
{area:"Oregon Cascades",n:"South Sister (Climbers Trail)",mi:13,gain:4900,alt:10358,days:1,note:"A strenuous climbers trail (Technical 3) from Devils Lake, listed for June to October. The route skirts the Lewis Glacier near 8,800 ft. Day-use wilderness permits are required at this trailhead from June 15 to October 15 and are booked on Recreation.gov.",fees:[NWFP,{n:"Central Cascades Wilderness day-use permit (booking fee)",c:1,per:"trip",dayonly:1,s:["summer","fall"],note:"Recreation.gov listing shows a $1 processing fee for day use and no per-person price. Permits are required June 15 to Oct 15."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits."}]},
{area:"Northern California",n:"Mount Shasta (Avalanche Gulch)",mi:12,gain:7200,alt:14162,days:1,permSnow:1,helmet:1,boots:"mount",note:"A Grade II, Class 3 snow climb. The Mountaineers lists a helmet, ice axe and crampons as required, May to August. The Forest Service describes about 6 miles each way and 8-12 hours round trip, with crevasses more visible in late summer and fall and rockfall on the south slopes after midsummer. Check the Mount Shasta Avalanche Center, and raise # of days if you plan to camp.",fees:[{n:"Mt. Shasta Summit Pass",c:25,per:"person",note:"Required above 10,000 ft and valid for 3 days. An annual pass is $30. People under 16 don't need one."},{n:"Wilderness permit (free)",c:0,per:"trip",note:"Required year-round; issued at ranger stations and trailheads."}]},
{area:"North Cascades",n:"Forbidden Peak (West Ridge)",mi:8,gain:5600,alt:8815,days:2,glacier:1,note:"The Mountaineers lists the West Ridge as a Grade II intermediate alpine climb (four pitches, 5.6) from the Boston Basin trailhead (3,200 ft), with a glacier crossing and a snow- and ice-filled couloir; snow often covers the rock until early July and the season runs May to August. The descent uses several single-rope rappels. The planner doesn't include rock protection (cams, nuts, slings), so add yours with 'Add your own gear'. Boston Basin camping permits are frequently difficult to obtain. Round-trip distance is the figure you gave me; gain is from The Mountaineers.",fees:[{...NWFP,note:"The Mountaineers lists a Northwest Forest Pass for the Boston Basin trailhead."},...NOCA_W]},
{area:"Oregon Cascades",n:"Middle Sister",mi:16.2,gain:5049,alt:10056,days:2,glacier:1,note:"Climbed year-round, mostly in summer. The glacier approaches are described as easy glacier slogs, but the last stretch to the summit is loose rock. Routes start from Pole Creek on the east side or Obsidian on the west; the Obsidian area has a limited-entry permit of 20 people a day. Distance and gain are the figures you gave me, and your route may differ.",fees:[{...NWFP,note:"SummitPost lists a trail pass for parking: $5 single use or $30 annual. A Northwest Forest Pass works at many Forest Service sites; confirm for your trailhead."},{n:"Wilderness permit (free)",c:0,per:"trip",s:["summer","fall"],note:"Free wilderness permits are required from Memorial Day to Oct 15."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits (June 15 to Oct 15)."}]},
{area:"Oregon Cascades",n:"North Sister",mi:15.2,gain:5039,alt:10085,days:2,helmet:1,note:"The most technical of the Three Sisters, with loose volcanic rock, rockfall and class 4 sections; helmets are a good idea year-round. Under snow, the Bowling Alley can be hard snow or ice. Highway 242 is closed in winter. Distance and gain are the figures you gave me, and your route may differ.",fees:[{...NWFP,note:"Listed for trailhead parking. Confirm for your trailhead."},{n:"Wilderness permit (free)",c:0,per:"trip",s:["summer","fall"],note:"Free wilderness permits are required from Memorial Day to Oct 15. The Obsidian approach needs a free limited-entry permit from the McKenzie Ranger District, available within 30 days of the trip."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits (June 15 to Oct 15)."}]},
{area:"Columbia River Gorge",n:"Multnomah Falls and Benson Bridge",mi:2.4,gain:600,alt:800,days:1,note:"A short, steep paved trail to the top of the falls, crowded on the first 1.5 miles. The Forest Service lists 2.4 miles round trip and about 600 ft of gain. The summit elevation is my approximation. In 2026 a timed-use permit was required for the I-84 lot from May 22 to Sept 7, daily 9 am to 6 pm, with a $2 online fee and a limited number of free permits at the Gateway to the Gorge Visitor Center in Troutdale and the Cascade Locks Historical Museum. Check the season dates.",fees:[{n:"Multnomah Falls timed-use permit",c:2,per:"vehicle",s:["summer"],note:"$2 online reservation fee per the Forest Service. It wasn't clear whether the fee is per vehicle or per person, so confirm when booking."}]},
{area:"Columbia River Gorge",n:"Angels Rest",mi:4.8,gain:1475,alt:1640,days:1,note:"A popular Gorge viewpoint hike with a steep final climb and a windy, exposed top. Oregon Hikers lists 4.8 miles round trip and 1,475 ft of gain, and lists no parking pass or fee for this trailhead. Check current Gorge rules and closures before you go.",fees:[]},
{area:"Mount Hood Area",n:"Tamanawas Falls",mi:3.8,gain:500,alt:3700,days:1,note:"A forest walk to a waterfall that you can walk behind in dry conditions, with a short creek crossing and a slippery final stretch. NW Hiker lists 3.8 miles round trip and 500 ft of gain. The high point is my approximation. Winter trips need an Oregon Sno-Park permit, and the trail ices up.",fees:[NWFP]},
{area:"Mount Hood Area",n:"Ramona Falls (Sandy River)",mi:7,gain:1000,alt:3500,days:1,note:"A loop to a tiered waterfall. The Forest Service lists 3.5 miles each way with about 1,000 ft of gain, and a Northwest Forest Pass from May 1 to Oct 31. The Sandy River has no footbridge, and the crossing near mile one can be dangerous when glacial melt is high, so be ready to turn back. A self-issued wilderness permit is required May 15 to Oct 15.",fees:[NWFP,FREE_WILD]},
{area:"Mount Hood Area",n:"Tom Dick and Harry Mountain (Mirror Lake)",mi:7.7,gain:1460,alt:4930,days:1,note:"Climbs past Mirror Lake to a summit with a view of Mount Hood. Oregon Hikers lists 7.7 miles round trip and 1,460 ft of gain. The parking pass must be bought ahead because it isn't sold at the trailhead. Snow can linger into early summer.",fees:[NWFP]},
{area:"Central Oregon and Willamette Valley",n:"Misery Ridge Loop (Smith Rock)",mi:5.1,gain:700,alt:3300,days:1,note:"A steep climb up Misery Ridge with a rocky, exposed descent and views of the Crooked River. ModernHiker lists about 5.1 miles and 700 ft of gain, but other guides list shorter or longer versions depending on the route. The high point is my approximation. Summer afternoons are very hot, so start early.",fees:[ORSP]},
{area:"Central Oregon and Willamette Valley",n:"Trail of Ten Falls (Silver Falls)",mi:8.7,gain:1300,alt:1600,days:1,note:"A canyon loop that passes behind several waterfalls. Oregon Hikers lists about 8.7 miles and 1,300 ft of gain. The high point is my approximation. Spray makes the trail wet and slippery, and winter can bring ice.",fees:[ORSP]},
{area:"Crater Lake and Southern Oregon",n:"Mount Scott (Crater Lake)",mi:4.4,gain:1250,alt:8929,days:1,note:"The park's highest summit, with a fire lookout and views across the lake. The park lists 4.4 miles round trip and 1,250 ft of gain. Most high trails are snow-covered from December to June.",fees:CRLA},
{area:"Crater Lake and Southern Oregon",n:"Garfield Peak (Crater Lake)",mi:3.6,gain:1010,alt:7976,days:1,note:"A steady climb above Crater Lake Lodge with big views of the caldera. The park lists 3.6 miles round trip and 1,010 ft of gain, and Wikipedia gives a 7,976 ft summit. Snow covers the upper trail from December to June.",fees:CRLA},
{area:"Crater Lake and Southern Oregon",n:"Mount Thielsen",mi:10,gain:3800,alt:9182,days:1,helmet:1,note:"A Class 3 ridge scramble ending in a Class 4 summit pinnacle that most climbers protect poorly or not at all. SummitPost lists 5 miles to the summit (about 10 round trip) and roughly 3,800 ft of gain. Most people climb from July to October, and summer thunderstorms are common. Winter parking needs an Oregon Sno-Park permit, and the pinnacle is icy outside summer.",fees:[NWFP]},
{area:"Crater Lake and Southern Oregon",n:"Mount McLoughlin",mi:8.7,gain:3245,alt:9495,days:1,note:"A scramble up a Cascade volcano, listed by The Mountaineers as Strenuous 4 and Technical 3 for April to October. Sources disagree: The Mountaineers lists 8.7 miles and 3,245 ft, and Oregon Wild lists about 10 miles round trip with 4,500 ft of gain, so plan for the longer one. The Mountaineers says a Northwest Forest Pass is required.",fees:[NWFP]},
{area:"Oregon Cascades",n:"Mount Jefferson (Jefferson Park Glacier)",mi:15,gain:5897,alt:10497,days:2,glacier:1,note:"An Intermediate Alpine glacier climb listed by The Mountaineers for April to October, from the end of Whitewater Road (Forest Road 2243). It says only standard glacier gear is needed. Some roads and trailheads into the Mount Jefferson Wilderness were closed after the Lionshead Fire, so check access first. The Mountaineers lists a Northwest Forest Pass and a self-issued wilderness permit. Central Cascades permits apply June 15 to Oct 15, so check whether your trailhead is a quota trailhead.",fees:[NWFP,FREE_WILD,CCW_O]},
{area:"Oregon Cascades",n:"Broken Top",mi:12,gain:3175,alt:9173,days:1,helmet:1,note:"A Class 3-4 scramble to a crumbling summit, with one or two fourth-class moves at the base of the summit rock band. A trip report lists 12 miles round trip and 3,175 ft of gain from the Broken Top trailhead on rough Forest Road 370, and the ridge is very windy. Rock quality is poor, so wear a helmet. I couldn't confirm which permit your trailhead needs; Central Cascades permits cover the Three Sisters Wilderness from June 15 to Oct 15.",fees:[CCW_D,CCW_O]},
{area:"Oregon Cascades",n:"Mount Washington (North Ridge)",mi:10.8,gain:3114,alt:7794,days:1,rock:1,note:"A Basic Alpine rock climb listed by The Mountaineers for April to September, with a low Class 5 crux, rappels from the steepest sections and rockfall hazard. It lists 10.8 miles and 3,114 ft from the Pacific Crest Trail trailhead on Forest Road 2690, and a Northwest Forest Pass. The planner adds a rope, harness and helmet, but you will also need your own rock protection (slings, cams, belay device). Central Cascades permits cover the Mount Washington Wilderness from June 15 to Oct 15, so check your trailhead.",fees:[NWFP,CCW_D,CCW_O]},
{area:"Yosemite National Park",n:"Mist Trail to Nevada Fall",mi:5.4,gain:2000,alt:5900,days:1,note:"Granite stairs beside Vernal and Nevada Falls, with heavy spray in spring that soaks the steps. The park lists 5.4 miles round trip and 2,000 ft of gain to the top of Nevada Fall. The high point is my approximation. Snow and ice can close the upper trail in winter.",fees:[YOSE]},
{area:"Yosemite National Park",n:"Half Dome",mi:16,gain:4800,alt:8842,days:1,note:"A long day with a final 400 ft of exposed granite on cables at about 60 degrees. HikeSpeak lists 16 miles round trip, 4,800 ft of gain and an 8,842 ft summit. Bring gloves, and skip it in wet weather or thunderstorms. A permit is required every day the cables are up (normally the Friday before Memorial Day through the day after the second Monday in October). Permits are by lottery on Recreation.gov: apply in March, or enter the daily lottery two days before.",fees:[YOSE,...HALFDOME]},
{area:"Yosemite National Park",n:"Clouds Rest (Tenaya Lake)",mi:14.5,gain:1775,alt:9926,days:1,note:"A long ridge walk to a summit with a drop of thousands of feet on both sides. Yosemite Hikes lists 14.5 miles round trip and 1,775 ft of gain from Tenaya Lake. Tioga Road must be open, roughly June to October, and the summit is unsafe in thunderstorms or with snow on the ridge. That page doesn't list a permit for day hikes.",fees:[YOSE,...YOSE_W]},
{area:"Yosemite National Park",n:"Cathedral Peak",mi:10,gain:3000,alt:10911,days:1,helmet:1,note:"A granite peak from Tuolumne Meadows with a Class 3-4 scramble and a Class 4 summit block about 15 ft high. The Outbound lists 10 miles round trip and 3,000 ft of gain, and some climbers belay the block, so bring a rope and a few cams if you want protection. SummitPost lists a 10,911 ft summit. Climbing season is generally May to October when Highway 120 is open, with snow into June. Day hikes need no permit, and camping isn't allowed within 4 miles of the trailhead.",fees:[YOSE,...YOSE_W]},
{area:"Yosemite National Park",n:"Mount Dana",mi:6,gain:3100,alt:13061,days:1,note:"Yosemite's second-highest peak, an unofficial trail starting at the Tioga Pass entrance station. Yosemite.com lists 6 miles and about 3,100 ft of gain, and the start is already at high elevation, so altitude sickness is common. Available once Tioga Road opens, with snow into summer, and no permit was listed.",fees:[YOSE]},
{area:"Eastern Sierra",n:"Mount Whitney (Main Trail)",mi:21.7,gain:6200,alt:14505,days:1,note:"The Lower 48's highest peak by a long trail from Whitney Portal. HikingGuy lists 21.7 miles round trip, the Forest Service says it gains over 6,200 ft, and the summit is 14,505 ft. A permit is required year-round and most are won in a lottery (apply Feb 1 to Mar 1). The trail is usually snow-free July to late September, shaded switchbacks can hold ice into late summer, and altitude sickness is common, so many people go for two days.",fees:WHIT},
{area:"Lake Tahoe",n:"Mount Tallac",mi:10,gain:3500,alt:9735,days:1,note:"A long climb with views over Lake Tahoe and Desolation Wilderness. Tahoe Trail Guide lists 10 miles and about 3,500 ft of gain. Day hikers fill out a free permit at the trailhead kiosk, and that page lists no parking fee. Overnight stays need a Desolation Wilderness permit, with part of the quota reservable on Recreation.gov and bear canisters required.",fees:[{n:"Desolation Wilderness day-use permit (free, self-issued)",c:0,per:"trip",dayonly:1,note:"Fill it out at the trailhead kiosk."},{n:"Desolation Wilderness overnight permit",c:0,per:"trip",ov:1,note:"Required year-round. I couldn't confirm the fee, so it is not included. Check Recreation.gov before you book."}]},
{area:"Lassen Volcanic National Park",n:"Lassen Peak",mi:5,gain:1957,alt:10457,days:1,note:"A steady climb on a trail to the summit of a volcano. The Park Service lists 5 miles round trip and 1,957 ft of gain, and no permit or reservation. Snow can last through summer, and the peak is snow-covered in winter, when climbing needs special equipment and training. The summit elevation is the commonly cited 10,457 ft.",fees:LAVO},
{area:"Southern California",n:"San Jacinto Peak (Marion Mountain)",mi:13.2,gain:4500,alt:10834,days:1,note:"A long climb to the top of the San Jacinto Mountains. Hikespeak lists 13.2 miles round trip and about 4,500 ft of gain. A wilderness permit is required, and the listing says no parking fee. The permit is free at the Idyllwild state park headquarters or online, but a commenter cited a $5 state fee, so confirm. Snow and ice linger into spring.",fees:[{n:"San Jacinto Wilderness day-use permit (free)",c:0,per:"trip",note:"Self-issued at Mount San Jacinto State Park headquarters in Idyllwild, or apply online. The source listed no fee."}]},
{area:"Southern California",n:"Mount San Antonio (Mount Baldy) Loop",mi:10.2,gain:3900,alt:10064,days:1,note:"A loop up the Devil's Backbone ridge from Manker Flats, with some narrow exposed sections. SoCal Hiker lists 10.2 miles and 3,900 ft of gain and says a National Forest Adventure Pass is required for parking, but another source says Adventure Passes are no longer needed in the San Bernardino forest. I couldn't confirm which applies at Manker Flats, so no parking fee is included. Check current rules.",fees:[]},
{area:"Southern California",n:"San Gorgonio Mountain (Vivian Creek)",mi:17.3,gain:5840,alt:11503,days:1,note:"Southern California's highest peak by a long, steep trail. SoCal Hiker lists 17.3 miles round trip and 5,840 ft of gain. Day-hike permits are free but required, and they can't be self-issued at the trailhead; get one from the San Gorgonio Wilderness Association or the Mill Creek Ranger Station. A parking pass was listed but no price, so none is included. Many people camp to split the climb.",fees:[{n:"San Gorgonio Wilderness day-hike permit (free)",c:0,per:"trip",note:"Required for day hikes and limited to 144 hikers per trailhead per day. Not self-issued: contact the San Gorgonio Wilderness Association or the Mill Creek Ranger Station."}]},
{area:"Rocky Mountain National Park",n:"Longs Peak (Keyhole Route)",mi:14.5,gain:5100,alt:14259,days:1,helmet:1,note:"Colorado's northernmost 14er, a Class 3 scramble with ledges, the Narrows and the Homestretch. 14ers.com lists 14.5 miles and 5,100 ft of gain, and recommends a helmet. Start around 1 to 3 am and turn around if you are not on top by about 10 am, because afternoon lightning is the main danger. Outside summer the route is a winter climb with snow and ice.",fees:[ROMO,ROMO_TE,ROMO_W]},
{area:"Rocky Mountain National Park",n:"Chasm Lake",mi:8.4,gain:2360,alt:11760,days:1,note:"A lake under the east face of Longs Peak from the Longs Peak Ranger Station. The Park Service lists 8.4 miles round trip and 2,360 ft of gain. The lake elevation is my approximation. Start early to beat afternoon storms, and expect snow on the upper trail well into summer.",fees:[ROMO,ROMO_TE,ROMO_W]},
{area:"Rocky Mountain National Park",n:"Sky Pond",mi:9.8,gain:1710,alt:10900,days:1,note:"Past Alberta Falls, The Loch and Timberline Falls to a lake in a cirque. The Park Service lists 9.8 miles round trip and 1,710 ft of gain. The final waterfall scramble is wet and slick. The high point is my approximation. Bear Lake Road corridor reservations apply in summer.",fees:[ROMO,ROMO_TE,ROMO_W]},
{area:"Rocky Mountain National Park",n:"Emerald Lake",mi:3.6,gain:605,alt:10110,days:1,note:"A short, popular walk past Nymph and Dream Lakes from Bear Lake. The Park Service lists 3.6 miles round trip and 605 ft of gain. The elevation is my approximation. Snow and ice often cover the trail into June.",fees:[ROMO,ROMO_TE,ROMO_W]},
{area:"Rocky Mountain National Park",n:"Flattop Mountain",mi:8.8,gain:2849,alt:12324,days:1,note:"A broad tundra summit above Bear Lake. The Park Service lists 8.8 miles round trip and 2,849 ft of gain. Most of the route is above treeline, so start early and be off the top before storms. The summit elevation is my approximation.",fees:[ROMO,ROMO_TE,ROMO_W]},
{area:"Colorado Front Range and Tenmile",n:"Mount Bierstadt (West Slopes)",mi:7.25,gain:2850,alt:14066,days:1,note:"One of the easiest 14ers, a Class 2 trail from Guanella Pass with a willow bog early on and a boulder scramble on top. 14ers.com lists 7.25 miles and 2,850 ft of gain and no parking fee. The lots fill by about 6 am in summer. Be off the summit by noon in storm season.",fees:[]},
{area:"Colorado Front Range and Tenmile",n:"Grays Peak (North Slopes)",mi:7.5,gain:3000,alt:14275,days:1,note:"A Class 1 trail and the highest point on the Continental Divide in North America. 14ers.com lists 7.5 miles and 3,000 ft of gain. The 3-mile dirt access road is rough, so a high-clearance vehicle helps, and cars can park at the lower lot and add miles. The lot fills early in summer.",fees:[]},
{area:"Colorado Front Range and Tenmile",n:"Quandary Peak (East Ridge)",mi:6.75,gain:3450,alt:14265,days:1,note:"A popular Class 1 to 2 ridge hike near Breckenridge. The parking reservation page lists 6.75 miles and 3,450 ft of gain. Summer parking must be reserved ahead at hikequandary.com. The summit elevation is my own number, so confirm it. Winter ascents are common but avalanche terrain is nearby.",fees:[QUAN]},
{area:"Colorado Front Range and Tenmile",n:"Pikes Peak (Barr Trail)",mi:24,gain:7400,alt:14115,days:1,note:"A long, steady climb from Manitou Springs on a trail with Barr Camp about halfway. Sources disagree, with one listing 24 miles and about 6,100 ft and others about 7,400 ft, so I used 24 miles and 7,400 ft. Many hikers split it over two days at Barr Camp. Barr Camp has its own reservation and fees that are not included here, and there is a summit house with a road at the top.",fees:[]},
{area:"Colorado Sawatch Range",n:"Mount Elbert (Northeast Ridge)",mi:9.75,gain:4500,alt:14438,days:1,note:"Colorado's highest peak, a Class 1 trail with a long, steady climb. 14ers.com lists 9.75 miles and 4,500 ft of gain, though its FAQ says about 9.5 miles and 4,700 ft. Start at dawn, because afternoon storms build quickly above treeline.",fees:[]},
{area:"Colorado Sawatch Range",n:"Mount Massive (Southwest Slopes)",mi:8,gain:4000,alt:14427,days:1,note:"The second-highest peak in Colorado, a Class 2 climb from the North Halfmoon trailhead at 10,500 ft. The route is listed at about 8 miles and 4,000 ft of gain. Be off the summit early because storms build over the ridge.",fees:[]},
{area:"Colorado Sawatch Range",n:"Mount of the Holy Cross (North Ridge)",mi:13,gain:5420,alt:14007,days:1,note:"A long Class 2 day that drops 1,000 ft into Bowl of Tears Lake before the final climb on talus. 14ers.com lists 13 miles and 5,420 ft of gain. The trailhead road is rough, so check conditions. Many hikers camp near the lake and split it into two days.",fees:[]},
{area:"Colorado Elk and San Juan Mountains",n:"Mount Sneffels (Southwest Ridge)",mi:6.5,gain:2950,alt:14155,days:1,helmet:1,note:"A Class 3 climb from the Yankee Boy Basin trailhead with a loose gully, rockfall, and some exposure. 14ers.com lists 6.5 miles and 2,950 ft of gain from the upper parking, or 8.25 miles and 3,450 ft from 2WD parking. Wear a helmet from Blue Lakes Pass up.",fees:[]},
{area:"Colorado Elk and San Juan Mountains",n:"Handies Peak (Southwest Slopes)",mi:5.75,gain:2500,alt:14058,days:1,note:"A Class 1 trail from American Basin with wildflowers in July. 14ers.com lists 5.75 miles and 2,500 ft of gain, or 7.75 miles and 2,800 ft from the bottom of the road. Storms build early in the afternoon.",fees:[]},
{area:"Colorado Elk and San Juan Mountains",n:"Capitol Peak (Northeast Ridge)",mi:17,gain:5300,alt:14138,days:2,rock:1,note:"One of the hardest 14ers, with the Knife Edge, Class 4 climbing, high exposure and rockfall, where a mistake can be fatal. 14ers.com lists 17 miles and 5,300 ft of gain from the trailhead and requires a helmet. Most parties camp at Capitol Lake and need an overnight permit. The page does not mention a rope, but many climbers bring one for the downclimb.",fees:[ELK_O]},
{area:"Colorado Elk and San Juan Mountains",n:"Maroon Lake to Crater Lake",mi:3.6,gain:500,alt:10100,days:1,note:"A short walk beneath the Maroon Bells in a wilderness zone. The distance and gain are my approximations, and the lake elevation too, since I could not confirm them from an official page. Maroon Lake road access is limited in summer, so book the shuttle or parking.",fees:[MABE]},
{area:"Grand Teton National Park",n:"Grand Teton (Owen-Spalding Route)",mi:13.5,gain:7000,alt:13775,days:2,rock:1,note:"A Class 5.4 rock climb from the Lower Saddle. Distance and gain are my approximations because I could not confirm them. A guided or experienced party usually camps at the saddle. Many parties use double ropes for the long rappel. Start very early, and be down before afternoon storms. Garnet Canyon camping needs an in-person permit.",fees:[GRTE,...GRTE_W]},
{area:"Grand Teton National Park",n:"Middle Teton (Southwest Couloir)",mi:12,gain:6000,alt:12804,days:1,helmet:1,note:"A Class 3 climb through Garnet Canyon and up a snow couloir that can need an ice axe and crampons into summer. The gain is from a climbing guide listing, and the distance is my approximation. Rockfall is common, so wear a helmet. A day climb needs no permit.",fees:[GRTE]},
{area:"Grand Teton National Park",n:"Delta Lake",mi:7.4,gain:2300,alt:9000,days:1,note:"A steep, unofficial scramble to a turquoise lake below Grand Teton. The distance, gain and elevation are my approximations, since I could not reach the Park Service page. The final stretch is steep and loose, with snow into June.",fees:[GRTE]},
{area:"Grand Teton National Park",n:"Table Mountain",mi:11.8,gain:4100,alt:11106,days:1,note:"A long climb to a flat summit with a view of the back of the Tetons. The numbers are my approximations. Expect snow into July, and be off the top before storms.",fees:[GRTE]},
{area:"Yellowstone National Park",n:"Mount Washburn (Chittenden Road)",mi:5.6,gain:1400,alt:10219,days:1,note:"A wide trail to a fire lookout in Yellowstone with a view of the whole park. The Park Service lists a 10,219 ft summit. The distance and gain are my approximations. Wildlife such as bears and bison are common, so carry bear spray, and snow can last into July.",fees:[YELL]},
{area:"Yellowstone National Park",n:"Avalanche Peak",mi:4.2,gain:2100,alt:10568,days:1,note:"A steep climb above Yellowstone Lake. The Park Service lists 2.1 miles one way and about 2,100 ft of gain. The summit elevation is my approximation. The Park Service does not recommend this trail in September and October because grizzly bears feed on whitebark pine nuts. Carry bear spray and hike in a group.",fees:[YELL]},
{area:"Wyoming Mountains",n:"Medicine Bow Peak Loop",mi:8.8,gain:2217,alt:12013,days:1,note:"A loop through the Snowy Range with lakes, a ridge, and the summit. A route description lists 8.8 miles and 2,217 ft of gain, or 3.5 miles and 1,272 ft out and back. Snow can last into July, and the high ridge is exposed to lightning.",fees:[]},
{area:"Wyoming Mountains",n:"Cloud Peak",mi:23,gain:4000,alt:13167,days:2,note:"The highest point of the Bighorn Mountains, reached from West Tensleep. A guide lists about 23 miles and 4,000 ft of gain. A free wilderness permit is available at the trailhead. No campfires are allowed, and you cannot camp next to Lake Helen or within 100 ft of Marion or Mistymoon Lake. Snow can linger on the upper route into July.",fees:[FREE_WILD]},
{area:"Wyoming Mountains",n:"Fremont Peak (Elkhart Park)",mi:24,gain:5000,alt:13745,days:3,note:"The third-highest peak in Wyoming, in the Wind River Range, with a Class 3 summit scramble. The route is about 15 to 17 miles one way from Elkhart Park, so I used 24 miles round trip and 5,000 ft of gain as my approximation. No permit is required, but bear food storage rules apply.",fees:[]},
{area:"Wyoming Mountains",n:"Gannett Peak (Glacier Trail)",mi:50,gain:6200,alt:13804,days:5,glacier:1,note:"Wyoming's highest peak, about 25 miles each way with glacier travel to the top. The net gain is about 6,200 ft, but the real total is much higher. Bring a rope, harness, crampons and an ice axe, and the summit day is usually 8 to 12 hours. Most parties take about five days.",fees:[]},
{area:"Wyoming Mountains",n:"Devils Tower (Tower Trail)",mi:1.3,gain:300,alt:5112,days:1,note:"A flat loop around the base of the tower. The distance, gain and elevation are my approximations. Climbing the tower is a technical rock climb that is not covered here.",fees:[DETO]}
];

const BOOTS={
trail:{n:"Trail shoes / trail runners",d:"Light and breathable, for dry summer trails",w:1.6,p:130},
hike:{n:"Waterproof hiking boots",d:"Stiff midsole and ankle support; works with microspikes",w:2.5,p:180},
winter:{n:"Insulated waterproof winter boots",d:"Warmer boots for cold, snowy trails",w:3.3,p:220},
mount:{n:"Mountaineering boots (B2/B3)",d:"Stiff, insulated and welted to take step-in crampons; needed for glacier travel",w:4.2,p:500}};

const GEAR=[
{n:"Daypack (25–35 L)",d:"Hip belt and room for layers",w:1.8,p:90,t:c=>c.d==1&&!c.alpine},
{n:"Alpine climbing pack (35–45 L)",d:"Ice-axe loops and a slim profile",w:2.8,p:170,t:c=>c.d==1&&c.alpine},
{n:"Backpacking pack (50–65 L)",d:"Supportive hip belt for multi-day loads",w:3.5,p:200,t:c=>c.d>1&&!c.glacier},
{n:"Mountaineering pack (50–60 L)",d:"Ice-axe loops, rope strap and a slim profile",w:3.8,p:260,t:c=>c.d>1&&c.glacier},
{n:"Headlamp",d:"Plus spare batteries",w:.2,p:30,t:c=>1},
{n:"First-aid kit",d:"Include blister care and an emergency blanket",w:.5,p:25,t:c=>1},
{n:"Map, compass and offline GPS app",d:"Download maps before you lose service",w:.3,p:20,t:c=>1},
{n:"Sunglasses and SPF 30+ sunscreen",d:"Category 2–3 lenses",w:.4,p:30,t:c=>!c.snow},
{n:"Glacier glasses and SPF 50 sunscreen",d:"Category 4 lenses with side shields; snow glare is intense",w:.5,p:60,t:c=>c.snow},
{n:"Shorts",d:"Quick-dry, with a bit of stretch",w:.4,p:40,worn:1,t:c=>c.hot},
{n:"Moisture-wicking T-shirt",d:"Synthetic or merino",w:.3,p:30,worn:1,t:c=>c.hot},
{n:"Sun hat",d:"Wide brim or cap with neck cover",w:.2,p:25,t:c=>c.hot},
{n:"Softshell hiking pants",d:"Water-resistant and stretchy",w:.9,p:80,worn:1,t:c=>!c.hot},
{n:"Base layer top (merino or synthetic)",d:"Midweight, long sleeve",w:.5,p:60,t:c=>!c.hot},
{n:"Lightweight synthetic puffy jacket",d:"Stays warm if it gets damp",w:.9,p:150,t:c=>!c.hot&&c.s!="winter"},
{n:"Insulated parka (800-fill down or synthetic)",d:"Warm layer for stops and summit winds",w:1.8,p:280,t:c=>c.s=="winter"},
{n:"Light fleece gloves and beanie",d:"For cool mornings and breezy ridges",w:.4,p:40,t:c=>!c.hot&&!c.snow},
{n:"Insulated waterproof gloves and liner gloves",d:"Bring a spare pair for snow travel",w:.7,p:100,t:c=>c.snow},
{n:"Warm hat or balaclava",d:"Fits under a helmet if you carry one",w:.2,p:30,t:c=>c.snow},
{n:"Waterproof-breathable rain shell (Gore-Tex or similar)",d:"Hooded, with pit zips",w:1,p:180,t:c=>c.rain||c.s!="summer"},
{n:"Rain pants",d:"Packable, side zips so they fit over boots",w:.6,p:90,t:c=>c.rain&&!c.hot},
{n:"Microspikes (traction chains)",d:"For packed snow and ice on trails; not for steep or soft snow",w:.9,p:70,t:c=>c.spikes},
{n:"Strap-on crampons (10–12 point, steel or hybrid)",d:"Fits stiff hiking or mountaineering boots; good for steep snow like Mount St. Helens or the Muir Snowfield",w:1.9,p:150,t:c=>c.crampon=="strap"},
{n:"Technical step-in crampons (12-point, steel)",d:"Needs welted mountaineering boots; anti-balling plates help in wet snow",w:2.2,p:220,t:c=>c.crampon=="tech"},
{n:"Walking ice axe (65–70 cm, straight shaft)",d:"For self-arrest on snow slopes; practice the technique first",w:1,p:80,t:c=>c.axe=="walk"},
{n:"Mountaineering ice axe (60–70 cm, light technical)",d:"Slightly curved shaft for self-arrest and glacier travel",w:1.1,p:110,t:c=>c.axe=="mount"},
{n:"Waterproof gaiters (knee high)",d:"Keep snow out of your boots",w:.6,p:40,t:c=>c.snow},
{n:"Trekking poles (adjustable)",d:"Add snow baskets for winter and spring",w:1,p:80,t:c=>c.snow||c.hike.gain>3000},
{n:"Glacier harness (lightweight, adjustable leg loops)",d:"Fits over bulky pants",w:1,p:100,t:c=>c.glacier||c.hike.rock},
{n:"Climbing helmet",d:"Protects from rockfall and falls",w:.8,p:70,t:c=>c.glacier||c.hike.helmet||c.hike.rock},
{n:"Crevasse rescue kit",d:"Prusik cords, 2–3 locking carabiners, snow picket or ice screw",w:1.5,p:120,t:c=>c.glacier},
{n:"Glacier rope (split with team)",d:"30–60 m dynamic rope; your share of the weight",w:3.5,p:250,t:c=>c.glacier||c.hike.rock},
{n:"Emergency bivy",d:"Lightweight shelter for unplanned nights out",w:.4,p:30,t:c=>c.alpine},
{n:"Tent",d:"",w:3.5,p:250,t:c=>c.d>1&&c.s!="winter"},
{n:"4-season tent",d:"Strong poles and snow stakes for wind and snow load",w:5,p:500,t:c=>c.d>1&&c.s=="winter"},
{n:"Sleeping bag (about 30°F)",d:"Down or synthetic",w:2,p:220,t:c=>c.d>1&&c.s=="summer"},
{n:"Sleeping bag (about 20°F)",d:"Down or synthetic",w:2.3,p:280,t:c=>c.d>1&&c.s=="fall"},
{n:"Sleeping bag (about 15°F)",d:"Down or synthetic",w:2.6,p:320,t:c=>c.d>1&&c.s=="spring"},
{n:"Sleeping bag (0°F)",d:"Use a hooded down or synthetic bag",w:3.2,p:380,t:c=>c.d>1&&c.s=="winter"},
{n:"Sleeping pad (R 2–4)",d:"Inflatable or closed-cell foam",w:1,p:80,t:c=>c.d>1&&c.s!="winter"},
{n:"Insulated sleeping pad (R 5+)",d:"Needed for sleeping on snow or frozen ground",w:1.5,p:130,t:c=>c.d>1&&c.s=="winter"},
{n:"Canister stove and fuel",d:"One small canister covers a short trip",w:1,p:70,t:c=>c.d>1&&c.s!="winter"},
{n:"Winter stove and extra fuel",d:"Needs extra fuel to melt snow for water",w:1.5,p:110,t:c=>c.d>1&&c.s=="winter"},
{n:"Water filter (squeeze or pump)",d:"Keep it warm so it doesn't freeze and crack",w:.5,p:40,t:c=>c.d>1||c.needFilter}];

const F={
apple:{n:"Apples",k:95,o:6.5,pr:.7},
bar:{n:"Granola or protein bars",k:190,o:1.5,pr:1.2},
mix:{n:"Trail mix (oz)",k:150,o:1,pr:.9},
wrap:{n:"Peanut butter & honey tortilla wraps",k:330,o:3,pr:1.2},
cheese:{n:"Cheese sticks",k:80,o:1,pr:.6},
pretz:{n:"Pretzels or salted crackers (1.5 oz bag)",k:160,o:1.5,pr:1.2},
dried:{n:"Dried mango or dried apple (1 oz)",k:100,o:1,pr:1.5},
choc:{n:"Dark chocolate bars (1.5 oz)",k:230,o:1.5,pr:2.5},
gel:{n:"Energy gels or chews",k:100,o:1.2,pr:2.2},
oat:{n:"Instant oatmeal packets (add nuts)",k:200,o:1.8,pr:.6},
meal:{n:"Freeze-dried dinner pouches",k:550,o:4.5,pr:11},
ramen:{n:"Ramen with a tuna pouch",k:480,o:5.5,pr:3.5},
cocoa:{n:"Hot cocoa or instant soup packets (for a thermos)",k:120,o:1,pr:1},
salami:{n:"Summer sausage or salami (2 oz)",k:200,o:2,pr:3},
elec:{n:"Electrolyte tablets",k:10,o:.1,pr:.5}};

const IC={
wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
rope:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 3.5c3.5 0 6 2 7.5 5M12 7v-3.5"/>',
harness:'<circle cx="8" cy="16" r="4"/><circle cx="16" cy="16" r="4"/><path d="M7 12V4h10v8"/>',
helmet:'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2.5 16h19M12 8v3"/>',
axe:'<path d="M12 5v17"/><path d="M4 10c2-4 6-6 8-5 2-1 6 1 8 5"/>',
crampon:'<path d="M3 8h18l-2 5H5z"/><path d="M6 13l1.5 7M12 13v7M18 13l-1.5 7"/>',
boot:'<path d="M6 3h7v7l6 3a2 2 0 0 1 1 2v3H6z"/><path d="M6 17h14"/>',
shoe:'<path d="M3 16c0-3 2-4 4-5l3-5 3 3 3 1c3 1 5 3 5 5v2H3z"/><path d="M3 18h18"/>',
pack:'<rect x="6" y="7" width="12" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M9 14h6"/>',
tent:'<path d="M2 20 12 4l10 16z"/><path d="M12 11l-3.5 9M12 11l3.5 9"/>',
bag:'<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M16 8v9M6 12.5h6"/>',
pad:'<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v8M11 8v8M15 8v8"/>',
stove:'<path d="M5 10h14M7 10l-1 4h12l-1-4"/><path d="M10 14v6h4v-6M12 3c-2 2 2 3 0 5"/>',
lamp:'<rect x="3" y="9" width="9" height="6" rx="2"/><path d="M12 10l8-3v10l-8-3"/>',
aid:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 11v5M9.5 13.5h5"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
sunhat:'<path d="M6 13a6 6 0 0 1 12 0"/><path d="M2 13h20M4 13c1 3 15 3 16 0"/>',
beanie:'<path d="M5 15a7 7 0 0 1 14 0"/><rect x="4" y="15" width="16" height="4" rx="1"/><circle cx="12" cy="5" r="1.5"/>',
glove:'<path d="M8 21v-6L6 9a1.5 1.5 0 0 1 3-1l1 3V4a1.5 1.5 0 0 1 3 0v6l1-5a1.5 1.5 0 0 1 3 .5L16 16v5z"/>',
top:'<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-1 2-6 2-8 0z"/>',
pants:'<path d="M7 3h10l1 18h-5l-1-9-1 9H6z"/>',
shorts:'<path d="M7 5h10l1 10h-5l-1-5-1 5H6z"/>',
gaiter:'<path d="M8 3h8v12l2 5H6l2-5z"/><path d="M8 8h8"/>',
poles:'<path d="M8 3l-2 18M16 3l2 18"/><path d="M5 9h4M15 9h4"/>',
drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
bivy:'<path d="M4 6l16-2 1 14-17 2z"/>',
rain:'<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 18 9a3.5 3.5 0 0 1 0 7H7z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
apple:'<path d="M12 7c-3-2-7 0-7 5 0 4 3 9 7 8 4 1 7-4 7-8 0-5-4-7-7-5z"/><path d="M12 7c0-2 1-3 3-4"/>',
bar:'<path d="M3 9l2 3-2 3M21 9l-2 3 2 3"/><rect x="5" y="8" width="14" height="8"/>',
nuts:'<ellipse cx="9" cy="10" rx="4" ry="3" transform="rotate(-30 9 10)"/><ellipse cx="15" cy="15" rx="4" ry="3" transform="rotate(30 15 15)"/>',
wrap:'<rect x="3" y="8" width="18" height="8" rx="4"/><ellipse cx="18" cy="12" rx="2" ry="4"/>',
cheese:'<path d="M3 17l9-11 9 5v6z"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/>',
pretzel:'<path d="M8 5a4 4 0 0 0-3 6c1 2 4 3 7 3s6-1 7-3a4 4 0 0 0-3-6c-2 0-3 2-4 4-1-2-2-4-4-4z"/><path d="M8 14l-2 5M16 14l2 5"/>',
slice:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>',
choc:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M5 9h14M5 15h14M12 3v18"/>',
gel:'<path d="M9 3h6l-1 4h-4zM8 7h8v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/>',
bowl:'<path d="M3 11h18a9 7 0 0 1-18 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
pouch:'<path d="M6 4h12l1 3v13H5V7z"/><path d="M5 7h14M9 12h6"/>',
mug:'<path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10h2a2 2 0 0 1 0 5h-2M8 3c0 2 2 2 0 4"/>',
salami:'<rect x="3" y="9" width="18" height="6" rx="3"/><circle cx="8" cy="12" r=".8"/><circle cx="12" cy="12" r=".8"/><circle cx="16" cy="12" r=".8"/>',
pill:'<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M9.5 9.5l5 5"/>'};
const ICONS=[[/crevasse|rope/i,"rope"],[/harness/i,"harness"],[/helmet/i,"helmet"],[/ice axe/i,"axe"],[/crampon|microspike/i,"crampon"],
[/gloves/i,"glove"],[/sun hat/i,"sunhat"],[/warm hat|beanie|balaclava/i,"beanie"],[/sunglasses|glacier glasses|spf/i,"sun"],
[/sleeping bag/i,"bag"],[/sleeping pad/i,"pad"],[/bivy/i,"bivy"],[/\btent\b/i,"tent"],[/stove/i,"stove"],[/headlamp/i,"lamp"],[/first-aid/i,"aid"],[/map, compass/i,"compass"],
[/trail shoes|runners/i,"shoe"],[/boots/i,"boot"],[/gaiters/i,"gaiter"],[/poles/i,"poles"],[/water filter/i,"drop"],
[/rain shell|waterproof-breathable/i,"rain"],[/pants/i,"pants"],[/shorts/i,"shorts"],[/shirt|base layer|parka|puffy|jacket/i,"top"],[/pack\b|daypack/i,"pack"],
[/apple\b|apples/i,"apple"],[/dried/i,"slice"],[/granola|protein bar/i,"bar"],[/trail mix/i,"nuts"],[/wrap|tortilla/i,"wrap"],[/cheese/i,"cheese"],[/pretzel|cracker/i,"pretzel"],
[/chocolate/i,"choc"],[/gel|chews/i,"gel"],[/oatmeal|ramen/i,"bowl"],[/pouch/i,"pouch"],[/cocoa|soup/i,"mug"],[/salami|sausage/i,"salami"],[/electrolyte/i,"pill"]];
const ico=(n,custom)=>{const m=custom?null:ICONS.find(x=>x[0].test(n));const k=custom?"wrench":m?m[1]:"box";return`<svg class="svgi" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${IC[k]}</svg>`};
const $=id=>document.getElementById(id);
const SAFE=/crampon|ice axe|harness|helmet|crevasse|rope|headlamp|first-aid|map, compass|microspikes|bivy/i;

// ---- badges, warnings and the weight map ----
const bd=(t,k)=>`<span class="bd ${k}">${t}</span>`;
function gearBadges(g,c){const b=[],n=g.n;
if(g.worn)b.push(bd("Worn","worn"));
if(SAFE.test(n))b.push(bd("Safety","safe"));
if(c.glacier&&/crevasse|rope|harness|crampon|ice axe|helmet/i.test(n))b.push(bd("Glacier","glac"));
else if((c.snow||c.s=="winter")&&/crampon|ice axe|microspike|gaiters|winter boots|insulated|parka|balaclava/i.test(n))b.push(bd("Snow &amp; ice","ice"));
if(c.hot&&/sun|spf|glasses|electrolyte/i.test(n))b.push(bd("Sun &amp; heat","heat"));
if(c.needFilter&&/water filter/i.test(n))b.push(bd("Needed on route","info"));
return b.length?" "+b.join(""):""}
const WSVG={danger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v5M12 17.5v.5"/></svg>',
caution:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16v.5"/></svg>',
info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>'};
function warnHTML(list){return list.map(w=>{const k=/safety gear|crampons need|not enough for snow/i.test(w)?"danger":/Check the WTA/i.test(w)?"info":"caution";
const lab=k=="danger"?"Safety":k=="info"?"Good to know":"Heads up";
return`<div class="wn ${k}" role="note">${WSVG[k]}<div><b>${lab}</b>${esc(w)}</div></div>`}).join("")}
const REG=[[/helmet|\bhat\b|balaclava|headlamp|glasses/i,"head"],[/gloves|ice axe|poles/i,"hands"],[/boots|shoes|crampon|microspike/i,"feet"],[/harness|gaiters/i,"legs"]];
function region(g){const m=REG.find(x=>x[0].test(g.n));if(m)return m[1];
if(g.worn){if(/pants|shorts/i.test(g.n))return"legs";if(/shirt|base layer|jacket|parka|puffy|shell/i.test(g.n))return"torso"}return"pack"}
const REGN={head:"Head",torso:"Torso (worn clothes)",hands:"Hands (axe, poles, gloves)",legs:"Legs",feet:"Feet",pack:"Pack: gear",fw:"Pack: food and water"};
function heat(t){return`rgb(${Math.round(255-55*t)},${Math.round(255-215*t)},${Math.round(255-215*t)})`}
function bodyHTML(rw){const mx=Math.max(...Object.values(rw),.1),col=k=>heat(rw[k]>0?Math.sqrt(rw[k]/mx):0);
const f=(k,t)=>`class="r" data-r="${k}" fill="${col(k)}"`;
const rank=Object.keys(REGN).sort((a,b)=>rw[b]-rw[a]);
const tot=Object.values(rw).reduce((a,b)=>a+b,0);
const svg=`<svg class="fig" viewBox="0 0 200 320" role="img" aria-label="Diagram of a hiker. Heaviest area: ${REGN[rank[0]]}, ${rw[rank[0]].toFixed(1)} pounds."><title>Where the weight sits on your body and pack</title>
<rect ${f("pack")} x="40" y="64" width="50" height="62" rx="14"/>
<rect ${f("fw")} x="40" y="120" width="50" height="40" rx="12"/>
<rect ${f("torso")} x="84" y="64" width="46" height="98" rx="20"/>
<rect ${f("torso")} x="116" y="74" width="16" height="66" rx="8" transform="rotate(-6 124 74)"/>
<circle ${f("hands")} cx="126" cy="148" r="11"/>
<circle ${f("head")} cx="112" cy="38" r="22"/>
<rect ${f("legs")} x="88" y="156" width="24" height="106" rx="11"/>
<rect ${f("legs")} x="108" y="156" width="24" height="106" rx="11"/>
<rect ${f("feet")} x="84" y="258" width="62" height="24" rx="11"/></svg>`;
const li=rank.map(k=>`<li><i style="background:${col(k)}"></i><span>${REGN[k]}</span><b>${rw[k].toFixed(1)} lb</b></li>`).join("");
return`<div class="bodywrap">${svg}<div class="bleg"><ul>${li}</ul><div class="scale"></div><div class="scalel"><span>Lighter</span><span>Heavier</span></div><p class="muted">Includes worn clothes and boots (${tot.toFixed(1)} lb in all). Colors compare these areas with each other, and the diagram is only a rough guide.</p></div></div>`}

const removed=new Set(),custom=[];
const foodOff=new Set(),foodQty={},customFood=[];let waterL=null;
const permitOff=new Set();
const esc=t=>String(t).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
$("hike").innerHTML=[...new Set(HIKES.map(h=>h.area))].map(a=>`<optgroup label="${a}">${HIKES.map((h,i)=>h.area==a?`<option value="${i}">${h.n}</option>`:"").join("")}</optgroup>`).join("");
function snowy(s,a){return s=="winter"?a>2500:s=="spring"?a>4000:s=="fall"?a>6000:false}

function menu(c){
let m;
if(c.hot)m=[["apple",2],["bar",2],["wrap",1],["pretz",1],["elec",2]];
else if(c.s=="winter"||c.snow)m=[["bar",3],["wrap",1],["salami",1],["choc",1],["dried",1],["cheese",1],["cocoa",1]];
else m=[["apple",1],["bar",3],["wrap",1],["cheese",2],["dried",1],["cocoa",1]];
if(c.d>1)m.push(["oat",1],[c.hot?"ramen":"meal",1]);
else if(c.glacier||c.hike.gain>=4000)m.push(["oat",1]);
if(c.hike.mi>=9||c.hike.gain>=4000)m.push(["gel",c.glacier?3:2]);
const target=(c.hot?2400:2700)+c.hike.gain/1000*100;
const kcal=m.reduce((a,x)=>a+F[x[0]].k*x[1],0);
const top=Math.max(0,Math.round((target-kcal)/150));
if(top)m.push(["mix",top]);
return m}

function calc(){
const h=HIKES[$("hike").value],s=$("season").value,d=Math.max(1,Math.min(14,+$("days").value||1)),P=Math.max(1,Math.min(12,Math.round(+$("ppl").value)||1));
const c={hike:h,s,d,rain:$("rain").value=="1",glacier:!!h.glacier};
c.snow=snowy(s,h.alt)||!!h.permSnow||(c.glacier&&s!="summer");
c.alpine=c.glacier||!!h.permSnow;
c.hot=s=="summer"&&h.alt<9000&&!c.glacier;
c.crampon=c.glacier?"tech":(c.snow&&h.alt>7000)?"strap":null;
c.spikes=!c.crampon&&(c.snow||s=="winter");
c.axe=c.glacier?"mount":(c.snow&&(h.alt>5500||c.crampon))?"walk":null;
c.wraw=0.2*h.mi/d;c.needFilter=c.wraw>4;
let b=$("boots").value;
if(b=="auto")b=h.boots?h.boots:c.glacier?"mount":(c.crampon=="strap"&&s=="winter")?"mount":(c.snow&&s=="winter")?"winter":(s=="summer"&&!c.snow&&!h.helmet&&!h.rock&&h.alt<8000&&h.gain<=3500)?"trail":"hike";
const boot=BOOTS[b],warns=[];
if(c.crampon=="tech"&&b!="mount")warns.push("Technical crampons need mountaineering boots with welts. Change Footwear to mountaineering boots.");
if(c.crampon=="strap"&&(b=="trail"))warns.push("Strap-on crampons need stiff boots; trail shoes are too flexible.");
if(c.snow&&b=="trail")warns.push("Trail shoes are not enough for snow and ice conditions.");
if(b=="mount"&&c.hot&&!c.alpine)warns.push("Mountaineering boots are overkill and hot for this hike.");
if(c.snow)warns.push("Check the WTA and NWAC reports for current snow and avalanche conditions before you go.");
$("chosen").textContent=h.n+" ("+h.area+")";
{const hs=$("hsearch");if(hs&&document.activeElement!==hs){hs.value=h.n;hs.dataset.dirty=""}}
$("note").textContent=`${h.mi} mi, ${h.gain.toLocaleString()} ft gain, high point ${h.alt.toLocaleString()} ft. ${h.note} `+(c.hot?"Expect hot, sunny conditions.":"Expect cool conditions up high.");
const items=[{...boot,worn:1},...GEAR.filter(g=>g.t(c)),...custom.map((g,i)=>({...g,ci:i}))];
let w=0,wr=0,cost=0;const cut=[];
$("gear").innerHTML=items.map(g=>{const off=removed.has(g.n);
if(off){if(SAFE.test(g.n))cut.push(g.n)}else{cost+=g.p;if(g.worn)wr+=g.w;else w+=g.w}
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-n="${esc(g.n)}"${off?"":" checked"} aria-label="Include ${esc(g.n)}"></td><td><span class=ico aria-hidden=true>${ico(g.n,g.ci!==undefined)}</span>${esc(g.n)}${gearBadges(g,c)}${g.ci!==undefined?` <button class=del type=button data-ci="${g.ci}" aria-label="Delete ${esc(g.n)}">✕</button>`:""}${g.d?`<span class=sub>${esc(g.d)}</span>`:""}</td><td class=n>${g.w.toFixed(1)}</td><td class=n>$${g.p}</td></tr>`}).join("");
try{localStorage.setItem("chowMarket",JSON.stringify({hike:h.n,area:h.area,season:s,days:d,items:items.filter(g=>!removed.has(g.n)).map(g=>({n:g.n,p:g.p,worn:g.worn?1:0}))}))}catch(e){}
if(cut.length)warns.push("You left out safety gear ("+cut.join(", ")+"). That raises your risk, so only skip it if your skills and the conditions justify it.");
const m=menu(c).map(([k,q])=>({key:k,n:F[k].n,q:foodQty[k]??q,o:F[k].o,pr:F[k].pr,kc:F[k].k}));
const all=[...m,...customFood.map((f,i)=>({...f,ci:i,key:"x"+i}))];
let fw=0,fc=0,kc=0;
const rows=all.map(f=>{const off=foodOff.has(f.key),tot=f.q*d;
if(!off){fw+=f.o*tot/16;fc+=f.pr*tot;kc+=f.kc*f.q}
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-fk="${f.key}"${off?"":" checked"} aria-label="Include ${esc(f.n)}"></td><td><span class=ico aria-hidden=true>${ico(f.n,f.ci!==undefined)}</span>${esc(f.n)}${f.ci!==undefined?` <button class=del type=button data-fci="${f.ci}" aria-label="Delete ${esc(f.n)}">✕</button>`:""}</td><td class=n><input class=qty type=number min=0 step=1 value="${f.q}" data-fq="${f.key}" aria-label="Per day: ${esc(f.n)}"></td><td class=n>${tot}</td><td class=n>$${(f.pr*tot).toFixed(2)}</td></tr>`}).join("");
const sug=Math.min(4,Math.max(1,Math.round(c.wraw*2)/2));
const sugT=sug*d,liters=waterL??sugT,ww=liters*2.2;
const tips=[c.hot?"Salty foods and electrolytes help in the heat; chocolate and cheese can melt, so eat them early.":"",
c.s=="winter"||c.snow?"Keep snacks in an inside jacket pocket so they don't freeze, and use an insulated bottle sleeve with bottles stored upside down.":"",
c.alpine?"Appetite drops with altitude, so bring foods you will actually eat and snack every hour.":"",
d>1?"Bring a small emergency food reserve in case your trip runs long. In winter you will also need extra stove fuel to melt snow.":""].filter(Boolean);
$("food").innerHTML=`<p>About ${Math.round(kc).toLocaleString()} kcal per day from the foods you have checked.</p><div class=scroll><table><thead><tr><th></th><th>Food</th><th class=n>Per day</th><th class=n>Trip total</th><th class=n>Cost</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td></td><td colspan=3><b>Food cost</b></td><td class=n><b>$${fc.toFixed(2)}</b></td></tr></tfoot></table></div><p><b>Water:</b> carry <input class=qty id=wl type=number min=0 step=.5 value="${liters}" aria-label="Liters of water"> L (${ww.toFixed(1)} lb)${waterL!==null&&waterL!==sugT?` <span class=muted>(suggested: ${sugT} L)</span>`:""}${d>1?` <span class=muted>(${sug} L a day &times; ${d} days)</span>`:""}.</p>${c.needFilter?`<p class=advice><b>Bring a water filter.</b> At 0.2 L per mile this route needs about ${c.wraw.toFixed(1)} L${d>1?" a day":""}, which is more than the 4 L cap and heavy to carry. Carry 4 L a day, filter more from streams or lakes along the way, and check your route for reliable water sources.</p>`:""}${tips.map(t=>`<p class=muted>${t}</p>`).join("")}`;
const nights=d>1?d-1:1,cars=Math.ceil(P/4);
let pt=0;
const prow=(h.fees||[]).filter(f=>(!f.ov||d>1)&&(!f.dayonly||d==1)&&(!f.s||f.s.includes(s))).map(f=>{
const m=f.per=="vehicle"?cars:f.per=="person"?P:f.per=="pn"?P*nights:f.per=="pd"?P*d:1;
const amt=f.c*m,off=permitOff.has(f.n);if(!off)pt+=amt;
const how=f.per=="vehicle"?` &times; ${m} vehicle${m>1?"s":""}`:f.per=="person"?` &times; ${m} people`:f.per=="pn"?` &times; ${P} people &times; ${nights} night${nights>1?"s":""}`:f.per=="pd"?` &times; ${P} people &times; ${d} days`:"";
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-pn="${esc(f.n)}"${off?"":" checked"} aria-label="Include ${esc(f.n)}"></td><td>${esc(f.n)}<span class=sub>$${f.c}${how}${f.note?". "+esc(f.note):""}</span>${LINKS[f.n]?`<a class=buy href="${LINKS[f.n][0]}" target=_blank rel="noopener noreferrer">${LINKS[f.n][1]} &rarr;</a>`:""}</td><td class=n>$${amt.toFixed(2)}</td></tr>`}).join("");
$("permits").innerHTML=prow?`<div class=scroll><table><thead><tr><th></th><th>Permit or fee</th><th class=n>Cost</th></tr></thead><tbody>${prow}</tbody><tfoot><tr><td></td><td><b>Permits &amp; fees</b></td><td class=n><b>$${pt.toFixed(2)}</b></td></tr></tfoot></table></div>`:"<p>No permit or pass fees are listed for this hike and season. Confirm current rules before you go.</p>";
const total=w+fw+ww;
$("stats").innerHTML=[[w.toFixed(1)+" lb","Gear (pack)"],[fw.toFixed(1)+" lb","Food"],[ww.toFixed(1)+" lb","Water"],[total.toFixed(1)+" lb","Total pack weight"],[wr.toFixed(1)+" lb","Worn (not in pack)"],["$"+Math.round(cost).toLocaleString(),"Gear cost"],["$"+fc.toFixed(2),"Food cost"],["$"+pt.toFixed(2),"Permits & fees"],["$"+Math.round(cost+fc+pt).toLocaleString(),"Total cost"]].map(x=>`<div class=stat><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
if(h.auto)warns.unshift("This hike was added automatically from public trail and elevation data. Check the distance, conditions, permits and fees with the land manager before you go.");
if(total>35)warns.unshift("Heavy pack: consider trimming extras or splitting loads with a partner.");
$("warn").innerHTML=warnHTML(warns);
const rw={head:0,torso:0,hands:0,legs:0,feet:0,pack:0,fw:fw+ww};
items.forEach(g=>{if(!removed.has(g.n))rw[region(g)]+=g.w});
$("body").innerHTML=bodyHTML(rw);
const RK=[];
if(c.glacier)RK.push(bd("Glacier travel","danger"));
if(h.rock)RK.push(bd("Technical rock","danger"));else if(h.helmet)RK.push(bd("Scramble: helmet advised","danger"));
if(c.snow)RK.push(bd("Snow &amp; ice likely","ice"));
if(c.hot)RK.push(bd("Hot &amp; sunny","heat"));
if(h.alt>=10000)RK.push(bd("High altitude","alt"));
if(c.rain)RK.push(bd("Rain expected","info"));
if(d>1)RK.push(bd("Overnight","info"));
if(c.needFilter)RK.push(bd("Bring a water filter","info"));
if(pt>0)RK.push(bd("Permit or fee","info"));
if(h.auto)RK.push(bd("Auto-added: verify details","alt"));
$("risks").innerHTML=RK.join("");
document.documentElement.dataset.season=s;
document.querySelectorAll("#strip [data-season]").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.season==s)));
document.querySelectorAll("#strip [data-rain]").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.rain==(c.rain?"1":"0"))));
$("sticky").innerHTML=`<span class="nm">${esc(h.n)}</span><span>Pack <b>${total.toFixed(1)} lb</b></span><span>Total <b>$${Math.round(cost+fc+pt).toLocaleString()}</b></span><span>${d} day${d>1?"s":""}, ${P} ${P>1?"people":"person"}</span>`;
}
["hike","season","rain","days","boots","ppl"].forEach(i=>$(i).addEventListener("input",calc));
$("hike").addEventListener("change",()=>{$("days").value=HIKES[$("hike").value].days;calc()});
$("gear").addEventListener("change",e=>{const n=e.target.dataset.n;if(n===undefined)return;e.target.checked?removed.delete(n):removed.add(n);calc()});
$("gear").addEventListener("click",e=>{const i=e.target.dataset.ci;if(i===undefined)return;const g=custom.splice(+i,1)[0];if(g)removed.delete(g.n);calc()});
$("add").addEventListener("click",()=>{const n=$("cn").value.trim();if(!n)return;custom.push({n,d:"Added by you",w:Math.max(0,parseFloat($("cw").value)||0),p:Math.max(0,parseFloat($("cp").value)||0)});$("cn").value=$("cw").value=$("cp").value="";calc()});
$("reset").addEventListener("click",()=>{removed.clear();custom.length=0;calc()});
$("food").addEventListener("change",e=>{const t=e.target,d=t.dataset;
if(d.fk!==undefined){t.checked?foodOff.delete(d.fk):foodOff.add(d.fk)}
else if(d.fq!==undefined){const v=Math.max(0,Math.round(+t.value)||0);if(/^x\d+$/.test(d.fq))customFood[+d.fq.slice(1)].q=v;else foodQty[d.fq]=v}
else if(t.id=="wl"){waterL=t.value===""?null:Math.max(0,+t.value)}
else return;calc()});
$("food").addEventListener("click",e=>{const i=e.target.dataset.fci;if(i===undefined)return;customFood.splice(+i,1);[...foodOff].forEach(k=>/^x\d+$/.test(k)&&foodOff.delete(k));calc()});
$("addfood").addEventListener("click",()=>{const n=$("fn").value.trim();if(!n)return;const g=id=>Math.max(0,parseFloat($(id).value)||0);customFood.push({n,q:Math.round(g("fq"))||1,pr:g("fp"),o:g("fo"),kc:g("fk")});["fn","fq","fp","fo","fk"].forEach(id=>$(id).value="");calc()});
$("resetfood").addEventListener("click",()=>{foodOff.clear();customFood.length=0;for(const k in foodQty)delete foodQty[k];waterL=null;calc()});
const KEY="summitPlans";
function getPlans(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function putPlans(p){try{localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function say(t){$("pmsg").textContent=t}
function listPlans(sel){const p=getPlans(),names=Object.keys(p).sort((a,b)=>p[b].saved-p[a].saved);
$("plans").innerHTML=names.length?names.map(n=>`<option>${esc(n)}</option>`).join(""):"<option value=''>No saved plans yet</option>";
if(sel&&names.includes(sel))$("plans").value=sel}
$("saveplan").addEventListener("click",()=>{
const p=getPlans(),h=HIKES[$("hike").value];
const name=$("pn").value.trim()||`${h.n} (${$("season").value})`;
if(p[name]&&!confirm(`Replace the saved plan "${name}"?`))return;
p[name]={hike:$("hike").value,hikeName:HIKES[$("hike").value]&&HIKES[$("hike").value].n,season:$("season").value,rain:$("rain").value,days:$("days").value,boots:$("boots").value,ppl:$("ppl").value,permitOff:[...permitOff],removed:[...removed],custom:custom.slice(),foodOff:[...foodOff],foodQty:{...foodQty},customFood:customFood.slice(),waterL,saved:Date.now()};
if(putPlans(p)){$("pn").value="";listPlans(name);say(`Saved "${name}".`)}else say("Couldn't save. Your browser may be blocking storage.")});
$("loadplan").addEventListener("click",()=>{
const name=$("plans").value,q=getPlans()[name];
let hi=q&&q.hikeName?HIKES.findIndex(h=>h.n==q.hikeName):-1;if(q&&hi<0&&!q.hikeName&&HIKES[q.hike])hi=+q.hike;
if(!q||hi<0){say(q&&q.hikeName?"That plan uses a hike that is not loaded right now. Try again in a moment.":"Pick a saved plan to load.");return}
$("hike").value=String(hi);$("season").value=q.season;$("rain").value=q.rain;$("days").value=q.days;$("boots").value=q.boots;$("ppl").value=q.ppl||1;permitOff.clear();(q.permitOff||[]).forEach(x=>permitOff.add(x));
removed.clear();(q.removed||[]).forEach(x=>removed.add(x));
custom.length=0;custom.push(...(q.custom||[]));
foodOff.clear();(q.foodOff||[]).forEach(x=>foodOff.add(x));
for(const k in foodQty)delete foodQty[k];Object.assign(foodQty,q.foodQty||{});
customFood.length=0;customFood.push(...(q.customFood||[]));
waterL=q.waterL??null;calc();say(`Loaded "${name}".`)});
$("delplan").addEventListener("click",()=>{
const name=$("plans").value,p=getPlans();
if(!p[name]||!confirm(`Delete the saved plan "${name}"?`))return;
delete p[name];putPlans(p);listPlans();say(`Deleted "${name}".`)});
$("permits").addEventListener("change",e=>{const n=e.target.dataset.pn;if(n===undefined)return;e.target.checked?permitOff.delete(n):permitOff.add(n);calc()});
$("resetpermits").addEventListener("click",()=>{permitOff.clear();calc()});
listPlans();
calc();

/* ---------- Hike map ---------- */
// Approximate trailhead locations [latitude, longitude]. Pins at shared trailheads are nudged apart so they can be clicked; edit here to fine-tune.
const COORDS={
"Skyline Trail Loop (Paradise)":[46.7861,-121.7350],
"Camp Muir":[46.7840,-121.7368],
"Mount Rainier Summit (Disappointment Cleaver)":[46.7878,-121.7385],
"Grove of the Patriarchs":[46.7351,-121.5604],
"Tolmie Peak Lookout (Mowich Lake)":[46.9342,-121.8645],
"Spray Park (Mowich Lake)":[46.9325,-121.8608],
"Burroughs Mountain (Sunrise)":[46.9153,-121.6437],
"Hall of Mosses and Spruce Nature Trail (Hoh)":[47.8604,-123.9342],
"Marymere Falls (Lake Crescent)":[48.0590,-123.7972],
"Mount Storm King":[48.0606,-123.8003],
"Sol Duc Falls":[47.9692,-123.8618],
"High Divide and Seven Lakes Basin Loop":[47.9668,-123.8668],
"Hurricane Hill":[47.9733,-123.5176],
"Ozette Triangle (coast loop)":[48.1530,-124.6670],
"Enchanted Valley (Quinault)":[47.5560,-123.5980],
"Cascade Pass":[48.4785,-121.0830],
"Maple Pass Loop (Rainy Pass)":[48.5169,-120.7355],
"Sourdough Mountain Lookout":[48.7150,-121.1450],
"Heliotrope Ridge (Coleman Glacier view)":[48.8800,-121.8700],
"Easton Glacier, Mt. Baker":[48.7190,-121.7470],
"Mount Pilchuck":[48.0880,-121.8140],
"Lake Twenty-Two":[48.0820,-121.7660],
"Lake Serene (Bridal Veil Falls)":[47.8160,-121.5590],
"Wallace Falls":[47.8660,-121.6790],
"Rattlesnake Ledge":[47.4350,-121.7690],
"Mount Si":[47.4875,-121.7228],
"Mailbox Peak":[47.4770,-121.6710],
"Snow Lake (Alpental)":[47.4430,-121.4195],
"Colchuck Lake":[47.5300,-120.8125],
"Enchantments Core Zone (Aasgard Pass)":[47.5285,-120.8085],
"Mount Adams South Climb":[46.1300,-121.5200],
"Mount St. Helens Summit":[46.1400,-122.1500],
"Mount Dickerman":[48.0538,-121.4900],
"Mount Pugh":[48.1454,-121.4161],
"Gunn Peak":[47.7800,-121.4650],
"Sloan Peak (Corkscrew Route)":[48.0863,-121.3084],
"Vesper Peak":[48.0250,-121.4779],
"Eldorado Peak":[48.5136,-121.1964],
"Black Peak":[48.5195,-120.7320],
"Bonanza Peak (Mary Green Glacier)":[48.2020,-120.8050],
"Dragontail Peak (Aasgard Pass)":[47.5315,-120.8140],
"Colchuck Peak (East Route)":[47.5272,-120.8105],
"Mount Stuart (Cascadian Couloir)":[47.4350,-120.8600],
"Mount Hood (South Side)":[45.3311,-121.7113],
"South Sister (Climbers Trail)":[44.0190,-121.7660],
"Mount Shasta (Avalanche Gulch)":[41.3517,-122.2331],
"Forbidden Peak (West Ridge)":[48.4940,-121.1320],
"Middle Sister":[44.1130,-121.6110],
"North Sister":[44.1148,-121.6092],
"Multnomah Falls and Benson Bridge":[45.5762,-122.1158],
"Angels Rest":[45.5578,-122.1773],
"Tamanawas Falls":[45.3940,-121.5655],
"Ramona Falls (Sandy River)":[45.3892,-121.8040],
"Tom Dick and Harry Mountain (Mirror Lake)":[45.3187,-121.7843],
"Misery Ridge Loop (Smith Rock)":[44.3665,-121.1393],
"Trail of Ten Falls (Silver Falls)":[44.8802,-122.6522],
"Mount Scott (Crater Lake)":[42.9281,-122.0070],
"Garfield Peak (Crater Lake)":[42.8981,-122.1260],
"Mount Thielsen":[43.1534,-122.0658],
"Mount McLoughlin":[42.4430,-122.3150],
"Mount Jefferson (Jefferson Park Glacier)":[44.6740,-121.7993],
"Broken Top":[44.0817,-121.6970],
"Mount Washington (North Ridge)":[44.3325,-121.8369],
"Mist Trail to Nevada Fall":[37.7248,-119.5337],
"Half Dome":[37.7459,-119.5332],
"Clouds Rest (Tenaya Lake)":[37.7898,-119.4821],
"Cathedral Peak":[37.8460,-119.4210],
"Mount Dana":[37.8996,-119.2207],
"Mount Whitney (Main Trail)":[36.5786,-118.2923],
"Mount Tallac":[38.2815,-120.0903],
"Lassen Peak":[40.4881,-121.5047],
"San Jacinto Peak (Marion Mountain)":[33.8147,-116.6794],
"Mount San Antonio (Mount Baldy) Loop":[34.2886,-117.6464],
"San Gorgonio Mountain (Vivian Creek)":[34.0993,-116.8248],
"Longs Peak (Keyhole Route)":[40.2549,-105.6159],
"Chasm Lake":[40.2640,-105.6360],
"Sky Pond":[40.2782,-105.6750],
"Emerald Lake":[40.3066,-105.6659],
"Flattop Mountain":[40.3103,-105.6890],
"Mount Bierstadt (West Slopes)":[39.5825,-105.6686],
"Grays Peak (North Slopes)":[39.6338,-105.8176],
"Quandary Peak (East Ridge)":[39.3972,-106.1064],
"Pikes Peak (Barr Trail)":[38.8409,-105.0423],
"Mount Elbert (Northeast Ridge)":[39.1178,-106.4454],
"Mount Massive (Southwest Slopes)":[39.1875,-106.4757],
"Mount of the Holy Cross (North Ridge)":[39.4668,-106.4817],
"Mount Sneffels (Southwest Ridge)":[38.0038,-107.7920],
"Handies Peak (Southwest Slopes)":[37.9130,-107.5042],
"Capitol Peak (Northeast Ridge)":[39.1503,-107.0829],
"Maroon Lake to Crater Lake":[39.0790,-106.9895],
"Grand Teton (Owen-Spalding Route)":[43.7410,-110.8024],
"Middle Teton (Southwest Couloir)":[43.7330,-110.8390],
"Delta Lake":[43.7270,-110.7690],
"Table Mountain":[43.7860,-110.8350],
"Mount Washburn (Chittenden Road)":[44.7975,-110.4337],
"Avalanche Peak":[44.4637,-110.1646],
"Medicine Bow Peak Loop":[41.3372,-106.3203],
"Cloud Peak":[44.3821,-107.1731],
"Fremont Peak (Elkhart Park)":[43.1257,-109.6122],
"Gannett Peak (Glacier Trail)":[43.1842,-109.6543],
"Devils Tower (Tower Trail)":[44.5902,-104.7146]};
const OUT_OF_STATE=new Set(["Oregon Cascades","Northern California","Columbia River Gorge","Mount Hood Area","Central Oregon and Willamette Valley","Crater Lake and Southern Oregon","Yosemite National Park","Eastern Sierra","Lake Tahoe","Lassen Volcanic National Park","Southern California","Rocky Mountain National Park","Colorado Front Range and Tenmile","Colorado Sawatch Range","Colorado Elk and San Juan Mountains","Grand Teton National Park","Yellowstone National Park","Wyoming Mountains"]);
let map=null;const pins=[];
function syncMap(){
if(!map)return;
const sel=+$("hike").value,h=HIKES[sel];
pins.forEach((m,i)=>{if(!m)return;const on=i==sel;m.setStyle({radius:on?12:8,fillColor:on?"#e08a1e":"#2f6b4f"});if(on)m.bringToFront()});
$("mapsel").textContent=h?`Selected: ${h.n} (${h.area}), ${h.mi} mi, ${h.gain.toLocaleString()} ft gain`:"Click a pin to choose a hike."}
function initMap(){
if(!window.L||!$("map"))return;
map=L.map("map",{scrollWheelZoom:false,dragging:true,touchZoom:true,tap:false});
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:"&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"}).addTo(map);
const pts=[],allPts=[];
const mkPin=(h,i)=>{const ll=COORDS[h.n];if(!ll){console.warn("No map location for",h.n);return null}
const m=L.circleMarker(ll,{radius:8,weight:2,color:"#ffffff",fillColor:h.auto?"#5b7f95":"#2f6b4f",fillOpacity:.95});
m.bindTooltip(`${esc(h.n)}${h.auto?" (auto-added)":""}<br>${h.mi} mi · ${h.gain.toLocaleString()} ft gain`);
m.on("click",()=>{$("hike").value=String(i);$("hike").dispatchEvent(new Event("change"))});
pins[i]=m;return m};
HIKES.forEach((h,i)=>{const m=mkPin(h,i);if(!m)return;m.addTo(map);allPts.push(COORDS[h.n]);if(!OUT_OF_STATE.has(h.area))pts.push(COORDS[h.n])});
let cluster=null;
window.__addPins=from=>{if(!cluster){cluster=L.markerClusterGroup?L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:45,chunkedLoading:true}):L.layerGroup();cluster.addTo(map)}
for(let i=from;i<HIKES.length;i++){const m=mkPin(HIKES[i],i);if(m){cluster.addLayer(m);allPts.push(COORDS[HIKES[i].n])}}};
map.fitBounds(pts,{padding:[24,24]});
$("mapwa").addEventListener("click",()=>map.fitBounds(pts,{padding:[24,24]}));
$("mapall").addEventListener("click",()=>map.fitBounds(allPts,{padding:[24,24]}));
const calcOnly=calc;calc=function(){calcOnly();syncMap()};
syncMap()}
initMap();

// ---- Hike search box: type to filter, with close matches for small typos ----
(function(){
const box=$("hsearch"),list=$("hresults");if(!box||!list)return;
const norm=t=>t.toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\bmt\b/g,"mount").replace(/\s+/g," ").trim();
const mkIdx=(h,i)=>{const n=norm(h.n),a=norm(h.area);return{i,h,n,a,words:(n+" "+a).split(" ")}};
const IDX=HIKES.map(mkIdx);
window.__idxAdd=from=>{for(let i=from;i<HIKES.length;i++)IDX.push(mkIdx(HIKES[i],i))};
function lev(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=1;j<=n;j++)d[0][j]=j;
for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));if(i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]}
function tokScore(x,t){
 if(x.words.some(w=>w.startsWith(t)))return x.n.split(" ").some(w=>w.startsWith(t))?4:2;
 if(x.n.includes(t))return 3;
 if(x.a.includes(t))return 1;
 if(t.length>=4){const tol=t.length>=7?2:1;
  if(x.words.some(w=>Math.abs(w.length-t.length)<=tol&&lev(w,t)<=tol))return 1;
  if(x.words.some(w=>w.length>t.length&&lev(w.slice(0,t.length),t)<=tol))return 1}
 return 0}
function find(q){
 const toks=norm(q).split(" ").filter(Boolean);
 if(!toks.length)return IDX.slice();
 const compact=toks.join("");
 return IDX.map(x=>{let sc=0;for(const t of toks){const s=tokScore(x,t);if(!s)return null;sc+=s}return{x,sc}}).map((r,k)=>r||(compact.length>=4&&IDX[k].n.replace(/ /g,"").includes(compact)?{x:IDX[k],sc:3}:null)).filter(Boolean).sort((a,b)=>b.sc-a.sc||a.x.h.n.localeCompare(b.x.h.n)).map(r=>r.x)}
let shown=[],act=-1;
function render(){
 const q=box.dataset.dirty?box.value:"";
 shown=find(q);act=-1;
 list.innerHTML=shown.length?shown.slice(0,q?15:80).map((x,k)=>`<li role="option" id="hr${k}" data-i="${x.i}"><span>${esc(x.h.n)}</span><small>${esc(x.h.area)}</small></li>`).join(""):'<li class="none">No hikes match. Try fewer letters, or click a pin on the map.</li>';
 list.hidden=false;box.setAttribute("aria-expanded","true")}
function close(){list.hidden=true;box.setAttribute("aria-expanded","false");act=-1}
function pick(i){$("hike").value=String(i);$("hike").dispatchEvent(new Event("change"));if(typeof map!=="undefined"&&map&&COORDS[HIKES[i].n])map.flyTo(COORDS[HIKES[i].n],Math.max(map.getZoom(),HIKES[i].auto?13:10),{duration:.8});box.dataset.dirty="";box.value=HIKES[i].n;close();box.blur()}
function mark(){[...list.querySelectorAll("li[role=option]")].forEach((li,k)=>{li.classList.toggle("act",k==act);if(k==act){li.scrollIntoView({block:"nearest"});box.setAttribute("aria-activedescendant",li.id)}})}
box.addEventListener("focus",()=>{box.select();render()});
box.addEventListener("input",()=>{box.dataset.dirty="1";render()});
box.addEventListener("keydown",e=>{
 if(e.key=="ArrowDown"){e.preventDefault();if(list.hidden)render();act=Math.min(shown.length-1,act+1);mark()}
 else if(e.key=="ArrowUp"){e.preventDefault();act=Math.max(0,act-1);mark()}
 else if(e.key=="Enter"){e.preventDefault();const t=shown[act>=0?act:0];if(t&&!list.hidden)pick(t.i)}
 else if(e.key=="Escape"){close();box.blur()}});
list.addEventListener("mousedown",e=>{const li=e.target.closest("li[data-i]");if(li){e.preventDefault();pick(+li.dataset.i)}});
document.addEventListener("click",e=>{if(!e.target.closest(".search"))close()});
box.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==box)close()},150));
window.__hikeFind=find;
})();

// ---- season and weather strip, sticky summary bar ----
(function(){
const strip=$("strip");if(!strip)return;
strip.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
const id=b.dataset.season!==undefined?"season":"rain",v=b.dataset.season??b.dataset.rain;
$(id).value=v;$(id).dispatchEvent(new Event("input"))});
const bar=$("sticky"),st=$("stats");
if(bar&&st&&"IntersectionObserver"in window){new IntersectionObserver(l=>{const e=l[l.length-1];bar.classList.toggle("on",!e.isIntersecting&&e.boundingClientRect.top<0)},{rootMargin:"-80px 0px 0px 0px"}).observe(st)}
})();

// ---- Auto-added hikes: loaded from data/*.json (built by pipeline/build_hikes.py) ----
(function(){
if(!window.fetch)return;
const nz=t=>String(t).toLowerCase().replace(/[^a-z0-9]+/g,"");
const km=(a,b)=>{const r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return 6371*Math.sqrt(x*x+y*y)};
const num=v=>typeof v=="number"&&isFinite(v);
fetch("data/index.json",{cache:"no-cache"}).then(r=>r.ok?r.json():Promise.reject())
.then(ix=>Promise.all((ix.files||[]).map(f=>fetch("data/"+f,{cache:"no-cache"}).then(r=>r.json()).catch(()=>[]))))
.then(lists=>{
const base=HIKES.slice(),baseNames=base.map(h=>nz(h.n)),names=new Set(baseNames),from=HIKES.length;
lists.flat().forEach(h=>{
if(!h||!h.n||!h.area||!Array.isArray(h.ll)||!num(h.mi)||!num(h.gain)||!num(h.alt))return;
const k=nz(h.n);
if(names.has(k)||baseNames.some(x=>x.length>6&&k.length>6&&(x.includes(k)||k.includes(x))))return;
if(base.some(b=>COORDS[b.n]&&km(COORDS[b.n],h.ll)<0.8))return;
names.add(k);
const o={area:h.area,n:h.n,mi:h.mi,gain:h.gain,alt:h.alt,days:h.days||1,note:h.note||"",fees:Array.isArray(h.fees)?h.fees:[],auto:1};
if(h.helmet)o.helmet=1;if(h.rock)o.rock=1;
COORDS[o.n]=h.ll;HIKES.push(o)});
if(HIKES.length==from)return;
const sel=$("hike"),groups={};
[...sel.querySelectorAll("optgroup")].forEach(g=>groups[g.label]=g);
for(let i=from;i<HIKES.length;i++){const h=HIKES[i];let g=groups[h.area];
if(!g){g=document.createElement("optgroup");g.label=h.area;sel.appendChild(g);groups[h.area]=g}
const op=document.createElement("option");op.value=String(i);op.textContent=h.n;g.appendChild(op)}
if(window.__idxAdd)window.__idxAdd(from);
if(window.__addPins)window.__addPins(from);
}).catch(()=>{});
})();
