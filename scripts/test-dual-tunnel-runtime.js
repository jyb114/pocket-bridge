'use strict';
// All children, OS identity checks, public probes and clocks are synthetic.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { EventEmitter } = require('node:events');
const api = require('./tunnel-state.js');
const { createTunnelRuntime, nextDelay } = require('./tunnel-runtime.js');
const { createTunnelWatchdog } = require('./tunnel-watchdog.js');
const INSTANCE = '11111111-1111-4111-8111-111111111111';
const BOOT = '22222222-2222-4222-8222-222222222222';
let passes = 0;
const check = async (name, operation) => { await operation(); passes++; console.log('PASS ' + name); };

function fixture() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-dual-synthetic-'));
  const state = { time: 1000000, generation: 0, pid: 100, processes: new Map(), calls: [],
    config: { tunnelProvider: 'cloudflare-quick', tunnelDomainMode: 'dynamic', tunnelBackup: { enabled: true } },
    probes: new Map(), gate: true, stopFails: false, unknown: false, emitUrl: true };
  const adapter = {
    async list() { state.calls.push('list'); return { state: state.unknown ? 'unknown' : 'ok', processes: [...state.processes.values()] }; },
    async capture(pid, launch) { state.calls.push('capture:' + launch.role); const proof = state.processes.get(pid);
      return proof ? { ...proof, role: launch.role, generation: launch.generation, logFile: launch.logFile, configFile: launch.configFile } : null; },
    async inspect(proof) { state.calls.push('inspect:' + proof.pid); return { state: state.unknown ? 'unknown' : state.processes.has(proof.pid) ? 'live' : 'exited' }; },
    async stop(proof) { state.calls.push('stop:' + proof.pid); if (state.stopFails) return { stopped: false };
      state.processes.delete(proof.pid); return { stopped: true }; }
  };
  const options = { logDir: directory, instanceId: INSTANCE, bootId: BOOT, port: 8081,
    admission: { beforeMutation() { if (!state.gate) throw Object.assign(Error('daemon-stop-requested'), { code: 'daemon-stop-requested' }); },
      observeSpawn: async () => { state.calls.push('observe'); } },
    loadConfig: () => state.config, discoverExecutable: () => { state.calls.push('discover'); return '/synthetic/cloudflared'; },
    verifyGateway: async () => { state.calls.push('gateway'); return state.gatewayReady !== false; } };
  const dependencies = { platform: 'win32', now: () => state.time, sleep: async ms => { state.time += ms; state.onWait?.(); },
    canonicalExecutable: value => value,
    generation: () => (++state.generation).toString(16).padStart(32, '0'), processAdapter: adapter,
    probe: async (origin, timeout, expected) => { state.calls.push('probe:' + origin); assert.equal(expected.expectedBootId, BOOT);
      state.onProbe?.(); return { ok: state.probes.get(origin) !== false, status: state.probes.get(origin) === false ? 502 : 204 }; },
    spawn(exe, args, opts) {
      state.calls.push('spawn'); assert.equal(exe, '/synthetic/cloudflared'); assert.equal(opts.windowsHide, true);
      assert.equal(args[2], 'http://127.0.0.1:8081'); assert.equal(args[7], '127.0.0.1:0');
      assert.equal(args.length, 10); assert.equal(args[8], '--config');
      assert.equal(fs.readFileSync(args[9], 'utf8'), '{}\n');
      assert(!Object.keys(opts.env).some(name => /^(?:TUNNEL_|CLOUDFLARED_)/i.test(name)));
      const pid = ++state.pid, proof = { pid, birth: 'birth-' + pid, exe, args: args.slice() };
      state.processes.set(pid, proof);
      if (state.emitUrl) fs.writeSync(opts.stdio[1], 'created ' + (state.forcedOrigin || ('https://synthetic-' + pid + '.trycloudflare.com')) + '\n');
      const child = new EventEmitter(); child.pid = pid; child.unref = () => {}; state.onSpawn?.(); return child;
    } };
  return { state, options, dependencies, read: () => api.readTunnelState(directory),
    cycle: args => createTunnelRuntime(options, dependencies).reconcile(args),
    clean: () => fs.rmSync(directory, { recursive: true, force: true }) };
}

function simulateEarlyExit(f, role, output, unconfirmed) {
  const data = f.read(), slot = data.slots[role];
  f.state.processes.delete(slot.proof.pid);
  fs.writeFileSync(slot.proof.logFile.replace(/\.log$/, '.output.log'), output);
  Object.assign(slot, {
    phase: unconfirmed ? 'blocked' : 'unavailable', spawnUnconfirmed: unconfirmed,
    code: unconfirmed ? 'tunnel-child-unconfirmed' : null,
    proof: null, origin: null, reachable: false, checkedAt: null
  });
  api.writeTunnelState(f.options.logDir, data);
  f.state.calls = [];
  return slot.startedAt;
}

