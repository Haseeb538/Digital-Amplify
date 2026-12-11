const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
const root='http://localhost/mywebsite/wordpress/';
const phase=process.argv[2]||'before';
(async()=>{
 const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  page.on('pageerror',e=>console.log('page error',e.message));
  await page.goto(root);
  await page.waitForTimeout(700);
  await page.screenshot({path:'quality-review/'+phase+'-hero.jpg'});
  for(const id of ['portfolio-feature','selected-work','studio','expertise','process','contact','project-inquiry']){
   const item=page.locator('#'+id);
   if(!await item.count())continue;
   await item.evaluate(el=>el.scrollIntoView({block:'start'}));
   await page.waitForTimeout(450);
   await page.screenshot({path:'quality-review/'+phase+'-'+id+'.jpg'});
  }
  await page.keyboard.press('End');
  await page.waitForTimeout(350);
  await page.screenshot({path:'quality-review/'+phase+'-footer.jpg'});
  await page.screenshot({path:'quality-review/'+phase+'-desktop.jpg',fullPage:true,quality:75});
  for(const [width,height] of [[1920,1080],[1366,768],[1024,768],[768,1024],[390,844],[360,800]]){
   await page.setViewportSize({width,height});
   console.log(phase,width,height,await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth, heights:document.documentElement.scrollHeight})));
   if(width===390) await page.screenshot({path:'quality-review/'+phase+'-mobile.jpg',fullPage:true,quality:72});
  }
  for(const target of ['studio','services']){
   await page.goto(root+target+'/');
   await page.waitForTimeout(450);
   await page.screenshot({path:'quality-review/'+phase+'-internal-'+target+'-mobile.jpg'});
   await page.setViewportSize({width:1440,height:900});
   await page.screenshot({path:'quality-review/'+phase+'-internal-'+target+'.jpg'});
   await page.setViewportSize({width:390,height:844});
  }
  if(phase==='before'){
   const refs=[['lusion','https://lusion.co/'],['motion','https://motion.page/'],['active','https://activetheory.net/'],['unseen','https://unseen.co/'],['stokt','https://wearestokt.com/']];
   await Promise.all(refs.map(async ([name,url])=>{
    const tab=await browser.newPage({viewport:{width:1280,height:800}});
    try{
     await tab.goto(url,{waitUntil:'domcontentloaded',timeout:23000});
     await tab.waitForTimeout(name==='lusion'?9500:4200);
     const enter=tab.getByRole('button',{name:/^enter|continue without sound/i}).first();
     if(await enter.isVisible())await enter.click({timeout:1200}).catch(()=>{});
     for(const [label,delta] of [['slow',460],['fast',1900],['reverse',-1250]]){
      await tab.bringToFront();
      await tab.mouse.move(600,470);
      if(label==='slow')for(let i=0;i<5;i++){await tab.mouse.wheel(92,92);await tab.waitForTimeout(110);}
      else await tab.mouse.wheel(0,delta);
      await tab.waitForTimeout(800);
      await tab.screenshot({path:'quality-review/ref-'+name+'-'+label+'.jpg',quality:80,timeout:5000});
     }
    }catch(error){console.log(name,error.message.split('\n')[0]);}
   }));
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});