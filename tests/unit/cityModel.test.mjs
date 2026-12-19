import test from 'node:test';
import assert from 'node:assert/strict';
import { cityModel } from '../../src/scene/CityModel.js';
import { cities } from '../../src/scene/Atlas.js';

for(let id=1;id<cities.length;id++)test(cities[id]+' has three volumetric particle models',()=>{
  let seed=1214;
  for(let n=1;n<=3;n++){
    const {mesh,dust,size}=cityModel(id,n,()=> (seed=seed*16807%2147483647)/2147483647);
    assert.ok(Math.min(...size.toArray())>40);
    assert.equal(mesh.boundingBox.min.y,0);
    dust.computeBoundingBox();
    assert.ok(dust.boundingBox.max.z>10 && dust.boundingBox.min.z< -10);
    assert.ok(dust.attributes.position.count>30000);
    for(const g of [mesh,dust]){
      assert.equal(g.attributes.position.count,g.attributes.albedo.count);
      assert.ok(g.attributes.position.array.every(Number.isFinite));
      g.dispose();
    }
  }
});
