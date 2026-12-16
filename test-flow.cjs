// Run the protocol without the DOM. The expected parities below are independent
// of the server's answer() and the client's preprocessing loop.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const code = fs.readFileSync(path.join(__dirname, 'flow.js'), 'utf8');
const {db, initial, query, answer, expand, preprocess, compactInitial, candidates, reconstruct,
    scanFrames, serverFrames} =
    vm.runInNewContext(code + '\npiano');
const block = x => Math.floor(x / 4);
const parity = (indices, records = db) => indices.reduce((v, i) => v ^ records[i], 0);
const blocks = [0, 1, 2, 3];

function checkTable(state, records, cut = 4, compact = false) {
    const {rows, backups, replacements} = state;
    assert.equal(rows.length, 8);
    assert.equal(backups.length, 4);
    assert.equal(replacements.length, 4);
    for (const [key, h] of rows.entries()) {
        assert.equal(h.key, key);
        assert.equal(h.override, null);
        assert.ok(!('set' in h));
        const indices = [...expand(h)];
        assert.deepEqual(indices.map(block), blocks);
        assert.equal(h.p, parity(indices.slice(0, cut), records));
    }
    for (const j of blocks) {
        assert.equal(backups[j].length, 2);
        const expectedDraws = [[3, 0], [5, 7], [11, 8], [12, 14]];
        assert.deepEqual(Array.from(replacements[j], h => h.r), compact || j >= cut ? [] : expectedDraws[j]);
        for (const [i, backup] of backups[j].entries()) {
            assert.equal(backup.key, 8 + 2 * j + i);
            assert.ok(!('set' in backup));
            const indices = [...expand(backup)];
            assert.deepEqual(indices.map(block), blocks);
            assert.equal(backup.p, parity(indices.filter((_, b) => b < cut && b !== j), records));
        }
        for (const {r, value} of replacements[j]) {
            assert.equal(block(r), j);
            assert.equal(value, records[r]);
        }
    }
}

// No mutable object (including a queue or its entries) may span two snapshots.
function checkDetached(items) {
    const seen = new Set();
    function visit(item) {
        if (!item || typeof item !== 'object') return;
        assert.ok(!seen.has(item), 'A later frame could change an earlier one');
        seen.add(item);
        Object.values(item).forEach(visit);
    }
    items.forEach(visit);
}

for (const compact of [false, true]) {
    const frames = scanFrames(compact);
    const final = compact ? compactInitial : initial;
    assert.equal(frames.length, 5);
    frames.forEach((state, cut) => checkTable(state, db, cut, compact));
    assert.deepEqual(frames[4], final);
    checkDetached([final, ...frames, ...scanFrames(compact)]);
}
assert.deepEqual(scanFrames(), scanFrames(false));

// Build expectations from the request alone. A compact frame cycles through
// every possible gap. A full-index frame may reveal only the prefix read so far.
function checkServer(request, compact, reply) {
    const wire = Object.freeze([...request]);
    const frames = serverFrames(wire, compact);
    assert.equal(frames.length, 4);
    checkDetached([wire, ...frames]);
    for (const b of blocks) {
        const frame = frames[b];
        assert.deepEqual(Object.keys(frame).sort(), ['indices', 'result', 'values']);
        const expected = compact
            ? blocks.map(i => i === b ? null : i * 4 + wire[i < b ? i : i - 1])
            : blocks.map(i => i <= b ? wire[i] : null);
        assert.deepEqual([...frame.indices], expected);
        assert.deepEqual([...frame.values], expected.map(i => i === null ? null : db[i]));
        assert.equal(frame.result, parity(expected.filter(i => i !== null)));
        if (compact) assert.equal(frame.result, reply[b]);
    }
    if (!compact) assert.equal(frames[3].result, reply);
}

// Three-digit bytes keep record values, complete hints and server replies
// visually distinct from the example's indices (0–15) and offsets (0–3).
function checkByte(value) {
    assert.ok(Number.isInteger(value) && value >= 100 && value <= 255,
        `Expected a three-digit byte, got ${value}`);
}
assert.deepEqual([...db], [133, 131, 141, 137, 160, 165, 173, 168, 187, 179, 180, 189, 234, 224, 230, 239]);
assert.equal(new Set(db).size, 16);
db.forEach(checkByte);
for (const state of [initial, compactInitial]) {
    for (const h of [...state.rows, ...state.backups.flat()]) checkByte(h.p);
}
checkTable(initial, db);
// Change one bit per block to catch accidental use of the global example DB.
const altered = db.map((n, i) => n ^ (1 << block(i)));
const reads = [];
const rebuilt = preprocess(j => {
    reads.push(j);
    return altered.slice(j * 4, j * 4 + 4);
});
assert.deepEqual(reads, blocks);
checkTable(rebuilt, altered);

