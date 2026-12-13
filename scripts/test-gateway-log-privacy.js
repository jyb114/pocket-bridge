'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { extractFunction } = require('./page-source');

const source = fs.readFileSync(path.join(__dirname, 'mobile-proxy.js'), 'utf8');
function capture() {
  const written = [];
  const context = {
    URL, LOG_FILE: 'isolated-test-log', logWrites: 0,
    fs: { appendFileSync(file, line) { assert.equal(file, 'isolated-test-log'); written.push(line); } }
  };
  const api = vm.runInNewContext(
    ['redactGatewayLog', 'requestLogPath', 'log'].map(name => extractFunction(source, name)).join('\n') +
      '\n({ requestLogPath, log });',
    context
  );
  return { ...api, written };
}

test('ordinary logs preserve useful route shape but not credentials or request query values', () => {
  const { requestLogPath, log, written } = capture();
  const pin = '741326', access = 'SYNTHETIC_ACCESS_83xcjA', ticket = 'SYNTHETIC_TICKET_ffAC',
    invite = 'SYNTHETIC_INVITE_2Dsa', appKey = 'SYNTHETIC_APP_KEY_Jda', password = 'SYNTHETIC_PASSWORD_yh';
  assert.equal(requestLogPath('/__dsh/lite-files?path=synthetic-private-directory'), '/__dsh/lite-files');
  assert.equal(requestLogPath('/pair?code=' + pin + '&lang=en'), '/pair');
  assert.equal(requestLogPath('/k/' + access + '?target=lite'), '/k/[private]');
  assert.equal(requestLogPath('/t/' + ticket), '/t/[private]');
  log('Upstream request: https://synthetic:' + password + '@fixture.invalid/k/' + access + '#k=' + appKey);
  log('Fallback: /t/' + ticket + '?code=' + pin + ' https://fixture.invalid/__relay/bootstrap#relay=' + invite);
  log('Pairing request ', '/pair?code=' + pin + '&other=synthetic-private-directory', ' rejected');
  for (const value of [pin, access, ticket, invite, appKey, password]) assert(!written.join('').includes(value));
  assert.match(written[0], /https:\/\/\[private\]@fixture\.invalid\/k\/\[private\]/);
  assert.match(written[1], /\/t\/\[private\]\?code=\[private\]/);
  assert.match(written[2], /Pairing request \/pair rejected/);
  assert(!written[2].includes('synthetic-private-directory'));
});

test('pairing PINs and rotation subprocess output stay out of ordinary log call sites', () => {
  const calls = source.split(/\r?\n/).filter(line => /\blog\(/.test(line));
  for (const line of calls) {
    assert.doesNotMatch(line, /\$\{(?:PAIR_CODE|code|activePairCode\s*\|\||out1?\.(?:trim|split))\b/);
    assert.doesNotMatch(line, /\$\{(?:String\()?req\.url/);
  }
  assert.match(source, /pairCode:\s*PAIR_CODE/);
  assert.match(source, /action="\/pair"/);
});
