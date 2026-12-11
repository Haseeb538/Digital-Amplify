const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('http://localhost/mywebsite/wordpress/');
  await page.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
  async function go(p) {
   await page.evaluate(p=>{
    const journey=document.querySelector('.unbound-journey');
    scrollTo({top:p*(journey.offsetHeight-journey.firstElementChild.offsetHeight),behavior:'instant'});
   },p);
   await page.waitForFunction(p=>Math.abs(unboundReview.progress-Math.min(1,p))<.012,p);
  }
  await go(.46);
  await go(.93);
  await page.waitForFunction(()=>!!unboundReview.alignment);
  await go(1.04);
  await page.waitForFunction(()=>!unboundReview.alignment&&!document.querySelector('.work-feature').inert);
  await go(.92);
  await page.waitForFunction(()=>!!unboundReview.alignment);
  await go(0);
  assert.deepEqual(errors,[]);
  console.log('Passed: WebGL startup, forward scroll, portfolio release, reverse handoff, and return to hero.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});