(async () => {
  const limited = 'quick tunnel provisioning failed with status 429: error code: 1015';
  await check('confirmed early 429 exit is held through the cooldown then retried once', async () => {
    const f = fixture();
    try {
      await f.cycle();
      const start = simulateEarlyExit(f, 'backup', limited, false);
      f.state.time = start + 300001;
      const waiting = await f.cycle();
      assert.equal(waiting.public.backup.issue, 'rate-limited');
      assert.equal(f.read().slots.backup.retryAt, start + 3600000);
      assert(!f.state.calls.includes('spawn'));
      f.state.time = start + 3600010;
      const recovered = await f.cycle();
      assert.equal(f.state.calls.filter(v => v === 'spawn').length, 1);
      assert.equal(recovered.public.backup.issue, null);
      assert.equal(f.read().slots.backup.phase, 'ready');
    } finally { f.clean(); }
  });
  await check('slow DNS retains the original child without publishing prematurely', async () => {
    const f = fixture();
    try {
      const healthy = f.dependencies.probe;
      f.dependencies.probe = async () => ({ ok: false, status: 0, error: 'getaddrinfo ENOTFOUND pending' });
      for (let i = 0; i < 4; i++) {
        const result = await f.cycle();
        assert.equal(result.public.primary.url, null);
        assert.equal(result.public.primary.issue, 'dns-pending');
        f.state.time += 60010;
      }
      const old = f.read();
      assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      f.dependencies.probe = healthy;
      const final = await f.cycle();
      assert(final.public.primary.reachable && final.public.backup.reachable);
      assert.equal(f.read().slots.primary.proof.pid, old.slots.primary.proof.pid);
    } finally { f.clean(); }
  });
  await check('persistent DNS failure eventually repairs both slots with bounded backoff', async () => {
    const f = fixture();
    try {
      f.dependencies.probe = async () => ({ ok: false, status: 0, error: 'getaddrinfo EAI_AGAIN pending' });
      await f.cycle();
      for (let round = 0; round < 2; round++) {
        for (let i = 0; i < 6; i++) {
          f.state.time += 60010;
          await f.cycle();
        }
        for (const role of api.ROLES) assert.equal(f.read().slots[role].rebuilds, 2);
      }
    } finally { f.clean(); }
  });
  for (const scenario of ['cooldown', 'unrelated', 'clean', 'advertised', 'contested']) {
    await check('unconfirmed child with startup log, ' + scenario, async () => {
      const f = fixture();
      try {
        await f.cycle();
        const output = scenario === 'advertised' ? 'https://one.trycloudflare.com\n' + limited :
          scenario === 'unrelated' ? 'network error' : limited;
        const start = simulateEarlyExit(f, 'primary', output, true);
        f.state.time = start + (scenario === 'cooldown' ? 3599999 : 3600001);
        if (scenario === 'contested') {
          f.state.processes.set(888, { pid: 888, birth: 'other' });
          await assert.rejects(f.cycle(), /extra-process/);
        } else {
          const result = await f.cycle();
          if (scenario === 'cooldown') assert.equal(result.public.primary.issue, 'rate-limited');
        }
        assert.equal(f.state.calls.includes('spawn'), scenario === 'clean');
        assert(!f.state.calls.some(x => x.startsWith('stop:')));
      } finally { f.clean(); }
    });
  }
  await check('default opt-in and supported policies are explicit', () => {
    assert.equal(api.backupPolicy({}, 'win32').enabled, false);
    for (const provider of ['none', 'ngrok', 'cloudflare-named', 'typo']) {
      assert.equal(api.backupPolicy({ tunnelProvider: provider, tunnelBackup: { enabled: true } }, 'win32').enabled, false);
    }
    assert.equal(api.backupPolicy({ tunnelBackup: { enabled: true } }, 'linux').supported, false);
    assert.equal(api.backupPolicy({ tunnelBackup: { enabled: true }, tunnelDomainMode: 'fixed' }, 'win32').supported, false);
  });
  await check('two healthy independent processes share only the intended gateway origin', async () => {
    const f = fixture(); try {
      const result = await f.cycle(); assert.equal(f.state.processes.size, 2);
      assert.equal(result.public.backup.reachable, true); assert.equal(result.public.primary.reachable, true);
      assert.notEqual(result.public.backup.origin, result.public.primary.origin);
      const before = [...f.state.processes.keys()]; await f.cycle(); assert.deepEqual([...f.state.processes.keys()], before);
      assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      const publicJson = JSON.stringify(result.public); assert(!publicJson.includes('proof')); assert(!publicJson.includes('birth-'));
      assert(!publicJson.includes('/k/')); assert(!publicJson.includes('#')); assert(!publicJson.includes('/t/'));
    } finally { f.clean(); }
  });
  await check('backup death repairs only backup and exposes new generation', async () => {
    const f = fixture(); try {
      await f.cycle(); const old = f.read(); const primary = old.slots.primary.proof.pid;
      f.state.processes.delete(old.slots.backup.proof.pid); f.state.time += 60001;
      const result = await f.cycle(); assert(f.state.processes.has(primary));
      assert.equal(f.read().slots.primary.generation, old.slots.primary.generation);
      assert.notEqual(result.public.backup.generation, old.slots.backup.generation);
      assert.equal(f.state.processes.size, 2);
    } finally { f.clean(); }
  });
  await check('three spaced failures rebuild primary without touching backup', async () => {
    const f = fixture(); try {
      await f.cycle(); const old = f.read(); f.state.probes.set(old.slots.primary.origin, false);
      for (let n = 0; n < 2; n++) { f.state.time += 60001; await f.cycle(); assert(f.state.processes.has(old.slots.primary.proof.pid)); }
      f.state.time += 60001; await f.cycle(); assert(!f.state.processes.has(old.slots.primary.proof.pid));
      assert(f.state.processes.has(old.slots.backup.proof.pid)); assert.equal(f.state.processes.size, 2);
    } finally { f.clean(); }
  });
  await check('failed public startup is never advertised as ready and does not thrash', async () => {
    const f = fixture(); try {
      f.state.probes.set('https://synthetic-101.trycloudflare.com', false);
      f.state.probes.set('https://synthetic-102.trycloudflare.com', false);
      const result = await f.cycle(); assert.equal(result.public.backup.url, null);
      for (let n = 0; n < 5; n++) await f.cycle(); assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      assert.equal(nextDelay(1), 30000); assert.equal(nextDelay(9), 300000);
    } finally { f.clean(); }
  });
  await check('known failed spawn retries only after physical close and bounded delay', async () => {
    const f = fixture(); try {
      const spawn = f.dependencies.spawn, observe = f.options.admission.observeSpawn;
      f.dependencies.spawn = () => { f.state.calls.push('failed-spawn'); const child = new EventEmitter(); child.unref = () => {}; return child; };
      f.options.admission.observeSpawn = async child => { child.emit('error', Error('synthetic failed spawn'));
        queueMicrotask(() => child.emit('close', 1)); throw Object.assign(Error('daemon-spawn-unverified'), { code: 'daemon-spawn-unverified' }); };
      await f.cycle(); assert.equal(f.read().slots.backup.phase, 'unavailable');
      assert.equal(f.read().slots.backup.spawnUnconfirmed, false);
      await f.cycle(); assert.equal(f.state.calls.filter(x => x === 'failed-spawn').length, 2);
      f.state.time += 30001; f.dependencies.spawn = spawn; f.options.admission.observeSpawn = observe;
      await f.cycle(); assert.equal(f.state.processes.size, 2);
    } finally { f.clean(); }
  });
  await check('failed owned stop cannot create a replacement or interrupt the sibling', async () => {
    const f = fixture(); try {
      await f.cycle(); const before = f.read(); f.state.stopFails = true;
      const result = await f.cycle({ refreshRole: 'backup' });
      assert.equal(result.public.backup.phase, 'blocked'); assert.equal(result.public.backup.url, null);
      assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      assert(f.state.processes.has(before.slots.primary.proof.pid)); assert.equal(f.state.processes.size, 2);
    } finally { f.clean(); }
  });
  await check('unknown inventory and unrelated extra processes block new public endpoints', async () => {
    for (const unknown of [true, false]) {
      const f = fixture(); try {
        if (unknown) f.state.unknown = true;
        else f.state.processes.set(500, { pid: 500, birth: 'other', args: ['tunnel', '--url', 'http://127.0.0.1:9090'] });
        await assert.rejects(f.cycle(), /unconfirmed/); assert.equal(f.state.calls.includes('spawn'), false);
      } finally { f.clean(); }
    }
  });
  await check('unmarked legacy singleton is left alive until a verified desktop stop/start', async () => {
    const f = fixture(); try {
      f.state.processes.set(600, { pid: 600, birth: 'legacy', exe: '/synthetic/cloudflared', args: ['tunnel', '--url', 'http://127.0.0.1:8081', '--no-autoupdate'] });
      await assert.rejects(f.cycle(), /tunnel-migration-unconfirmed/);
      assert(f.state.processes.has(600)); assert.equal(f.read().slots.primary.phase, 'blocked');
      assert.equal(f.state.calls.filter(x => x === 'spawn' || x.startsWith('stop:')).length, 0);
      f.state.processes.clear(); await f.cycle(); assert.equal(f.state.processes.size, 2);
    } finally { f.clean(); }
  });
  await check('policy none and unsupported platforms do not discover, probe, stop or spawn', async () => {
    for (const disabled of ['none', 'platform', 'fixed', 'off']) {
      const f = fixture(); try {
        if (disabled === 'none') f.state.config.tunnelProvider = 'none';
        if (disabled === 'fixed') { f.state.config.tunnelProvider = 'auto'; f.state.config.tunnelDomainMode = 'fixed'; }
        if (disabled === 'platform') f.dependencies.platform = 'linux';
        if (disabled === 'off') f.state.config.tunnelBackup.enabled = false;
        await f.cycle(); assert.deepEqual(f.state.calls, []);
      } finally { f.clean(); }
    }
  });
  await check('disabling backup retires only backup and cannot revive a dead primary', async () => {
    const f = fixture(); try {
      await f.cycle(); const original = f.read(); f.state.config.tunnelBackup.enabled = false;
      f.state.processes.delete(original.slots.primary.proof.pid); await f.cycle();
      assert.equal(f.state.processes.size, 0); assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
    } finally { f.clean(); }
  });
  await check('explicit Start restores only primary after disable and controlled Stop in either order', async () => {
    for (const stopFirst of [true, false]) {
      const f = fixture(); try {
        await f.cycle();
        if (stopFirst) f.state.processes.clear();
        f.state.config.tunnelBackup.enabled = false; await f.cycle();
        if (!stopFirst) f.state.processes.clear();
        const count = f.state.calls.filter(x => x === 'spawn').length;
        await f.cycle(); assert.equal(f.state.processes.size, 0, 'Disabled helper revived primary');
        const delayed = f.read(); delayed.slots.primary.retryAt = f.state.time + 300000;
        api.writeTunnelState(f.options.logDir, delayed);
        await f.cycle({ allowPrimaryStart: true });
        assert.equal(f.state.processes.size, 1); assert.equal(f.read().slots.primary.phase, 'ready');
        const visible = api.publicTunnelState(f.read(), { config: f.state.config, platform: 'win32', now: f.state.time,
          instanceId: INSTANCE, port: 8081, bootId: BOOT });
        assert.equal(visible.managed, true); assert.equal(visible.enabled, false);
        assert.equal(visible.primary.reachable, true); assert.equal(visible.backup.url, null);
        assert.equal(f.read().slots.backup.phase, 'disabled');
        assert.equal(f.state.calls.filter(x => x === 'spawn').length, count + 1);
        const primary = f.read().slots.primary.proof.pid;
        await f.cycle({ allowPrimaryStart: true, refreshRole: 'primary' });
        assert.equal(f.state.processes.size, 1); assert(!f.state.processes.has(primary));
        assert.equal(f.read().slots.backup.proof, null);
      } finally { f.clean(); }
    }
  });
  await check('opt-out periodically verifies the existing primary without recreating either slot', async () => {
    const f = fixture(); try {
      await f.cycle(); const original = f.read(); f.state.config.tunnelBackup.enabled = false;
      await f.cycle(); assert.equal(f.state.processes.size, 1);
      for (let tick = 0; tick < 5; tick++) {
        f.state.time += 60001; const result = await f.cycle();
        assert.equal(result.public.primary.url, original.slots.primary.origin + '/dsh-lite');
        assert.equal(result.public.backup.url, null); assert.equal(result.public.enabled, false);
      }
      assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      f.state.probes.set(original.slots.primary.origin, false);
      for (let tick = 0; tick < 4; tick++) {
        f.state.time += 60001; const result = await f.cycle(); assert.equal(result.public.primary.url, null);
      }
      assert(f.state.processes.has(original.slots.primary.proof.pid));
      assert.equal(f.state.calls.filter(x => x === 'spawn').length, 2);
      assert(!f.state.calls.includes('stop:' + original.slots.primary.proof.pid));
      f.state.processes.clear(); const absent = await f.cycle(); assert.equal(absent.public.primary.url, null);
      f.state.time += 600000; await f.cycle(); assert.equal(f.state.processes.size, 0);
      f.state.config.tunnelProvider = 'none'; f.state.calls.length = 0; await f.cycle();
      assert.deepEqual(f.state.calls, []);
    } finally { f.clean(); }
  });
  await check('stop and policy changes after awaited work fence further startup', async () => {
    for (const mode of ['stop', 'policy']) {
      const f = fixture(); try {
        f.state.onWait = () => { if (mode === 'stop') f.state.gate = false; else f.state.config.tunnelProvider = 'none'; };
        await assert.rejects(f.cycle(), /daemon-/); assert.equal(f.state.calls.filter(x => x === 'spawn').length, 1);
      } finally { f.clean(); }
    }
  });
  await check('future health timestamps force revalidation instead of suppressing probes', async () => {
    const f = fixture(); try {
      await f.cycle(); const saved = f.read(); saved.slots.primary.checkedAt = f.state.time + 300000;
      api.writeTunnelState(f.options.logDir, saved);
      f.state.calls.length = 0; await f.cycle();
      assert(f.state.calls.includes('probe:' + saved.slots.primary.origin));
      assert.equal(f.read().slots.primary.checkedAt, f.state.time);
    } finally { f.clean(); }
  });
  await check('state corruption and installation mismatch never authorize replacement', async () => {
    const f = fixture(); try {
      fs.writeFileSync(path.join(f.options.logDir, 'tunnels.json'), '{broken');
      await assert.rejects(f.cycle(), /state-unavailable/); assert.equal(f.state.calls.length, 0);
      fs.unlinkSync(path.join(f.options.logDir, 'tunnels.json')); await f.cycle();
      f.options.instanceId = BOOT; const count = f.state.calls.filter(x => x === 'spawn').length;
      await assert.rejects(f.cycle(), /installation-mismatch/); assert.equal(f.state.calls.filter(x => x === 'spawn').length, count);
    } finally { f.clean(); }
  });
  await check('cross-install, wrong role, generation, target and unmarked persisted proofs cannot be signaled', async () => {
    for (const mutation of [
      slot => { slot.proof.exe = '/other-install/cloudflared'; },
      slot => { slot.proof.role = 'primary'; },
      slot => { slot.proof.generation = 'f'.repeat(32); },
      slot => { slot.proof.logFile = '/other-install/logs/tunnels/backup-' + slot.generation + '.log'; slot.proof.args[5] = slot.proof.logFile; },
      slot => { slot.proof.args[2] = 'http://127.0.0.1:9999'; },
      slot => { slot.legacy = true; slot.proof.args = ['tunnel', '--url', 'http://127.0.0.1:8081', '--no-autoupdate']; }
    ]) {
      const f = fixture(); try {
        await f.cycle(); const persisted = f.read(); mutation(persisted.slots.backup);
        api.writeTunnelState(f.options.logDir, persisted); const callsBefore = f.state.calls.length;
        await assert.rejects(f.cycle({ refreshRole: 'backup' }), /tunnel-slot-owner-mismatch/);
        assert(!f.state.calls.slice(callsBefore).some(call => call.startsWith('stop:') || call.startsWith('inspect:') || call === 'spawn'));
      } finally { f.clean(); }
    }
  });
  await check('new gateway boot cannot publish stored readiness until reverified', async () => {
    const f = fixture(); try {
      await f.cycle(); const nextBoot = '33333333-3333-4333-8333-333333333333';
      const projection = api.publicTunnelState(f.read(), { config: f.state.config, platform: 'win32', now: f.state.time,
        instanceId: INSTANCE, port: 8081, bootId: nextBoot });
      assert.equal(projection.backup.url, null); assert.equal(projection.primary.url, null);
      const mismatched = api.publicTunnelState(f.read(), { config: f.state.config, platform: 'win32', now: f.state.time,
        instanceId: BOOT, port: 8081, bootId: BOOT });
      assert.equal(mismatched.backup.url, null);
    } finally { f.clean(); }
  });
  await check('stale, future, invalid and credential-bearing origins are never copied', () => {
    const state = { instanceId: INSTANCE, port: 8081, slots: { backup: { phase: 'ready', reachable: true, checkedAt: 1000, targetPort: 8081, verifiedBootId: BOOT,
      generation: 'a'.repeat(32), origin: 'https://valid-synthetic.trycloudflare.com', proof: { secret: 'private' } } } };
    const options = { config: { tunnelBackup: { enabled: true } }, platform: 'win32', now: 1000, instanceId: INSTANCE, port: 8081, bootId: BOOT };
    assert.equal(api.publicTunnelState(state, options).backup.url, 'https://valid-synthetic.trycloudflare.com/dsh-lite');
    for (const time of [999, 1000 + api.FRESHNESS_MS + 1]) assert.equal(api.publicTunnelState(state, { ...options, now: time }).backup.url, null);
    for (const origin of ['https://valid-synthetic.trycloudflare.com/k/key', 'https://api.trycloudflare.com',
      'https://user:pass@valid-synthetic.trycloudflare.com', 'https://valid-synthetic.trycloudflare.com#key', 'http://valid-synthetic.trycloudflare.com']) {
      state.slots.backup.origin = origin; assert.equal(api.publicTunnelState(state, options).backup.url, null);
    }
  });
  await check('duplicate hostnames never become a usable backup', async () => {
    const f = fixture(); try {
      f.state.forcedOrigin = 'https://one-synthetic.trycloudflare.com';
      const result = await f.cycle(); assert.equal(result.public.primary.reachable, true);
      assert.equal(result.public.backup.reachable, false); assert.equal(result.public.backup.url, null);
      assert.equal(f.read().slots.backup.code, 'duplicate-tunnel-origin'); assert.equal(f.state.processes.size, 2);
      const corrupt = f.read(); corrupt.slots.backup = { ...corrupt.slots.primary, role: 'backup' };
      const projection = api.publicTunnelState(corrupt, { config: f.state.config, platform: 'win32', now: f.state.time,
        instanceId: INSTANCE, port: 8081, bootId: BOOT }); assert.equal(projection.backup.url, null);
    } finally { f.clean(); }
  });
  await check('missing or invalid expected gateway identity never exposes readiness', async () => {
    const f = fixture(); try {
      await f.cycle(); const base = { config: f.state.config, platform: 'win32', now: f.state.time };
      for (const partial of [{}, { instanceId: INSTANCE }, { instanceId: INSTANCE, port: 8081 },
        { instanceId: INSTANCE, port: '8081', bootId: BOOT }, { instanceId: INSTANCE, port: 8081, bootId: 'invalid' }]) {
        const projected = api.publicTunnelState(f.read(), { ...base, ...partial }); assert.equal(projected.backup.url, null);
      }
    } finally { f.clean(); }
  });
  await check('watchdog is boot-scoped, single-flight, none-aware and canceled at shutdown', () => {
    const children = [], timers = [], errors = [];
    const current = { phase: 'running', instanceId: INSTANCE, bootId: BOOT, pid: 101, port: 8081,
      config: { tunnelBackup: { enabled: true } } };
    const watcher = createTunnelWatchdog({ base: '/synthetic', context: () => current, onError: code => errors.push(code) }, {
      platform: 'win32', executable: '/synthetic/node', spawn(exe, args) {
        assert.equal(exe, '/synthetic/node'); assert(args.includes('--repair-tunnels')); assert(args.includes(BOOT));
        const child = new EventEmitter(); child.pid = 700; child.unref = () => {}; children.push(child); return child;
      }, setTimeout: fn => { const timer = { fn, unref() {} }; timers.push(timer); return timer; }, clearTimeout: timer => { timer.canceled = true; } });
    watcher.start(); assert.equal(watcher.request(), true); assert.equal(watcher.request(), false);
    children[0].emit('close', 0); current.config.tunnelProvider = 'none'; assert.equal(watcher.request(), false);
    delete current.config.tunnelProvider; current.phase = 'draining'; assert.equal(watcher.request(), false);
    current.phase = 'running'; watcher.stop(); assert.equal(watcher.request(), false); assert(timers[0].canceled);
    assert.equal(children.length, 1); assert.deepEqual(errors, []);
  });
  await check('queued explicit disable retires after pending start without admitting another start', () => {
    const children = [];
    const current = { phase: 'running', instanceId: INSTANCE, bootId: BOOT, pid: 101, port: 8081,
      config: { tunnelBackup: { enabled: true } } };
    const watcher = createTunnelWatchdog({ base: '/synthetic', context: () => current }, { platform: 'win32',
      spawn() { const child = new EventEmitter(); child.pid = 700 + children.length; child.unref = () => {}; children.push(child); return child; } });
    assert.equal(watcher.request(), true); current.config.tunnelBackup.enabled = false;
    assert.equal(watcher.request({ retireBackup: true }), false); assert.equal(children.length, 1);
    children[0].emit('close', 0); assert.equal(children.length, 2);
    children[1].emit('close', 0); assert.equal(watcher.request(), false); watcher.stop();
  });
  await check('disabled watchdog admits maintenance only for saved managed state, never none or unsupported', () => {
    const children = [];
    const current = { phase: 'running', instanceId: INSTANCE, bootId: BOOT, pid: 101, port: 8081,
      config: { tunnelBackup: { enabled: false } } };
    const watcher = createTunnelWatchdog({ base: '/synthetic', context: () => current }, { platform: 'win32',
      spawn(exe, args) { assert(!args.includes('--refresh-slot'));
        const child = new EventEmitter(); child.pid = 700; child.unref = () => {}; children.push(child); return child; } });
    assert.equal(watcher.request(), false); current.managed = true; assert.equal(watcher.request(), true);
    children[0].emit('close', 0); current.config.tunnelProvider = 'none'; assert.equal(watcher.request(), false);
    current.config.tunnelProvider = 'cloudflare-named'; assert.equal(watcher.request(), false);
    assert.equal(children.length, 1); watcher.stop();
  });
  await check('single Quick reprobe is bound to this gateway and never requests replacement', () => {
    const origin = 'https://pending.trycloudflare.com';
    const status = { instanceId: INSTANCE, gateway: { port: 8081, bootId: BOOT, running: true },
      tunnel: { disabled: false, running: true, reachable: false, issue: 'dns-pending', pendingOrigin: origin } };
    const current = { phase: 'running', instanceId: INSTANCE, bootId: BOOT, pid: 101, port: 8081,
      config: {}, singleStatus: status };
    let calls = 0;
    const watcher = createTunnelWatchdog({ base: '/synthetic', context: () => current }, { platform: 'win32',
      spawn(exe, args) {
        assert(args.includes('--verify-single') && args.includes('--repair-tunnels') && !args.includes('--refresh-slot'));
        calls++;
        const child = new EventEmitter(); child.pid = 800; return child;
      } });
    for (const bad of [{ bootId: INSTANCE }, { instanceId: BOOT }, { port: 8082 },
      { config: { tunnelProvider: 'none' } }, { config: { tunnelDomainMode: 'fixed' } }])
      assert.equal(api.pendingQuickOrigin(status, { ...current, ...bad }), null);
    for (const bad of [{ issue: 'rate-limited' }, { url: origin }, { pendingOrigin: 'https://example.org' },
      { pendingOrigin: origin + '/k/private' }, { reachable: true }, { running: false }])
      assert.equal(api.pendingQuickOrigin({ ...status, tunnel: { ...status.tunnel, ...bad } }, current), null);
    assert.equal(watcher.request({ refreshRole: 'primary' }), false);
    assert.equal(watcher.request(), true);
    assert.equal(watcher.request(), false);
    assert.equal(calls, 1);
    watcher.stop();
  });
  await check('single check publishes only after the same gateway answers both probes', async () => {
    const code = fs.readFileSync(path.join(__dirname, 'gateway-daemon.js'), 'utf8');
    const daemon = code.slice(code.indexOf('async function runDaemon()'), code.indexOf('if (require.main === module)'));
    const origin = 'https://pending.trycloudflare.com';
    for (const scenario of ['healthy', 'still-down', 'changed-boot', 'disabled', 'became-managed', 'changed-origin']) {
      let calls = 0, managed = false, saved = null, notified = null;
      const config = {};
      const status = { instanceId: INSTANCE, gateway: { port: 8081, bootId: BOOT, running: true },
        tunnel: { disabled: false, running: true, reachable: false, issue: 'dns-pending', pendingOrigin: origin },
        entries: {} };
      const context = {
        __filename: 'gateway-daemon.js', LOG_DIR: '/fixture', STATUS_FILE: 'status', path,
        process: { argv: ['--repair-tunnels', '--verify-single', '--port', '8081', '--expected-boot', BOOT,
          '--expected-instance', INSTANCE, '--expected-pid', '101'] },
        cfg: { BASE: '/fixture', loadConfig: () => config },
        createDaemonOperationLease: () => ({ checkpoint() {}, bindInstallation() {}, quiesce() {}, release() {} }),
        log() {}, writeProbeState() {}, readAccessKey: () => 'fixture',
        fs: { existsSync: () => managed, readFileSync: name => name === 'status' ? JSON.stringify(status) :
          name.endsWith('instance.json') ? JSON.stringify({ instanceId: INSTANCE }) : 'fixture-secret' },
        require: name => { assert.equal(name, './tunnel-state.js'); return api; },
        probeGateway: async () => ++calls === 2 && scenario === 'changed-boot' ? null : { bootId: BOOT },
        tunnel: { providerPolicy: () => ({ enabled: true }), probeUrl: async (url, timeout, options) => {
          assert.equal(url, origin); assert.equal(options.expectedBootId, BOOT);
          if (scenario === 'disabled') config.tunnelProvider = 'none';
          if (scenario === 'became-managed') managed = true;
          if (scenario === 'changed-origin') status.tunnel.pendingOrigin = 'https://other.trycloudflare.com';
          return { ok: scenario !== 'still-down', ms: 24 };
        } },
        writeStatus: value => { saved = value; },
        notifyUrlChange: async value => { notified = value; }
      };
      await require('node:vm').runInNewContext(daemon + '\nrunDaemon()', context);
      assert.equal(notified, scenario === 'healthy' ? origin : null, scenario);
      if (scenario === 'healthy') {
        assert.equal(saved.entries.wan, origin + '/k/fixture#k=fixture-secret');
        assert.equal(saved.tunnel.pendingOrigin, null);
        assert.equal(saved.tunnel.reachable, true);
      } else assert.equal(saved, null, scenario);
    }
  });
  await check('single Quick cooldown admits one Windows retry with fresh process and gateway evidence', async () => {
    const code = fs.readFileSync(path.join(__dirname, 'gateway-daemon.js'), 'utf8');
    const daemon = code.slice(code.indexOf('async function runDaemon()'), code.indexOf('if (require.main === module)'));
    const origin = 'https://single.trycloudflare.com';
    for (const mode of ['ok', 'limited-again', 'early', 'stale-log', 'unknown', 'occupied', 'not-windows',
      'gateway-changed', 'config-changed', 'managed', 'probe-down', 'wrong-boot', 'duplicate']) {
      let calls = 0, launches = 0, managed = false, notified = null, published = 0;
      const retryAt = Date.now() + (mode === 'early' ? 60000 : -1);
      const config = { tunnelProvider: 'auto' };
      const status = { instanceId: INSTANCE, gateway: { port: 8081, bootId: BOOT, running: true },
        tunnel: { disabled: false, running: false, reachable: null, issue: 'rate-limited', retryAt }, entries: {} };
      if (mode === 'wrong-boot') status.gateway.bootId = INSTANCE;
      const platform = mode === 'not-windows' ? 'linux' : 'win32';
      const target = { phase: 'running', instanceId: INSTANCE, bootId: BOOT, pid: 101, port: 8081,
        config, singleStatus: status };
      const watcher = createTunnelWatchdog({ base: '/test', context: () => target }, { platform,
        spawn(exe, args) {
          assert(args.includes('--retry-single') && !args.includes('--refresh-slot'));
          return new EventEmitter();
        } });
      const due = !['not-windows', 'early', 'wrong-boot'].includes(mode);
      assert.equal(watcher.request(), due, mode);
      assert.equal(watcher.request(), false);
      watcher.stop();
      const adapter = { async list() {
        if (mode === 'config-changed') config.tunnelProvider = 'none';
        if (mode === 'managed') managed = true;
        return { state: mode === 'unknown' ? 'unknown' : 'ok', processes: mode === 'occupied' ? [{ pid: 8 }] : [] };
      } };
      const context = {
        __filename: 'gateway-daemon.js', LOG_DIR: '/fixture', STATUS_FILE: 'status', path,
        process: { platform, argv: ['--repair-tunnels', '--retry-single', '--port', '8081', '--expected-boot', BOOT,
          '--expected-instance', INSTANCE, '--expected-pid', '101'] },
        cfg: { BASE: '/fixture', loadConfig: () => ({ ...config }), detectTunnelProviders: () => ({ cloudflared: '/fixture/cloudflared' }) },
        createDaemonOperationLease: () => ({ checkpoint() {}, bindInstallation() {}, quiesce() {}, release() {} }),
        log() {}, writeProbeState() {}, readAccessKey: () => 'fixture',
        fs: { existsSync: () => managed, writeFileSync() {}, readFileSync: name => name === 'status' ? JSON.stringify(status) :
          name.endsWith('instance.json') ? JSON.stringify({ instanceId: INSTANCE }) : 'fixture-secret' },
        require: name => {
          if (name === './tunnel-process.js') return { createProcessAdapter: () => adapter };
          assert.equal(name, './tunnel-state.js'); return api;
        },
        probeGateway: async () => ++calls === 2 && mode === 'gateway-changed' ? null : { bootId: BOOT },
        tunnel: { providerPolicy: () => ({ enabled: true }),
          quickRateLimitUntil: () => mode === 'stale-log' ? retryAt - 5 :
            launches && mode === 'limited-again' ? retryAt + 3600000 : retryAt,
          startCloudflareQuick: async (exe, port, admission) => {
            assert.equal(exe, '/fixture/cloudflared'); assert.equal(port, 8081);
            admission.beforeMutation(); launches++;
            return { url: mode === 'limited-again' ? null : origin };
          },
          probeUrl: async (url, timeout, options) => {
            assert.equal(url, origin); assert.equal(options.expectedBootId, BOOT);
            return { ok: mode !== 'probe-down', ms: 15 };
          }
        },
        writeStatus: value => { Object.assign(status, value); if (value.entries.wan) published++; },
        notifyUrlChange: async value => { notified = value; }
      };
      const invoke = () => require('node:vm').runInNewContext(daemon + '\nrunDaemon()', context);
      await invoke();
      if (mode === 'duplicate') await invoke();
      const started = ['ok', 'duplicate', 'limited-again', 'probe-down'].includes(mode);
      const success = mode === 'ok' || mode === 'duplicate';
      assert.equal(launches, started ? 1 : 0, mode);
      assert.equal(published, success ? 1 : 0, mode);
      assert.equal(notified, success ? origin : null, mode);
      if (mode === 'limited-again') assert.equal(status.tunnel.retryAt, retryAt + 3600000);
      if (mode === 'probe-down') assert.equal(api.pendingQuickOrigin(status, target), origin);
    }
  });
  console.log(`Dual tunnel runtime: ${passes} synthetic groups passed.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
