const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const fs=require('node:fs');const assert=require('node:assert/strict');
const mode=process.argv[2], home='http://localhost/mywebsite/wordpress/';
(async()=>{
const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{
const p=await b.newPage({viewport:{width:1920,height:950}});
if(mode==='pre-color'){
 await p.route('**/assets/brand-colors.css*',r=>r.fulfill({body:'',contentType:'text/css'}));
 await p.route('**/assets/js/unbound.js*',r=>r.fulfill({body:fs.readFileSync('final-motion-review/staged/unbound.js'),contentType:'text/javascript'}));
}
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(home);
await p.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
const sections=['.unbound-stage','#portfolio-feature','#about-digital-amplify','#selected-exhibition','#studio','#expertise','#process','#contact','.editorial-footer'];
for(const [i,selector] of sections.entries()){
 if(i<7)continue;
 await p.locator(selector).first().evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
 await p.waitForTimeout(170);
 if(mode!=='pre-color' || [0,2,5,7,8].includes(i))await p.screenshot({path:'palette-review/'+mode+'-'+i+'.jpg',quality:82});
}
const nav=[]; // Interior views were captured in the full sweep.
// const previousNav=await p.locator('.site-nav a').evaluateAll(a=>a.map(a=>a.href).filter(x=>x.includes('page_id')));
for(const [i,url] of [...new Set(nav)].entries()){
 await p.goto(url);await p.waitForTimeout(250);
 await p.screenshot({path:'palette-review/'+mode+'-internal-'+i+'.jpg',quality:75});
 if(mode==='fixed'){
  await p.evaluate(()=>scrollTo(0,innerHeight*1.1));
  await p.waitForTimeout(200);
  await p.screenshot({path:'palette-review/'+mode+'-internal-body-'+i+'.jpg',quality:75});
 }
}
if(mode==='fixed'){
 await p.goto(home);await p.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
 const contact=p.locator('#contact');
 for(const width of [1920,390]){
  await p.setViewportSize({width,height:width===390?844:950});
  await contact.evaluate(el=>scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'instant'}));
  await p.waitForTimeout(200);
  const visual=await contact.evaluate(el=>{
   const style=getComputedStyle(el);
   return {repeat:style.backgroundRepeat,images:style.backgroundImage,transparent:['.contact-lead','.contact-grid'].every(s=>getComputedStyle(el.querySelector(s)).backgroundColor==='rgba(0, 0, 0, 0)'),overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.equal(visual.repeat,'no-repeat');assert.equal((visual.images.match(/url\(/g)||[]).length,1);
  assert.ok(visual.transparent&&!visual.overflow);
  assert.equal(await contact.locator('input[type=checkbox]').count(),5);
  assert.equal(await contact.locator('button[type=submit]').count(),1);
  if(width===390)await p.screenshot({path:'palette-review/fixed-contact-mobile.jpg',quality:85});
 }
 assert.deepEqual(errors,[]);
}
console.log(mode,'visual sweep complete');
}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});