// Pin the numerical example shown in the walkthrough.
const example = query(6);
assert.equal(example.before, initial);
assert.equal(example.k, 0);
assert.deepEqual([...expand(example.used)], [1, 6, 8, 13]);
assert.deepEqual([...example.request], [1, 5, 8, 13]);
assert.deepEqual([example.used.p, example.reply, example.spare.value, example.value], [117, 125, 165, 173]);
assert.deepEqual([...expand(example.fresh)], [2, 6, 9, 15]);
assert.deepEqual([example.backup.p, example.fresh.p], [209, 124]);

function checkQuery(x, before) {
    const snapshot = JSON.stringify(before);
    const t = query(x, before);
    const {after, used, backup, spare, request, fresh, j, k} = t;
    assert.equal(t.x, x);
    assert.equal(t.before, before);
    assert.equal(j, block(x));
    assert.equal(k, before.rows.findIndex(h => expand(h)[j] === x));
    assert.equal(used, before.rows[k]);
    assert.equal(spare, before.replacements[j][0]);
    assert.equal(backup, before.backups[j][0]);
    const sent = [...expand(used)];
    sent[j] = spare.r;
    assert.deepEqual([...request], sent);
    assert.deepEqual(sent.map(block), blocks);
    assert.equal(t.reply, parity(sent));
    checkByte(t.reply);
    assert.equal(answer(request), t.reply);
    checkServer(request, false, t.reply);
    assert.equal(t.value, used.p ^ t.reply ^ spare.value);
    assert.equal(t.value, db[x]);
    if (spare.r === x) assert.equal(used.p, t.reply);

    const filled = [...expand(backup)];
    filled[j] = x;
    assert.equal(fresh.key, backup.key);
    assert.equal(fresh.override, x);
    assert.ok(!('set' in fresh));
    assert.deepEqual([...expand(fresh)], filled);
    assert.equal(fresh.p, backup.p ^ t.value);
    assert.equal(fresh.p, parity(filled));
    checkByte(fresh.p);
    assert.equal(after.rows.length, before.rows.length);
    for (const [i, row] of before.rows.entries()) {
        assert.equal(after.rows[i], i === k ? fresh : row);
    }
    for (const name of ['backups', 'replacements']) {
        assert.equal(after[name].length, blocks.length);
        for (const b of blocks) {
            const queue = before[name][b];
            assert.deepEqual(after[name][b], b === j ? queue.slice(1) : queue);
        }
    }
    assert.equal(JSON.stringify(before), snapshot, 'Reviewing a query must preserve earlier steps');
    return t;
}

const start = JSON.stringify(initial);
let collisions = 0, pairs = 0, sameBlock = 0, reused = 0;
for (let x = 0; x < db.length; x++) {
    const first = checkQuery(x, initial);
    if (first.spare.r === x) collisions++;
    for (let y = 0; y < db.length; y++) {
        if (x === y) continue;
        const second = checkQuery(y, first.after);
        pairs++;
        if (second.j === first.j) sameBlock++;
        if (second.used === first.fresh) reused++;
    }
    assert.equal(JSON.stringify(initial), start);
}
assert.equal(collisions, 4);
assert.equal(pairs, 16 * 15);
assert.equal(sameBlock, 16 * 3);
assert.ok(reused > 0, 'At least one second query must use a refreshed hint');
console.log(`Piano OK. Single-pass preprocessing, 16 targets and ${pairs} distinct query pairs (${sameBlock} in the same block, ${reused} using a refreshed hint).`);

// Conference version (Appendix A, Fig. 3). Independently read three records
// for each possible gap instead of using the server's rolling XOR shortcut.
function expectedReplies(offsets) {
    return blocks.map(gap => {
        let slot = 0;
        const indices = blocks.map(b => b === gap ? null : 4 * b + offsets[slot++]);
        assert.deepEqual([...reconstruct(offsets, gap)], indices);
        return parity(indices.filter(i => i !== null));
    });
}

