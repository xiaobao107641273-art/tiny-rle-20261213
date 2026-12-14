let{readdirSync:r,readFileSync:d,writeFileSync:w}=require('fs')
f=r('/input')[0]
w('/output/'+f.slice(0,-2)+'out',(d('/input/'+f)+'').match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
