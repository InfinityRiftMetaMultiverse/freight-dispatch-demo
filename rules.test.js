const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "L-301": ["done", "Driver A assigned, 14 miles away"],
  "L-302": ["done", "Driver B assigned, 56 miles away"],
  "L-303": ["stop", "Not assigned"],
  "L-304": ["review", "Invoice held"],
  "L-305": ["done", "Status updated on try 3"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 20 changes L-302", () => {
  const row = run(20).find((r) => r.id === "L-302");
  assert.deepEqual([row.result, row.out], ["review", "Suggest Driver B, 56 miles away"]);
});
