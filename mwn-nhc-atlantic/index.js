const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3352;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const[active,outlook]=await Promise.all([
fetch('https://www.nhc.noaa.gov/CurrentSummaries.json',{cache:'no-store'}),
fetch('https://www.nhc.noaa.gov/productexamples/NHC_JSON_Sample.json',{cache:'no-store'})]);
cache={active_storms:active.ok?await active.json():{},
two_day_outlook:'https://www.nhc.noaa.gov/xgtwo/two_atl_2d0.png',
five_day_outlook:'https://www.nhc.noaa.gov/xgtwo/two_atl_5d0.png',
satellite:'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/SECTOR/taw/GEOCOLOR/latest.jpg',
_mwn_label:'NHC Atlantic Tropical'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nhc-atlantic',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nhc-atlantic on '+P));
