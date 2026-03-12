const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3358;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const today=new Date().toISOString().slice(0,10);
const url=`https://mesonet.agron.iastate.edu/api/1/daily.json?network=MD_ASOS&date=${today}`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-iem-md-climate-today',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-iem-md-climate-today on '+P));
