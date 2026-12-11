const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const fs=require('fs');
const cp=require('child_process');
const assert=require('node:assert/strict');
const site='http://localhost/mywebsite/wordpress/';
(async()=>{
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(site);
await page.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
console.log('GPU',await page.evaluate(()=>{const gl=unboundReview.renderer.getContext();return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}));
const nav=await page.locator('.site-nav ul a').evaluateAll(links=>links.map(a=>[a.textContent.trim(),a.href]));
console.log('links',JSON.stringify(nav));
for(const [i,[name,url]] of nav.entries()){
 const res=await page.request.get(url);
 assert.equal(res.ok(),true,name);
 if(/studio|about|service|expertise/i.test(name)){
  await page.goto(url);
  assert.equal(await page.locator('h1').count()>0,true,name);
  await page.waitForTimeout(350);
  await page.screenshot({path:'quality-review/final-internal-'+i+'.jpg'});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:'quality-review/final-internal-'+i+'-mobile.jpg'});
  await page.setViewportSize({width:1440,height:900});
 }
}
await page.goto(site);await page.waitForFunction(()=>window.unboundReview);
await page.evaluate(async()=>{
 const imgs=[...document.querySelectorAll('main img')];
 for(const image of imgs) image.loading='eager';
 await Promise.allSettled(imgs.map(image=>image.decode()));
 await document.fonts.ready;
});
for(const id of ['selected-work','studio','expertise','process','contact','project-inquiry']){
 await page.locator('#'+id).evaluate(node=>scrollTo({top:node.getBoundingClientRect().top+scrollY,behavior:'instant'}));
 await page.waitForTimeout(350);
 await page.screenshot({path:'quality-review/final-'+id+'.jpg',quality:86});
}
await page.keyboard.press('End');await page.waitForTimeout(500);
await page.screenshot({path:'quality-review/final-footer.jpg'});
await page.locator('[data-expert] summary').first().hover();
await page.waitForTimeout(400);
assert.equal(await page.locator('.expert-preview').isVisible(),true);
await page.screenshot({path:'quality-review/final-service-preview.jpg'});
await page.locator('[data-expert] summary').first().focus();
await page.keyboard.press('Enter');
assert.equal(await page.locator('[data-expert]').first().getAttribute('open')!==null,true);
await page.keyboard.press('Enter');
await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(350);
await page.screenshot({path:'quality-review/final-desktop.jpg',fullPage:true,quality:78});
const sizes=[[1920,1080],[1440,900],[1366,768],[1024,768],[768,1024],[390,844],[360,800]];
for(const [width,height] of sizes){
 await page.setViewportSize({width,height});await page.waitForTimeout(150);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}x${height}`);
 if(width===390){
  const menu=page.getByRole('button',{name:'Menu',exact:true});
  await menu.click();assert.equal(await page.locator('.mobile-project-link').isVisible(),true);
  await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');
  await page.screenshot({path:'quality-review/final-mobile.jpg',fullPage:true,quality:76});
 }
}
await page.setViewportSize({width:1440,height:900});
await page.getByRole('button',{name:'Sound off'}).click();
assert.equal(await page.getByRole('button',{name:'Sound on'}).getAttribute('aria-pressed'),'true');
await page.getByRole('button',{name:'Sound on'}).click();
await page.getByRole('link',{name:'Skip cinematic intro'}).click();
await page.waitForURL('**/#selected-work');
assert.equal(await page.evaluate(()=>document.activeElement.id),'selected-work');
await page.goBack();
assert.equal(await page.locator('.inquiry-submit').count(),1);
const cdp=await page.context().newCDPSession(page);
const output=[];
for(const [name,from,to,ms] of [['complete-slow',0,1,15000],['lower',.27,1,9500],['complete-fast',0,1,4900],['reverse',1,0,9000]]){
 const folder='quality-review/'+name+'-frames';fs.mkdirSync(folder,{recursive:true});
 const frames=[];
 const listener=e=>{
  void cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId});
  const file='f'+frames.length+'.jpg';
  fs.writeFileSync(folder+'/'+file,Buffer.from(e.data,'base64'));
  frames.push([file,e.metadata.timestamp]);
 };
 await page.evaluate(from=>scrollTo({top:from*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'}),from);
 await page.waitForTimeout(500);
 cdp.on('Page.screencastFrame',listener);
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:78,maxWidth:1440,maxHeight:900,everyNthFrame:1});
 const result=await page.evaluate(({from,to,ms})=>new Promise(resolve=>{
  const distance=document.documentElement.scrollHeight-innerHeight;
  const start=performance.now();
  let last=0;
  const timings=[];
  const tick=now=>{
   if(last)timings.push(now-last);
   last=now;
   const p=Math.min(1,(performance.now()-start)/ms);
   scrollTo({top:(from+(to-from)*p)*distance,behavior:'instant'});
   if(p<1)requestAnimationFrame(tick);
   else {
    timings.sort((a,b)=>a-b);
    const pct=p=>timings[Math.ceil(timings.length*p)-1];
    resolve({sample:timings.length, median:pct(.5),p95:pct(.95),p99:pct(.99),max:pct(1)});
   }
  };requestAnimationFrame(tick);
 }),{from,to,ms});
 await page.waitForTimeout(320);
 await cdp.send('Page.stopScreencast');cdp.off('Page.screencastFrame',listener);
 assert.ok(frames.length>1);
 fs.writeFileSync(folder+'/frames.txt',frames.map(([file,t],i)=>"file '"+file+"'\nduration "+Math.max(.008,(frames[i+1]?.[1]??t+.08)-t)).join('\n')+"\nfile '"+frames.at(-1)[0]+"'\n");
 output.push({name,frames:frames.length,...result});
 console.log(JSON.stringify(output.at(-1)));
}
fs.writeFileSync('quality-review/frame-times.json',JSON.stringify(output,null,2));
console.log('Homepage page errors',JSON.stringify(errors));
assert.deepEqual(errors,[]);
} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});