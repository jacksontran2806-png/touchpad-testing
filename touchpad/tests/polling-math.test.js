// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("../js/polling-math.js");

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} vs ${b}`);

test("hzFromInterval converts ms to Hz and guards bad input", () => {
  close(M.hzFromInterval(1), 1000);
  close(M.hzFromInterval(8), 125);
  close(M.hzFromInterval(0.125), 8000);
  assert.equal(M.hzFromInterval(0), 0);
  assert.equal(M.hzFromInterval(-3), 0);
});

test("isUsableInterval drops zero, negative and idle gaps", () => {
  assert.equal(M.isUsableInterval(1), true);
  assert.equal(M.isUsableInterval(50), true);
  assert.equal(M.isUsableInterval(50.1), false);
  assert.equal(M.isUsableInterval(0), false);
  assert.equal(M.isUsableInterval(-1), false);
  assert.equal(M.isUsableInterval(200, 300), true);
});

test("average Hz is 1000 / mean interval, jitter is population std dev", () => {
  const s = M.createStats();
  [1, 1, 1, 1].forEach((d) => M.addInterval(s, d));
  close(M.averageHz(s), 1000);
  close(M.stdDevMs(s), 0);

  const j = M.createStats();
  [0.5, 1.5, 0.5, 1.5].forEach((d) => M.addInterval(j, d));
  close(M.averageHz(j), 1000);
  close(M.stdDevMs(j), 0.5);
});

test("average Hz is not the mean of per-interval Hz", () => {
  const s = M.createStats();
  [1, 3].forEach((d) => M.addInterval(s, d)); // mean 2 ms
  close(M.averageHz(s), 500);                 // naive mean of Hz would be 666.7
});

test("empty and single-sample stats are safe", () => {
  const s = M.createStats();
  assert.equal(M.averageHz(s), 0);
  assert.equal(M.stdDevMs(s), 0);
  M.addInterval(s, 2);
  assert.equal(M.stdDevMs(s), 0);
});

test("rollingHz uses only the window and needs a minimum count", () => {
  const samples = [];
  for (let i = 0; i < 100; i++) samples.push({ t: i * 8, dt: 8 }); // 125 Hz for 800 ms
  close(M.rollingHz(samples, 792, 250), 125);
  assert.equal(M.rollingHz(samples.slice(0, 3), 24, 250), 0);
  // old fast samples outside the window do not count
  const mixed = [{ t: 0, dt: 1 }, { t: 1000, dt: 4 }, { t: 1004, dt: 4 }, { t: 1008, dt: 4 }];
  close(M.rollingHz(mixed, 1008, 100, 3), 250);
});

test("trimSamples removes old entries only", () => {
  const s = [{ t: 0, dt: 1 }, { t: 5000, dt: 1 }, { t: 9000, dt: 1 }];
  assert.equal(M.trimSamples(s, 10000, 6000).length, 2);
  assert.equal(M.trimSamples(s, 100, 6000), s);
});

test("nearestStandardRate matches on a log scale", () => {
  assert.equal(M.nearestStandardRate(125), 125);
  assert.equal(M.nearestStandardRate(990), 1000);
  assert.equal(M.nearestStandardRate(700), 500);   // 1.4x vs 1.43x
  assert.equal(M.nearestStandardRate(720), 1000);
  assert.equal(M.nearestStandardRate(12000), 8000);
  assert.equal(M.nearestStandardRate(60), 125);
  assert.equal(M.nearestStandardRate(0), null);
});

test("chartCeiling lands on a standard rate with headroom", () => {
  assert.equal(M.chartCeiling(0), 125);
  assert.equal(M.chartCeiling(990), 1000);
  assert.equal(M.chartCeiling(1050), 1000);
  assert.equal(M.chartCeiling(1200), 2000);
  assert.equal(M.chartCeiling(9500), 10000);
});

test("pickMethod prefers raw only on secure contexts", () => {
  assert.equal(M.pickMethod({ rawUpdate: true, secureContext: true, coalesced: true }), "raw");
  assert.equal(M.pickMethod({ rawUpdate: true, secureContext: false, coalesced: true }), "coalesced");
  assert.equal(M.pickMethod({ rawUpdate: false, secureContext: true, coalesced: false }), "plain");
});

test("isChromium", () => {
  assert.equal(M.isChromium("", [{ brand: "Chromium" }, { brand: "Google Chrome" }]), true);
  assert.equal(M.isChromium("Mozilla/5.0 Chrome/120.0 Safari/537.36"), true);
  assert.equal(M.isChromium("Mozilla/5.0 Firefox/120.0"), false);
  assert.equal(M.isChromium("Mozilla/5.0 (Macintosh) Version/17 Safari/605"), false);
  assert.equal(M.isChromium("Mozilla/5.0 (iPhone) CriOS/120 Safari"), false);
});

test("verdict: plain method makes no rate claim", () => {
  const v = M.verdict(60, "plain");
  assert.equal(v.rate, null);
});

test("verdict: matches rate and flags loose matches", () => {
  const near = M.verdict(985, "raw");
  assert.equal(near.rate, 1000);
  assert.match(near.body, /Closest standard rate: 1000 Hz\./);
  const loose = M.verdict(700, "raw");
  assert.equal(loose.rate, 500);
  assert.match(loose.body, /rough match/);
  assert.equal(M.verdict(0, "raw").rate, null);
});
