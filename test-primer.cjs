// Run "node test-primer.cjs". Checks the teaching model, not cryptographic security.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, 'primer.js'), 'utf8');
const {data,dual,homomorphic,blocks} = vm.runInNewContext(code+'\npirDemo', {
  document:{addEventListener(){}}
});
const permutations = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let total=0;
for(let i=0;i<data.length;i++){
  const masksA=new Set(), masksB=new Set();
  for(let mask=0;mask<512;mask++){
    const {a,b,value}=dual(i,mask);
    assert.equal(value,data[i]);
    assert.equal(a.findIndex((v,j)=>v!==b[j]),i);
    assert.equal(a.filter((v,j)=>v!==b[j]).length,1);
    masksA.add(a.join(''));masksB.add(b.join(''));
    total++;
  }
  assert.equal(masksA.size,512);assert.equal(masksB.size,512);
  const inner=homomorphic(i);
  assert.equal(inner.value,data[i]);
  assert.equal(inner.products.filter(Boolean).length,1);
  assert.equal(inner.weights.indexOf(1),i);
  total++;

  // All 6³ permutations, all 3³ choices of replacement entries, including
  // a replacement equal to the requested entry. Count visible triples per target.
  const seen=new Map();
  for(const p of permutations)for(const q of permutations)for(const r of permutations){
    const groups=p.map((v,k)=>[v,3+q[k],6+r[k]]);
    for(let a=0;a<3;a++)for(let b=3;b<6;b++)for(let c=6;c<9;c++){
      const {read,group,value}=blocks(i,{groups,spares:[a,b,c]});
      assert.equal(value,data[i]);
      assert(group.includes(i));
      read.forEach((id,j)=>assert.equal(Math.floor(id/3),j));
      const key=read.join('');
      seen.set(key,(seen.get(key)||0)+1);
      total++;
    }
  }
  assert.equal(seen.size,27);
  for(const count of seen.values())assert.equal(count,216);
}
console.log(total+' example queries passed.');
