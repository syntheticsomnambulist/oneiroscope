// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as E from './engine.mjs';

const start = () => { const { tiles, seams } = JSON.parse(fs.readFileSync(new URL('./default-layout.json', import.meta.url))); return { tiles, seams }; };
const at = (l, id) => { const t = l.tiles[id]; return t && [t.c, t.r, t.w, t.h]; };

test('the default layout follows the rules', () => assert.deepEqual(E.check(start()), []));
test('widening a tile takes space from its neighbor', () => { const l = E.pull(start(), 'draft', 'r', 1, 0); assert.deepEqual([at(l, 'draft'), at(l, 'live')], [[3, 2, 6, 6], [9, 2, 4, 6]]); });
test('narrowing a tile brings its neighbor along', () => { const l = E.pull(start(), 'draft', 'r', -1, 0); assert.deepEqual([at(l, 'draft'), at(l, 'live')], [[3, 2, 4, 6], [7, 2, 6, 6]]); });
test('a tile cannot be pulled across a seam', () => assert.equal(E.pull(start(), 'draft', 'l', -1, 0), null));
test('a tile stops at its smallest size', () => assert.deepEqual(at(E.pull(start(), 'draft', 'r', -9, 0), 'draft'), [3, 2, 4, 6]));
test('dropping on another tile swaps them', () => { const l = E.move(start(), 'note', -3, 0, { c: 4, r: 9 }); assert.deepEqual([at(l, 'note'), at(l, 'board')], [[3, 8, 3, 2], [6, 8, 2, 2]]); });
test('cutting a follow tile gives its space to the draft', () => assert.deepEqual(at(E.cut(start(), 'live'), 'draft'), [3, 2, 10, 6]));
test('tiles the quilt needs cannot be cut', () => assert.equal(E.cut(start(), 'files'), null));
test('following a second Sleeper shares space', () => { const l = E.add(start(), 'mochiF'); assert.deepEqual([at(l, 'draft'), at(l, 'mochiF')], [[3, 2, 5, 3], [3, 5, 5, 3]]); });
test('a seam line stops where another seam crosses it', () => { const line = E.seamLine(start(), 'v:12:4'); assert.equal(line.length, 8); assert.ok(!line.includes('v:12:10')); });
test('a seam cannot run through a tile', () => assert.equal(E.canSew(start(), 'v:5:3'), false));
test('the default seams make four groups', () => assert.equal(E.groups(start()).length, 4));
test('folding the left group widens the draft and the board', () => { const l = start(), g = E.groups(l).find((x) => x.tiles.includes('files')), f = E.fold(l, g, 'left'); assert.deepEqual([at(f, 'draft'), at(f, 'board'), at(f, 'files')], [[1, 2, 7, 6], [1, 8, 5, 2], undefined]); });
test('random edits never break the rules', () => {
  let seed = 3, l = start(); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = (a) => a[Math.floor(rnd() * a.length)];
  for (let i = 0; i < 1500; i++) {
    const id = pick(Object.keys(l.tiles)), op = rnd(); let next;
    if (op < 0.4) next = E.pull(l, id, pick(['l', 'r', 't', 'b', 'br', 'tl']), Math.round(rnd() * 8 - 4), Math.round(rnd() * 6 - 3));
    else if (op < 0.7) next = E.move(l, id, Math.round(rnd() * 10 - 5), Math.round(rnd() * 8 - 4), { c: 1 + Math.floor(rnd() * 16), r: 1 + Math.floor(rnd() * 10) });
    else if (op < 0.8) next = E.cut(l, id);
    else if (op < 0.95) { const k = pick(Object.keys(E.PREFERRED)); next = l.tiles[k] ? l : E.add(l, k); }
    else { const e = `${pick(['h', 'v'])}:${1 + Math.floor(rnd() * 15)}:${1 + Math.floor(rnd() * 16)}`; next = E.canSew(l, e) ? E.sew(l, E.seamLine(l, e), !l.seams[e]) : l; }
    if (next) l = next;
    assert.deepEqual(E.check(l), []);
  }
});
