// Sleepover tile grid: reference implementation.
// Pure functions with no UI. Port these rules; the language does not matter.
//
// A layout is { tiles, seams }.
//   tiles: { [id]: { c, r, w, h, pattern? } }   1-based column and row, size in squares
//   seams: { [edge]: 1 }   'h:row:col' runs under a row, 'v:col:row' runs to the right of a column
// Every operation returns a new layout, or null when the change does not fit.

export const COLS = 16;
export const ROWS = 10;
export const SQUARE = 90; // pixels in the prototype

// Smallest size for each tile. Anything not listed can shrink to 1 by 1.
export const SMALLEST = {
  word: [3, 1], profile: [2, 1], sleepers: [2, 3], files: [2, 2], draft: [4, 3], chat: [4, 6],
  board: [2, 2], note: [2, 2], log: [3, 2], tool: [2, 2], dice: [2, 2],
  live: [2, 2], mochiF: [2, 2], nimF: [2, 2], web: [5, 4],
  implement: [2, 1], design: [2, 1], builder: [3, 1], codex: [2, 1]
};
// Tiles the user can add and cut out, with the size they would like.
export const PREFERRED = { live: [5, 6], mochiF: [5, 6], nimF: [5, 3], web: [6, 6], dice: [2, 2], note: [2, 2] };
// Opened files use ids that start with 'f_'.
export const isFile = (id) => id.startsWith('f_');
export const smallest = (id) => (isFile(id) ? [3, 2] : SMALLEST[id] || [1, 1]);
export const preferred = (id) => PREFERRED[id] || (isFile(id) ? [5, 6] : null);

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const isPattern = (t) => t.pattern !== undefined;
const place = (tile, R) => ({ ...tile, c: R.c, r: R.r, w: R.w, h: R.h });
export const overlaps = (a, b) => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;

// True when a rectangle would straddle a seam or cover the reserved top-right square.
export function blocked(seams, R) {
  if (R.r === 1 && R.c + R.w - 1 === COLS) return true;
  for (let c = R.c; c < R.c + R.w; c++) for (let r = R.r; r < R.r + R.h; r++) {
    if (r < R.r + R.h - 1 && seams[`h:${r}:${c}`]) return true;
    if (c < R.c + R.w - 1 && seams[`v:${c}:${r}`]) return true;
  }
  return false;
}
export const fits = (seams, id, R) => R.w >= smallest(id)[0] && R.h >= smallest(id)[1] && !blocked(seams, R);

// Put a tile at T and make room. Patterns give way. Other tiles shrink, or move to the nearest space that suits them.
export function settle({ tiles, seams }, id, T) {
  if (blocked(seams, T)) return null;
  const out = { ...tiles, [id]: place(tiles[id] || {}, T) };
  const homeless = [];
  for (const k of Object.keys(tiles)) {
    const B = tiles[k];
    if (k === id || !overlaps(B, T)) continue;
    if (isPattern(B)) { delete out[k]; continue; }
    const left = [
      { c: B.c, r: B.r, w: T.c - B.c, h: B.h }, { c: T.c + T.w, r: B.r, w: B.c + B.w - T.c - T.w, h: B.h },
      { c: B.c, r: B.r, w: B.w, h: T.r - B.r }, { c: B.c, r: T.r + T.h, w: B.w, h: B.r + B.h - T.r - T.h }
    ].filter((R) => fits(seams, k, R)).sort((x, y) => y.w * y.h - x.w * x.h);
    if (left.length) out[k] = place(B, left[0]); else { delete out[k]; homeless.push(k); }
  }
  for (const k of homeless) {
    const B = tiles[k], [mw, mh] = smallest(k);
    let best = null;
    for (let w = B.w; w >= mw; w--) for (let h = B.h; h >= mh; h--) for (let r = 1; r + h - 1 <= ROWS; r++) for (let c = 1; c + w - 1 <= COLS; c++) {
      const R = { c, r, w, h };
      if (blocked(seams, R) || Object.keys(out).some((x) => !isPattern(out[x]) && overlaps(out[x], R))) continue;
      const score = (B.w * B.h - w * h) * 3 + Math.abs(c - B.c) + Math.abs(r - B.r);
      if (!best || score < best.score) best = { score, R };
    }
    if (!best) return null;
    out[k] = place(B, best.R);
    for (const x of Object.keys(out)) if (isPattern(out[x]) && overlaps(out[x], out[k])) delete out[x];
  }
  return { tiles: out, seams };
}

