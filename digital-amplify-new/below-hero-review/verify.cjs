const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
const fs=require('fs'); 
(async()=>{
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
 const page=await b.newPage({viewport:{width:1440,height:900}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost/mywebsite/wordpress/');
 await page.waitForFunction(()=>unboundReview?.renderer.info.render.frame>0);
 const base=JSON.parse(fs.readFileSync('below-hero-review/alignment.json')).filter(x=>x.at>=.997);
 for(const row of base){
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),row.scroll);
  await page.waitForTimeout(320);
  const current=await page.evaluate(()=>{const x=document.querySelector('.feature-slot').getBoundingClientRect();return [x.x,x.y,x.width,x.height];});
  assert.ok(current.every((value,index)=>Math.abs(value-row.slot[index])<.05));
 }
 for(const id of ['about-digital-amplify','selected-exhibition','studio','expertise','process','contact']){
  await page.locator('#'+id).evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
  await page.waitForTimeout(200);
  await page.screenshot({path:'below-hero-review/after-'+id+'.jpg',quality:85});
 }
 const next=page.getByRole('button',{name:'Next project'});
 await next.click();
 await page.waitForFunction(()=>document.querySelector('.work-exhibition').scrollLeft>80);
 await page.getByRole('button',{name:'Previous project'}).click();
 await page.waitForFunction(()=>document.querySelector('.work-exhibition').scrollLeft<2);
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
 await page.waitForFunction(()=>unboundReview.progress<.01);
 await page.setViewportSize({width:390,height:844});
 await page.locator('#about-digital-amplify').evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
 await page.waitForTimeout(300);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.screenshot({path:'below-hero-review/after-mobile.jpg',quality:85});
 assert.deepEqual(errors,[]);
 console.log('Verified unchanged release bounds, reverse to hero, carousel, desktop sections and mobile width.');
}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});