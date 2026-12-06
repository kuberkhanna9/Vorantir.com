import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const errors = [], results = [];
for (const width of [320, 390, 768, 1024, 1440]) {
 const page = await browser.newPage({ viewport: { width, height: 900 } });
 page.on('pageerror', e => errors.push(e.message));
 await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
 await page.waitForTimeout(1800);
 const structure = await page.evaluate(() => {
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
  return {width:document.documentElement.scrollWidth, duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),sections:document.querySelectorAll('main > section').length};
 });
 assert.equal(structure.width,width,`Overflow at ${width}`);
 assert.deepEqual(structure.duplicates,[]);
 assert.equal(structure.sections,9);
 if ([390,1440].includes(width)) await page.screenshot({path:`artifacts/hero-${width}.png`});
 if (width<1280) {
  await page.locator('#mobileMenuBtn').click();
  assert.equal(await page.locator('#mobileMenuBtn').getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#mobileMenuBtn').getAttribute('aria-expanded'),'false');
  await page.locator('#mobileMenuBtn').click();
  await page.locator('#mobileMenu a[href="#platform"]').click();
  await page.waitForTimeout(1600);
  assert.equal(await page.locator('#mobileMenuBtn').getAttribute('aria-expanded'),'false');
  const top=await page.locator('#platform').evaluate(e=>e.getBoundingClientRect().top);
  assert(top>=60 && top<220,`Anchor at ${top}, width ${width}`);
 }
 await page.evaluate(()=>window.scrollTo(0,0));
 const height=await page.evaluate(()=>document.body.scrollHeight);
 for(let y=0;y<height;y+=650) {await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(80);}
 await page.waitForTimeout(850);
 const hidden=await page.evaluate(()=>[...document.querySelectorAll('main h2, main h3, .case-body, .evidence-node-plate')].filter(e=>+getComputedStyle(e).opacity<.9).map(e=>e.textContent.trim().slice(0,50)));
 assert.deepEqual(hidden,[],`Hidden content at ${width}`);
 if([390,1440].includes(width)) {
  for(const id of ['actual-problem','platform','contact']) {
   await page.locator(`#${id}`).scrollIntoViewIfNeeded();await page.waitForTimeout(400);
   await page.screenshot({path:`artifacts/${id}-${width}.png`});
  }
  await page.screenshot({path:`artifacts/full-${width}.png`,fullPage:true});
 }
 await page.route('**/api/inquiry', route => route.fulfill({ status:200, contentType:'application/json', body:JSON.stringify({ok:true}) }));
 await page.locator('#fullName').fill('Preview tester');
 await page.locator('#email').fill('preview@example.com');
 await page.locator('#organisation').fill('<script>test</script>');
 await page.locator('#domain').fill('example.com');
 await page.locator('#submitBtn').click();
 await page.locator('#formStatus[data-state="success"]').waitFor();
 assert.equal(await page.locator('#formStatus script').count(),0);
 assert.match(await page.locator('#formStatus').textContent(),/has been submitted/);
 results.push({width,height,structure});await page.close();
}
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
await page.setViewportSize({width:390,height:844});await page.waitForTimeout(800);
assert.equal(await page.locator('.story-cinematic').count(),0);
await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);
assert.equal(await page.locator('.pin-spacer').count(),0);
assert.equal(await page.locator('#heroTitle').evaluate(e=>getComputedStyle(e).opacity),'1');
assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('lenis')),false);
assert.deepEqual(errors,[]);
console.log(JSON.stringify({passed:true,results,errors,resizeAndReducedMotion:'passed'},null,2));
await browser.close();
