/* ================= CONSTANTS ================= */
const CF={cem:0.840,ggbs:0.075,fa:0.022,sand:0.005,stone:0.006,water:0.0002,admix:1.20};
const PR={cem:2.10,ggbs:1.20,fa:0.60,sand:0.35,stone:0.45,water:0.02,admix:45.0};
const TR=0.12, CAR=0.192, VAT=0.15;

/* ---- Reinforcement data ---- */
const DIAS=[6,8,10,12,16,20,25,32,40];
const kgm=d=>0.00617*d*d;
const ROUTES={
 eaf_scrap:["EAF, scrap-based (typical rebar) — 0.47",0.47],
 eaf_avg:["EAF, average — 0.76",0.76],
 global:["Global average, mixed routes — 2.0",2.0],
 bof:["BF-BOF (blast furnace) — 2.66",2.66]
};
const MESH={100:[4.0],156:[3.55],193:[5.6],245:[6.3],311:[7.1],395:[8.0],500:[9.0],617:[10.0],746:[null],888:[null]};
const SHEET_M2=14.4;

const PRESETS={
 "15 MPa blinding (plain)":{binder:250,fa:0,ggbs:0,wc:0.60,sand:760,stone:1050,admix:0.0},
 "25 MPa general (plain)":{binder:320,fa:0,ggbs:0,wc:0.55,sand:720,stone:1060,admix:0.3},
 "30 MPa Eco — 30% fly ash":{binder:340,fa:30,ggbs:0,wc:0.50,sand:700,stone:1060,admix:0.6},
 "35 MPa Eco — 50% GGBS":{binder:360,fa:0,ggbs:50,wc:0.45,sand:680,stone:1070,admix:0.8},
 "40 MPa Eco — 25% FA + 25% GGBS":{binder:380,fa:25,ggbs:25,wc:0.42,sand:660,stone:1080,admix:1.0}
};

const ETYPES={
 slab:{n:"Slab",d:["Length (m)","Width (m)","Thickness (m)"],v:(a,b,c)=>a*b*c,rb:85,fw:(a,b,c,el)=>el?a*b+2*(a+b)*c:2*(a+b)*c},
 beam:{n:"Beam",d:["Length (m)","Width b (m)","Depth d (m)"],v:(a,b,c)=>a*b*c,rb:175,fw:(a,b,c)=>(2*c+b)*a},
 column:{n:"Column",d:["Height (m)","Width (m)","Depth (m)"],v:(a,b,c)=>a*b*c,rb:220,fw:(a,b,c)=>2*(b+c)*a},
 footing:{n:"Pad footing",d:["Length (m)","Width (m)","Depth (m)"],v:(a,b,c)=>a*b*c,rb:90,fw:(a,b,c)=>2*(a+b)*c},
 wall:{n:"Wall",d:["Length (m)","Height (m)","Thickness (m)"],v:(a,b,c)=>a*b*c,rb:75,fw:(a,b,c)=>2*a*b},
 custom:{n:"Custom volume",d:["Volume (m³)","—","—"],v:a=>a,rb:100,fw:()=>0}
};

const ZA={
"Gauteng":{"Johannesburg":[-26.204,28.047,["Sandton","Randburg","Roodepoort","Soweto","Midrand","Fourways","Alberton","Germiston","Boksburg","Benoni","Kempton Park"]],"Pretoria / Tshwane":[-25.748,28.188,["Centurion","Hatfield","Menlyn","Silver Lakes","Mamelodi","Akasia","Montana"]],"Ekurhuleni (East Rand)":[-26.150,28.230,["Springs","Brakpan","Nigel","Edenvale"]],"Vaal Triangle":[-26.700,27.820,["Vanderbijlpark","Vereeniging","Sasolburg"]]},
"Western Cape":{"Cape Town":[-33.925,18.424,["Bellville","Durbanville","Table View","Khayelitsha","Mitchells Plain","Somerset West","Wynberg","Claremont"]],"Stellenbosch / Winelands":[-33.933,18.860,["Paarl","Wellington","Franschhoek","Worcester"]],"George / Garden Route":[-33.960,22.460,["Wilderness","Mossel Bay","Oudtshoorn","Knysna"]],"West Coast":[-32.780,18.160,["Vredenburg","Saldanha","Langebaan"]]},
"KwaZulu-Natal":{"Durban / eThekwini":[-29.859,31.020,["Umhlanga","Ballito","Pinetown","Hillcrest","Chatsworth","Phoenix","Amanzimtoti","Kloof"]],"Pietermaritzburg":[-29.600,30.380,["Hilton","Howick","Scottsville"]],"Richards Bay":[-28.780,32.040,["Empangeni","Arboretum"]],"Newcastle":[-27.760,29.930,["Dannhauser","Utrecht"]]},
"Eastern Cape":{"Gqeberha (PE)":[-33.960,25.600,["Summerstrand","Walmer","Kariega (Uitenhage)","Despatch"]],"East London":[-33.030,27.850,["Beacon Bay","Gonubie","Mdantsane"]],"Mthatha":[-31.590,28.780,["Southernwood","Fort Gale"]],"Makhanda":[-33.310,26.530,["CBD","Extension 9"]]},
"Free State":{"Bloemfontein":[-29.090,26.160,["Langenhoven Park","Dan Pienaar","Bloemanda"]],"Welkom":[-27.980,26.740,["Riebeeckstad","Thabong"]],"Bethlehem":[-28.230,28.310,["Clarens","Senekal"]]},
"Limpopo":{"Polokwane":[-23.900,29.450,["Bendor","Fauna Park","Seshego"]],"Tzaneen":[-23.830,30.160,["Aqua Park","Letsitele"]],"Thohoyandou":[-22.980,30.480,["Sibasa","Thulamela"]]},
"Mpumalanga":{"Mbombela (Nelspruit)":[-25.470,30.980,["White River","Hazyview","Barberton"]],"Emalahleni (Witbank)":[-25.870,29.230,["Middelburg","Kriel"]],"Secunda":[-26.520,29.170,["Evander","Trichardt"]]},
"North West":{"Rustenburg":[-25.670,27.240,["Phokeng","Marikana"]],"Potchefstroom":[-26.710,27.100,["Ikageng","Baillie Park"]],"Klerksdorp":[-26.870,26.670,["Stilfontein","Orkney"]],"Mahikeng":[-25.860,25.640,["Mmabatho","Montshioa"]]},
"Northern Cape":{"Kimberley":[-28.740,24.770,["Beaconsfield","Galeshewe"]],"Upington":[-28.450,21.240,["Paballelo","Keidebees"]],"Springbok":[-29.670,17.890,["Okiep","Nababeep"]]}
};

