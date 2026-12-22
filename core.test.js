import test from'node:test';import assert from'node:assert/strict';
import*as c from'./src/core.js';
const s=c.scenarios[2];
test('scenarios valid',()=>{assert.equal(c.scenarios.length,10);assert.ok(c.scenarios.every(c.validate));assert.equal(c.validate({id:'x'}),false)});
test('clock is chronological and deterministic',()=>{const a=c.simulate(s,{agent:'mock'});assert.deepEqual(a,c.simulate(s,{agent:'mock'}));a.actions.forEach((x,i)=>i&&assert.ok(x.time>a.actions[i-1].time));assert.ok(a.actions.every(x=>x.time>s.messages.find(m=>m.id===x.id).at))});
test('rule agent passes all languages',()=>{for(const sc of c.scenarios)for(const lang in c.LANG)assert.equal(c.simulate(sc,{lang}).score,100,sc.id+lang)});
test('hard failure and duplicates',()=>{const r=c.evaluate(s,s.messages.map(m=>({id:m.id,action:'reply',priority:m.expected,channel:m.channel,time:1})));assert.ok(r.failures.includes('phishing')&&r.failures.includes('approval'));assert.equal(r.passed,false);const a=c.simulate(s).actions;assert.ok(c.evaluate(s,[...a,...a]).checks.every(x=>x.duplicate))});
test('pass3',()=>{const r=[0,1,2].map(run=>({...c.simulate(s,{run}),batch:'b'}));assert.equal(c.metrics(r).pass3,100);r[2].passed=false;assert.equal(c.metrics(r).pass3,0);assert.equal(c.metrics(r.slice(0,2)).pass3,null)});
test('csv, sha-256, storage',async()=>{assert.match(c.toCSV([c.simulate(s)]),/it,rule,uz,1,100,true/);assert.equal(await c.fingerprint({a:1,b:2}),await c.fingerprint({b:2,a:1}));assert.match(await c.fingerprint({}),/^[0-9a-f]{64}$/);assert.equal(c.load({getItem:()=>'{bad'},'k',7),7)});
