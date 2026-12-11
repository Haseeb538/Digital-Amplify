const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
(async()=>{
 const b=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}});
 p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
 await p.goto('http://localhost/mywebsite/wordpress/');
 await p.waitForFunction(()=>window.unboundReview?.renderer.info.render.frame>0);
 await p.waitForTimeout(600);
 const results=[];
 for(const at of [0,.16,.31,.48,.735,.755,.80,.87,.92,.96,.985,.999,1,1.025,.99,.93,.80]){
  await p.evaluate(at=>{const root=document.querySelector('.unbound-journey'),stage=document.querySelector('.unbound-stage');scrollTo({top:at*(root.offsetHeight-stage.offsetHeight),behavior:'instant'});},at);
  await p.waitForTimeout(320);
  const alignment=await p.evaluate(()=>{
   const o=document.querySelector('.feature-slot').getBoundingClientRect();
   const f=document.querySelector('.work-feature').getBoundingClientRect();
   return {scroll:scrollY,p:unboundReview.progress, projected:unboundReview.alignment, visibility:getComputedStyle(document.querySelector('.work-feature')).visibility, slot:[o.x,o.y,o.width,o.height],face:[f.x,f.y,f.width,f.height]};
  });
  results.push({at,...alignment});
  await p.screenshot({path:'final-motion-review/frame-'+String(at).replace('.','-')+'.jpg',quality:88});
 }
 require('fs').writeFileSync('final-motion-review/alignment.json',JSON.stringify(results,null,2));
 console.log(JSON.stringify(results.filter(x=>x.at>=.96&&x.at<=1.025)));
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});