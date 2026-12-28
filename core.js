function compute(rows, scale = 10, prior = "", average = "") {
  const number = (x) =>
    typeof x === "string" && x.trim() === "" ? NaN : Number(x);
  if (!rows.length) throw Error("Add a subject.");
  let credits = 0,
    weighted = 0;
  for (const row of rows) {
    const c = number(row.credits),
      g = number(row.points);
    if (!(c > 0 && c <= 1000 && g >= 0 && g <= scale))
      throw Error(
        "Enter positive credits and points from 0 to " +
          scale +
          " for every subject.",
      );
    credits += c;
    weighted += c * g;
  }
  let cgpa = null;
  if (prior !== "" || average !== "") {
    const p = number(prior),
      a = number(average);
    if (!(p > 0 && p < 1e6 && a >= 0 && a <= scale))
      throw Error("Check prior credits and CGPA.");
    cgpa = (weighted + p * a) / (credits + p);
  }
  return { sgpa: weighted / credits, credits, weighted, cgpa };
}
if (typeof module !== "undefined") module.exports = compute;

function requiredPoints(current, credits, target, next, max) {
  if (
    target === "" ||
    !(target >= 0 && target <= max && next > 0 && next <= 1000)
  )
    throw Error("Enter a target within the scale and positive next credits.");
  const raw =
    (Number(target) * (credits + Number(next)) - current * credits) /
    Number(next);
  return raw > max + 1e-10
    ? null
    : Math.max(0, Math.ceil(raw * 100 - 1e-8) / 100);
}
if (typeof module !== "undefined")
  module.exports.requiredPoints = requiredPoints;
function grade(value, mapping, max) {
  const gradeMap = new Map();
  for (const token of mapping.trim() ? mapping.split(",") : []) {
    const pair = token
      .trim()
      .toUpperCase()
      .match(/^([A-Z][A-Z0-9+-]*)\s*=\s*(\d+(?:\.\d+)?)$/);
    if (!pair || gradeMap.has(pair[1]) || Number(pair[2]) > max)
      throw Error(
        "Use unique grades within your scale, for example A=4,B=3,F=0.",
      );
    gradeMap.set(pair[1], Number(pair[2]));
  }
  const key = value.trim().toUpperCase();
  if (/^(?:\d+\.?\d*|\.\d+)$/.test(key)) return Number(key);
  if (!gradeMap.has(key))
    throw Error(
      key
        ? "Add this grade to the letter scale: " + key
        : "Enter grade points for every subject.",
    );
  return gradeMap.get(key);
}
if (typeof module !== "undefined") module.exports.grade = grade;
function combineTerms(terms, max) {
  const rows = terms.map(({ credits, sgpa }) => ({ credits, points: sgpa }));
  const { credits, weighted, sgpa } = compute(rows, max);
  return { credits, weighted, average: sgpa };
}
if (typeof module !== "undefined") module.exports.combineTerms = combineTerms;