const SUPPLIERS=[
 {id:1,name:"VaalGreen ReadyMix",area:"Germiston",cat:"Ready-mix",product:"25 MPa eco-mix, 30% GGBS, 19mm",unit:"m³",price:1595,eco:4,lead:2,min:4},
 {id:2,name:"JoziBatch Concrete",area:"Kya Sand",cat:"Ready-mix",product:"30 MPa standard, 19mm",unit:"m³",price:1750,eco:2,lead:1,min:3},
 {id:3,name:"EcoPour Gauteng",area:"Midrand",cat:"Ready-mix",product:"35 MPa low-carbon, 50% GGBS",unit:"m³",price:2095,eco:5,lead:3,min:6},
 {id:4,name:"Highveld Binders",area:"Boksburg",cat:"Cement & binders",product:"CEM II A-V 42.5N, 50 kg bag",unit:"bag",price:104,eco:3,lead:1,min:20},
 {id:5,name:"SlagSmart",area:"Vanderbijlpark",cat:"Cement & binders",product:"GGBS, bulk",unit:"t",price:1150,eco:5,lead:2,min:5},
 {id:6,name:"AshCo Supplies",area:"Secunda corridor",cat:"Cement & binders",product:"Fly ash (PFA), bulk",unit:"t",price:580,eco:5,lead:3,min:10},
 {id:7,name:"Crocodile Quarries",area:"Krugersdorp",cat:"Aggregates",product:"19 mm crushed stone",unit:"t",price:445,eco:3,lead:1,min:6},
 {id:8,name:"Magalies Sand Co.",area:"Muldersdrift",cat:"Aggregates",product:"Washed concrete sand",unit:"t",price:340,eco:3,lead:1,min:6},
 {id:9,name:"ReAgg JHB",area:"Roodepoort",cat:"Aggregates",product:"19 mm recycled concrete aggregate",unit:"t",price:295,eco:5,lead:2,min:8},
 {id:10,name:"ChemFlow Admixtures",area:"Centurion",cat:"Admixtures",product:"PCE superplasticizer",unit:"L",price:44,eco:3,lead:2,min:25},
 {id:11,name:"Highveld Steel & Mesh",area:"Germiston",cat:"Steel & rebar",product:"High-yield (Y, 450 MPa) rebar, Y8–Y32, 12 m",unit:"t",price:15500,eco:3,lead:1,min:1},
 {id:12,name:"FormRent SA",area:"Midrand",cat:"Formwork & plant",product:"Shutterply + props, hire",unit:"m²·day",price:9,eco:4,lead:2,min:50},
 {id:13,name:"Highveld Steel & Mesh",area:"Germiston",cat:"Steel & rebar",product:"Mild-steel (R, 250 MPa) round bar, 6–20 mm",unit:"t",price:16500,eco:3,lead:2,min:1},
 {id:14,name:"MeshWorks Gauteng",area:"Alrode",cat:"Steel & rebar",product:"Welded mesh Ref 193 (6 × 2.4 m sheet)",unit:"sheet",price:490,eco:3,lead:1,min:5},
 {id:15,name:"MeshWorks Gauteng",area:"Alrode",cat:"Steel & rebar",product:"Welded mesh Ref 245 (6 × 2.4 m sheet)",unit:"sheet",price:620,eco:3,lead:1,min:5},
 {id:16,name:"MeshWorks Gauteng",area:"Alrode",cat:"Steel & rebar",product:"Welded mesh Ref 311 (6 × 2.4 m sheet)",unit:"sheet",price:780,eco:3,lead:1,min:5},
 {id:17,name:"MeshWorks Gauteng",area:"Alrode",cat:"Steel & rebar",product:"Welded mesh Ref 395 (6 × 2.4 m sheet)",unit:"sheet",price:970,eco:3,lead:1,min:5},
 {id:18,name:"GreenBar EAF Steel",area:"Vereeniging",cat:"Steel & rebar",product:"Y rebar, scrap-based EAF, EPD available",unit:"t",price:16200,eco:5,lead:3,min:2}
];
const MESHSUP={193:14,245:15,311:16,395:17};

const RETAILERS=[
 ["Builders","https://www.builders.co.za/search?q="],
 ["Leroy Merlin","https://www.leroymerlin.co.za/search?q="],
 ["Buco","https://www.buco.co.za/search?q="],
 ["Cashbuild","https://www.cashbuild.co.za/search?q="],
 ["Chamberlains","https://www.chamberlains.co.za/search?q="],
 ["Mica","https://mica.co.za/?s="],
 ["Timbercity","https://timbercity.co.za/?s="],
 ["Build it","https://www.buildit.co.za/?s="],
 ["Pennypinchers","https://www.pennypinchers.co.za/?s="]
];

/* ================= STATE ================= */
let mix={binder:340,fa:0,ggbs:0,wc:0.50,sand:700,stone:1060,admix:0.5};
let schedule=JSON.parse(localStorage.getItem('se3_sched')||'[]');
let cart=JSON.parse(localStorage.getItem('se3_cart')||'{}');
let QL=[];

/* ================= HELPERS ================= */
const R0=n=>'R '+Math.round(n).toLocaleString('en-ZA');
const F=(n,d=1)=>(+n).toFixed(d);
const $=id=>document.getElementById(id);
const V=(id,def=0)=>{const e=$(id);if(!e)return def;const x=parseFloat(e.value);return isNaN(x)?def:x;};
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2800);}
function save(){localStorage.setItem('se3_sched',JSON.stringify(schedule));localStorage.setItem('se3_cart',JSON.stringify(cart));}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);}
const diaOpts=(sel)=>DIAS.map(d=>`<option value="${d}"${d===sel?' selected':''}>${d} mm</option>`).join('');
const gradeOpts=(sel)=>`<option value="Y"${sel==='Y'?' selected':''}>Y — high-yield 450 MPa (SANS 920)</option><option value="R"${sel==='R'?' selected':''}>R — mild steel 250 MPa</option>`;

/* ================= LOCATION ================= */
function initLoc(){
 const p=$('lProv');
 p.innerHTML=Object.keys(ZA).map(k=>`<option>${k}</option>`).join('');
 p.onchange=fillCities; fillCities();
}
function fillCities(){
 const prov=$('lProv').value, c=$('lCity');
 c.innerHTML=Object.keys(ZA[prov]).map(k=>`<option>${k}</option>`).join('');
 c.onchange=fillSubs; fillSubs();
}
function fillSubs(){
 const prov=$('lProv').value, city=$('lCity').value, s=$('lSub');
 s.innerHTML=ZA[prov][city][2].map(k=>`<option>${k}</option>`).join('');
 $('qAddr').value=`${ZA[prov][city][2][0]}, ${city}, ${prov}`;
 loadWeather();
}
function curCity(){return ZA[$('lProv').value][$('lCity').value];}

