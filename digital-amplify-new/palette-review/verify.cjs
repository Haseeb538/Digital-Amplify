const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try{
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const base='http://localhost/mywebsite/wordpress/';
  await page.goto(base);
  await page.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
  await page.locator('[data-unbound-sound]').click();
  assert.equal(await page.locator('[data-unbound-sound]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-unbound-sound]').click();
  assert.equal(await page.locator('[data-unbound-sound]').getAttribute('aria-pressed'),'false');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(248, 249, 251)');
  const palette=await page.evaluate(()=>['--primary','--accent','--secondary','--background','--white','--text-muted'].map(name=>getComputedStyle(document.documentElement).getPropertyValue(name).trim()));
  assert.deepEqual(palette,['#123E64','#F46B20','#E7EEF7','#F8F9FB','#FFFFFF','#64748B']);
  await page.locator('#about-digital-amplify').evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
  await page.waitForTimeout(300);
  await page.screenshot({path:'palette-review/home.jpg',quality:86});
  await page.goto(base+'?page_id=9');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).color),'rgb(18, 62, 100)');
  assert.deepEqual(errors,[]);
  console.log('Verified six palette values, homepage and internal-page colors, WebGL startup, and sound on/off in headed Chrome.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});