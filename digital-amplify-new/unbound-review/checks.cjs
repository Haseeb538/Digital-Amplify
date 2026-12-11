const {chromium}=require(process.env.TEMP+'/digital-amplify-tools/node_modules/playwright-core');
(async()=>{
const browser=await chromium.launch({headless:false,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try {
const page=await browser.newPage({viewport:{width:1366,height:768}});
await page.goto('http://localhost/mywebsite/wordpress/wp-content/themes/digital-amplify-new/unbound-work/unbound-preview.php');
await page.waitForFunction(()=>window.unboundReview);
await page.keyboard.press('PageDown');
await page.waitForTimeout(600);
const down=await page.evaluate(()=>unboundReview.progress);
await page.keyboard.press('Home');
await page.waitForTimeout(600);
console.log('Keyboard progress',down,await page.evaluate(()=>unboundReview.progress));
for(const value of ['High','Performance','Balanced']) {
 await page.locator('select').selectOption(value);
 await page.waitForTimeout(180);
 console.log(value,await page.evaluate(()=>unboundReview.renderer.getPixelRatio()));
}
await page.getByRole('button',{name:'Sound off'}).click();
console.log('Sound enabled',await page.getByRole('button',{name:'Sound on'}).getAttribute('aria-pressed'));
await page.getByRole('button',{name:'Sound on'}).click();
await page.getByRole('link',{name:'Skip experience'}).focus();
await page.keyboard.press('Enter');
console.log('Skip anchor',new URL(page.url()).hash,await page.evaluate(()=>document.activeElement.id));
await page.goBack();
await page.waitForTimeout(600);
console.log('Browser back',new URL(page.url()).hash,await page.evaluate(()=>unboundReview.progress));
await page.evaluate(()=>unboundReview.renderer.forceContextLoss());
await page.waitForSelector('body.static');
console.log('Context-loss fallback',await page.locator('.visual canvas').isHidden());
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});