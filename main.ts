import{readdirSync as r,readFileSync as d,writeFileSync as w}from'fs'//run-length encode each uppercase row
let f=r('/input')[0]
w('/output/'+f.slice(0,-2)+'out',d('/input/'+f,'utf8').match(/[A-Z]+/g).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
