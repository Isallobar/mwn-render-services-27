const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3346;
cache={products:{
wssi_overview:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_overview.gif',
wssi_snow:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_snow.gif',
wssi_ice:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_ice.gif',
wssi_blowing_snow:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_blowing_snow.gif',
wssi_ground_blizzard:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_ground_blizzard.gif',
wssi_flash_freeze:'https://www.wpc.ncep.noaa.gov/wwd/wssi/wssi_flash_freeze.gif',
snow_prob:'https://www.wpc.ncep.noaa.gov/pwpf/wwd_accum_snow_ge04_today.png',
ice_prob:'https://www.wpc.ncep.noaa.gov/pwpf/wwd_accum_ice_ge025_today.png'},
_mwn_label:'WPC Winter Weather'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-wpc-winter',status:'ok'}));
a.listen(P,()=>console.log('mwn-wpc-winter on '+P));