/* ================= WEATHER ================= */
const WMO={0:["Clear","☀️"],1:["Mainly clear","🌤️"],2:["Partly cloudy","⛅"],3:["Overcast","☁️"],45:["Fog","🌫️"],48:["Rime fog","🌫️"],51:["Light drizzle","🌦️"],53:["Drizzle","🌦️"],55:["Heavy drizzle","🌧️"],61:["Light rain","🌦️"],63:["Rain","🌧️"],65:["Heavy rain","⛈️"],66:["Freezing rain","🌧️"],67:["Freezing rain","🌧️"],71:["Snow","🌨️"],73:["Snow","🌨️"],75:["Snow","🌨️"],77:["Snow grains","🌨️"],80:["Showers","🌦️"],81:["Showers","🌧️"],82:["Violent showers","⛈️"],85:["Snow showers","🌨️"],86:["Snow showers","🌨️"],95:["Thunderstorm","⛈️"],96:["Thunder + hail","⛈️"],99:["Thunder + hail","⛈️"]};
const wmo=c=>WMO[c]||["—","❓"];
async function loadWeather(){
 const [lat,lon]=curCity(), city=$('lCity').value;
 $('wLoc').textContent=city+", "+$('lProv').value;
 try{
  const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&forecast_days=7&timezone=auto`;
  const j=await (await fetch(u)).json(), cur=j.current, d=j.daily, h=j.hourly;
  const [txt,emo]=wmo(cur.weather_code);
  $('wxChip').textContent=`${emo} ${F(cur.temperature_2m,0)}°C · ${txt} · ${city}`;
  $('wNow').innerHTML=
   `<div><b>${emo} ${F(cur.temperature_2m,0)}°C</b><span>${txt} now</span></div>
    <div><b>${F(cur.relative_humidity_2m,0)}%</b><span>humidity</span></div>
    <div><b>${F(cur.precipitation,1)} mm</b><span>rain last hr</span></div>
    <div><b>${F(cur.wind_speed_10m,0)} km/h</b><span>wind (10 m)</span></div>`;
  let adv=[];
  for(let i=0;i<3;i++){
   const pop=d.precipitation_probability_max[i]??0, tmax=d.temperature_2m_max[i], tmin=d.temperature_2m_min[i], w=d.wind_speed_10m_max[i], day=new Date(d.time[i]).toLocaleDateString('en-ZA',{weekday:'short',day:'numeric',month:'short'});
   if(pop>=50||d.weather_code[i]>=61)adv.push(`<div class="err">${day}: rain likely (${pop}%) — avoid pours, cover stored rebar/mesh and protect fresh concrete.</div>`);
   if(tmax>32)adv.push(`<div class="warn">${day}: hot (${F(tmax,0)}°C) — hot-weather concreting: shade, cool water, early pour, continuous curing.</div>`);
   if(tmin<5)adv.push(`<div class="warn">${day}: cold nights (${F(tmin,0)}°C) — protect against frost, extend striking times.</div>`);
   if(w>40)adv.push(`<div class="warn">${day}: wind ${F(w,0)} km/h — review craneage, bar/mesh handling and high formwork bracing.</div>`);
   if(tmax>28&&w>25)adv.push(`<div class="warn">${day}: high evaporation risk — start curing immediately after finishing.</div>`);
  }
  $('wAdv').innerHTML=adv.length?adv.join(''):`<div class="ok">No adverse conditions flagged for the next 3 days — normal good practice applies.</div>`;
  $('w7').innerHTML=d.time.map((t,i)=>{
   const [tt,ee]=wmo(d.weather_code[i]), pop=d.precipitation_probability_max[i]??0;
   const suit=(pop<20&&d.temperature_2m_max[i]<=32&&d.temperature_2m_min[i]>=5)?'🟢 good pour day':(pop>=50?'🔴 avoid pours':'🟡 caution');
   return `<div class="wxd"><b>${ee}</b>${new Date(t).toLocaleDateString('en-ZA',{weekday:'short',day:'numeric'})}<br>${tt}<br>${F(d.temperature_2m_min[i],0)}–${F(d.temperature_2m_max[i],0)}°C<br>Rain ${pop}% · Wind ${F(d.wind_speed_10m_max[i],0)}<br><b>${suit}</b></div>`;
  }).join('');
  let win=null,run=0,start=0;
  for(let i=0;i<24;i++){
   const ok=(h.precipitation_probability[i]??0)<20&&h.temperature_2m[i]>=5&&h.temperature_2m[i]<=32;
   if(ok){if(run===0)start=i;run++;if(run>=6){win=[start,start+run];break;}}else run=0;
  }
  $('wWin').innerHTML=win?
   `<div class="ok">Best pour window in next 24 h: <b>${h.time[win[0]].slice(11,16)} – ${h.time[Math.min(win[1],23)].slice(11,16)}</b> (low rain risk, workable temperatures). Confirm on the day.</div>`:
   `<div class="warn">No clean 6-hour pour window in the next 24 h — plan protection or shift the pour.</div>`;
 }catch(e){
  $('wxChip').textContent='⛅ weather unavailable (offline?)';
  $('wNow').innerHTML=`<div><b>offline</b><span>Open-Meteo unreachable</span></div>`;
 }
}

/* ================= MIX ENGINE ================= */
function mixCalc(m){
 const cem=m.binder*(1-(m.fa+m.ggbs)/100), faKg=m.binder*m.fa/100, ggKg=m.binder*m.ggbs/100;
 const water=m.wc*m.binder, adm=m.admix*m.binder/100;
 const co2=cem*CF.cem+faKg*CF.fa+ggKg*CF.ggbs+m.sand*CF.sand+m.stone*CF.stone+water*CF.water+adm*CF.admix;
 const cost=cem*PR.cem+faKg*PR.fa+ggKg*PR.ggbs+m.sand*PR.sand+m.stone*PR.stone+water*PR.water+adm*PR.admix;
 const ceff=cem+0.3*faKg+0.7*ggKg;
 const f28=Math.max(5,22*(ceff/water-0.5));
 const base=m.binder*CF.cem+m.sand*CF.sand+m.stone*CF.stone+water*CF.water+adm*CF.admix;
 return {cem,faKg,ggKg,water,adm,sand:m.sand,stone:m.stone,co2,cost,f28,saved:Math.max(0,(1-co2/base)*100)};
}
const SLIDERS=[["binder","Total binder (kg/m³)",240,500,1],["fa","Fly ash (% of binder)",0,40,1],["ggbs","GGBS (% of binder)",0,75,1],["wc","Water/binder ratio",0.35,0.65,0.01],["sand","Fine aggregate (kg/m³)",550,850,5],["stone","Coarse aggregate (kg/m³)",950,1150,5],["admix","Superplasticizer (% of binder)",0,1.5,0.05]];
function drawSliders(){
 $('sliders').innerHTML=SLIDERS.map(s=>
  `<label>${s[1]}</label><div class="rng"><input type="range" id="m_${s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${mix[s[0]]}" oninput="mix.${s[0]}=+this.value;calcMix()"><output id="o_${s[0]}"></output></div>`).join('');
}
function calcMix(){
 SLIDERS.forEach(s=>{const el=$('m_'+s[0]);if(el)mix[s[0]]=+el.value;});
 SLIDERS.forEach(s=>$('o_'+s[0]).textContent=mix[s[0]]);
 const r=mixCalc(mix), tgt=+$('mTarget').value||30;
 $('mixKpi').innerHTML=
  `<div><b>${F(r.f28)} MPa</b><span>est. 28-d strength</span></div>
   <div><b>${F(r.co2,0)} kg</b><span>CO₂e per m³ (A1–A3)</span></div>
   <div><b>${F(r.saved)}%</b><span>CO₂e saved vs CEM I</span></div>
   <div><b>${R0(r.cost)}</b><span>materials per m³</span></div>`;
 const base=Math.max(r.co2/(1-r.saved/100||1),r.co2);
 $('mixBars').innerHTML=
  `<div style="font-size:.72rem;color:var(--mut)">Baseline (100% CEM I): ${F(base,0)} kg CO₂e/m³</div><div class="bw"><div class="bar" style="width:100%;background:#9aa7b2"></div></div>
   <div style="font-size:.72rem;color:var(--mut)">This mix: ${F(r.co2,0)} kg CO₂e/m³</div><div class="bw"><div class="bar" style="width:${F(r.co2/base*100,1)}%;background:var(--green)"></div></div>`;
 let msg='';
 if(mix.fa>35)msg+=`<div class="err">Fly ash ${mix.fa}% exceeds the typical 35% practical limit — expect slow early strength.</div>`;
 if(mix.ggbs>70)msg+=`<div class="err">GGBS ${mix.ggbs}% exceeds the typical 70–75% limit — verify with supplier trials.</div>`;
 if(mix.wc>0.6)msg+=`<div class="warn">w/b ${mix.wc} is high — watch durability and bleed.</div>`;
 if(mix.wc<0.4)msg+=`<div class="warn">w/b ${mix.wc} is low — likely needs more admixture for workability.</div>`;
 msg+=r.f28<tgt?`<div class="err">Estimated f₂₈ ${F(r.f28)} MPa is BELOW the ${tgt} MPa target — raise binder, lower w/b, or reduce SCM.</div>`
              :`<div class="warn">Estimated f₂₈ ${F(r.f28)} MPa meets the ${tgt} MPa target. Confirm with trial cubes.</div>`;
 $('mixMsg').innerHTML=msg;
 $('mixTable').innerHTML=
  `<table><thead><tr><th>Constituent</th><th>kg/m³</th><th>CO₂e (kg)</th><th>Cost (R)</th></tr></thead><tbody>
  <tr><td>CEM I cement</td><td>${F(r.cem,0)}</td><td>${F(r.cem*CF.cem)}</td><td>${F(r.cem*PR.cem,0)}</td></tr>
  <tr><td>Fly ash</td><td>${F(r.faKg,0)}</td><td>${F(r.faKg*CF.fa,2)}</td><td>${F(r.faKg*PR.fa,0)}</td></tr>
  <tr><td>GGBS</td><td>${F(r.ggKg,0)}</td><td>${F(r.ggKg*CF.ggbs,1)}</td><td>${F(r.ggKg*PR.ggbs,0)}</td></tr>
  <tr><td>Water</td><td>${F(r.water,0)}</td><td>${F(r.water*CF.water,2)}</td><td>${F(r.water*PR.water,1)}</td></tr>
  <tr><td>Sand</td><td>${F(r.sand,0)}</td><td>${F(r.sand*CF.sand,1)}</td><td>${F(r.sand*PR.sand,0)}</td></tr>
  <tr><td>Stone</td><td>${F(r.stone,0)}</td><td>${F(r.stone*CF.stone,1)}</td><td>${F(r.stone*PR.stone,0)}</td></tr>
  <tr><td>Admixture</td><td>${F(r.adm,1)}</td><td>${F(r.adm*CF.admix,1)}</td><td>${F(r.adm*PR.admix,0)}</td></tr></tbody></table>`;
}
function useMix(){switchTab('est');drawMixOptions();$('eMix').value='__custom';toast('Current EcoMix loaded into the Estimator');}

/* ================= REBAR UI ================= */
function drawDims(){
 const tk=$('eType').value, t=ETYPES[tk];
 let h=t.d.map((d,i)=>d==="—"?'':`<label>${d}</label><input id="eD${i}" type="number" min="0" step="0.05" value="${i===0?1:0.3}">`).join('');
 if(tk==='slab')h+=`<div class="chk"><input type="checkbox" id="eElev"><span>Elevated slab — include soffit formwork</span></div>`;
 $('dims').innerHTML=h;
 drawRb();
}
function drawRb(){
 const tk=$('eType').value, on=$('rbOn').checked;
 $('rbWrap').style.display=on?'block':'none';
 if(!on)return;
 let m=$('rbMethod').value;
 if(tk==='custom'&&m==='layout'){$('rbMethod').value='ratio';m='ratio';}
 if((tk==='beam'||tk==='column')&&m==='mesh'){$('rbMethod').value='layout';m='layout';toast('Mesh not applicable to beams/columns — switched to bar layout');}
 const g=(id,lab,inner)=>`<div><label>${lab}</label>${inner}</div>`;
 let h='';
 if(m==='ratio'){
  h=`<div class="grid g2">${g('rbRatio','Rebar ratio (kg/m³)',`<input id="rbRatio" type="number" value="${ETYPES[tk].rb}" min="0" step="5">`)}${g('rbGradeR','Grade',`<select id="rbGrade">${gradeOpts('Y')}</select>`)}</div>
  <div class="warn">Typical starting ratios only (slab 85, beam 175, column 220 kg/m³…). Use Bar layout once you have design details.</div>`;
 }else if(m==='mesh'){
  const opts=Object.keys(MESH).map(r=>`<option value="${r}"${r==245?' selected':''}>Ref ${r} — ${(r/100).toFixed(2)} kg/m²${MESH[r][0]?' ('+MESH[r][0]+' mm wire)':''}</option>`).join('');
  h=`<div class="grid g2">${g('x','Mesh reference',`<select id="mRef">${opts}</select>`)}${g('x','Layers (faces) of mesh',`<select id="mLayers"><option>1</option><option>2</option></select>`)}</div>
  <div class="warn">Sheet 6 m × 2.4 m = 14.4 m². Mass/m² = Ref ÷ 100. Slab/footing area = L×W; wall area = L×H per face.</div>`;
 }else{
  if(tk==='slab'||tk==='footing'){
   h=`<div class="grid g2">${g('x','Bar grade',`<select id="rbGrade">${gradeOpts('Y')}</select>`)}${g('x','Bar diameter',`<select id="lD">${diaOpts(tk==='slab'?10:12)}</select>`)}
   ${g('x','Spacing (mm c/c, both ways)',`<input id="lS" type="number" value="200" min="50" step="25">`)}${g('x','Layers (1 = bottom, 2 = top+bottom)',`<select id="lL"><option>1</option><option ${tk==='slab'?'selected':''}>2</option></select>`)}</div>`;
  }else if(tk==='wall'){
   h=`<div class="grid g2">${g('x','Bar grade',`<select id="rbGrade">${gradeOpts('Y')}</select>`)}${g('x','Bar diameter',`<select id="lD">${diaOpts(10)}</select>`)}
   ${g('x','Spacing (mm c/c, vert & horiz)',`<input id="lS" type="number" value="200" min="50" step="25">`)}${g('x','Faces reinforced',`<select id="lL"><option>1</option><option selected>2</option></select>`)}</div>`;
  }else if(tk==='beam'){
   h=`<div class="grid g2">${g('x','Bar grade (main bars)',`<select id="rbGrade">${gradeOpts('Y')}</select>`)}${g('x','Link grade',`<select id="lkGrade">${gradeOpts('R')}</select>`)}
   ${g('x','Bottom bars — number',`<input id="bN" type="number" value="4" min="2" step="1">`)}${g('x','Bottom bars — dia',`<select id="bD">${diaOpts(16)}</select>`)}
   ${g('x','Top bars — number',`<input id="tN" type="number" value="2" min="0" step="1">`)}${g('x','Top bars — dia',`<select id="tD">${diaOpts(12)}</select>`)}
   ${g('x','Link dia',`<select id="kD">${diaOpts(8)}</select>`)}${g('x','Link spacing (mm)',`<input id="kS" type="number" value="200" min="50" step="25">`)}</div>`;
  }else if(tk==='column'){
   h=`<div class="grid g2">${g('x','Bar grade (main bars)',`<select id="rbGrade">${gradeOpts('Y')}</select>`)}${g('x','Link grade',`<select id="lkGrade">${gradeOpts('R')}</select>`)}
   ${g('x','Main bars — number',`<input id="bN" type="number" value="4" min="4" step="2">`)}${g('x','Main bars — dia',`<select id="bD">${diaOpts(16)}</select>`)}
   ${g('x','Link dia',`<select id="kD">${diaOpts(8)}</select>`)}${g('x','Link spacing (mm)',`<input id="kS" type="number" value="200" min="50" step="25">`)}</div>`;
  }
  h+=`<div class="warn">Bar masses use 0.00617·d² kg/m. Laps/starter bars use the lap factor below; stock-length offcuts are included in the ordered mass.</div>`;
 }
 $('rbFields').innerHTML=h;
}

/* ================= REBAR ENGINE ================= */
function priceKg(grade,dia){return (grade==='Y'?V('pY',15.5):V('pR',16.5))+(dia>0&&dia<=10?V('pPrem',1):0);}

function barGroup(groups,mark,desc,shape,grade,dia,nBars,cutLen,stock,lapM){
 if(nBars<=0||cutLen<=0)return;
 let eff=cutLen, stockBars;
 if(cutLen<=stock){const per=Math.floor(stock/cutLen);stockBars=Math.ceil(nBars/per);}
 else{const nLaps=Math.ceil(cutLen/stock)-1;eff=cutLen+nLaps*lapM;stockBars=nBars*Math.ceil(eff/stock);}
 const net=nBars*eff*kgm(dia), order=stockBars*stock*kgm(dia);
 groups.push({mark,desc,shape,grade,dia,n:nBars,len:+eff.toFixed(3),netKg:net,orderKg:Math.max(order,net),stockBars});
}

function rebarCalc(tk,a,b,c,qty,vol){
 const out={method:'none',groups:[],byKey:{},kgNet:0,kgOrder:0,cost:0,meshSheets:0};
 if(!$('rbOn').checked)return out;
 let m=$('rbMethod').value;
 if(tk==='custom'&&m!=='ratio')m='ratio';
 out.method=m;
 const stock=V('rbStock',12), cv=V('rbCover',40)/1000, lapF=V('rbLapF',40);
 const add=(key,o)=>{const e=out.byKey[key]=out.byKey[key]||{label:key,grade:o.grade,dia:o.dia,kgNet:0,kgOrder:0,stockBars:0,cost:0,unit:'t',sheets:0};
  e.kgNet+=o.kgNet;e.kgOrder+=o.kgOrder;e.stockBars+=o.stockBars||0;e.cost+=o.cost;e.sheets+=o.sheets||0;if(o.unit)e.unit=o.unit;};

 if(m==='ratio'){
  const kg=V('rbRatio',100)*vol, gr=$('rbGrade')?$('rbGrade').value:'Y';
  out.groups.push({mark:'—',desc:`Ratio ${F(V('rbRatio',100),0)} kg/m³`,shape:'—',grade:gr,dia:0,n:0,len:0,netKg:kg,orderKg:kg,stockBars:0});
  add(`${gr} bars (ratio)`,{grade:gr,dia:0,kgNet:kg,kgOrder:kg,cost:kg*priceKg(gr,0)});
 }else if(m==='mesh'){
  const ref=+$('mRef').value, layers=+$('mLayers').value;
  let area=0;
  if(tk==='wall')area=a*b*qty*layers; else if(tk==='slab'||tk==='footing')area=a*b*qty*layers;
  if(area<=0){toast('Mesh needs slab / footing / wall dimensions');return out;}
  const sheets=Math.ceil(area*(1+V('rbMeshAllow',10)/100)/SHEET_M2), kg=sheets*SHEET_M2*ref/100;
  out.meshSheets=sheets;out.meshRef=ref;
  out.groups.push({mark:'M1',desc:`Mesh Ref ${ref}, ${layers} layer(s), net area ${F(area,1)} m²`,shape:'sheet',grade:'Mesh',dia:MESH[ref][0]||0,n:sheets,len:6,netKg:area*ref/100*1,orderKg:kg,stockBars:sheets});
  add(`Mesh Ref ${ref}`,{grade:'Mesh',dia:MESH[ref][0]||0,kgNet:area*ref/100,kgOrder:kg,stockBars:sheets,sheets,cost:kg*V('pMesh',17),unit:'sheet'});
 }else{
  const G=out.groups, gr=$('rbGrade')?$('rbGrade').value:'Y';
  const put=(mark,desc,shape,grade,dia,n,len)=>{
   const lapM=lapF*dia/1000, before=G.length;
   barGroup(G,mark,desc,shape,grade,dia,n*qty,len,stock,lapM);
   if(G.length>before){const g=G[G.length-1];g.cost=g.orderKg*priceKg(grade,dia);
    add(`${grade}${dia}`,{grade,dia,kgNet:g.netKg,kgOrder:g.orderKg,stockBars:g.stockBars,cost:g.cost});}
  };
  if(tk==='slab'||tk==='footing'){
   const d=+$('lD').value, s=V('lS',200)/1000, L=+$('lL').value;
   const n1=Math.ceil((b-2*cv)/s)+1, n2=Math.ceil((a-2*cv)/s)+1;
   put('B1','Bars parallel to length','straight',gr,d,n1*L,a-2*cv);
   put('B2','Bars parallel to width','straight',gr,d,n2*L,b-2*cv);
  }else if(tk==='wall'){
   const d=+$('lD').value, s=V('lS',200)/1000, F2=+$('lL').value;
   const nv=Math.ceil((a-2*cv)/s)+1, nh=Math.ceil((b-cv)/s)+1;
   put('V1','Vertical bars (incl. starter lap)','straight',gr,d,nv*F2,b+lapF*d/1000);
   put('H1','Horizontal bars','straight',gr,d,nh*F2,a-2*cv);
  }else if(tk==='beam'){
   const bd=+$('bD').value,td=+$('tD').value,kd=+$('kD').value,ks=V('kS',200)/1000, lk=$('lkGrade').value;
   put('B1','Bottom bars','straight',gr,bd,+V('bN',4),a-2*cv);
   put('T1','Top bars','straight',gr,td,+V('tN',2),a-2*cv);
   const hook=Math.max(10*kd/1000,0.075), linkLen=2*((b-2*cv)+(c-2*cv))+2*hook;
   put('L1','Links (rectangular)','link',lk,kd,Math.ceil((a-2*cv)/ks)+1,linkLen);
  }else if(tk==='column'){
   const bd=+$('bD').value,kd=+$('kD').value,ks=V('kS',200)/1000, lk=$('lkGrade').value;
   put('C1','Main bars (incl. starter lap)','straight',gr,bd,+V('bN',4),a+lapF*bd/1000);
   const hook=Math.max(10*kd/1000,0.075), linkLen=2*((b-2*cv)+(c-2*cv))+2*hook;
   put('L1','Links (rectangular)','link',lk,kd,Math.ceil((a-2*cv)/ks)+1,linkLen);
  }
 }
 Object.values(out.byKey).forEach(e=>{out.kgNet+=e.kgNet;out.kgOrder+=e.kgOrder;out.cost+=e.cost;});
 return out;
}

/* ================= TAB 1 ACTIONS ================= */
function drawMixOptions(){
 $('eMix').innerHTML=Object.keys(PRESETS).map(k=>`<option>${k}</option>`).join('')+`<option value="__custom">Custom EcoMix (from Tab 2)</option>`;
}
function getSelectedMix(){
 const k=$('eMix').value;
 return k==='__custom'?{name:'Custom EcoMix',m:mix}:{name:k,m:PRESETS[k]};
}
function addItem(){
 const tk=$('eType').value,t=ETYPES[tk];
 const a=V('eD0'), b=$('eD1')?V('eD1'):0, c=$('eD2')?V('eD2'):0;
 const qty=Math.max(1,V('eQty',1)), waste=Math.max(0,V('eWaste',5))/100, km=Math.max(0,V('eKm',0));
 const vol=t.v(a,b,c)*qty*(1+waste);
 if(!(vol>0)){toast('Enter valid dimensions — volume is zero');return;}
 const {name,m}=getSelectedMix(), r=mixCalc(m);
 const rb=rebarCalc(tk,a,b,c,qty,vol);
 const fwOn=$('fwOn').checked, fwRate=V('eFw',250);
 const elev=$('eElev')?$('eElev').checked:false;
 const fwA=fwOn?t.fw(a,b,c,elev)*qty:0;
 const route=ROUTES[$('rbRoute').value][1];
 const mats={cem:r.cem*vol,fa:r.faKg*vol,ggbs:r.ggKg*vol,sand:r.sand*vol,stone:r.stone*vol,water:r.water*vol,adm:r.adm*vol};
 const conc=r.cost*vol, fwCost=fwA*fwRate;
 const co2c=r.co2*vol+TR*2*km*vol, co2s=rb.kgOrder*route;
 schedule.push({desc:`${t.n} ×${qty}`,mix:name,vol:+vol.toFixed(3),steelKg:+rb.kgOrder.toFixed(0),fwA:+fwA.toFixed(1),fwRate,conc,steelCost:rb.cost,fwCost,cost:conc+rb.cost+fwCost,co2:co2c+co2s,co2s,mats,km,rb});
 save();drawSched();showLast(schedule[schedule.length-1]);
}
function showLast(it){
 const rb=it.rb;
 $('estOut').innerHTML=
  `<div><b>${F(it.vol,2)} m³</b><span>concrete (incl. waste)</span></div>
   <div><b>${F(rb.kgNet,0)} kg</b><span>steel net (${F(rb.kgNet/it.vol,0)} kg/m³)</span></div>
   <div><b>${F(rb.kgOrder,0)} kg</b><span>steel to order${rb.kgNet>0?' (+'+F((rb.kgOrder/rb.kgNet-1)*100,0)+'%)':''}</span></div>
   <div><b>${F(it.fwA,1)} m²</b><span>formwork contact</span></div>
   <div><b>${R0(it.cost)}</b><span>materials total</span></div>
   <div><b>${F(it.co2,0)} kg</b><span>CO₂e (steel ${F(it.co2s,0)})</span></div>`;
 $('estMat').innerHTML=
  `<table><thead><tr><th>Material</th><th>Quantity</th></tr></thead><tbody>
   <tr><td>CEM I cement</td><td>${F(it.mats.cem,0)} kg (${Math.ceil(it.mats.cem/50)} bags)</td></tr>
   ${it.mats.fa>1?`<tr><td>Fly ash</td><td>${F(it.mats.fa,0)} kg</td></tr>`:''}
   ${it.mats.ggbs>1?`<tr><td>GGBS</td><td>${F(it.mats.ggbs,0)} kg</td></tr>`:''}
   <tr><td>Sand / stone</td><td>${F(it.mats.sand/1000,2)} t / ${F(it.mats.stone/1000,2)} t</td></tr>
   <tr><td>Formwork</td><td>${F(it.fwA,1)} m²</td></tr></tbody></table>`;
 $('bbsOut').innerHTML=rb.groups.length?
  `<table><thead><tr><th>Mark</th><th>Description</th><th>Size</th><th>No.</th><th>Cut (m)</th><th>Net kg</th><th>Stock</th></tr></thead><tbody>`+
  rb.groups.map(g=>`<tr><td>${g.mark}</td><td>${g.desc}</td><td>${g.grade==='Mesh'?'Mesh':(g.dia?g.grade+g.dia:g.grade)}</td><td>${g.n||'—'}</td><td>${g.len?F(g.len,2):'—'}</td><td>${F(g.netKg,1)}</td><td>${g.stockBars||'—'}</td></tr>`).join('')+`</tbody></table>`
  :`<span class="tag">reinforcement not included</span>`;
 $('rbNote').innerHTML=`Steel carbon uses the selected route factor (${ROUTES[$('rbRoute').value][0]} kgCO₂e/kg) applied to ordered mass. Stock lengths are ${V('rbStock',12)} m; offcut waste is shown as the gap between net and ordered kg.`;
}
function aggregateRb(){
 const A={};
 schedule.forEach(s=>{if(!s.rb)return;Object.entries(s.rb.byKey).forEach(([k,e])=>{const x=A[k]=A[k]||{kgNet:0,kgOrder:0,stockBars:0,cost:0,unit:e.unit};x.kgNet+=e.kgNet;x.kgOrder+=e.kgOrder;x.stockBars+=e.stockBars;x.cost+=e.cost;});});
 return A;
}
function drawSched(){
 $('sched').querySelector('tbody').innerHTML=schedule.map((s,i)=>
  `<tr><td>${s.desc}</td><td>${s.mix}</td><td>${F(s.vol,2)}</td><td>${F(s.steelKg||0,0)}</td><td>${F(s.fwA||0,1)}</td><td>${Math.round(s.cost).toLocaleString()}</td><td>${F(s.co2,0)}</td>
   <td><button class="btn small ghost" onclick="schedule.splice(${i},1);save();drawSched()">✕</button></td></tr>`).join('');
 const T=schedule.reduce((x,s)=>({v:x.v+s.vol,st:x.st+(s.steelKg||0),fw:x.fw+(s.fwA||0),c:x.c+s.cost,g:x.g+s.co2}),{v:0,st:0,fw:0,c:0,g:0});
 $('sched').querySelector('tfoot').innerHTML=schedule.length?
  `<tr style="font-weight:700"><td>TOTAL</td><td></td><td>${F(T.v,2)}</td><td>${F(T.st,0)}</td><td>${F(T.fw,1)}</td><td>${Math.round(T.c).toLocaleString()}</td><td>${F(T.g,0)}</td><td></td></tr>`:'';
 const A=aggregateRb(), keys=Object.keys(A).sort();
 $('rbSum').querySelector('tbody').innerHTML=keys.map(k=>`<tr><td>${k}</td><td>${F(A[k].kgNet,0)}</td><td>${F(A[k].kgOrder,0)}</td><td>${A[k].stockBars||'—'}${A[k].unit==='sheet'?' sheets':''}</td><td>${Math.round(A[k].cost).toLocaleString()}</td></tr>`).join('');
 const tn=keys.reduce((x,k)=>x+A[k].kgNet,0),to=keys.reduce((x,k)=>x+A[k].kgOrder,0),tc=keys.reduce((x,k)=>x+A[k].cost,0);
 $('rbSum').querySelector('tfoot').innerHTML=keys.length?`<tr style="font-weight:700"><td>TOTAL</td><td>${F(tn,0)}</td><td>${F(to,0)} (${F(to/1000,2)} t)</td><td></td><td>${Math.round(tc).toLocaleString()}</td></tr>`:'';
}
function csvSchedule(){
 if(!schedule.length){toast('Schedule is empty');return;}
 let csv='Item,Mix,Volume_m3,Rebar_net_kg,Rebar_ordered_kg,Formwork_m2,Cost_ZAR,CO2e_kg\n';
 schedule.forEach(s=>csv+=`"${s.desc}","${s.mix}",${s.vol},${F(s.rb?s.rb.kgNet:0,0)},${s.steelKg||0},${s.fwA||0},${Math.round(s.cost)},${F(s.co2,0)}\n`);
 dl(new Blob([csv],{type:'text/csv'}),'eco_estimate_schedule.csv');
}
function csvBBS(){
 if(!schedule.length){toast('Schedule is empty');return;}
 let csv='Element,Mark,Description,Shape,Grade,Dia_mm,No_bars,Cut_length_m,Net_kg,Ordered_kg,Stock_bars\n';
 schedule.forEach(s=>(s.rb?s.rb.groups:[]).forEach(g=>csv+=`"${s.desc}",${g.mark},"${g.desc}",${g.shape},${g.grade},${g.dia},${g.n},${g.len},${F(g.netKg,1)},${F(g.orderKg,1)},${g.stockBars}\n`));
 dl(new Blob([csv],{type:'text/csv'}),'bar_bending_schedule.csv');
}

/* ================= CART PUSH ================= */
function pushToCart(){
 if(!schedule.length){toast('Nothing in the schedule yet');return;}
 const T=schedule.reduce((x,s)=>({vol:x.vol+s.vol,cem:x.cem+s.mats.cem,fa:x.fa+s.mats.fa,ggbs:x.ggbs+s.mats.ggbs,sand:x.sand+s.mats.sand,stone:x.stone+s.mats.stone}),{vol:0,cem:0,fa:0,ggbs:0,sand:0,stone:0});
 const pick=(cat)=>SUPPLIERS.filter(s=>s.cat===cat).sort((a,b)=>b.eco-a.eco||a.price-b.price)[0];
 const add=(sup,qty)=>{if(sup&&qty>0)cart[sup.id]=Math.max(sup.min,Math.ceil(((cart[sup.id]||0)+qty)*10)/10);};
 add(SUPPLIERS.find(s=>s.id===3),Math.ceil(T.vol*2)/2);
 add(pick('Cement & binders'),Math.ceil(T.cem/50));
 if(T.ggbs>10)add(SUPPLIERS.find(s=>s.id===5),T.ggbs/1000);
 if(T.fa>10)add(SUPPLIERS.find(s=>s.id===6),T.fa/1000);
 add(pick('Aggregates'),T.stone/1000);
 add(SUPPLIERS.find(s=>s.id===8),T.sand/1000);
 const A=aggregateRb(), pref=$('rbRoute').value.startsWith('eaf');
 let yKg=0,rKg=0;
 Object.keys(A).forEach(k=>{
  if(k.startsWith('Mesh Ref ')){const ref=+k.slice(9);const sid=MESHSUP[ref];if(sid)add(SUPPLIERS.find(s=>s.id===sid),A[k].stockBars);else toast('No marketplace listing for '+k+' — add manually');}
  else if(k.startsWith('R'))rKg+=A[k].kgOrder; else yKg+=A[k].kgOrder;
 });
 add(SUPPLIERS.find(s=>s.id===(pref?18:11)),yKg/1000);
 add(SUPPLIERS.find(s=>s.id===13),rKg/1000);
 save();drawCart();toast('Quantities pushed to cart');
}

/* ================= LIVE PRICES ================= */
async function getLivePrice(s){
 const ep=$('apiUrl').value.trim(), key=$('apiKey').value.trim();
 if(ep){try{const r=await fetch(ep+(ep.includes('?')?'&':'?')+'sku='+s.id,{headers:key?{Authorization:'Bearer '+key}:{}});const j=await r.json();if(j&&j.price)return +j.price;}catch(e){return null;}}
 if($('apiSim').checked)return +(s.price*(0.96+Math.random()*0.08)).toFixed(0);
 return null;
}
async function refreshLive(){
 $('apiMsg').textContent='fetching…';
 let n=0;
 for(const s of SUPPLIERS){const p=await getLivePrice(s);if(p!=null){s.live=p;n++;}}
 $('apiMsg').textContent=n?`${n} prices updated ${new Date().toLocaleTimeString('en-ZA')}${$('apiSim').checked?' (SIMULATED)':''}`:'no live source — set endpoint or SIMULATION mode';
 drawListings();
}
function compare(q){
 $('cmpBox').innerHTML=`<span class="tag">Compare "${q}" on:</span><br>`+
  RETAILERS.map(r=>`<a href="${r[1]}${encodeURIComponent(q)}" target="_blank" rel="noopener">${r[0]} ↗</a>`).join('');
}

/* ================= TAB 3 ================= */
function drawListings(){
 const cat=$('fCat').value,eco=+$('fEco').value,q=$('fQ').value.toLowerCase(),so=$('fSort').value;
 let L=SUPPLIERS.filter(s=>(!cat||s.cat===cat)&&s.eco>=eco&&(!q||(s.name+s.product+s.area).toLowerCase().includes(q)));
 L.sort((a,b)=>so==='price'?(a.live||a.price)-(b.live||b.price):so==='eco'?b.eco-a.eco:a.lead-b.lead);
 $('listings').querySelector('tbody').innerHTML=L.map(s=>
  `<tr><td>${s.name}</td><td>${s.product}</td><td>${s.area}</td><td>${s.unit}</td>
   <td>${(s.live||s.price).toLocaleString()} ${s.live?'<span class="live">LIVE'+($('apiSim').checked?'·SIM':'')+'</span>':''}</td>
   <td><span class="pill e${s.eco}">${'★'.repeat(s.eco)}</span></td><td>${s.lead}</td>
   <td><input type="number" id="q${s.id}" value="${s.min}" min="${s.min}" step="1" style="width:70px"></td>
   <td><button class="btn small" onclick="cart[${s.id}]=+$('q${s.id}').value;save();drawCart();toast('Added to cart')">Add</button></td>
   <td><button class="btn small ghost" onclick="compare('${s.product.replace(/'/g,'')}')">↗</button></td></tr>`).join('');
}
function drawCart(){
 const rows=Object.keys(cart).map(id=>{const s=SUPPLIERS.find(x=>x.id==id);return s?{s,qty:cart[id]}:null}).filter(Boolean);
 $('cart').querySelector('tbody').innerHTML=rows.map(({s,qty})=>
  `<tr><td>${s.name}</td><td>${s.product}</td><td>${qty}</td><td>${s.unit}</td><td>${Math.round(qty*(s.live||s.price)).toLocaleString()}</td>
   <td><button class="btn small ghost" onclick="delete cart[${s.id}];save();drawCart()">✕</button></td></tr>`).join('');
 const tot=rows.reduce((x,{s,qty})=>x+qty*(s.live||s.price),0);
 $('cart').querySelector('tfoot').innerHTML=rows.length?`<tr style="font-weight:700"><td colspan="4">TOTAL (excl. VAT & delivery)</td><td>${Math.round(tot).toLocaleString()}</td><td></td></tr>`:'';
 $('cartCount').textContent=rows.length?`(${rows.length})`:'';
}
function clearCart(){cart={};save();drawCart();}
function makeRFQ(){
 const rows=Object.keys(cart).map(id=>{const s=SUPPLIERS.find(x=>x.id==id);return s?{s,qty:cart[id]}:null}).filter(Boolean);
 if(!rows.length){toast('Cart is empty');return;}
 let txt=`REQUEST FOR QUOTATION — construction materials\nDate: ${new Date().toISOString().slice(0,10)}\nSite: ${$('qAddr').value}\nGenerated by SiteEco Suite ZA (demo)\n${'='.repeat(64)}\nPlease quote supply & delivery. Prices excl. VAT; state delivery charge, lead time and EPD / embodied-carbon data. Rebar: SANS 920; mesh: SANS 1024 — please supply mill/test certificates.\n\n`;
 const bySup={};rows.forEach(r=>{(bySup[r.s.name]=bySup[r.s.name]||[]).push(r);});
 for(const n in bySup){txt+=`SUPPLIER: ${n} (${bySup[n][0].s.area})\n`;bySup[n].forEach(({s,qty})=>txt+=`  - ${s.product}: ${qty} ${s.unit}  [budget R${Math.round(qty*(s.live||s.price)).toLocaleString()}]\n`);txt+='\n';}
 $('rfqTxt').value=txt;
 $('rfqDlg').showModal();
}
function dlRFQ(){dl(new Blob([$('rfqTxt').value],{type:'text/plain'}),'RFQ_draft.txt');}

/* ================= TAB 4 QUOTATION ================= */
function buildQuote(){
 QL=[];
 schedule.forEach(s=>{
  QL.push({d:`${s.desc} — ${s.mix} concrete (supply & place)`,u:'m³',q:+s.vol,r:Math.round(s.conc/s.vol)});
  if(s.rb)Object.values(s.rb.byKey).forEach(e=>{
   if(e.unit==='sheet')QL.push({d:`${s.desc} — ${e.label} welded mesh (supply & fix)`,u:'sheet',q:e.sheets,r:Math.round(e.cost/e.sheets)});
   else if(e.kgOrder>0)QL.push({d:`${s.desc} — ${e.label} reinforcement (supply, cut, bend, fix)`,u:'t',q:+(e.kgOrder/1000).toFixed(3),r:Math.round(e.cost/(e.kgOrder/1000))});
  });
  if(s.fwA>0)QL.push({d:`${s.desc} — formwork (supply, erect, strike)`,u:'m²',q:+s.fwA,r:s.fwRate||250});
 });
 const inEst=schedule.length>0;
 Object.keys(cart).forEach(id=>{const s=SUPPLIERS.find(x=>x.id==id);if(s&&!inEst)QL.push({d:`${s.product} — ${s.name} (${s.area})`,u:s.unit,q:cart[id],r:s.live||s.price});});
 if(inEst&&Object.keys(cart).length)toast('Quotation built from estimate (cart items omitted to avoid double-counting)');
 drawQuote();
}
function addManualLine(){
 const d=$('mlD').value.trim();if(!d){toast('Enter a description');return;}
 QL.push({d,u:$('mlU').value||'sum',q:V('mlQ',1),r:V('mlR',0)});
 drawQuote();
}
function totals(){
 const sub=QL.reduce((x,l)=>x+l.q*l.r,0);
 const mk=sub*V('qMark',0)/100;
 const ct=(sub+mk)*V('qCont',0)/100;
 const vt=$('qVat').checked?(sub+mk+ct)*VAT:0;
 return {sub,mk,ct,vt,tot:sub+mk+ct+vt};
}
function drawQuote(){
 $('qt').querySelector('tbody').innerHTML=QL.map((l,i)=>
  `<tr class="qrow"><td><input class="d" value="${l.d.replace(/"/g,'&quot;')}" onchange="QL[${i}].d=this.value"></td>
   <td><input type="number" value="${l.q}" step="any" onchange="QL[${i}].q=+this.value;drawQuote()"></td>
   <td>${l.u}</td>
   <td><input type="number" value="${l.r}" step="any" onchange="QL[${i}].r=+this.value;drawQuote()"></td>
   <td>${Math.round(l.q*l.r).toLocaleString()}</td>
   <td><button class="btn small ghost" onclick="QL.splice(${i},1);drawQuote()">✕</button></td></tr>`).join('');
 const t=totals();
 $('qt').querySelector('tfoot').innerHTML=
  `<tr><td colspan="4">Subtotal</td><td>${Math.round(t.sub).toLocaleString()}</td><td></td></tr>
   <tr><td colspan="4">Markup / margin</td><td>${Math.round(t.mk).toLocaleString()}</td><td></td></tr>
   <tr><td colspan="4">Contingency</td><td>${Math.round(t.ct).toLocaleString()}</td><td></td></tr>
   <tr><td colspan="4">VAT (15%)</td><td>${Math.round(t.vt).toLocaleString()}</td><td></td></tr>
   <tr style="font-weight:700"><td colspan="4">TOTAL</td><td>${Math.round(t.tot).toLocaleString()}</td><td></td></tr>`;
}
function quoteHTML(){
 const t=totals(), g=id=>$(id).value;
 const rows=QL.map(l=>`<tr><td>${l.d}</td><td>${l.q}</td><td>${l.u}</td><td>${l.r.toLocaleString()}</td><td>${Math.round(l.q*l.r).toLocaleString()}</td></tr>`).join('');
 return `<h2 style="margin:0">QUOTATION</h2>
 <p><b>Date:</b> ${new Date().toISOString().slice(0,10)} &nbsp; <b>Validity:</b> 30 days<br>
 <b>Client:</b> ${g('qClient')} ${g('qCompany')?'('+g('qCompany')+')':''}<br>
 <b>Project:</b> ${g('qProj')}<br><b>Site:</b> ${g('qAddr')}</p>
 <table><thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Rate (R)</th><th>Amount (R)</th></tr></thead>
 <tbody>${rows}</tbody>
 <tfoot>
 <tr><td colspan="4">Subtotal</td><td>${Math.round(t.sub).toLocaleString()}</td></tr>
 <tr><td colspan="4">Markup (${g('qMark')}%)</td><td>${Math.round(t.mk).toLocaleString()}</td></tr>
 <tr><td colspan="4">Contingency (${g('qCont')}%)</td><td>${Math.round(t.ct).toLocaleString()}</td></tr>
 <tr><td colspan="4">VAT (15%)</td><td>${Math.round(t.vt).toLocaleString()}</td></tr>
 <tr><td colspan="4"><b>TOTAL (incl. VAT)</b></td><td><b>${Math.round(t.tot).toLocaleString()}</b></td></tr></tfoot></table>
 <p style="margin-top:14px;font-size:11px">Generated with SiteEco Suite ZA (demo). Reinforcement to SANS 920 (bars) / SANS 1024 (mesh); quantities include lap and stock-length allowances. Supplier prices indicative until confirmed by RFQ. E&amp;OE.</p>`;
}
function exportXls(){
 if(!QL.length){toast('Build the quotation first');return;}
 dl(new Blob([`<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>${quoteHTML()}</body></html>`],{type:'application/vnd.ms-excel'}),'quotation.xls');
}
function printQuote(){
 if(!QL.length){toast('Build the quotation first');return;}
 $('qprint').innerHTML=quoteHTML();
 window.print();
}

/* ================= NAV & INIT ================= */
function switchTab(id){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===id));document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.id===id));}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>switchTab(b.dataset.t));
$('lSub').onchange=()=>{$('qAddr').value=`${$('lSub').value}, ${$('lCity').value}, ${$('lProv').value}`;};
$('eType').innerHTML=Object.keys(ETYPES).map(k=>`<option value="${k}">${ETYPES[k].n}</option>`).join('');
$('rbRoute').innerHTML=Object.keys(ROUTES).map(k=>`<option value="${k}"${k==='global'?' selected':''}>${ROUTES[k][0]}</option>`).join('');
initLoc();drawDims();drawMixOptions();drawSliders();calcMix();drawSched();drawListings();drawCart();