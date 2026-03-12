const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3351;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const base='https://www.spc.noaa.gov/climo/reports/';
const today=new Date();const y=today.getFullYear().toString().slice(2);const m=(today.getMonth()+1).toString().padStart(2,'0');const d=today.getDate().toString().padStart(2,'0');
const dt=y+m+d;
const[t,w,h]=await Promise.all([
fetch(base+dt+'_rpts_torn.csv',{cache:'no-store'}),
fetch(base+dt+'_rpts_wind.csv',{cache:'no-store'}),
fetch(base+dt+'_rpts_hail.csv',{cache:'no-store'})]);
cache={date:dt,tornado:t.ok?await t.text():'',wind:w.ok?await w.text():'',hail:h.ok?await h.text():'',
_mwn_label:'SPC Storm Reports Today'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-spc-hail-wind',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-spc-hail-wind on '+P));
