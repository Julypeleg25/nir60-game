import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SURPRISES,nextSurprise,surpriseDelay} from './nir-roamers-schedule.js';
test('all five scenes can be selected and no immediate repeat',()=>{const scenes=Object.keys(SURPRISES);for(const prev of scenes){const found=new Set(Array.from({length:4},(_,i)=>nextSurprise(prev,()=>i/4)));assert.equal(found.size,4);assert.ok(!found.has(prev));}assert.equal(SURPRISES.bread.duration>8000,true)});
test('surprise intervals are within configured ranges',()=>{assert.equal(surpriseDelay(true,()=>0),7000);assert.equal(surpriseDelay(true,()=>.99999),12999);assert.equal(surpriseDelay(false,()=>0),20000);assert.equal(surpriseDelay(false,()=>.99999),40000)});
