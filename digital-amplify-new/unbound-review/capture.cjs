const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const fs=require('fs');
const cp=require('child_process');
const url='http://localhost/mywebsite/wordpress/wp-content/themes/digital-amplify-new/unbound-work/unbound-preview.php';
(async()=>{
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-background-timer-throttling']});
try{
const page=await browser.newPage({viewport:{width:1440,height:850}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure().errorText));
await page.goto(url);await page.waitForFunction(()=>window.unboundReview);
await page.waitForTimeout(800);
console.log(await page.evaluate(()=>{const r=unboundReview.renderer.getContext();const d=r.getExtension('WEBGL_debug_renderer_info');return d?r.getParameter(d.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER)}));
for(const p of [0,.32,.45,.57,.74,.90,1]){
 await page.evaluate(p=>window.scrollTo(0,p*(document.querySelector('.journey').offsetHeight-innerHeight)),p);
 await page.waitForTimeout(380);
 await page.screenshot({path:'unbound-review/poc-'+Math.round(100*p)+'.jpg',quality:90});
}
await page.evaluate(()=>scrollTo(0,0));
await page.waitForTimeout(450);
await page.locator('.visual canvas').screenshot({path:'unbound-review/poster.png'});
const ffmpeg=process.env.TEMP+'/digital-amplify-tools/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe';
cp.execFileSync(ffmpeg,['-loglevel','error','-y','-i','unbound-review/poster.png','-quality','87','unbound-work/assets/media/unbound-poster.webp']);
if(process.argv.includes('--record')){
 const cdp=await page.context().newCDPSession(page);
 for(const [label,start,end,ms] of [['slow',0,1,9500],['fast',0,1,2400],['reverse',1,0,6500]]){
  await page.evaluate(p=>scrollTo(0,p*(document.querySelector('.journey').offsetHeight-innerHeight)),start);
  await page.waitForTimeout(500);
  await page.evaluate(()=>unboundReview.intervals.length=0);
  const folder='unbound-review/'+label+'-frames';fs.mkdirSync(folder,{recursive:true});
  const frames=[];
  const listener=e=>{
   void cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId});
   const path='f'+frames.length+'.jpg';
   fs.writeFileSync(folder+'/'+path,Buffer.from(e.data,'base64'));
   frames.push([path,e.metadata.timestamp]);
  };
  cdp.on('Page.screencastFrame',listener);
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:80,maxWidth:1440,maxHeight:850,everyNthFrame:1});
  await page.evaluate(({start,end,ms})=>new Promise(resolve=>{
   const distance=document.querySelector('.journey').offsetHeight-innerHeight;
   const begin=performance.now();
   const timer=setInterval(()=>{
    const fraction=Math.min(1,(performance.now()-begin)/ms);
    scrollTo(0,(start+(end-start)*fraction)*distance);
    if(fraction===1){clearInterval(timer);resolve();}
   },16);
  }),{start,end,ms});
  await page.waitForTimeout(500);
  await cdp.send('Page.stopScreencast');
  cdp.off('Page.screencastFrame',listener);
  const concat=frames.map(([path,t],i)=>"file '"+path+"'\nduration "+Math.max(.008, (frames[i+1]?.[1]??t+.1)-t)).join('\n')+"\nfile '"+frames.at(-1)[0]+"'\n";
  fs.writeFileSync(folder+'/frames.txt',concat);
  const ff=process.env.TEMP+'/digital-amplify-tools/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe';
  cp.execFileSync(ff,['-loglevel','error','-y','-f','concat','-safe','0','-i',folder+'/frames.txt','-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-vsync','vfr','-c:v','libx264','-pix_fmt','yuv420p','unbound-review/'+label+'.mp4']);
  const intervals=await page.evaluate(()=>unboundReview.intervals);
  intervals.sort((a,b)=>a-b);
  const pct=p=>intervals[Math.min(intervals.length-1,Math.ceil(intervals.length*p)-1)];
  console.log(JSON.stringify({label,frames:frames.length,recordedSeconds:frames.at(-1)[1]-frames[0][1],sample:intervals.length,median:pct(.5),p95:pct(.95),p99:pct(.99),max:pct(1)}));
 }
}
const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await mobile.goto(url);await mobile.waitForTimeout(800);await mobile.screenshot({path:'unbound-review/poc-mobile.jpg',quality:90});
const reduced=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});
await reduced.goto(url);console.log('Reduced motion fallback',await reduced.locator('body.static').count(), 'canvas',await reduced.locator('canvas').count());
console.log('errors',errors);
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});