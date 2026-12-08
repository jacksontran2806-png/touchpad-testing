// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const G = require("../js/gamepad-math.js");

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} vs ${b}`);

test("magnitude and fmtAxis", () => {
  close(G.magnitude(3, 4), 5);
  assert.equal(G.fmtAxis(0.12345), "0.123");
  assert.equal(G.fmtAxis(-0.0001), "0.000");
  assert.equal(G.fmtAxis(-1), "-1.000");
  assert.equal(G.fmtAxis(NaN), "0.000");
});

test("insideDeadzone is radial and inclusive", () => {
  assert.equal(G.insideDeadzone(0.1, 0.1, 0.15), true);
  assert.equal(G.insideDeadzone(0.1, 0.1, 0.14), false);
  assert.equal(G.insideDeadzone(0.2, 0, 0.2), true);
});

test("maxOffset finds the furthest sample from centre", () => {
  close(G.maxOffset([{ x: 0, y: 0 }, { x: 0.03, y: 0.04 }, { x: -0.01, y: 0 }]), 0.05);
  assert.equal(G.maxOffset([]), 0);
});

test("deadzoneToCover rounds up to two decimals", () => {
  assert.equal(G.deadzoneToCover(0.0712), 0.08);
  assert.equal(G.deadzoneToCover(0.07), 0.07);
  assert.equal(G.deadzoneToCover(0), 0);
  assert.equal(G.deadzoneToCover(2), 1);
});

test("driftVerdict thresholds", () => {
  assert.equal(G.driftVerdict(0.0).level, "fine");
  assert.equal(G.driftVerdict(0.049).level, "fine");
  assert.equal(G.driftVerdict(0.05).level, "minor");
  assert.equal(G.driftVerdict(0.149).level, "minor");
  assert.equal(G.driftVerdict(0.15).level, "likely");
  assert.equal(G.driftVerdict(0.5).level, "likely");
  assert.equal(G.driftVerdict(0.51).level, "inconclusive");
});

test("pushTrail keeps the newest points and never mutates", () => {
  const a = [{ x: 1, y: 0 }, { x: 2, y: 0 }];
  const b = G.pushTrail(a, { x: 3, y: 0 }, 2);
  assert.deepEqual(b.map((p) => p.x), [2, 3]);
  assert.equal(a.length, 2);
  assert.deepEqual(G.pushTrail(a, { x: 3, y: 0 }, 0), []);
});

function ring(n, radius, wobble) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = radius + (wobble ? (i % 2 ? wobble : -wobble) : 0);
    pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
  }
  return pts;
}

test("circularity: a perfect ring has ~0% error and full coverage", () => {
  const c = G.circularity(ring(360, 0.95));
  close(c.errorPct, 0, 1e-6);
  close(c.coveragePct, 100);
  close(c.meanRadius, 0.95, 1e-9);
});

test("circularity: error is relative, so ring size does not matter", () => {
  const big = G.circularity(ring(360, 1.0, 0.05));
  const small = G.circularity(ring(360, 0.8, 0.04));
  close(big.errorPct, 5, 1e-6);
  close(small.errorPct, 5, 1e-6);
});

test("circularity: ignores centre samples, needs enough rim points, reports partial coverage", () => {
  assert.equal(G.circularity(ring(10, 0.9)), null);
  const centre = Array.from({ length: 100 }, () => ({ x: 0.01, y: 0 }));
  assert.equal(G.circularity(centre), null);
  const half = ring(360, 0.9).filter((p) => p.y >= 0);
  const c = G.circularity(half);
  assert.ok(c.coveragePct > 45 && c.coveragePct < 55, String(c.coveragePct));
});

test("detectBrand from real-looking id strings", () => {
  assert.equal(G.detectBrand("Xbox 360 Controller (STANDARD GAMEPAD Vendor: 045e Product: 028e)"), "xbox");
  assert.equal(G.detectBrand("045e-02fd-Xbox Wireless Controller"), "xbox");
  assert.equal(G.detectBrand("DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)"), "playstation");
  assert.equal(G.detectBrand("054c-09cc-Wireless Controller"), "playstation");
  assert.equal(G.detectBrand("Pro Controller (STANDARD GAMEPAD Vendor: 057e Product: 2009)"), "switch");
  assert.equal(G.detectBrand("Some Arcade Stick (Vendor: 1234 Product: 5678)"), "generic");
  assert.equal(G.detectBrand(""), "generic");
  assert.equal(G.detectBrand(undefined), "generic");
});

test("buttonLabel by brand, with generic fallback", () => {
  assert.equal(G.buttonLabel("xbox", 0, true), "A");
  assert.equal(G.buttonLabel("playstation", 0, true), "Cross");
  assert.equal(G.buttonLabel("switch", 0, true), "B");
  assert.equal(G.buttonLabel("switch", 1, true), "A");
  assert.equal(G.buttonLabel("xbox", 6, true), "LT");
  assert.equal(G.buttonLabel("generic", 0, true), "Button 0");
  assert.equal(G.buttonLabel("xbox", 3, false), "Button 3");
  assert.equal(G.buttonLabel("xbox", 40, true), "Button 40");
});

test("percent clamps and rounds", () => {
  assert.equal(G.percent(0.5), 50);
  assert.equal(G.percent(1.4), 100);
  assert.equal(G.percent(-0.2), 0);
  assert.equal(G.percent(undefined), 0);
});

test("shortLabel uses PlayStation symbols for face buttons only", () => {
  assert.equal(G.shortLabel("playstation", 0, true), "\u2715");
  assert.equal(G.shortLabel("playstation", 3, true), "\u25B3");
  assert.equal(G.shortLabel("playstation", 4, true), "L1");
  assert.equal(G.shortLabel("xbox", 0, true), "A");
  assert.equal(G.shortLabel("switch", 0, true), "B");
  assert.equal(G.shortLabel("playstation", 0, false), "Button 0");
});

test("shortLabel shortens long names so they fit small spots", () => {
  assert.equal(G.shortLabel("xbox", 10, true), "L3");
  assert.equal(G.shortLabel("xbox", 12, true), "\u2191");
  assert.equal(G.shortLabel("playstation", 8, true), "Share");
  assert.equal(G.shortLabel("xbox", 40, true), "Button 40");
});