// Drag from the middle of a tile. dc and dr are whole squares; pointer is the square under the pointer.
// Landing on another tile swaps the two when both fit. Otherwise the tile moves and the others make room.
export function move(layout, id, dc, dr, pointer) {
  const { tiles, seams } = layout, A = tiles[id];
  if (pointer) {
    const over = Object.keys(tiles).find((k) => overlaps(tiles[k], { ...pointer, w: 1, h: 1 }));
    if (over === id) return layout;
    if (over && fits(seams, id, tiles[over]) && fits(seams, over, A)) return { seams, tiles: { ...tiles, [id]: place(A, tiles[over]), [over]: place(tiles[over], A) } };
  }
  return settle(layout, id, { c: clamp(A.c + dc, 1, COLS + 1 - A.w), r: clamp(A.r + dr, 1, ROWS + 1 - A.h), w: A.w, h: A.h });
}

// Pull an edge ('l', 'r', 't', 'b') or a corner such as 'br'.
// Pulling one edge inward also brings along the neighbors that line up with it, so no gap opens.
export function pull(layout, id, edge, dc, dr) {
  const { tiles, seams } = layout, A = tiles[id], [mw, mh] = smallest(id);
  let L = A.c, R = A.c + A.w, T = A.r, B = A.r + A.h;
  if (edge.includes('l')) L = clamp(L + dc, 1, R - mw);
  if (edge.includes('r')) R = clamp(R + dc, L + mw, COLS + 1);
  if (edge.includes('t')) T = clamp(T + dr, 1, B - mh);
  if (edge.includes('b')) B = clamp(B + dr, T + mh, ROWS + 1);
  const next = settle(layout, id, { c: L, r: T, w: R - L, h: B - T });
  if (!next || edge.length !== 1) return next;
  const n = { l: L - A.c, r: A.c + A.w - R, t: T - A.r, b: A.r + A.h - B }[edge];
  if (n <= 0) return next;
  const touches = { l: (X) => X.c + X.w === A.c, r: (X) => X.c === A.c + A.w, t: (X) => X.r + X.h === A.r, b: (X) => X.r === A.r + A.h }[edge];
  const sideways = edge === 'l' || edge === 'r';
  const near = Object.keys(tiles).filter((k) => k !== id && touches(tiles[k]) && (sideways ? tiles[k].r >= A.r && tiles[k].r + tiles[k].h <= A.r + A.h : tiles[k].c >= A.c && tiles[k].c + tiles[k].w <= A.c + A.w));
  if (near.reduce((sum, k) => sum + (sideways ? tiles[k].h : tiles[k].w), 0) !== (sideways ? A.h : A.w)) return next;
  const grown = near.map((k) => { const X = tiles[k]; return { l: { ...X, w: X.w + n }, r: { ...X, c: X.c - n, w: X.w + n }, t: { ...X, h: X.h + n }, b: { ...X, r: X.r - n, h: X.h + n } }[edge]; });
  if (!grown.some((R2) => blocked(seams, R2))) near.forEach((k, i) => { next.tiles[k] = grown[i]; });
  return next;
}

