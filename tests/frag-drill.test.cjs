const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const appScript = scripts.find(s => s.includes('const SUBJECTS'));

function loadCalcEngine() {
  const start = appScript.indexOf('const ipI =');
  const end = appScript.indexOf('function renderFragLearn(');
  assert.ok(start !== -1 && end !== -1 && end > start, 'calc engine slice bounds must exist');
  const slice = appScript.slice(start, end);
  const ctx = {
    esc: s => String(s),
    shuffle: a => a.slice(),
    store: { get: (_k, d) => d, set: () => {} },
    Math, Number, String, Array, Object, Set
  };
  return vm.runInNewContext(
    slice + ';({normCalc, FRAG_PRESETS, buildFragProblem, genFragSpec, buildFragLesson, genSubnet, genDivide, genVlsm});',
    ctx
  );
}

test('every inline script in index.html still parses', () => {
  for (const script of scripts) new vm.Script(script);
});

test('Quiz 1 preset (4,000B / MTU 1,500) matches slide 4-20 values', () => {
  const { FRAG_PRESETS, buildFragProblem } = loadCalcEngine();
  const P = buildFragProblem(FRAG_PRESETS.q1);
  assert.equal(P.max, 1480);
  assert.equal(P.n, 3);
  assert.equal(P.divisible, true);
  assert.equal(P.id, null);
  assert.deepEqual(
    JSON.parse(JSON.stringify(P.rows.map(r => r.cells))),
    [
      [1480, '0 - 1479', 1500, 1, 0],
      [1480, '1480 - 2959', 1500, 1, 185],
      [1040, '2960 - 3999', 1060, 0, 370]
    ]
  );
});

test('Quiz 2 preset (3,200B / MTU 1,000 / IP ID 8888) matches slide annotations', () => {
  const { FRAG_PRESETS, buildFragProblem } = loadCalcEngine();
  const P = buildFragProblem(FRAG_PRESETS.q2);
  assert.equal(P.raw, 980);
  assert.equal(P.max, 976);
  assert.equal(P.divisible, false);
  assert.equal(P.n, 4);
  assert.equal(P.id, 8888);
  assert.deepEqual(
    JSON.parse(JSON.stringify(P.rows.map(r => r.cells))),
    [
      [976, '0 - 975', 996, 1, 0],
      [976, '976 - 1951', 996, 1, 122],
      [976, '1952 - 2927', 996, 1, 244],
      [272, '2928 - 3199', 292, 0, 366]
    ]
  );
  assert.deepEqual(JSON.parse(JSON.stringify(P.rows.map(r => r.remBefore))), [3200, 2224, 1248, 272]);
});

test('random fragmentation problems preserve RFC invariants', () => {
  const { genFragSpec, buildFragProblem } = loadCalcEngine();
  for (let i = 0; i < 50; i++) {
    const P = buildFragProblem(genFragSpec('rand'));
    assert.equal(P.max % 8, 0);
    assert.ok(P.max <= P.mtu - 20 && P.max + 8 > P.mtu - 20);
    assert.ok(P.n >= 2);
    assert.equal(P.rows.length, P.n);
    assert.equal(P.rows.reduce((s, r) => s + r.d, 0), P.data);
    let expectedStart = 0;
    P.rows.forEach((r, idx) => {
      assert.equal(r.st, expectedStart);
      assert.equal(r.end, r.st + r.d - 1);
      assert.equal(r.total, r.d + 20);
      assert.equal(r.offset, r.st / 8);
      assert.ok(Number.isInteger(r.offset));
      assert.equal(r.mf, idx < P.n - 1 ? 1 : 0);
      if (idx < P.n - 1) assert.equal(r.d, P.max);
      expectedStart += r.d;
    });
    assert.equal(expectedStart, P.data);
  }
});

test('normCalc handles commas, byte ranges, Thai words, and preserves IP addresses', () => {
  const { normCalc } = loadCalcEngine();
  assert.equal(normCalc('1,480'), normCalc(1480));
  assert.equal(normCalc('1,480 bytes'), normCalc(1480));
  assert.equal(normCalc('Byte 0 ถึง 975'), normCalc('0 - 975'));
  assert.equal(normCalc('0–975'), normCalc('0 - 975'));
  assert.equal(normCalc('0..975'), normCalc('0 - 975'));
  assert.equal(normCalc('Byte 1,480 ถึง Byte 2,959'), normCalc('1480 - 2959'));
  assert.equal(normCalc('10.20.30.1 – 10.20.30.126'), normCalc('10.20.30.1 - 10.20.30.126'));
  assert.equal(normCalc('255.255.255.192'), '255.255.255.192');
  assert.equal(normCalc('/26'), normCalc('26'));
  assert.equal(normCalc('VLAN 20'), normCalc('20'));
});

test('buildFragLesson covers every table cell for presets and datagram mode', () => {
  const { FRAG_PRESETS, buildFragProblem, buildFragLesson } = loadCalcEngine();
  for (const spec of [FRAG_PRESETS.q1, FRAG_PRESETS.q2, { data: 3980, mtu: 1500, hdr: 20, totalMode: true, id: 4321, preset: 'rand' }]) {
    const P = buildFragProblem(spec);
    const steps = buildFragLesson(P);
    const cells = steps.filter(s => s.cell).map(s => s.cell.join(':'));
    assert.equal(cells.length, P.n * 5);
    assert.equal(new Set(cells).size, P.n * 5);
    assert.ok(steps[steps.length - 1].end);
  }
});

test('sidebar, home hub, and routes expose #frag and #fraglearn', () => {
  assert.ok(html.includes('href="#frag"'));
  assert.ok(html.includes('href="#fraglearn"'));
  assert.ok(html.includes('if (h === "frag" || h.startsWith("frag:")) return renderFrag('));
  assert.ok(html.includes('if (h === "fraglearn" || h.startsWith("fraglearn:")) return renderFragLearn('));
});
