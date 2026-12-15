// Run with node test-primer.cjs. Arithmetic tests only, no browser or packages.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const context = vm.createContext({
  crypto: require('node:crypto').webcrypto,
  document: { addEventListener() {} }
});
const code = fs.readFileSync(path.join(__dirname, 'primer.js'), 'utf8');
const { seatDB, labPower, sealedSelection, matrixSelection, blockSelection,
        keywordSelection } = vm.runInContext(code + '\n({ seatDB, labPower, sealedSelection, matrixSelection, blockSelection, keywordSelection })', context);

let count=0;
for (let pos=0;pos<16;pos++) {
  const value=seatDB.flat()[pos];
  for (let trial=0;trial<100;trial++) {
    const p=sealedSelection(pos);
    assert.equal(p.plain,value);
    // Check all 16 ciphertexts independently, including the entries with value zero.
    p.query.forEach((c,i)=>{
      const decrypted=(labPower(BigInt(c),30n,5929n)-1n)/77n*18n%77n;
      assert.equal(Number(decrypted),Number(pos===i));
    });
    const b=blockSelection(pos);
    assert.equal(b.plain,value);
    assert(b.group.includes(pos));
    b.query.forEach((id,r)=>{
      assert.equal(Math.floor(id/4),r);
      assert.equal(id,r===Math.floor(pos/4)?b.replace:b.group[r]);
    });
    count+=2;
  }
  // All four-coordinate noise vectors, including negative residues near q.
  for(let v=0;v<81;v++){
    const e=Array.from({length:4},(_,i)=>Math.floor(v/3**i)%3-1);
    for (const s of [[0,0],[4095,4095],undefined]){
      const m=matrixSelection(pos,s,e);
      assert.equal(m.plain,value);
      m.column.forEach((n,r)=>assert.equal(n,seatDB[r][pos%4]));
      count++;
    }
  }
}
for(let k=0;k<=4;k++){
  const match=keywordSelection(k);
  assert.equal(match.hit,k===4?0:1);
  match.reply.forEach((v,i)=>assert.equal(v,k===4?0:seatDB[i][k]));
  if(k===4)assert.equal(match.plain,null);
  count++;
}
console.log(count+' single-server example queries passed.');
