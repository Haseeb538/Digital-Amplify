const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const fs=require('fs');
(async()=>{
const stage=process.argv[2]||'before';
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
 const p=await b.newPage({viewport:{width:1440,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://localhost/mywebsite/wordpress/');
 await p.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
 console.log('section map',await p.evaluate(()=>[...document.querySelectorAll('.selected-work,.ed-section,.editorial-footer,.process-stage')].map(e=>[e.id||e.querySelector('h3')?.textContent||e.className,Math.round(e.getBoundingClientRect().top+scrollY),Math.round(e.getBoundingClientRect().bottom+scrollY)])));
 const c=await p.context().newCDPSession(p);await c.send('Performance.enable');
 const result=[];
 await p.addStyleTag({content:'.contact-section{visibility:hidden!important}'});
 for(const [kind,ms] of [['lower',7800]]){
  const limits=await p.evaluate(kind=>{
   const lower=document.querySelector('[data-editorial-route]').getBoundingClientRect().top+scrollY;
   return [kind==='lower'?lower-200:0,document.documentElement.scrollHeight-innerHeight];
  },kind);
  await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),limits[0]);await p.waitForTimeout(350);
  const chunks=[];
  c.on('Tracing.dataCollected',e=>chunks.push(...e.value));
  await c.send('Tracing.start',{transferMode:'ReportEvents',categories:'devtools.timeline,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame,blink.user_timing,cc,gpu,viz,v8'});
  const data=await p.evaluate(({limits,ms})=>new Promise(resolve=>{
    const start=performance.now();const records=[];let last=start;
    performance.mark('motion-sweep-start');
    function draw(now){
     const k=Math.max(0,Math.min(1,(now-start)/ms));
     const y=limits[0]+(limits[1]-limits[0])*k;
     if(now-last>30)performance.mark('motion-gap-'+(now-last).toFixed(1)+'-y'+Math.round(y));
     records.push([now-last,y]);last=now;
     scrollTo({top:y,behavior:'instant'});
     if(k<1)requestAnimationFrame(draw);
     else{performance.mark('motion-sweep-end');resolve(records);}
    }requestAnimationFrame(draw);
  }),{limits,ms});
  const done=new Promise(resolve=>c.once('Tracing.tracingComplete',resolve));await c.send('Tracing.end');await done;
  c.removeAllListeners('Tracing.dataCollected');
  fs.writeFileSync('final-motion-review/'+stage+'-'+kind+'.json',JSON.stringify({traceEvents:chunks}));
  const sorted=data.slice(1).sort((a,b)=>a[0]-b[0]);const q=x=>sorted[Math.ceil(sorted.length*x)-1][0];
  result.push({kind,median:q(.5),p95:q(.95),p99:q(.99),max:sorted.at(-1),samples:sorted.length});
 }
 fs.writeFileSync('final-motion-review/'+stage+'-timings.json',JSON.stringify({result,errors},null,2));
 console.log(stage,JSON.stringify(result),errors);
}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});