// Add a tile. Use open space (or patterns) first, then share the tile that leaves the best fit.
export function add({ tiles, seams }, id) {
  const [mw, mh] = smallest(id), [pw, ph] = preferred(id), least = id === 'dice' || id === 'note' ? 4 : 12;
  const solid = Object.keys(tiles).filter((k) => !isPattern(tiles[k]));
  let best = null;
  for (let w = pw; w >= mw; w--) for (let h = ph; h >= mh; h--) for (let r = 1; r + h - 1 <= ROWS; r++) for (let c = 1; c + w - 1 <= COLS; c++) {
    const R = { c, r, w, h };
    if (w * h >= least && (!best || w * h > best.w * best.h) && !blocked(seams, R) && !solid.some((k) => overlaps(tiles[k], R))) best = R;
  }
  if (!best) {
    let gap = Infinity;
    for (const k of solid) {
      const B = tiles[k], w = Math.max(mw, Math.min(pw, Math.floor(B.w / 2))), h = Math.max(mh, Math.min(ph, Math.floor(B.h / 2)));
      const splits = [[{ c: B.c + B.w - w, r: B.r, w, h: B.h }, { c: B.c, r: B.r, w: B.w - w, h: B.h }], [{ c: B.c, r: B.r + B.h - h, w: B.w, h }, { c: B.c, r: B.r, w: B.w, h: B.h - h }]];
      for (const [T, keep] of splits) {
        if (!fits(seams, id, T) || !fits(seams, k, keep)) continue;
        const off = Math.abs(pw * ph - T.w * T.h) + (k === 'tool' || k === 'chat' ? 6 : 0) + (pw > 2 && (T.w < 4 || keep.w < 4) ? 14 : 0);
        if (off < gap) { gap = off; best = T; }
      }
    }
  }
  return best ? settle({ tiles, seams }, id, best) : null;
}

// Cut a tile out. When a large tile goes, one neighbor that lines up with it takes the space.
export function cut({ tiles, seams }, id) {
  const A = tiles[id], out = { ...tiles };
  if (!isPattern(A) && !preferred(id)) return null; // the quilt always keeps this one
  delete out[id];
  if (!isPattern(A) && preferred(id)[0] > 2) {
    for (const k of ['draft', 'live', 'mochiF', 'nimF', 'web', ...Object.keys(out).filter(isFile), 'chat']) {
      const B = out[k]; if (!B) continue;
      let R = null;
      if (A.r === B.r && A.h === B.h && (A.c + A.w === B.c || B.c + B.w === A.c)) R = { c: Math.min(A.c, B.c), r: A.r, w: A.w + B.w, h: A.h };
      else if (A.c === B.c && A.w === B.w && (A.r + A.h === B.r || B.r + B.h === A.r)) R = { c: A.c, r: Math.min(A.r, B.r), w: A.w, h: A.h + B.h };
      if (R && !blocked(seams, R)) { out[k] = place(B, R); break; }
    }
  }
  return { tiles: out, seams };
}

// A seam can only run between two tiles, never through one.
export function canSew({ tiles }, edge) {
  const [t, a, b] = edge.split(':'), i = +a, n = +b;
  if (i < 1 || n < 1 || i > (t === 'h' ? ROWS : COLS) - 1 || n > (t === 'h' ? COLS : ROWS)) return false;
  const at = (c, r) => Object.keys(tiles).find((k) => overlaps(tiles[k], { c, r, w: 1, h: 1 }));
  const x = t === 'h' ? at(n, i) : at(i, n), y = t === 'h' ? at(n, i + 1) : at(i + 1, n);
  return x === undefined || y === undefined || x !== y;
}
// Clicking an edge sews or unpicks the whole straight line, stopping at tiles and at seams that cross it.
export function seamLine(layout, edge) {
  const { seams } = layout, [t, a, b] = edge.split(':'), i = +a, sewn = !!seams[edge], out = [edge], id = (n) => `${t}:${i}:${n}`;
  const crossed = (n) => !sewn && (t === 'v' ? seams[`h:${n}:${i}`] || seams[`h:${n}:${i + 1}`] : seams[`v:${n}:${i}`] || seams[`v:${n}:${i + 1}`]);
  for (const step of [-1, 1]) for (let n = +b + step; !crossed(step > 0 ? n - 1 : n) && canSew(layout, id(n)) && !!seams[id(n)] === sewn; n += step) out.push(id(n));
  return out;
}
export function sew({ tiles, seams }, edges, on) {
  const next = { ...seams }; for (const e of edges) if (on) next[e] = 1; else delete next[e];
  return { tiles, seams: next };
}

