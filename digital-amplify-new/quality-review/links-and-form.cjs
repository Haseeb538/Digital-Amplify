const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try{
 const site='http://localhost/mywebsite/wordpress/';
 const page=await browser.newPage({viewport:{width:1366,height:768}});
 await page.goto(site);
 await page.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
 await page.mouse.wheel(0,280);await page.waitForTimeout(300);
 const p=await page.evaluate(()=>unboundReview.progress);
 await page.mouse.wheel(0,-280);await page.waitForTimeout(300);
 assert.ok(p>0);assert.ok(await page.evaluate(()=>unboundReview.progress)<p);
 const form=page.locator('#project-inquiry');
 assert.equal(await form.evaluate(el=>el.checkValidity()),false);
 const action=await form.getAttribute('action');
 const invalid=await page.request.post(action,{form:{action:'dan_inquiry',dan_inquiry_nonce:'invalid'},maxRedirects:0});
 assert.equal(invalid.status(),303);
 const response=await page.request.get(new URL(invalid.headers().location,site).href);
 assert.ok((await response.text()).includes('The form session expired.'));
 const urls=[...new Set(await page.locator('main a, footer a').evaluateAll(as=>as.map(a=>a.href)))];
 for(const href of urls.filter(a=>a.startsWith(site))){
   const url=new URL(href);
   if(url.pathname===new URL(site).pathname && !url.search){
      if(url.hash) assert.ok(await page.evaluate(id=>!!document.getElementById(id),decodeURIComponent(url.hash.slice(1))),href);
   } else {
      const response=await page.request.get(href);assert.ok(response.ok(),href);
      if(url.hash) assert.ok((await response.text()).includes('id="'+url.hash.slice(1)+'"'),href);
   }
 }
 console.log('Passed native wheel reverse, empty field validation, expired nonce response, local portfolio/service/footer destinations.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});