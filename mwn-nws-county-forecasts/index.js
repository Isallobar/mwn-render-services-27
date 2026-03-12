const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3359;
let cache={},lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
const ZONES=['MDZ004','MDZ005','MDZ006','MDZ007','MDZ008','MDZ011','MDZ012','MDZ013','MDZ014','MDZ015','MDZ016','MDZ017','MDZ018','MDZ019','MDZ020','MDZ021','MDZ022','MDZ023','MDZ024','MDZ025'];
async function poll(){try{for(const z of ZONES){try{
const url=`https://api.weather.gov/zones/forecast/${z}/forecast`;
const r=await fetch(url,{headers:H,cache:'no-store'});if(r.ok){const d=await r.json();cache[z]={zone:z,periods:d.properties?.periods?.slice(0,4)};}}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache));a.get('/:zone',(q,r)=>{cache[q.params.zone]?r.json(cache[q.params.zone]):r.status(404).json({available:Object.keys(cache)});});
a.get('/status',(q,r)=>r.json({service:'mwn-nws-county-forecasts',lastFetch:lf,fetchCount:fc,errorCount:ec,zones:Object.keys(cache).length}));
a.listen(P,()=>console.log('mwn-nws-county-forecasts on '+P));
