let{readdirSync:a,readFileSync:b,writeFileSync:c}=require('fs')
f=a('/input')[0]
c('/output/'+f.slice(0,-2)+'out',(b('/input/'+f)+'').match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
