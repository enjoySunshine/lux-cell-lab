const test = require("node:test");
const assert = require("node:assert/strict");
const { interpolate } = require("../index.js");
const { featureCollection, point } = require("@turf/helpers");

function lamps() {
  return featureCollection([
    point([1, 1], { name: "a", elevation: 2 }),
    point([1.4, 1.2], { name: "b", elevation: 8 }),
    point([1.8, 1.1], { name: "c", elevation: 3 })
  ]);
}

test("cells carry a finite brightness and the lamps stay put", () => {
  const src = lamps();
  const cells = interpolate(src, 10);
  assert.ok(cells.features.length >= 1);
  for (const cell of cells.features) {
    assert.equal(typeof cell.properties.elevation, "number");
    assert.equal(Number.isFinite(cell.properties.elevation), true);
  }
  assert.equal(src.features[0].properties.elevation, 2);
  assert.equal(src.features[0].properties.name, "a");
});

test("a cell size of zero stops", () => {
  assert.throws(() => interpolate(lamps(), 0), /cellSize is required/);
});
