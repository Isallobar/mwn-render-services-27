const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3349;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
cache={products:{
heat_tracker:'https://ephtracking.cdc.gov/DataExplorer/',
heat_forecast:'https://ephtracking.cdc.gov/Applications/heatTracker/',
heat_illness:'https://www.cdc.gov/extreme-heat/about/index.html'},
_mwn_label:'CDC Heat & Health'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-cdc-heat-health',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-cdc-heat-health on '+P));
