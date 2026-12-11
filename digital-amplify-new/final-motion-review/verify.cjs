const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const fs=require('fs');
const assert=require('node:assert/strict');
const d='final-motion-review/';
(async()=>{
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
const p=await b.newPage({viewport:{width:1440,height:900}});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://localhost/mywebsite/wordpress/');
await p.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
await p.evaluate(()=>document.fonts.ready);
const measures=[];
for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[1024,768],[768,1024],[390,844],[360,800]]){
 await p.setViewportSize({width,height});
 await p.waitForTimeout(230);
 for(const at of [.90,.997,1,1.015,.997]){
   await p.evaluate(at=>{
    const j=document.querySelector('.unbound-journey'),s=j.firstElementChild;
    scrollTo({top:(j.offsetHeight-s.offsetHeight)*at,behavior:'instant'});
   },at);
   await p.waitForTimeout(180);
   const rec=await p.evaluate(()=>{
     const slot=document.querySelector('.feature-slot').getBoundingClientRect();
     const face=document.querySelector('.work-feature').getBoundingClientRect();
     const expected=unboundReview.alignment;
     const minMax=expected?[Math.min(...expected.map(c=>c[0])),Math.min(...expected.map(c=>c[1])),Math.max(...expected.map(c=>c[0])),Math.max(...expected.map(c=>c[1]))]:null;
     const faceBox=[face.left,face.top,face.right,face.bottom];
     const slotBox=[slot.left,slot.top,slot.right,slot.bottom];
     const delta=minMax?Math.max(...minMax.map((e,i)=>Math.abs(e-faceBox[i]))):null;
     return {overflow:document.documentElement.scrollWidth-innerWidth,projected:expected,face:faceBox,slot:slotBox,error:delta};
   });
   assert.ok(rec.overflow<=0,JSON.stringify({width,at,overflow:rec.overflow}));
   if(rec.error!==null)assert.ok(rec.error<.8,JSON.stringify(rec));
   measures.push({width,height,at,...rec});
   if(width===1440)await p.screenshot({path:d+'verified-'+at+'.jpg',quality:89});
 }
}
fs.writeFileSync(d+'verified-alignment.json',JSON.stringify(measures,null,2));
console.log('Max projection error CSS px',Math.max(...measures.map(m=>m.error??0)));
await p.setViewportSize({width:1440,height:900});
for(const name of ['selected-work','studio','expertise','process','contact']){
 await p.locator('#'+name).evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.id==='selected-work'?el.querySelector('.feature-slot').offsetHeight*.6:0),behavior:'instant'}));
 await p.waitForTimeout(250);
 await p.screenshot({path:d+'section-'+name+'.jpg',quality:85});
}
await p.keyboard.press('End');await p.waitForTimeout(550);
await p.screenshot({path:d+'section-footer.jpg',quality:85});
const cdp=await p.context().newCDPSession(p);
for(const [name,from,to,ms] of [['handoff',.72,1.28,5500],['lower',1,undefined,10500],['slow',0,undefined,15000],['fast',0,undefined,4700],['reverse',undefined,0,11000]]){
 const folder=d+name+'-frames';fs.mkdirSync(folder,{recursive:true});
 const frames=[];
 const onFrame=e=>{
   void cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId});
   const f='f'+frames.length+'.jpg';
   fs.writeFileSync(folder+'/'+f,Buffer.from(e.data,'base64'));
   frames.push([f,e.metadata.timestamp]);
 };
 const endpoints=await p.evaluate(({from,to})=>{
   const j=document.querySelector('.unbound-journey'),s=j.firstElementChild;
   const distance=j.offsetHeight-s.offsetHeight;
   const end=document.documentElement.scrollHeight-innerHeight;
   return [from===undefined?end:distance*from,to===undefined?end:distance*to];
 },{from,to});
 await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),endpoints[0]);
 await p.waitForTimeout(450);
 cdp.on('Page.screencastFrame',onFrame);
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:82,maxWidth:1440,maxHeight:900,everyNthFrame:1});
 await p.evaluate(({endpoints,ms})=>new Promise(resolve=>{
    const start=performance.now();
    function tick(n){
     const q=Math.min(1,Math.max(0,(n-start)/ms));
     scrollTo({top:endpoints[0]+(endpoints[1]-endpoints[0])*q,behavior:'instant'});
     if(q<1)requestAnimationFrame(tick);else resolve();
    }requestAnimationFrame(tick);
 }),{endpoints,ms});
 await p.waitForTimeout(270);
 await cdp.send('Page.stopScreencast');
 cdp.off('Page.screencastFrame',onFrame);
 assert.ok(frames.length>1,name);
 fs.writeFileSync(folder+'/frames.txt',frames.map(([f,t],i)=>"file '"+f+"'\nduration "+Math.max(.008,(frames[i+1]?.[1]??t+.09)-t)).join('\n')+"\nfile '"+frames.at(-1)[0]+"'\n");
 console.log(name,frames.length,'browser frames');
}
assert.deepEqual(errors,[]);
const reduced=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
await reduced.goto('http://localhost/mywebsite/wordpress/');
assert.equal(await reduced.locator('.unbound-visual canvas').count(),0);
assert.equal(await reduced.locator('.work-feature').isVisible(),true);
console.log('Responsive projection and reduced-motion checks passed');
}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});