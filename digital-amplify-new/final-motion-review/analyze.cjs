const fs=require('fs');
for(const p of process.argv.slice(2)){
 const e=JSON.parse(fs.readFileSync(p)).traceEvents;
 const marks=e.filter(x=>x.name?.startsWith('motion-gap')).sort((a,b)=>parseFloat(b.name.slice(11))-parseFloat(a.name.slice(11))).slice(0,4);
 console.log(p,e.length);
 for(const m of marks){
  const gap=parseFloat(m.name.slice(11)), t=m.ts-gap*1000;
  console.log(m.name,'marker',m.pid,m.tid);
  const relevant=e.filter(a=> a.dur && a.ts<m.ts && a.ts+a.dur>t && a.dur>1300 && /Decode|Raster|Paint|Layout|Script|FunctionCall|GPU|UpdateStyle|Animation|Composite|GC|Draw|Task|Texture/i.test(a.name)).sort((a,b)=>b.dur-a.dur);
  for(const x of relevant.filter(a=>!/^RunTask$/.test(a.name)).slice(0,22)) console.log(Math.round(x.dur/100)/10,x.name,x.pid,x.tid,JSON.stringify(x.args?.data||{}).slice(0,220));
 }
}