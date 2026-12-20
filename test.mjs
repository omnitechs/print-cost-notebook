import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimate} from './estimate.mjs';
import sample from './example.json' with {type:'json'};
test('shell plus quarter infill, waste and one setup',()=>{
 const r=estimate(sample);
 assert.equal(r.grams,50);
 assert.equal(r.material,1);
 assert.ok(Math.abs(r.batch-10.12)<1e-8);
});
test('solid part',()=>assert.equal(estimate({...sample,infillPercent:100}).grams,122));
test('invalid inputs',()=>{
 for(const delta of [{quantity:0},{skinCm3:101},{watts:-1},{hours:NaN},{infillPercent:110}])
  assert.throws(()=>estimate({...sample,...delta}));
});
