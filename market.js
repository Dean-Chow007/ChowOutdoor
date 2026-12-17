// Market page: shows the gear from your most recent plan on the Planner page.
// To earn a commission, put your affiliate tags here (leave "" for plain links).
// Amazon: your Associates tag, e.g. "chowoutdoor-20". REI: leave "" unless you join their program and are given a tag parameter.
const AFF={amazon:"",reiParam:""};
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shopQ=n=>n.replace(/\s*\(.*?\)/g,"").replace(/\s+/g," ").trim();
const reiUrl=q=>"https://www.rei.com/search?q="+encodeURIComponent(q)+(AFF.reiParam?"&"+AFF.reiParam:"");
const amzUrl=q=>"https://www.amazon.com/s?k="+encodeURIComponent(q)+(AFF.amazon?"&tag="+encodeURIComponent(AFF.amazon):"");
let plan=null;
try{plan=JSON.parse(localStorage.getItem("chowMarket")||"null")}catch(e){}
if(!plan||!plan.items||!plan.items.length){
  $("marketlist").innerHTML='<p>You haven\'t built a pack list yet. <a href="planner.html">Pick a hike on the Planner</a> and your gear will show up here.</p>';
}else{
  const total=plan.items.reduce((t,g)=>t+g.p,0);
  $("marketfor").innerHTML="Gear for <b>"+esc(plan.hike)+"</b> ("+esc(plan.area)+"), "+esc(plan.season)+", "+plan.days+(plan.days==1?" day":" days")+". <a href=\"planner.html\">Change your plan</a>";
  const rows=plan.items.map(g=>{const q=shopQ(g.n);return`<tr><td>${esc(g.n)}${g.worn?" <span class=muted>(worn)</span>":""}</td><td class=n>$${g.p}</td><td class=shop><a href="${reiUrl(q)}" target=_blank rel="noopener noreferrer">REI &rarr;</a> <a href="${amzUrl(q)}" target=_blank rel="noopener noreferrer">Amazon &rarr;</a></td></tr>`}).join("");
  $("marketlist").innerHTML=`<div class=scroll><table><thead><tr><th>Item in your pack list</th><th class=n>Planner price</th><th>Shop</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td><b>Planner estimate, all items</b></td><td class=n><b>$${total.toLocaleString()}</b></td><td></td></tr></tfoot></table></div>`;
}
$("marketnote").textContent=(AFF.amazon||AFF.reiParam)?"Links open a search at the store. Some links are affiliate links, so I may earn a commission if you buy, at no extra cost to you. Planner prices are estimates and store prices may differ.":"Links open a search at the store. Planner prices are estimates and store prices may differ.";
