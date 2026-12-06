import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('artifacts', {recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const errors=[],results=[];
const pause=page=>page.waitForTimeout(850);
async function scroll(page,y){await page.evaluate(y=>window.scrollTo(0,y),y);await pause(page);}
async function range(page,id){return page.locator(id).evaluate(e=>({start:+e.dataset.storyStart,end:+e.dataset.storyEnd}));}
async function opacity(page,id){return page.locator(id).evaluate(e=>+getComputedStyle(e).opacity);}
try {
 for(const viewport of [{width:1440,height:900},{width:1024,height:800}]){
  const page=await browser.newPage({viewport});page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);await pause(page);
  assert.equal(await page.locator('.story-cinematic').count(),1,`Missing cinematic stage at ${viewport.width}`);
  const question=await range(page,'#unansweredOverlay');
  await scroll(page,question.start+(question.end-question.start)*.05);
  const questionBefore=await opacity(page,'.unanswered-line-inner >> nth=0');
  await scroll(page,question.start+(question.end-question.start)*.85);
  assert(await opacity(page,'.unanswered-line-inner >> nth=0')>questionBefore+.4,'Question must reveal with scroll');
  const r=await range(page,'#realityMasterStage');
  await scroll(page,r.start+(r.end-r.start)*.1);
  assert(await opacity(page,'#realityPinSection')>.9);assert(await opacity(page,'#cinematicTakeover')<.1);
  const initialTop=await page.locator('#realityMasterStage').evaluate(e=>e.getBoundingClientRect().top);
  await page.screenshot({path:`artifacts/story-framework-${viewport.width}.png`});
  await scroll(page,r.start+(r.end-r.start)*.95);
  assert(await opacity(page,'#cinematicTakeover')>.9);assert(await opacity(page,'#realityPinSection')<.1);
  assert(await opacity(page,'#node5')>.9,'Final evidence node must appear');
  const pinnedTop=await page.locator('#realityMasterStage').evaluate(e=>e.getBoundingClientRect().top);
  assert(Math.abs(pinnedTop-initialTop)<3,'Stage should remain pinned');
  const inside=await page.locator('#realityMasterStage').evaluate(e=>{const r=e.getBoundingClientRect();return [...e.querySelectorAll('.evidence-node-plate,.surface-answer-card')].every(n=>{const b=n.getBoundingClientRect();return b.top>=r.top-1&&b.bottom<=r.bottom+1&&b.left>=r.left-1&&b.right<=r.right+1;});});
  assert(inside,'Evidence must fit in pinned viewport');
  const particle=await page.locator('.story-particle').first().getAttribute('cx');await page.waitForTimeout(400);
  assert.notEqual(await page.locator('.story-particle').first().getAttribute('cx'),particle,'Evidence particles must travel');
  await page.screenshot({path:`artifacts/story-evidence-${viewport.width}.png`});
  await scroll(page,r.start+(r.end-r.start)*.1);
  assert(await opacity(page,'#realityPinSection')>.9,'Reverse scroll restores framework');
  assert(await opacity(page,'#cinematicTakeover')<.1,'Reverse scroll dismisses evidence');
  await scroll(page,r.end+200);
  assert.equal(await page.locator('#realityMasterStage').evaluate(e=>getComputedStyle(e).position),'relative','Pin releases at end');
  await page.setViewportSize({width:390,height:844});await pause(page);
  assert.equal(await page.locator('.story-cinematic').count(),0);assert.equal(await page.locator('.story-particle').count(),0);
  await page.emulateMedia({reducedMotion:'reduce'});await pause(page);
  assert.equal(await page.locator('.pin-spacer').count(),0);assert.equal(await opacity(page,'#cinematicTakeover'),1);
  results.push({...viewport,cinematic:'passed',reverse:'passed',resize:'passed',reducedMotion:'passed'});await page.close();
 }
 for(const viewport of [{width:390,height:844},{width:320,height:720},{width:844,height:390}]){
  const page=await browser.newPage({viewport,isMobile:true,hasTouch:true});page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);await pause(page);
  assert.equal(await page.locator('.story-flow').count(),1);assert.equal(await page.locator('.story-cinematic').count(),0);
  const top=await page.locator('#node1').evaluate(e=>e.getBoundingClientRect().top+scrollY);
  await scroll(page,top-viewport.height*.93);
  const before=await opacity(page,'#node1');
  await scroll(page,top-viewport.height*.3);
  assert(await opacity(page,'#node1')>before+.2,'Mobile evidence must animate with scroll');
  await scroll(page,top-viewport.height*.93);
  assert(await opacity(page,'#node1')<.6,'Mobile evidence reverses on scroll up');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),viewport.width,'No horizontal overflow');
  await scroll(page,top-viewport.height*.3);
  await page.screenshot({path:`artifacts/story-mobile-${viewport.width}.png`});
  results.push({...viewport,mobileScroll:'passed',reverse:'passed'});await page.close();
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({passed:true,results,errors},null,2));
}finally{await browser.close();}
