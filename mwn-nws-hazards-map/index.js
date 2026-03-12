const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3354;
let cache=null,lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
async function poll(){try{
const url='https://api.weather.gov/alerts/active?area=MD,DC,VA,DE,PA,WV';
const r=await fetch(url,{headers:H,cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const features=d.features||[];
const byType={};features.forEach(f=>{const ev=f.properties.event;byType[ev]=(byType[ev]||0)+1;});
cache={total:features.length,byType,alerts:features.slice(0,50).map(f=>({event:f.properties.event,severity:f.properties.severity,headline:f.properties.headline,area:f.properties.areaDesc?.substring(0,200),onset:f.properties.onset,expires:f.properties.expires})),
_mwn_label:'Mid-Atlantic Active Hazards'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,60000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nws-hazards-map',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-hazards-map on '+P));
