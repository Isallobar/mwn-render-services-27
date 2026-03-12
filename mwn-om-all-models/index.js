const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3356;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache={},lf=null,fc=0,ec=0;
const MODELS=['best_match','gfs_seamless','nbm_conus','hrrr_conus','nam_conus','ecmwf_ifs025','ecmwf_aifs025','icon_seamless','gem_seamless','ukmo_seamless','jma_seamless','kma_seamless','meteofrance_seamless','bom_access_global','gfs_graphcast'];
async function poll(){try{for(const m of MODELS){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=America/New_York&forecast_days=7&models=${m}`;
const r=await fetch(url,{cache:'no-store'});if(r.ok)cache[m]=await r.json();}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache));a.get('/:model',(q,r)=>{cache[q.params.model]?r.json(cache[q.params.model]):r.status(404).json({available:Object.keys(cache)});});
a.get('/status',(q,r)=>r.json({service:'mwn-om-all-models',lastFetch:lf,fetchCount:fc,errorCount:ec,models:Object.keys(cache)}));
a.listen(P,()=>console.log('mwn-om-all-models on '+P));
