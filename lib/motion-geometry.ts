export type Box = { left: number; top: number; width: number; height: number };
export type Point = { x: number; y: number };
const rounded = (value: number) => Math.round(value * 100) / 100;

// SVG points are measured from the cards' actual borders, not an assumed grid.
export function buildConnection(from: Box, to: Box, canvas: Box): { d: string; start: Point; end: Point } | null {
  if ([from, to, canvas].some(box => ![box.left, box.top, box.width, box.height].every(Number.isFinite) || box.width <= 0 || box.height <= 0)) return null;
  const sourceX = from.left + from.width / 2 - canvas.left;
  const sourceY = from.top + from.height / 2 - canvas.top;
  const targetX = to.left + to.width / 2 - canvas.left;
  const targetY = to.top + to.height / 2 - canvas.top;
  let start: Point; let end: Point; let c1: Point; let c2: Point;
  if (Math.abs(targetX - sourceX) > Math.max(from.width, to.width) * .75) {
    const direction = targetX > sourceX ? 1 : -1;
    start = { x: sourceX + direction * (from.width / 2 + 2), y: sourceY };
    end = { x: targetX - direction * (to.width / 2 + 2), y: targetY };
    const reach = Math.max(30, Math.abs(end.x - start.x) * .5);
    c1 = { x: start.x + reach * direction, y: start.y };
    c2 = { x: end.x - reach * direction, y: end.y };
  } else {
    const direction = targetY > sourceY ? 1 : -1;
    start = { x: sourceX, y: sourceY + direction * (from.height / 2 + 2) };
    end = { x: targetX, y: targetY - direction * (to.height / 2 + 2) };
    const reach = Math.max(35, Math.abs(end.y - start.y) * .5);
    c1 = { x: start.x, y: start.y + reach * direction };
    c2 = { x: end.x, y: end.y - reach * direction };
  }
  const point = (p: Point) => `${rounded(p.x)},${rounded(p.y)}`;
  return { d: `M${point(start)} C${point(c1)} ${point(c2)} ${point(end)}`, start, end };
}
