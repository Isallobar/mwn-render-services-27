const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3357;
let cache=null,lf=null,fc=0,ec=0;
const STNS=['8574680','8575512','8577330','8570283','8573364','8571892','8572955','8571421','8570280','8575432'];
async function poll(){try{const results=[];
for(const s of STNS){try{
const url=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=today&station=${s}&product=predictions&datum=MLLW&time_zone=lst_ldt&units=english&format=json&interval=hilo`;
const r=await fetch(url,{cache:'no-store'});if(r.ok)results.push({station:s,data:await r.json()});}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-bay-tides-all',lastFetch:lf,fetchCount:fc,errorCount:ec,stations:cache?.length||0}));
a.listen(P,()=>console.log('mwn-bay-tides-all on '+P));
