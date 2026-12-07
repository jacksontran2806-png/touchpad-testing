/* Pure helpers for the gamepad tester. No DOM, no Gamepad API calls, so it
   loads in the browser (window.GamepadMath) and in Node for
   tests/gamepad-math.test.js. Stick values are the raw -1..1 axes. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.GamepadMath = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Rough guides, not a standard. They are this site's own rule of thumb,
  // and the page says so. Offsets are distance from centre on a 0..1 scale.
  const DRIFT_FINE_MAX = 0.05;
  const DRIFT_LIKELY_MIN = 0.15;
  // A resting stick never reads this far out. If it did, the stick was held.
  const DRIFT_NOT_AT_REST = 0.5;

  function magnitude(x, y) {
    return Math.sqrt(x * x + y * y);
  }

  // Three decimals, never "-0.000".
  function fmtAxis(v) {
    const s = (Number.isFinite(v) ? v : 0).toFixed(3);
    return s === "-0.000" ? "0.000" : s;
  }

  function insideDeadzone(x, y, deadzone) {
    return magnitude(x, y) <= deadzone;
  }

  // Largest distance from centre across [{x, y}] samples.
  function maxOffset(samples) {
    let max = 0;
    for (let i = 0; i < samples.length; i++) {
      const m = magnitude(samples[i].x, samples[i].y);
      if (m > max) max = m;
    }
    return max;
  }

  // Smallest two-decimal deadzone that would hide this offset.
  function deadzoneToCover(offset) {
    return Math.max(0, Math.min(1, Math.ceil(offset * 100 - 1e-9) / 100));
  }

  function driftVerdict(offset) {
    if (offset > DRIFT_NOT_AT_REST) {
      return { level: "inconclusive", label: "Inconclusive: the stick was moving, not resting" };
    }
    if (offset < DRIFT_FINE_MAX) return { level: "fine", label: "Fine" };
    if (offset < DRIFT_LIKELY_MIN) return { level: "minor", label: "Minor drift" };
    return { level: "likely", label: "Likely drift" };
  }

  // Appends a point and keeps the newest `max`. Returns a new array.
  function pushTrail(trail, point, max) {
    if (max <= 0) return [];
    const next = trail.concat([point]);
    return next.length > max ? next.slice(next.length - max) : next;
  }

  // Circularity of a stick rotated around its edge. Only samples near the
  // rim count (radius >= minRadius). Error is the average gap between each
  // sample's radius and the average radius, as a % of that average, so a
  // stick whose gate is smaller or bigger than 1.0 is judged on shape, not
  // size. Coverage is the share of 36 ten-degree sectors visited.
  // Returns null until there are enough rim samples to say anything.
  function circularity(points, minRadius, minSamples) {
    const minR = minRadius === undefined ? 0.5 : minRadius;
    const minN = minSamples === undefined ? 30 : minSamples;
    const rim = [];
    for (let i = 0; i < points.length; i++) {
      const r = magnitude(points[i].x, points[i].y);
      if (r >= minR) rim.push({ r: r, a: Math.atan2(points[i].y, points[i].x) });
    }
    if (rim.length < minN) return null;
    let sum = 0;
    for (let i = 0; i < rim.length; i++) sum += rim[i].r;
    const mean = sum / rim.length;
    let gap = 0;
    const seen = {};
    for (let i = 0; i < rim.length; i++) {
      gap += Math.abs(rim[i].r - mean);
      const deg = (rim[i].a * 180) / Math.PI + 180;
      seen[Math.min(35, Math.floor(deg / 10))] = true;
    }
    return {
      errorPct: (gap / rim.length / mean) * 100,
      coveragePct: (Object.keys(seen).length / 36) * 100,
      meanRadius: mean,
      samples: rim.length
    };
  }

  // Which controller family an id string looks like. Vendor ids first
  // (054c Sony, 057e Nintendo, 045e Microsoft), then names.
  function detectBrand(id) {
    const s = String(id || "").toLowerCase();
    if (/054c|dualsense|dualshock|playstation|ps4|ps5/.test(s)) return "playstation";
    if (/057e|pro controller|joy-con|switch/.test(s)) return "switch";
    if (/045e|xbox|xinput/.test(s)) return "xbox";
    return "generic";
  }

  // Labels for the 17 buttons of the "standard" mapping, by brand. Index 0
  // is the bottom face button on every pad, so a Switch pad's index 0 is B.
  const LABELS = {
    xbox: ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "Left stick", "Right stick", "D-pad up", "D-pad down", "D-pad left", "D-pad right", "Xbox"],
    playstation: ["Cross", "Circle", "Square", "Triangle", "L1", "R1", "L2", "R2", "Create/Share", "Options", "L3", "R3", "D-pad up", "D-pad down", "D-pad left", "D-pad right", "PS"],
    switch: ["B", "A", "Y", "X", "L", "R", "ZL", "ZR", "Minus", "Plus", "Left stick", "Right stick", "D-pad up", "D-pad down", "D-pad left", "D-pad right", "Home"]
  };

  function buttonLabel(brand, index, standard) {
    const set = standard && LABELS[brand];
    return set && set[index] ? set[index] : "Button " + index;
  }

  // Short text that fits inside a button on the drawing: PlayStation face
  // buttons get their symbols, everything else uses the normal label.
  const PS_GLYPHS = ["\u2715", "\u25CB", "\u25A1", "\u25B3"];
  const SHORT = { "Left stick": "L3", "Right stick": "R3", "D-pad up": "\u2191", "D-pad down": "\u2193", "D-pad left": "\u2190", "D-pad right": "\u2192", "Create/Share": "Share" };
  function shortLabel(brand, index, standard) {
    if (standard && brand === "playstation" && index < 4) return PS_GLYPHS[index];
    const label = buttonLabel(brand, index, standard);
    return SHORT[label] || label;
  }

  function percent(value) {
    return Math.round(Math.max(0, Math.min(1, value || 0)) * 100);
  }

  return {
    DRIFT_FINE_MAX: DRIFT_FINE_MAX,
    DRIFT_LIKELY_MIN: DRIFT_LIKELY_MIN,
    DRIFT_NOT_AT_REST: DRIFT_NOT_AT_REST,
    magnitude: magnitude,
    fmtAxis: fmtAxis,
    insideDeadzone: insideDeadzone,
    maxOffset: maxOffset,
    deadzoneToCover: deadzoneToCover,
    driftVerdict: driftVerdict,
    pushTrail: pushTrail,
    circularity: circularity,
    detectBrand: detectBrand,
    buttonLabel: buttonLabel,
    shortLabel: shortLabel,
    percent: percent
  };
});
