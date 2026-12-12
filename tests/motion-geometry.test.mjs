import test from 'node:test';
import assert from 'node:assert/strict';
import { buildConnection } from '../lib/motion-geometry.ts';

const canvas = { left: 100, top: 200, width: 1200, height: 550 };
const from = { left: 130, top: 235, width: 150, height: 50 };
const to = { left: 550, top: 280, width: 160, height: 50 };

test('a connection meets the facing card borders in local SVG coordinates', () => {
  const connection = buildConnection(from, to, canvas);
  assert.deepEqual(connection.start, { x: 182, y: 60 });
  assert.deepEqual(connection.end, { x: 448, y: 105 });
  assert.match(connection.d, /^M182,60 C.*448,105$/);
});

test('scrolling or repositioning the section does not displace its connections', () => {
  const translate = box => ({ ...box, left: box.left + 75, top: box.top - 450 });
  assert.deepEqual(buildConnection(from, to, canvas), buildConnection(translate(from), translate(to), translate(canvas)));
});

test('a responsive reflow to one column attaches at the bottom and top edges', () => {
  const below = { ...to, left: 130, top: 500 };
  const connection = buildConnection(from, below, canvas);
  assert.deepEqual(connection.start, { x: 105, y: 87 });
  assert.deepEqual(connection.end, { x: 110, y: 298 });
});

test('backwards links use the left and right card edges', () => {
  const connection = buildConnection(to, from, canvas);
  assert.deepEqual(connection.start, { x: 448, y: 105 });
  assert.deepEqual(connection.end, { x: 182, y: 60 });
});

test('hidden or not-yet-laid-out nodes do not create invalid animation paths', () => {
  assert.equal(buildConnection({ ...from, width: 0 }, to, canvas), null);
  assert.equal(buildConnection(from, to, { ...canvas, height: 0 }), null);
  assert.equal(buildConnection(from, { ...to, left: NaN }, canvas), null);
});

test('resizing cards recalculates their endpoints rather than retaining old coordinates', () => {
  const old = buildConnection(from, to, canvas);
  const updated = buildConnection({ ...from, width: 190 }, { ...to, left: 650 }, canvas);
  assert.notEqual(old.d, updated.d);
  assert.deepEqual(updated.start, { x: 222, y: 60 });
  assert.deepEqual(updated.end, { x: 548, y: 105 });
});
