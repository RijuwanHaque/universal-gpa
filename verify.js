const assert = require("node:assert/strict");
let seed = 71;
function rand(n) {
  seed = (seed * 16807) % 2147483647;
  return seed % n;
}
const calc = require("./core");
for (let i = 0; i < 1000; i++) {
  const scale = [4, 5, 10][rand(3)],
    rows = Array.from({ length: 1 + rand(10) }, () => ({
      credits: 1 + rand(6),
      points: rand(2 * scale + 1) / 2,
    })),
    points = rows.flatMap((r) => Array(r.credits).fill(r.points)),
    r = calc(rows, scale);
  assert.equal(r.sgpa, points.reduce((a, b) => a + b) / points.length);
  const target = rand(scale * 100 + 1) / 100,
    next = 1 + rand(30);
  let needed = null;
  for (let p = 0; p <= scale * 100; p++) {
    if (
      (r.weighted + (p * next) / 100) / (r.credits + next) >=
      target - 1e-10
    ) {
      needed = p / 100;
      break;
    }
  }
  assert.equal(
    calc.requiredPoints(r.sgpa, r.credits, target, next, scale),
    needed,
  );
}
console.log("1,000 scenarios passed");
