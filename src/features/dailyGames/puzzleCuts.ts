type Point = { x: number; y: number };

export const puzzleSize = 100;
const square: Point[] = [
  { x: 0, y: 0 },
  { x: puzzleSize, y: 0 },
  { x: puzzleSize, y: puzzleSize },
  { x: 0, y: puzzleSize }
];

function clip(polygon: Point[], point: Point, other: Point): Point[] {
  const dx = other.x - point.x;
  const dy = other.y - point.y;
  const distance = ({ x, y }: Point) =>
    dx * (x - (point.x + other.x) / 2) + dy * (y - (point.y + other.y) / 2);
  return polygon.flatMap((start, index) => {
    const end = polygon[(index + 1) % polygon.length]!;
    const a = distance(start);
    const b = distance(end);
    const points = a <= 0 ? [start] : [];
    if (a <= 0 !== b <= 0) {
      const fraction = a / (a - b);
      points.push({
        x: start.x + fraction * (end.x - start.x),
        y: start.y + fraction * (end.y - start.y)
      });
    }
    return points;
  });
}

function snapped({ x, y }: Point): Point {
  return { x: Math.round(x * 1000) / 1000, y: Math.round(y * 1000) / 1000 };
}

function boundary(a: Point, b: Point) {
  return (
    (a.x === b.x && (a.x === 0 || a.x === puzzleSize)) ||
    (a.y === b.y && (a.y === 0 || a.y === puzzleSize))
  );
}

function middle(a: Point, b: Point): Point {
  // Both cells sharing an edge must use exactly the same curve across that edge.
  const [start, end] = a.x < b.x || (a.x === b.x && a.y < b.y) ? [a, b] : [b, a];
  const bend = Math.floor(start.x + start.y + end.x + end.y) % 2 === 0 ? 0.25 : -0.25;
  return snapped({
    x: (a.x + b.x) / 2 + bend * (end.y - start.y),
    y: (a.y + b.y) / 2 - bend * (end.x - start.x)
  });
}

export function puzzleCuts(sites: readonly (readonly [number, number])[]) {
  const points = sites.map(([x, y]) => ({ x, y }));
  return points.map((site) => {
    const cell = points
      .reduce((polygon, other) => (site === other ? polygon : clip(polygon, site, other)), square)
      .map(snapped);
    const first = cell[0]!;
    const bounds = [...cell];
    let path = "M" + first.x + " " + first.y;
    cell.forEach((start, index) => {
      const end = cell[(index + 1) % cell.length]!;
      if (boundary(start, end)) {
        path += " L" + end.x + " " + end.y;
      } else {
        const control = middle(start, end);
        bounds.push(control);
        path += " Q" + control.x + " " + control.y + " " + end.x + " " + end.y;
      }
    });
    const left = Math.max(0, Math.min(...bounds.map(({ x }) => x)) - 1);
    const top = Math.max(0, Math.min(...bounds.map(({ y }) => y)) - 1);
    const right = Math.min(puzzleSize, Math.max(...bounds.map(({ x }) => x)) + 1);
    const bottom = Math.min(puzzleSize, Math.max(...bounds.map(({ y }) => y)) + 1);
    return { path: path + " Z", viewBox: [left, top, right - left, bottom - top].join(" ") };
  });
}
