import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
const server = await createServer({server:{host:'127.0.0.1',port:0},logLevel:'error'}); await server.listen();
const origin=`http://127.0.0.1:${server.httpServer.address().port}`;
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({reducedMotion:'reduce'}); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.fulfill({status:200,body:''}));
 for(const width of [1440,768,390,320]) {
  await page.setViewportSize({width,height:950}); await page.goto(origin + '/home-previous'); await page.locator('.ecosystem-card').first().waitFor();
  assert.equal(await page.locator('.ecosystem-card').count(),4);
  assert.equal(await page.locator('#home + #products').count(),1);
  assert.equal(await page.locator('#faq details[open]').count(),0);
  for(const id of ['home','products','services','expertise','about','faq','contact']) {
   await page.locator(`#${id}`).scrollIntoViewIfNeeded();
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   assert.equal(overflow,false,`overflow ${width} ${id}`);
  }
  await page.locator('#faq summary').first().focus(); await page.keyboard.press('Enter'); assert.equal(await page.locator('#faq details[open]').count(),1);
  await page.locator('#home').scrollIntoViewIfNeeded();
  await page.getByRole('button',{name:'Get free demo',exact:true}).first().click(); await page.locator('.header-login-card').waitFor(); await page.locator('.header-login-card .modal-close').click();
  await page.locator('.header-login-card').waitFor({state:'detached'});
  await page.locator('#faq summary').first().click();
  await page.locator('#home').scrollIntoViewIfNeeded();
  await page.getByText('Please login first to continue', {exact:true}).waitFor({state:'hidden'});
  await page.screenshot({path:`artifacts/redesign-hero-${width}.png`});
  await page.screenshot({path:`artifacts/redesign-${width}.png`,fullPage:true});
  console.log(`PASS ${width}px: product structure, no overflow, FAQ keyboard, demo flow`);
 }
 assert.deepEqual(errors,[]);
} finally {await browser.close(); await server.close();}
