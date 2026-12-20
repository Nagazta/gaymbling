import test from 'node:test';import assert from 'node:assert/strict';
import {ROULETTE_ORDER,FORTUNE_SEGMENTS,landingRotation,wheelMarkup} from '../motion.js';
import {resolve} from '../games.js';
test('European wheel includes all 37 unique pockets',()=>assert.deepEqual([...ROULETTE_ORDER].sort((a,b)=>a-b),Array.from({length:37},(_,i)=>i)));
test('pointer aligns exactly to resolved sector across both wheels',()=>{for(const count of [37,8])for(let i=0;i<count;i++){const value=landingRotation(i,count)+i*360/count;assert.ok(Math.abs(value-1080)<1e-7)}});
test('fortune wheel retains selected segment even when values repeat',()=>{for(let i=0;i<8;i++){const o=resolve('wheel',null,{},()=>(i+.5)/8);assert.equal(o.values[1],i);assert.equal(o.factor,FORTUNE_SEGMENTS[i]);assert.match(wheelMarkup('wheel',i),/wheel-disc/)}});
test('roulette presentation includes exact outcome sector',()=>{for(let i=0;i<37;i++){const o=resolve('roulette','Red',{},()=>(i+.5)/37);const index=ROULETTE_ORDER.indexOf(o.values[0]);assert.ok(index>=0);assert.ok(wheelMarkup('roulette',index).includes('--rotation:'+landingRotation(index,37)+'deg'))}});
