import assert from 'node:assert/strict';
import test from 'node:test';
import {steps, available, restoreBoard} from '../src/lib/node-map.ts';
import {topics, destination} from '../src/lib/course.ts';
import {network} from '../src/lib/potential.ts';

test('К цели ведут все шесть порядков разбора ветвей', () => {
  for (const order of ['123','132','213','231','312','321']) {
    const done = new Set([0]);
    for (const id of order) {
      assert.equal(available(4, done),false);
      assert.equal(available(+id,done),true);
      done.add(+id);
    }
    for (const i of [4,5,6]) {
      assert.equal(available(i, done),true);
      done.add(i);
    }
    assert.equal(done.size,steps.length);
  }
});

test('Восстановление доски учитывает помощь и потерянные основания', () => {
  const {done,direct}=restoreBoard('["shown",null,"solved","solved","shown"]');
  assert.deepEqual([...done],[0,2,3]);
  assert.deepEqual([...direct],[0]);
  assert.equal(restoreBoard('oops').done.size,0);
});

test('На каждом круге обе темы получают собственное задание', () => {
  const destinations=new Set();
  for (const [i,topic] of topics.entries()) {
    for (const round of [1,2,3]) {
      const url=destination(i,round);
      assert.ok(url.startsWith('razvoroty/'+topic.slug+'/?round='+round+'#'));
      if(round>1) assert.match(url,/#task-/);
      destinations.add(url.split('?')[0]+url.split('#')[1]);
    }
  }
  assert.equal(destinations.size,6);
});

test('Баланс, знаки, смена нуля и точки перехода во всём диапазоне опыта', () => {
  for(let emf=0;emf<=16;emf+=.5) {
    const {a,b,d,currents}=network(emf,'B');
    const other=network(emf,'A');
    assert.equal(b,0);
    assert.equal(other.a,0);
    assert.equal(a-d,4);
    assert.equal(other.d-other.b,d-b);
    assert.deepEqual(currents,other.currents);
    const [l,m,r]=currents;
    assert.equal(l+m+r,0);
    assert.equal(emf+2*l,a-b);
    assert.equal(4*m,d-b);
    assert.equal(4*r,a-b);
    assert.equal(m===0,emf===6);
    assert.equal(l===0,emf===2);
    assert.equal(Math.sign(m),Math.sign(emf-6));
    assert.equal(emf*l+4*m+2*l*l+4*m*m+4*r*r,0);
  }
  assert.deepEqual(network(12,'B').currents,[-2.5,0.75,1.75]);
});
