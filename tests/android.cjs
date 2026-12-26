// Exercise the HTML actually embedded by android/build_apk.py with mobile input.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    const page = await browser.newPage({
      viewport:{width:360,height:760}, isMobile:true, hasTouch:true, deviceScaleFactor:3, locale:'ru-RU'
    });
    const url = 'https://appassets.androidplatform.net/assets/index.html';
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      if (route.request().url() === url) {
        return route.fulfill({path:path.resolve(__dirname,'../dist/android/assets/index.html'),
          contentType:'text/html; charset=utf-8'});
      }
      errors.push(route.request().url());
      return route.abort();
    });
    const back = () => page.evaluate(() => window.MoscowAndroid.back());
    const tap = id => page.locator('#' + id).tap();
    const screen = id => page.locator('#' + id + '.on').waitFor();
    page.setDefaultTimeout(12000);
    await page.goto(url);
    assert.equal(await page.evaluate(() => Platform.android),true);
    assert.equal(await back(),false);
    assert.equal(await page.locator('#bRank').textContent(),'ИТОГИ');
    await tap('bRank');
    await screen('board');
    assert.equal(await page.locator('#lbBox .stat').count(),3);
    await back();
    await tap('bGems');
    await screen('rewards');
    await back();
    await tap('bSet');
    assert.equal(await page.evaluate(() => renderer.shadowMap.enabled),false);
    assert.equal(await page.evaluate(() => renderer.getPixelRatio()),1.5);
    assert.equal(await page.evaluate(() => renderer.getContext().getContextAttributes().antialias),true);
    assert.equal(await page.evaluate(() => autoResolutionFloor),1.25);
    await page.selectOption('#quality','high');
    assert.equal(await page.evaluate(() => renderer.getPixelRatio()),2);
    assert.equal(await page.evaluate(() => renderer.shadowMap.enabled),true);
    await page.selectOption('#quality','low');
    assert.equal(await page.evaluate(() => renderer.getPixelRatio()),1);
    await page.evaluate(() => window.MoscowAndroid.background());
    await back();
    await page.reload();
    assert.equal(await page.evaluate(() => Save.d.quality),'low');
    await tap('bGuide');
    await screen('guide');
    await back();
    await tap('bPlay');
    await screen('hud');
    const contact = await page.evaluate(() => {
      PlayerController.animate(0,false);
      const ground = PlayerController.contact.visible;
      PlayerController.y = 1;
      PlayerController.animate(0,false);
      const inAir = PlayerController.contact.visible;
      PlayerController.y = 0;
      PlayerController.animate(0,false);
      return [ground,inAir];
    });
    assert.deepEqual(contact,[true,false]);
    const cdp = await page.context().newCDPSession(page);
    for (const [type,x] of [['touchStart',240],['touchMove',80],['touchEnd',null]]) {
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:420}]:[]});
    }
    await page.waitForFunction(() => PlayerController.lane === -1);
    await back();
    await screen('pause');
    const distance = await page.evaluate(() => Game.dist);
    await page.setViewportSize({width:760,height:360});
    await page.waitForFunction(() => innerWidth > innerHeight);
    await page.evaluate(() => window.MoscowAndroid.background());
    assert.equal(await page.evaluate(() => Game.dist),distance);
    await tap('bResume');
    await page.waitForFunction(d => Game.dist > d,distance);
    await page.evaluate(() => window.MoscowAndroid.background());
    await screen('pause');
    await back();
    await screen('hud');
    await page.evaluate(() => {
      ObstacleManager.reset();
      ObstacleManager.spawn('train',PlayerController.lane,-2);
      Game.update(.016);
    });
    await screen('over');
    await back();
    await screen('menu');
    await page.reload();
    assert.equal(await page.evaluate(() => Save.d.runs),1);
    assert.deepEqual(errors,[]);
    console.log('Android assets: touch, back, background, rotation, results and persistence OK');
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
