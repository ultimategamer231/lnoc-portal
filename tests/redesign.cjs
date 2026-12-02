const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function check(browser, width, height) {
  const page = await browser.newPage({viewport:{width,height}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const base = process.env.LNOC_TEST_URL || pathToFileURL(path.resolve('demo/index.html')).href;
  const open = async route => {
    await page.goto(base+'#'+route);
    await page.waitForFunction(() => document.title.endsWith('· LNOC'));
    await page.waitForFunction(r => r==='home' ? !!document.querySelector('.entry') :
      (r==='overview' ? !!document.querySelector('.stats') :
      document.querySelector('.sidebar [aria-current]')?.hash==='#'+r),route);
  };
  const take = name => page.screenshot({path:'docs/qa/redesign/'+name+'-'+width+'.png',fullPage:true});
  const click = action => page.locator('[data-action="'+action+'"]').click();
  const snapshot = () => page.evaluate(()=>JSON.parse(localStorage.getItem('lnoc-meet-demo-v1')));
  try {
    for (const route of ['home','overview','athlete','federation','review','selection']) {
      await open(route);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),route+' overflow');
      if (['federation','review','selection'].includes(route)) {
        assert.equal(await page.locator('tbody tr').count(),5);
        if(width<=960){
          const row=page.locator('tbody [data-pick]').nth(2);
          await row.click();
          await page.getByRole('button',{name:'Back to queue',exact:false}).click();
          assert.ok(await row.evaluate(e=>e===document.activeElement));
        }
      }
      if ([390,1366].includes(width)) await take(route);
    }
    await open('home');
    await page.getByRole('link',{name:/Athlete Ari Cole/}).focus();
    await page.keyboard.press('Enter');
    await page.locator('article select').selectOption('400 m');
    await click('saveDraft');
    await page.reload();
    assert.equal(await page.locator('article select').inputValue(),'400 m');
    await click('submit');
    await open('federation');
    await page.getByRole('button',{name:'Lee Finn'}).click();
    assert.match(await page.locator('article').innerText(),/Lee Finn/);
    await page.getByRole('searchbox').fill('unmatched');
    assert.match(await page.locator('#queue').innerText(),/No matching/);
    await page.getByRole('searchbox').fill('cole');
    await click('recommend');
    await open('review');
    await click('correct');
    assert.ok(await page.locator('article input').evaluate(e=>!e.validity.valid));
    await page.locator('article input').fill('Check <discipline> & resubmit');
    await click('correct');
    await open('athlete');
    assert.match(await page.locator('.note').innerText(),/<discipline>/);
    await click('submit');
    await open('federation'); await click('recommend');
    await open('review'); await click('verify');
    await open('federation'); await click('nominate');
    await open('selection'); await click('select'); await click('reserve');
    await page.reload(); await open('overview');
    const state = await snapshot();
    assert.equal(state[0].status,'Selected');
    assert.equal(state[4].status,'Reserve');
    assert.deepEqual(await page.locator('.stat b').allTextContents(),[String(state.length),...['Recommended','Nominated','Selected'].map(s=>String(state.filter(r=>r.status===s).length))]);
    await page.locator('[data-list="Selected"]').click();
    assert.match(await page.locator('tbody').innerText(),/Ari Cole/);
    await page.locator('[data-list="Reserve"]').click();
    assert.match(await page.locator('tbody').innerText(),/Drew Vale/);
    await page.getByLabel('Search register').fill('Drew Vale');
    assert.equal(await page.locator('tbody tr').count(),1);
    if(width>=701){
      assert.equal(await page.locator('.sidebar nav a').count(),6);
      await page.getByLabel('Search register').fill('');
      await page.locator('[data-list="all"]').click();
      await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
      assert.ok(await page.locator('.sidebar').evaluate(e=>Math.abs(e.getBoundingClientRect().top)<1));
      assert.ok(await page.locator('.sidebar nav a').last().evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight));
    }
    if(width<701){
      await page.locator('[data-menu]').click();
      assert.ok(await page.locator('#drawer').isVisible());
      await page.keyboard.press('Escape');
      assert.ok(await page.locator('[data-menu]').evaluate(e=>document.activeElement===e));
    } else {
      await page.locator('[data-collapse]').click();
      assert.ok(await page.locator('.compact').count());
      await page.locator('[data-collapse]').click();
    }
    await page.locator('[data-reset]').focus();
    await page.keyboard.press('Enter');
    if ([390,1366].includes(width)) await take('confirm');
    assert.equal(await page.evaluate(()=>document.activeElement.value),'cancel');
    await page.keyboard.press('Enter');
    assert.deepEqual(await snapshot(),state);
    await page.locator('[data-reset]').click();
    await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('lnoc-meet-demo-v1'))[0].status==='Draft');
    const restored=await snapshot();
    assert.equal(restored.length,100);
    assert.equal(new Set(restored.map(r=>r.name)).size,100);
    for(const field of ['club','county','discipline','status']) assert.equal(new Set(restored.map(r=>r[field])).size,8);
    assert.deepEqual(restored.slice(0,10).map(r=>r.status),['Draft','Submitted','Recommended','Verified','Nominated','Correction required','Selected','Reserve','Nominated','Recommended']);
    await open('athlete');
    await page.locator('#persona').selectOption('Tess Rowan');
    assert.match(await page.locator('.note').innerText(),/200 m/);
    await page.locator('article select').selectOption('200 m'); await click('submit');
    assert.equal((await snapshot())[5].status,'Submitted');
    assert.equal((await snapshot())[0].status,'Draft');
    await page.evaluate(()=>{
      const k='lnoc-meet-demo-v1',old=JSON.parse(localStorage[k]).slice(0,5);
      old[0].status='Verified';old[0].history.push('Legacy decision');localStorage[k]=JSON.stringify(old);
    });
    await page.reload();await open('overview');
    assert.equal(await page.locator('tbody tr').count(),10);
    assert.match(await page.locator('tbody tr').first().innerText(),/Verified/);
        await page.getByRole('button',{name:'Athlete',exact:true}).click();
    const names=()=>page.locator('tbody tr td:first-child strong').allTextContents();
    const first=await names();

    const all=[...first];
    for(let n=2;n<=10;n++){
      await page.getByRole('button',{name:'Next page'}).click();
      all.push(...await names());
    }
    assert.equal(new Set(all).size,100);
    assert.deepEqual(all,[...all].sort((a,b)=>a.localeCompare(b,'en')));
    assert.ok(await page.getByRole('button',{name:'Next page'}).isDisabled());
    await page.getByRole('button',{name:'Athlete',exact:true}).click();
    assert.equal((await names())[0],all.at(-1));
    await open('federation');
    await page.getByRole('button',{name:'Next page'}).click();
    assert.equal(await page.locator('article h2').innerText(),await page.locator('tbody [aria-pressed=true]').innerText());
    await page.getByRole('searchbox').fill('Lee Finn');
    assert.match(await page.locator('.pager').innerText(),/Page 1 of 1/);
    assert.deepEqual(errors,[]);
    console.log(width+'x'+height+' passed');
  } finally { await page.close(); }
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try { for(const [width,height] of [[360,640],[390,844],[768,1024],[1024,768],[1366,768],[1440,900]]) await check(browser,width,height); }
  finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
