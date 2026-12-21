import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('// BEGIN UI')[0];
const context=vm.createContext({});vm.runInContext(source,context);const f=s=>vm.runInContext(s,context);
test('parses CSV and rejects invalid input',()=>{assert.equal(f("parsePairs('strain,stress\\n0,0\\n0.1,100').length"),2);assert.throws(()=>f("parsePairs('0,0\\n1,bad')"))});
test('force and displacement convert to MPa and strain',()=>{assert.equal(f("normalizeCurve([[0,0],[1,1000]],'load',10,50)[1][1]"),100);assert.equal(f("normalizeCurve([[0,0],[1,1000]],'load',10,50)[1][0]"),.02)});
test('proper modulus, proof stress, peak and area from synthetic data',()=>{const r=f("curveAnalysis([[0,0],[.0005,100],[.001,200],[.0015,300],[.002,300],[.003,300],[.004,300],[.01,400],[.02,350]],0,.001)");assert.ok(Math.abs(r.E-200000)<1e-6);assert.ok(Math.abs(r.proof[1]-300)<1e-6);assert.equal(r.peak[1],400);assert.equal(r.end[0],.02);assert.ok(r.work>0)});
test('rejects inadequate fits and non-monotone strain',()=>{assert.throws(()=>f("curveAnalysis([[0,0],[.001,100]],0,.001)"));assert.throws(()=>f("normalizeCurve([[0,0],[0,10]],'strain',1,1)"))});
test('no proof stress on purely elastic data',()=>assert.equal(f("curveAnalysis([[0,0],[.0005,100],[.001,200],[.002,400],[.003,600]],0,.001).proof"),null));
