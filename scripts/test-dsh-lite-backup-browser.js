'use strict';
// Local Chromium fixture with real mobile UI/translation code. All application
// transport is mocked; neither a gateway nor a public tunnel is started.
// The current-origin input alone is substituted with a synthetic Quick Tunnel
// origin because the fixture is served on loopback. Production URL validation
// remains unchanged and is separately covered by test-dsh-lite-backup.js.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const Module = require('node:module');
const root = path.resolve(__dirname, '..');
const browserFile = path.join(__dirname, 'browser-check.js');
const isolated = new Module(browserFile, module); isolated.filename = browserFile; isolated.paths = module.paths;
isolated._compile(fs.readFileSync(browserFile, 'utf8').replace('    sweepOrphanBrowsers();', '    // Isolated fixture never sweeps other browser processes.'), browserFile);
const { Browser } = isolated.exports;
const fixtureScript = `
window.__proofReady = !location.search.includes('notready');
window.__fixtureEntryOrigin = location.search.includes('backup=1') ? 'https://fixture-backup.trycloudflare.com' : 'https://fixture-primary.trycloudflare.com';
window.__backup = {enabled:true,supported:true,requested:true,primary:{phase:'ready',reachable:true,generation:'cccccccccccccccccccccccccccccccc',origin:'https://fixture-primary.trycloudflare.com',url:'https://fixture-primary.trycloudflare.com/dsh-lite',checkedAt:Date.now()},backup:{phase:'ready',reachable:true,generation:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',origin:'https://fixture-backup.trycloudflare.com',url:'https://fixture-backup.trycloudflare.com/dsh-lite',checkedAt:Date.now()}};
window.__backupReads = 0; window.__copied = []; window.__opened = [];
window.__clockOffset=0; window.__realNow=Date.now.bind(Date); Date.now=()=>window.__realNow()+window.__clockOffset;
window.__fixtureHidden=false; Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__fixtureHidden});
window.__advanceBackup=ms=>{window.__clockOffset+=ms;for(const slot of [__backup.primary,__backup.backup])slot.checkedAt=Date.now();document.dispatchEvent(new Event('visibilitychange'));};
window.__dshE2eeSecret = 'SYNTHETIC_BROWSER_FIXTURE_KEY';
window.WebSocket.__dshE2ee = true;
window.DshE2EE = {available:()=>true,proofState:()=>({ok:window.__proofReady}), encryptedFetch:async(secret,path,init)=>{
  if(path!=='/__dsh/lite-addresses') throw Error('Unexpected fixture route');
  window.__backupReads++;
  if(window.__readFailure) throw Error('Synthetic offline');
  return new Response(JSON.stringify({ok:true,tunnels:window.__backup}),{headers:{'content-type':'application/json','x-dsh-e2ee-decrypted':'1'}});
}};
Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{if(window.__clipboardDenied)throw Error('denied');window.__copied.push(value);}}});
window.open=(...args)=>{window.__opened.push(args);return null;};
window.fetch=async(path)=>{
  if(path==='/__deepseek/balance')return new Response('{}',{headers:{'content-type':'application/json'}});
  throw Error('Unexpected fixture fetch');
};
window.DshLiteAdapter={capabilities:{},connect:async cb=>cb({type:'status',state:'connected'}),disconnect:async()=>{},listProjects:async()=>[],listSessions:async()=>[]};
`;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function run() {
  const requested = [];
  const html = fs.readFileSync(path.join(root, 'pwa/dsh-lite.html'), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace('</head>',
    '<script src="/i18n.js" defer></script><script src="/dsh-lite-lang.js" defer></script><script src="/fixture.js" defer></script><script src="/dsh-lite-ui.js" defer></script></head>');
  const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://127.0.0.1').pathname; requested.push(pathname);
    const headers = { 'cache-control': 'no-store' };
    if (pathname === '/app') { res.writeHead(200, { ...headers, 'content-type': 'text/html; charset=utf-8' }); res.end(html); return; }
    if (pathname === '/other') { res.writeHead(200, { ...headers, 'content-type': 'text/html' }); res.end('<!doctype html><title>Other fixture</title><p>Local navigation fixture</p>'); return; }
    if (pathname === '/fixture.js') { res.writeHead(200, { ...headers, 'content-type': 'application/javascript' }); res.end(fixtureScript); return; }
    if (['/i18n.js', '/dsh-lite-lang.js', '/dsh-lite-ui.js', '/dsh-lite.css', '/pocket-bridge.svg'].includes(pathname)) {
      res.writeHead(200, { ...headers, 'content-type': pathname.endsWith('.css') ? 'text/css' : pathname.endsWith('.svg') ? 'image/svg+xml' : 'application/javascript' });
      let source = fs.readFileSync(path.join(root, 'pwa', pathname.slice(1)));
      if (pathname === '/dsh-lite-ui.js') {
        const marker = 'entryOrigin = window.location.origin';
        assert.equal(source.toString().split(marker).length, 2, 'substitute only the exact current-origin input');
        source = source.toString().replace(marker, 'entryOrigin = window.__fixtureEntryOrigin');
      }
      res.end(source); return;
    }
    res.writeHead(404); res.end();
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await Browser.launch(['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1']);
    const page = await browser.newPage();
    async function until(expression) {
      const end = Date.now() + 6000;
      while (Date.now() < end) { if (await page.eval(expression)) return; await sleep(30); }
      throw Error('Timed out: ' + expression);
    }
    async function openReminder() {
      await until(`document.getElementById('backup-entry-reminder')?.hidden === false`);
      assert.equal(await page.eval(`document.getElementById('app').inert`), false);
      assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false);
      await page.eval(`document.getElementById('backup-entry-open').click()`);
      await until(`document.getElementById('dsh-lite-backup-dialog')`);
    }
    await page.send('Emulation.setDeviceMetricsOverride', { width: 320, height: 740, deviceScaleFactor: 1, mobile: true });
    await page.goto(base + '/app', 300);
    await until(`document.getElementById('dsh-lite-backup-settings')`);
    await openReminder();
    assert.equal(await page.eval(`performance.getEntriesByType('navigation')[0].type`), 'navigate');
    await until(`document.getElementById('dsh-lite-backup-copy') && !document.getElementById('dsh-lite-backup-copy').disabled`);
    assert.equal(await page.eval(`document.getElementById('app').inert`), true);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await until(`!document.getElementById('dsh-lite-backup-dialog')`);
    assert.equal(await page.eval(`document.activeElement.id`), 'rail-settings', 'Escape returns focus to an available control');
    await page.send('Page.reload');
    await openReminder();
    await until(`document.getElementById('dsh-lite-backup-copy') && !document.getElementById('dsh-lite-backup-copy').disabled`);
    assert.equal(await page.eval(`performance.getEntriesByType('navigation')[0].type`), 'reload');
    assert.equal(await page.eval(`document.getElementById('dsh-lite-backup-dialog').getAttribute('role')`), 'dialog');
    assert.equal(await page.eval(`document.documentElement.scrollWidth <= innerWidth`), true, '320px fixture has no horizontal overflow');
    await page.eval(`document.getElementById('dsh-lite-backup-reminder-save').focus()`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    assert.equal(await page.eval(`document.activeElement.closest('.screen-bar') !== null`), true, 'Tab wraps inside dialog');
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', modifiers: 8, windowsVirtualKeyCode: 9 });
    assert.equal(await page.eval(`document.activeElement.id`), 'dsh-lite-backup-reminder-save', 'Shift+Tab wraps to the final enabled action');
    for (const lang of ['zh', 'en', 'es']) {
      await page.eval(`window.DshI18n.setLang(${JSON.stringify(lang)})`);
      const copyLabel = await page.eval(`document.getElementById('dsh-lite-backup-copy').textContent`);
      assert.equal(copyLabel, { zh: '复制当前备用地址', en: 'Copy current backup address', es: 'Copiar dirección de respaldo actual' }[lang]);
      if (lang !== 'zh') assert.doesNotMatch(await page.eval(`document.getElementById('dsh-lite-backup-dialog').textContent`), /[\u4e00-\u9fff]/);
    }
    await page.eval(`document.getElementById('dsh-lite-backup-copy').click()`);
    await until(`window.__copied.length === 1`);
    assert.deepEqual(await page.eval(`window.__copied`), ['https://fixture-backup.trycloudflare.com/dsh-lite']);
    await page.eval(`window.__clipboardDenied = true;document.getElementById('dsh-lite-backup-copy').click()`);
    await until(`document.getElementById('dsh-lite-backup-status').textContent.includes('no permitió')`);
    assert.equal(await page.eval(`document.getElementById('dsh-lite-backup-address').selectionEnd`), 'https://fixture-backup.trycloudflare.com/dsh-lite'.length);
    await page.eval(`window.__backup.backup.generation='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';window.__backup.backup.origin='https://replacement-backup.trycloudflare.com';window.__backup.backup.url=window.__backup.backup.origin+'/dsh-lite';document.getElementById('dsh-lite-backup-check').click()`);
    await until(`!document.getElementById('dsh-lite-backup-changed').hidden`);
    await page.eval(`window.__backup.backup.reachable=false;document.getElementById('dsh-lite-backup-check').click()`);
    await until(`document.getElementById('dsh-lite-backup-copy').disabled && document.getElementById('dsh-lite-backup-address').hidden`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await until(`!document.getElementById('dsh-lite-backup-dialog')`);
    await page.eval(`history.pushState({},'',location.pathname+'#fixture-route');window.dispatchEvent(new PopStateEvent('popstate'));document.getElementById('rail-reconnect').click();window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));`);
    await sleep(750);
    assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'SPA route, reconnect and bfcache cannot repeat modal');
    await page.goto(base + '/app?notready=1', 200); await page.send('Page.reload');
    await until(`document.getElementById('crypto-chip')`); await sleep(200);
    assert.equal(await page.eval(`window.__backupReads`), 0, 'reload waits for actual E2EE proof');
    await page.eval(`window.__proofReady=true;document.dispatchEvent(new Event('visibilitychange'))`);
    await openReminder();
    await until(`document.getElementById('dsh-lite-backup-copy') && !document.getElementById('dsh-lite-backup-copy').disabled`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await page.goto(base + '/other', 100);
    await page.eval(`history.back()`);
    await until(`location.pathname === '/app' && document.getElementById('dsh-lite-backup-settings')`);
    await sleep(250); assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'real browser back navigation does not prompt');
    await page.goto(base + '/app?backup=1', 200);
    await openReminder();
    await until(`document.getElementById('dsh-lite-backup-address')?.value === 'https://fixture-primary.trycloudflare.com/dsh-lite'`);
    assert.equal(await page.eval(`document.getElementById('dsh-lite-backup-current').textContent.includes('fixture-backup')`), true);
    await page.eval(`window.__backup.primary.reachable=false;window.__backup.primary.origin=null;window.__backup.primary.url=null;document.getElementById('dsh-lite-backup-check').click()`);
    await until(`document.getElementById('dsh-lite-backup-copy').disabled && document.getElementById('dsh-lite-backup-address').value === ''`);
    await page.eval(`window.__backup.primary={phase:'ready',reachable:true,generation:'dddddddddddddddddddddddddddddddd',origin:'https://recovered-primary.trycloudflare.com',url:'https://recovered-primary.trycloudflare.com/dsh-lite',checkedAt:Date.now()};document.getElementById('dsh-lite-backup-check').click()`);
    await until(`document.getElementById('dsh-lite-backup-address').value === 'https://recovered-primary.trycloudflare.com/dsh-lite'`);
    assert.equal(await page.eval(`window.__opened.length`), 0, 'status reminders never transfer credentials or open another origin');
    // Closed-panel change monitoring uses the actual DOM/controller. Only the
    // clock, visibility and gateway metadata are synthetic in this browser test.
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await until(`!document.getElementById('dsh-lite-backup-dialog')`);
    await page.eval(`__backup.primary.generation='eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee';__advanceBackup(20001)`);
    await sleep(150); assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'changed addresses never bypass the entry reminder interval');
    await page.eval(`document.getElementById('dsh-lite-backup-settings').click()`);
    await until(`document.getElementById('dsh-lite-backup-address')?.value === 'https://recovered-primary.trycloudflare.com/dsh-lite'`);
    assert.equal(await page.eval(`document.getElementById('dsh-lite-backup-changed').hidden`), false, 'manual settings show same URL new-generation warning');
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await page.eval(`__advanceBackup(20001)`); await sleep(100);
    assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'same shown version is not repeated by polling');
    await page.goto(base + '/app', 200);
    await openReminder();
    await until(`document.getElementById('dsh-lite-backup-address')?.value === 'https://fixture-backup.trycloudflare.com/dsh-lite'`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await page.eval(`__backup.backup.origin='https://updated-backup.trycloudflare.com';__backup.backup.url=__backup.backup.origin+'/dsh-lite';__backup.backup.generation='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';__advanceBackup(20001)`);
    await sleep(150); assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false);
    await page.eval(`document.getElementById('dsh-lite-backup-settings').click()`);
    await until(`document.getElementById('dsh-lite-backup-address')?.value === 'https://updated-backup.trycloudflare.com/dsh-lite'`);
    assert.equal(await page.eval(`document.documentElement.scrollWidth <= innerWidth`), true, 'updated reminder still fits 320px');
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    const beforeHidden = await page.eval(`__backupReads`);
    await page.eval(`__fixtureHidden=true;document.dispatchEvent(new Event('visibilitychange'));__backup.backup.origin='https://latest-backup.trycloudflare.com';__backup.backup.url=__backup.backup.origin+'/dsh-lite';__backup.backup.generation='ffffffffffffffffffffffffffffffff';__advanceBackup(120000)`);
    await sleep(100); assert.equal(await page.eval(`__backupReads`), beforeHidden, 'hidden-page metadata monitoring pauses');
    await page.eval(`__fixtureHidden=false;document.dispatchEvent(new Event('visibilitychange'))`);
    await sleep(150); assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'foreground monitoring does not add an extra reminder');
    await page.eval(`document.getElementById('dsh-lite-backup-settings').click()`);
    await until(`document.getElementById('dsh-lite-backup-address')?.value === 'https://latest-backup.trycloudflare.com/dsh-lite'`);
    assert.equal(await page.eval(`__opened.length`), 0, 'change notices never automatically prepare/open another origin');
    // Native select/number controls and actual full browser reloads share only
    // this origin's local preference. All gateway metadata remains synthetic.
    const preferenceKey = 'dsh-lite-backup-reminder-v1';
    for (const every of [3, 5, 4]) {
      await page.eval(`const frequency=document.getElementById('dsh-lite-backup-reminder-frequency');frequency.value=${JSON.stringify(every === 4 ? 'custom' : String(every))};frequency.dispatchEvent(new Event('change'));document.getElementById('dsh-lite-backup-reminder-custom').value=${JSON.stringify(String(every))};document.getElementById('dsh-lite-backup-reminder-save').click();`);
      assert.equal(await page.eval(`JSON.parse(localStorage.getItem(${JSON.stringify(preferenceKey)})).every`), every);
      await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
      for (let visit = 1; visit <= every; visit++) {
        await page.send('Page.reload'); await until(`window.__dshLiteBackupDocumentState?.counted === true`);
        assert.equal(await page.eval(`JSON.parse(localStorage.getItem(${JSON.stringify(preferenceKey)})).count`), visit);
        assert.equal(await page.eval(`!document.getElementById('backup-entry-reminder').hidden`), visit === every, 'actual reload frequency ' + every + ' visit ' + visit);
        if (visit === every) await openReminder();
      }
    }
    await page.eval(`document.getElementById('dsh-lite-backup-reminder-frequency').value='0';document.getElementById('dsh-lite-backup-reminder-save').click()`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    for (let visit = 0; visit < 2; visit++) {
      await page.send('Page.reload'); await until(`window.__dshLiteBackupDocumentState?.counted === true`);
      assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'never remains quiet across reload');
      assert.equal(await page.eval(`document.getElementById('backup-entry-reminder').hidden`), true);
    }
    await page.eval(`__backup.backup.generation='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';__advanceBackup(20001)`);
    await sleep(150); assert.equal(await page.eval(`!!document.getElementById('dsh-lite-backup-dialog')`), false, 'never also suppresses changed-address popup');
    await page.eval(`document.getElementById('dsh-lite-backup-settings').click()`); await until(`document.getElementById('dsh-lite-backup-reminder-frequency')`);
    assert.equal(await page.eval(`document.getElementById('dsh-lite-backup-reminder-frequency').value`), '0');
    await page.eval(`document.getElementById('dsh-lite-backup-reminder-frequency').value='1';document.getElementById('dsh-lite-backup-reminder-save').click()`);
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await page.send('Page.reload'); await openReminder();
    assert.equal(await page.eval(`document.documentElement.scrollWidth <= innerWidth`), true, 'frequency controls fit the 320px browser');
    assert.equal(page.exceptions.length, 0, 'browser reports no uncaught exception');
    console.log('Backup mobile browser fixture passed: initial/reload gating, actual 3/5/custom/never reload preferences, synthetic relative-origin recovery, auth wait, navigation/back/reconnect, focus trap/Escape, 320px layout, ZH/EN/ES, bare copying, denied clipboard and quiet monitoring.');
  } finally {
    if (browser) { try { await browser.send('Browser.close'); } catch (_) {} try { browser.ws.close(); } catch (_) {} }
    await new Promise(resolve => server.close(resolve));
  }
}
run().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
