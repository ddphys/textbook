import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkAnswer, gradeTasks, validateRule } from '../src/lib/answer.ts';

// Exercise the actual numeric rules in both published chapters.
const cases = {
  'most-90': ['30', '29.5', '30.5'],
  'ves-na-mostu': ['12', '11.9', '12.1'],
  'mertvaya-petlya': ['25', '24.5', '25.5'],
  'shayba-na-polusfere': ['20', '19.9', '20.1'],
  'uzly-v1-v': ['0', '-0.009', '0.001'],
  'uzly-v1-a': ['3.438', '3.43', '3.439'],
  'uzly-v1-r4': ['10', '9.5', '10.5'],
  'uzly-v2-a': ['10.083', '10.082', '10.084'],
  'uzly-v2-v': ['0', '-0.001', '0.009'],
  'uzly-v2-r3': ['25', '24.5', '25.5'],
  'uzly-most': ['0.857', '0.856', '0.866'],
};
const rules = new Map();
for (const chapter of ['uslovie-otryva', 'potencialy-uzlov']) {
  const url = new URL('../src/content/razvoroty/' + chapter + '.mdx', import.meta.url);
  for (const [tag] of readFileSync(url, 'utf8').matchAll(/<Answer\s[^>]*\/>/g)) {
    const id = /id="([^"]+)"/.exec(tag)[1];
    const correct = Number(/correct=\{([^}]+)\}/.exec(tag)[1]);
    const decimals = /decimals=\{(\d+)\}/.exec(tag)?.[1];
    const domain = /domain="([^"]+)"/.exec(tag)?.[1];
    const tolerance = /tolerance=\{([^}]+)\}/.exec(tag)?.[1];
    rules.set(id, { correct, domain, decimals: decimals && Number(decimals), tolerance: tolerance && Number(tolerance) });
  }
}

for (const [id, [good, low, high]] of Object.entries(cases)) {
  test(id, () => {
    const rule = rules.get(id);
    validateRule(rule);
    assert.equal(checkAnswer(good, rule), 'right');
    assert.equal(checkAnswer(good.replace('.', ','), rule), 'right');
    for (const bad of [low, high, good + (good.includes('.') ? '' : '.') + '00000000000000001']) {
      assert.notEqual(checkAnswer(bad, rule), 'right', bad);
    }
    assert.equal(checkAnswer('0', rule), good === '0' ? 'right' : rule.domain === 'positive' ? 'positive' : 'wrong');
  });
}

test('format, rounding and sign', () => {
  const rule = rules.get('uzly-v1-a');
  assert.equal(checkAnswer(' 3,4380 ', rule), 'right');
  assert.equal(checkAnswer('3438e-3', rule), 'right');
  assert.equal(checkAnswer('3.4375', rule), 'round');
  assert.equal(checkAnswer('24.5', rules.get('uzly-v2-r3')), 'round');
  assert.equal(checkAnswer('−0,009', rules.get('uzly-v1-v')), 'negative');
  assert.equal(checkAnswer('0,000', rules.get('uzly-v1-v')), 'right');
  assert.equal(checkAnswer('−2,5', {correct: -2.5}), 'right');
  for (const raw of ['', '0x0', '0 В', '0,0.0', '1e-999', '1e999', 'NaN', 'Infinity']) {
    assert.equal(checkAnswer(raw, {correct: 0}), 'invalid');
  }
});

test('inconsistent author rules stop the build', () => {
  assert.throws(() => validateRule({correct: 3.4375, decimals: 3}));
  assert.throws(() => validateRule({correct: 3.438, decimals: 3, tolerance: 0.01}));
  assert.throws(() => validateRule({correct: 0, domain: 'positive'}));
  assert.throws(() => validateRule({correct: NaN}));
});

test('a circuit needs all its answers, in either order', () => {
  for (const [values, expected] of [
    [[null, null, null], null], [[true, null, null], false],
    [[false, true, true], false], [[true, true, true], true],
  ]) {
    for (const sequence of [values, values.toReversed()]) {
      const fields = sequence.map(result => ({task: 'circuit', result}));
      const tasks = gradeTasks([...fields, {task: 'other', result: true}]);
      assert.equal(tasks.circuit, expected);
      assert.equal(tasks.other, true);
    }
  }
});
