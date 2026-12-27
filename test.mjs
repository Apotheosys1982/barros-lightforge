import {shafts} from './src/index.js'
import assert from 'node:assert/strict'
const p={plane:5,bottom:2,top:6,pitch:3,strength:.00065,samples:14}
assert.match(shafts(p),/i<14;/)
assert.ok(shafts(p)!==shafts({...p,plane:-3}))
for(const bad of [{plane:'x'},{pitch:0},{top:2},{samples:65}])assert.throws(()=>shafts({...p,...bad}))
import {optics} from './src/index.js'
assert.match(optics(),/vec3 perceive/)
assert.ok(optics()!==optics({fringe:0}))
for(const scatter of [-1,NaN,Infinity,1,'0'])assert.throws(()=>optics({scatter}))