// Groups are the areas that seams close off.
export function groups({ tiles, seams }) {
  const seen = {}, list = [];
  for (let y = 1; y <= ROWS; y++) for (let x = 1; x <= COLS; x++) {
    if (seen[`${x},${y}`]) continue;
    const g = { squares: 0, box: { c: x, r: y, c2: x, r2: y }, tiles: [] }, todo = [[x, y]]; list.push(g); seen[`${x},${y}`] = g;
    while (todo.length) {
      const [c, r] = todo.pop(); g.squares++; g.box = { c: Math.min(g.box.c, c), r: Math.min(g.box.r, r), c2: Math.max(g.box.c2, c), r2: Math.max(g.box.r2, r) };
      for (const [a, b, e] of [[c + 1, r, `v:${c}:${r}`], [c - 1, r, `v:${c - 1}:${r}`], [c, r + 1, `h:${r}:${c}`], [c, r - 1, `h:${r - 1}:${c}`]]) {
        if (a < 1 || b < 1 || a > COLS || b > ROWS || seams[e] || seen[`${a},${b}`]) continue;
        seen[`${a},${b}`] = g; todo.push([a, b]);
      }
    }
  }
  for (const k of Object.keys(tiles)) seen[`${tiles[k].c},${tiles[k].r}`].tiles.push(k);
  return list;
}

// Fold a group away. Display only: keep the saved layout unchanged so that unfolding restores it.
// toward is where the group tucks away: 'left', 'right', 'up', or 'down'. The neighbors on the opposite side stretch over it.
export function fold({ tiles, seams }, group, toward) {
  const { box } = group, W = box.c2 - box.c + 1, H = box.r2 - box.r + 1;
  if (W * H !== group.squares) return null; // only rectangles fold
  const B = { c: box.c, r: box.r, w: W, h: H }, rest = Object.keys(tiles).filter((k) => !group.tiles.includes(k));
  const inRows = (X) => X.r >= B.r && X.r + X.h <= B.r + B.h, inCols = (X) => X.c >= B.c && X.c + X.w <= B.c + B.w;
  const test = { left: (X) => X.c === B.c + B.w && inRows(X), right: (X) => X.c + X.w === B.c && inRows(X), up: (X) => X.r === B.r + B.h && inCols(X), down: (X) => X.r + X.h === B.r && inCols(X) }[toward];
  const across = toward === 'left' || toward === 'right' ? 'h' : 'w', over = rest.filter((k) => test(tiles[k]));
  if (!over.length || over.reduce((n, k) => n + tiles[k][across], 0) !== B[across]) return null; // neighbors must cover one whole side
  const out = Object.fromEntries(rest.map((k) => [k, tiles[k]]));
  for (const k of over) { const X = tiles[k]; out[k] = { left: { ...X, c: B.c, w: X.w + B.w }, right: { ...X, w: X.w + B.w }, up: { ...X, r: B.r, h: X.h + B.h }, down: { ...X, h: X.h + B.h } }[toward]; }
  return { tiles: out, hem: { ...B, toward } };
}

// Rules every saved layout must satisfy. Returns a list of problems.
export function check({ tiles, seams }) {
  const bad = [], ids = Object.keys(tiles);
  ids.forEach((a, i) => {
    const A = tiles[a], [mw, mh] = smallest(a);
    if (A.c < 1 || A.r < 1 || A.c + A.w - 1 > COLS || A.r + A.h - 1 > ROWS) bad.push(`${a} leaves the grid`);
    if (A.w < mw || A.h < mh) bad.push(`${a} is too small`);
    if (blocked(seams, A)) bad.push(`${a} crosses a seam or covers the corner`);
    ids.slice(i + 1).forEach((b) => { if (overlaps(A, tiles[b])) bad.push(`${a} overlaps ${b}`); });
  });
  return bad;
}
