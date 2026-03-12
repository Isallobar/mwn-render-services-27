const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3353;
let cache=null,lf=null,fc=0,ec=0;const H={'User-Agent':'MWN/1.0'};
async function poll(){try{
const url='https://api.weather.gov/products/types/QPFHSD';
const r=await fetch(url,{headers:H,cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const latest=d['@graph']?.[0];
if(latest?.['@id']){const r2=await fetch(latest['@id'],{headers:H});if(r2.ok){const txt=await r2.json();cache={issued:txt.issuanceTime,text:txt.productText?.substring(0,4000),_mwn_label:'WPC QPF Discussion'};}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-wpc-precip-discussion',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-wpc-precip-discussion on '+P));
