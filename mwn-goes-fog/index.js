const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3345;
cache={products:{
ifr_prob:'https://www.star.nesdis.noaa.gov/smcd/opdb/aviation/GOES19/IFR/LATEST/NorthEast_IFR_latest.png',
lifr_prob:'https://www.star.nesdis.noaa.gov/smcd/opdb/aviation/GOES19/LIFR/LATEST/NorthEast_LIFR_latest.png',
mvfr_prob:'https://www.star.nesdis.noaa.gov/smcd/opdb/aviation/GOES19/MVFR/LATEST/NorthEast_MVFR_latest.png',
fog_depth:'https://www.star.nesdis.noaa.gov/smcd/opdb/aviation/GOES19/FOG_DEPTH/LATEST/NorthEast_FOG_DEPTH_latest.png',
night_fog:'https://cdn.star.nesdis.noaa.gov/GOES19/ABI/SECTOR/ne/NightMicrophysics/latest.jpg'},
_mwn_label:'GOES Fog/IFR Products'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-goes-fog',status:'ok'}));
a.listen(P,()=>console.log('mwn-goes-fog on '+P));
