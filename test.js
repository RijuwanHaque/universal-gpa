const assert = require("node:assert/strict"),
  calc = require("./core");
const courses = [
  { credits: 4, points: 9 },
  { credits: 2, points: 6 },
];
assert.equal(calc(courses).sgpa, 8);
assert.equal(calc(courses, 10, 6, 9).cgpa, 8.5);
assert.equal(calc([{ credits: 2, points: 0 }]).sgpa, 0);
assert.throws(() => calc(courses, 4));
assert.throws(() => calc([{ credits: 0, points: 3 }]));
assert.throws(() => calc([{ credits: 1, points: "" }]));

assert.equal(calc.requiredPoints(8, 6, "8.5", "6", 10), 9);
assert.equal(calc.requiredPoints(8, 6, "10", "6", 10), null);
assert.equal(calc.requiredPoints(9, 30, 1, 5, 10), 0);
assert.throws(() => calc.requiredPoints(8, 6, "8.5", "0", 10));
assert.equal(calc.grade("a+", "A+=10,A=8.5,F=0", 10), 10);
assert.equal(calc.grade("F", "A+=10,A=8.5,F=0", 10), 0);
assert.equal(calc.grade("3.5", "", 4), 3.5);
assert.throws(() => calc.grade("A", "A=9,A=8", 10));
assert.throws(() => calc.grade("X", "A=9", 10));
assert.throws(() => calc.grade("", "", 10));
const { combineTerms } = calc;
assert.deepEqual(
  combineTerms(
    [
      { credits: 4, sgpa: 8 },
      { credits: 2, sgpa: 5 },
    ],
    10,
  ),
  { credits: 6, weighted: 42, average: 7 },
);
assert.throws(() => combineTerms([{ credits: 2, sgpa: 5 }], 4));
assert.throws(() => combineTerms([{ credits: 2, sgpa: "" }], 4));
assert.equal(combineTerms([{ credits: 1, sgpa: 0 }], 4).average, 0);
