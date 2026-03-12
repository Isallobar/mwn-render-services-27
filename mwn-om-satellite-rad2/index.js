const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3344;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&hourly=shortwave_radiation,direct_radiation,diffuse_radiation,direct_normal_irradiance&daily=shortwave_radiation_sum,sunshine_duration&timezone=America/New_York&past_days=7&forecast_days=1`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-om-satellite-rad2',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-om-satellite-rad2 on '+P));
