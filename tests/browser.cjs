const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    for (const [width, height] of [[1280,720],[390,844],[740,360]]) {
      const context = await browser.newContext({viewport:{width,height},locale:'ru-RU', offline:true});
      const page = await context.newPage();
      const errors = [];
      page.setDefaultTimeout(7500);
      page.on('pageerror', e => {console.error(e.message); errors.push(e.message)});
      page.on('requestfailed', req => errors.push(req.url().slice(0,100)));
      const url = pathToFileURL(path.resolve(__dirname, '../dist/moscow-city-run.html')).href + '?dev=1';
      await page.goto(url);
      await page.waitForFunction(() => typeof UI !== 'undefined' && !!document.querySelector('#bPlay').onclick);
      const click = async id => page.locator('#'+id).click();
      const shot = async name => {
        if (process.env.SHOTS) {
          await page.screenshot({path:path.join(process.env.SHOTS, name + width + '.png')});
        }
      };
      await page.locator('#toast').waitFor({state:'hidden'});
      await shot('menu');
      for (const id of ['bShop','bGems','bAch','bRank','bSet']) {
        await click(id);
        if(id==='bGems') assert.equal(await page.locator('#packList button:enabled').count(),0);
        await page.locator('.scr.on [data-back]').click();
        await page.locator('#menu.on').waitFor();
      }
      await click('bTasks');
      await page.locator('[data-rewards="gifts"]').click();
      assert.equal(await page.locator('.rewardRow').count(),4);
      await page.locator('[data-rewards="upgrades"]').click();
      await page.locator('.rewardRow button').first().click();
      assert.equal(await page.locator('#mc').textContent(),'0');
      await shot('upgrades');
      await page.locator('#rewards [data-back]').click();
      await click('bGuide');
      await page.locator('#placeList button').first().click();
      await page.locator('#answers button').nth(1).click();
      assert.equal(await page.locator('#bGems b').textContent(), '1');
      await shot('guide');
      if (width === 1280) {
        for (let i=1; i<7; i++) {
          await click('guideBack');
          await page.locator('#placeList button').nth(i).click();
          await page.locator('#placeDetail').waitFor();
          assert.ok(await page.locator('#placeTitle').textContent());
        }
      }
      await click('guideBack');
      await click('guideBack');
      await page.reload();
      await click('bGuide');
      await page.locator('#placeList button').first().click();
      assert.equal(await page.locator('#answers button:enabled').count(),0);
      await click('guideBack');
      await click('guideBack');
      await click('bPlay');
      await page.locator('#hud.on').waitFor();
      await page.keyboard.press('ArrowLeft');
      await page.waitForFunction(() => PlayerController.lane === -1);
      await click('bPause');
      await page.locator('#pause.on').waitFor();
      const dist = await page.evaluate(() => Game.dist);
      await shot('pause');
      assert.equal(await page.evaluate(() => Game.dist),dist);
      await click('bResume');
      await page.waitForFunction(d => Game.dist > d,dist);
      await shot('run');
      await page.keyboard.press('Escape');
      await click('bPHome');
      await page.locator('#menu.on').waitFor();
      assert.deepEqual(errors,[]);
      console.log(width,height,'OK');
      await context.close();
    }
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
