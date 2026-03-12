const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3355;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const COUNTIES=[{n:'Baltimore Co',lat:39.40,lon:-76.61},{n:'Howard',lat:39.20,lon:-76.86},{n:'Anne Arundel',lat:38.98,lon:-76.55},{n:'Montgomery',lat:39.14,lon:-77.20},{n:'PG County',lat:38.83,lon:-76.85},{n:'Harford',lat:39.54,lon:-76.35},{n:'Carroll',lat:39.56,lon:-77.00},{n:'Frederick',lat:39.41,lon:-77.41},{n:'Washington',lat:39.64,lon:-77.72},{n:'Allegany',lat:39.65,lon:-78.76},{n:'Garrett',lat:39.41,lon:-79.41},{n:'Cecil',lat:39.57,lon:-75.95}];
async function poll(){try{
const lats=COUNTIES.map(c=>c.lat).join(',');const lons=COUNTIES.map(c=>c.lon).join(',');
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${lats}&longitude=${lons}&hourly=temperature_2m,snowfall,freezing_level_height,precipitation,wind_speed_10m,wind_gusts_10m,weather_code,visibility&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_hours=24&models=nbm_conus`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({county:COUNTIES[i].n,...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-md-school-wx',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-md-school-wx on '+P));
