let{readdirSync:x,readFileSync:y,writeFileSync:z}=require('fs')
f=x('/input')[0]
z('/output/'+f.slice(0,-2)+'out',(y('/input/'+f)+'').match(/[A-Z]+/g).map(s=>s.replace(/(.)\1*/g,t=>t.length+t[0])).join('\n'))