// Cover every possible wire message, including repeated and zero offsets.
for (const a of blocks) for (const b of blocks) for (const c of blocks) {
    const offsets = [a, b, c];
    const replies = candidates(offsets);
    assert.deepEqual([...replies], expectedReplies(offsets));
    checkServer(offsets, true, replies);
    replies.forEach(checkByte);
    // The revised protocol sends one index per block. Cover all 4^4 requests.
    for (const d of blocks) {
        const request = [a, 4 + b, 8 + c, 12 + d];
        const reply = answer(request);
        assert.equal(reply, parity(request));
        checkServer(request, false, reply);
        checkByte(reply);
    }
}

const compactExample = query(6, compactInitial, true);
assert.deepEqual([...compactExample.request], [1, 0, 1]);
assert.deepEqual([...compactExample.reply], [254, 216, 195, 144]);
assert.deepEqual([compactExample.used.p, compactExample.value, compactExample.backup.p, compactExample.fresh.p],
    [117, 173, 209, 124]);

// Two alternative first queries send the same message. Only the client knows
// which entry of the shared response to use when recovering its record.
const five = query(5, compactInitial, true);
const nine = query(9, compactInitial, true);
assert.deepEqual([...five.request], [3, 1, 3]);
assert.deepEqual(nine.request, five.request);
assert.deepEqual([...five.reply], [244, 213, 195, 145]);
assert.deepEqual(nine.reply, five.reply);
assert.deepEqual([five.j, nine.j], [1, 2]);
assert.deepEqual([five.used.p ^ five.reply[1], nine.used.p ^ nine.reply[2]], [165, 179]);
assert.deepEqual([five.value, nine.value], [db[5], db[9]]);
assert.deepEqual(serverFrames(five.request, true), serverFrames(nine.request, true));
const threeFull = query(3), fiveFull = query(5);
assert.notEqual(threeFull.j, fiveFull.j);
assert.deepEqual(threeFull.request, fiveFull.request);
assert.deepEqual(serverFrames(threeFull.request), serverFrames(fiveFull.request, false));

function checkCompact(x, before) {
    const snapshot = JSON.stringify(before);
    const t = query(x, before, true);
    const j = block(x);
    const k = before.rows.findIndex(h => expand(h)[j] === x);
    assert.equal(t.j, j);
    assert.equal(t.k, k);
    assert.equal(t.used, before.rows[k]);
    assert.equal(t.spare, undefined);
    const offsets = [...expand(t.used)].filter((_, b) => b !== j).map(i => i % 4);
    assert.deepEqual([...t.request], offsets);
    assert.deepEqual([...t.reply], expectedReplies(offsets));
    checkServer(t.request, true, t.reply);
    assert.equal(t.value, t.used.p ^ t.reply[j]);
    assert.equal(t.value, db[x]);

    const backup = before.backups[j][0];
    const filled = [...expand(backup)];
    filled[j] = x;
    assert.equal(t.fresh.key, backup.key);
    assert.equal(t.fresh.override, x);
    assert.deepEqual([...expand(t.fresh)], filled);
    assert.equal(t.fresh.p, parity(filled));
    checkByte(t.fresh.p);
    assert.equal(t.after.rows[k], t.fresh);
    for (const b of blocks) {
        assert.equal(t.after.replacements[b].length, 0);
        assert.deepEqual(t.after.backups[b], before.backups[b].slice(b === j ? 1 : 0));
    }
    assert.equal(JSON.stringify(before), snapshot);
    return t;
}

let compactPairs = 0, compactSameBlock = 0, compactReused = 0;
for (let x = 0; x < db.length; x++) {
    const first = checkCompact(x, compactInitial);
    for (let y = 0; y < db.length; y++) {
        if (x === y) continue;
        const second = checkCompact(y, first.after);
        compactPairs++;
        if (first.j === second.j) compactSameBlock++;
        if (second.used === first.fresh) compactReused++;
    }
}
assert.equal(compactPairs, 16 * 15);
assert.equal(compactSameBlock, 16 * 3);
assert.ok(compactReused > 0);
console.log(`Piano compact OK. All 64 ordered offset triples, four replies per triple and ${compactPairs} distinct query pairs (${compactSameBlock} in the same block, ${compactReused} using a refreshed hint).`);
