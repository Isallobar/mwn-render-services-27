const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3347;
cache={products:{
adt_latest:'https://tropic.ssec.wisc.edu/real-time/adt/odt_current.txt',
cimss_tc:'https://tropic.ssec.wisc.edu/',
shear_analysis:'https://tropic.ssec.wisc.edu/real-time/windmain.html',
satcon:'https://tropic.ssec.wisc.edu/real-time/satcon/satcon_current.txt',
atlantic_ir:'https://tropic.ssec.wisc.edu/real-time/sal/splitIRg19.jpg',
atlantic_wv:'https://tropic.ssec.wisc.edu/real-time/sal/splitWV_rbtop_g19.jpg',
saharan_dust:'https://tropic.ssec.wisc.edu/real-time/sal/splitVIS.jpg'},
_mwn_label:'CIMSS Tropical Analysis'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-cimss-tropical',status:'ok'}));
a.listen(P,()=>console.log('mwn-cimss-tropical on '+P));
