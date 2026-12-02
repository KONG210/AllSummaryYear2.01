const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const appScript = scripts.find(s => s.includes('const SUBJECTS'));
const config = appScript.slice(0, appScript.indexOf('const GROUPS'));
const { SUBJECTS } = vm.runInNewContext(config + ';({SUBJECTS});');
const web = SUBJECTS.find(s => s.id === 'web');
const quiz = JSON.parse(fs.readFileSync(path.join(root, 'content/quiz/web.json'), 'utf8'));
const nums = [1,2,3,4,5,6,9,10,11,12,13,14];
test('saved legacy question indexes still refer to the same questions and answers', () => {
  const fingerprints = JSON.parse(fs.readFileSync(path.join(__dirname,'legacy-web-quiz-fingerprints.json'),'utf8'));
  for (const [id, {count, sha256}] of Object.entries(fingerprints)) {
    const prefix = quiz[id].slice(0,count);
    assert.equal(createHash('sha256').update(JSON.stringify(prefix)).digest('hex'),sha256,id);
  }
});
test('all supplied lectures are readable through the existing chapter catalog', () => {
  for (const n of nums) {
    const id = `web-${String(n).padStart(2, '0')}`;
    assert.equal(web.chapters.find(c => c.id === id)?.st, 'ready', `${id} must be ready`);
    for (const suffix of ['', '-quick']) assert.ok(fs.statSync(path.join(root, `content/${id}${suffix}.md`)).size > 150);
  }
  assert.ok(web.chapters.some(c => c.id === 'web-review' && c.st === 'ready'));
});
test('the theory pool covers 45 topics and 135 questions with valid answers and sources', () => {
  const pool = Object.values(quiz).flat().filter(q => q.theory241);
  assert.equal(pool.length, 135);
  assert.equal(new Set(pool.map(q => q.topic)).size, 45);
  for (const n of nums) assert.ok(quiz[`web-${String(n).padStart(2,'0')}`].some(q => q.theory241));
  for (const q of pool) {
    assert.ok(q.c.length >= 3 && new Set(q.c).size === q.c.length);
    assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.c.length);
    assert.equal(q.why.length, q.c.length);
    assert.ok(q.why.every(w => w.includes('.pdf') && w.includes('PDF')));
  }
});
test('new notes retain literal code text and the corrected class-state explanation', () => {
  const read = id => fs.readFileSync(path.join(root, `content/${id}.md`),'utf8');
  assert.ok(read('web-05').includes('||'));
  assert.ok(read('web-14').includes('this.setState'));
  assert.ok(!read('web-14').includes('useState'));
  assert.ok(read('web-01').includes('&lt;html&gt;'));
  assert.ok(read('web-review').includes('7–8'));
});
test('every inline script parses', () => {
  for (const script of scripts) new vm.Script(script);
});
test('theory practice stays separate from the previously labeled real-quiz set', () => {
  const topicScript = appScript.slice(appScript.indexOf('const EXAM_TOPICS ='), appScript.indexOf('const examActive'));
  const { topics, filter } = vm.runInNewContext(topicScript + ';({topics:EXAM_TOPICS,filter:filterExamTopic});');
  const pool = [
    {cid:'web-12', q:'existing lecture quiz'},
    {cid:'web13t-rest', q:'existing topical quiz'},
    {cid:'web-12', theory241:true, q:'new theory recall'},
    {cid:'web-01', theory241:true, q:'new HTML recall'},
    {cid:'net-4', q:'other subject'}
  ];
  const real = filter(pool, topics.find(t => t.k === 'web-q'));
  assert.equal(real.length, 2);
  assert.ok(real.every(q => !q.theory241));
  const theory = filter(pool, topics.find(t => t.k === 'web-theory'));
  assert.equal(theory.length, 2);
  assert.ok(theory.every(q => q.theory241));
});
