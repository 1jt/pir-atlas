// Deterministic arithmetic and state checks for the illustrated example.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const code = fs.readFileSync(path.join(__dirname, 'flow.js'), 'utf8');
const {db, initial, query, answer} = vm.runInNewContext(code + '\npiano');
const snapshot = JSON.stringify(initial);
const example = query(6);
assert.deepEqual([...example.used.set],[1,6,8,13]);
assert.deepEqual([...example.request],[1,5,8,13]);
assert.deepEqual([example.used.p,example.reply,example.spare.value,example.value],[3,13,7,9]);
assert.deepEqual([...example.fresh.set],[2,6,9,15]);
assert.deepEqual([example.backup.p,example.fresh.p],[15,6]);

function check(t) {
    const {before, after, used, backup, spare, request, fresh, x, j, k} = t;
    assert.equal(j,Math.floor(x/4));
    assert.equal(k,before.rows.findIndex(row=>row.set.includes(x)));
    assert.equal(used.set[j],x);
    assert.equal(backup.set[j],null);
    assert.equal(request.length,4);
    assert.equal(spare.value,db[spare.r]);
    for (let b=0;b<4;b++) {
        assert.equal(Math.floor(request[b]/4),b);
        assert.equal(request[b], b===j ? spare.r : used.set[b]);
        assert.equal(fresh.set[b], b===j ? x : backup.set[b]);
        if (b!==k) assert.equal(after.rows[b],before.rows[b]);
        if (b!==j) {
            assert.equal(after.backups[b],before.backups[b]);
            assert.equal(after.replacements[b],before.replacements[b]);
        }
    }
    assert.equal(t.reply,answer(request));
    assert.equal(t.value,db[x]);
    assert.equal(fresh.p,answer(fresh.set));
    assert.equal(after.rows[k],fresh);
    assert.equal(after.backups[j],null);
    assert.equal(after.replacements[j],null);
    assert.throws(()=>query(x,after));
}
let collisions=0;
for (let i=0;i<db.length;i++) {
    const first = query(i);
    check(first);
    if (first.spare.r===i) {
        collisions++;
        assert.equal(first.used.p, first.reply);
    }
    const second = query(first.next,first.after);
    check(second);
    assert.equal(second.used,first.fresh);
    assert.notEqual(second.j,first.j);
    assert.equal(JSON.stringify(initial),snapshot);
}
assert.equal(collisions,4);
console.log('Piano OK. All 16 targets, 4 coincident replacements and 16 follow-up queries.');
