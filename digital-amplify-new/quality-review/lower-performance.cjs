const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
(async()=>{
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.goto('http://localhost/mywebsite/wordpress/');
 await page.waitForFunction(()=>window.unboundReview);
 await page.evaluate(()=>scrollTo({top:document.querySelector('#selected-work').offsetTop+document.querySelector('[data-editorial-route]').offsetTop,behavior:'instant'}));
 await page.waitForTimeout(650);
 const data=await page.evaluate(()=>new Promise(resolve=>{
  const start=scrollY, end=document.documentElement.scrollHeight-innerHeight;
  const begin=performance.now();
  let last=0;const sample=[];
  function frame(now){if(last)sample.push(now-last);last=now;
   const p=Math.min(1,(now-begin)/7500);
   scrollTo({top:start+(end-start)*p,behavior:'instant'});
   if(p<1) requestAnimationFrame(frame);
   else{sample.sort((a,b)=>a-b);const q=p=>sample[Math.ceil(sample.length*p)-1];resolve({n:sample.length,median:q(.5),p95:q(.95),p99:q(.99),max:q(1)});}
  }requestAnimationFrame(frame);
 }));
 console.log(JSON.stringify(data));
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});