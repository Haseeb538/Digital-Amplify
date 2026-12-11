const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try {
 const url='http://localhost/mywebsite/wordpress/';
 const page=await browser.newPage({viewport:{width:1440,height:850}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
 await page.goto(url);
 await page.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
 assert.equal(await page.locator('.unbound-visual canvas').count(),1);
 assert.equal(await page.locator('.site-nav a').count()>0,true);
 await page.screenshot({path:'unbound-review/homepage-live.jpg',quality:90});
 await page.evaluate(()=>scrollTo(0,document.querySelector('.unbound-journey').offsetHeight-innerHeight));
 await page.waitForFunction(()=>unboundReview.progress>.98);
 await page.keyboard.press('Home');
 await page.waitForFunction(()=>unboundReview.progress<.01);
 await page.getByRole('link',{name:'Skip cinematic intro'}).click();
 await page.waitForURL('**/#selected-work');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'selected-work');
 assert.equal(await page.locator('form').evaluateAll(forms=>forms.some(f=>f.querySelector('input[type=email]'))),true);
 assert.deepEqual(errors,[]);
 const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 await reduced.goto(url);
 assert.equal(await reduced.locator('.unbound-visual canvas').count(),0);
 await reduced.screenshot({path:'unbound-review/homepage-live-reduced-motion.jpg',quality:90});
 const nav=await page.locator('.site-nav a').evaluateAll(links=>links.map(link=>link.href));
 for(const href of nav.filter(x=>x.startsWith(url)&&new URL(x).pathname!==new URL(url).pathname)) {
   const response=await page.request.get(href);
   assert.equal(response.ok(),true);
   assert.equal((await response.text()).includes('assets/js/unbound.js'),false);
 }
 console.log('Passed headed Chrome: real-time canvas, forward and reverse, portfolio focus, inquiry form presence, reduced motion, internal navigation and no homepage asset errors.');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});