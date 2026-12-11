const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base='http://localhost/mywebsite/wordpress/';
 await p.goto(base);await p.waitForFunction(()=>unboundReview.renderer.info.render.frame>0);
 for(const id of ['about-digital-amplify','expertise','contact']){
  await p.locator('#'+id).evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
  await p.waitForTimeout(220);await p.screenshot({path:'palette-review/crisp-'+id+'.jpg',quality:85});
 }
 assert.equal(await p.locator('.ref-about .ref-art').evaluate(el=>getComputedStyle(el,'::after').backgroundImage),'none');
 assert.equal(await p.locator('.feature-slot .work-feature').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),'none');
 await p.setViewportSize({width:390,height:844});
 await p.locator('#about-digital-amplify').evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
 await p.waitForTimeout(240);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.screenshot({path:'palette-review/crisp-mobile.jpg',quality:85});
 await p.goto(base+'?page_id=9');
 assert.equal(await p.locator('.about-hero').evaluate(el=>getComputedStyle(el,'::after').backgroundImage),'none');
 assert.deepEqual(errors,[]);
 console.log('Passed Chrome desktop/mobile color and artwork checks.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});