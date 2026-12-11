const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
(async()=>{
 const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try {
 for(const [label,url,ready] of [['lusion','https://lusion.co/',/Let.s talk/i],['active','https://activetheory.net/',/Work/i]]){
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:15000}).catch(()=>{});
  await page.getByText(ready).first().waitFor({state:'visible',timeout:22000}).catch(()=>{});
  await page.waitForTimeout(2400);
  const skip=page.getByRole('button',{name:/enter|continue without sound/i}).first();
  if(await skip.isVisible())await skip.click({timeout:1200}).catch(()=>{});
  await page.mouse.move(680,450);
  for(const [name,n,delta] of [['detail-slow',7,110],['detail-fast',1,2400],['detail-reverse',1,-1400]]){
   for(let i=0;i<n;i++){await page.mouse.wheel(0,delta);await page.waitForTimeout(120);}
   await page.waitForTimeout(1000);
   await page.screenshot({path:'quality-review/ref-'+label+'-'+name+'.jpg',quality:82,timeout:10000});
  }
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});