/* Pure maths for the mouse polling-rate test. No DOM, no timers, no globals
   beyond the export, so it loads in the browser (window.PollingMath) and in
   Node (require) — tests/polling-math.test.js runs it with `node --test`.

   Everything here works in milliseconds, using the gaps between
   event.timeStamp values. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PollingMath = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const STANDARD_RATES = [125, 250, 500, 1000, 2000, 4000, 8000];

  // A mouse that is held still sends nothing, so a pause shows up as one very
  // long gap between two events. Anything longer than this is "the user
  // stopped", not "the mouse reports slowly", and is left out of every figure.
  // 50 ms is a 20 Hz report rate, far below any real mouse.
  const IDLE_GAP_MS = 50;

  // Hz from a single interval in ms. Zero or negative gives 0, not Infinity.
  function hzFromInterval(ms) {
    return ms > 0 ? 1000 / ms : 0;
  }

  // Whether an interval is a real report-to-report gap. Rejects zero and
  // negative gaps (two events stamped identically) and idle pauses.
  function isUsableInterval(ms, idleGapMs) {
    return ms > 0 && ms <= (idleGapMs === undefined ? IDLE_GAP_MS : idleGapMs);
  }

  // Running mean and variance (Welford), so a long session never has to keep
  // every interval in memory. Mutates and returns the stats object.
  function createStats() {
    return { n: 0, mean: 0, m2: 0 };
  }

  function addInterval(stats, ms) {
    stats.n += 1;
    const delta = ms - stats.mean;
    stats.mean += delta / stats.n;
    stats.m2 += delta * (ms - stats.mean);
    return stats;
  }

  // Average Hz = events per second = 1000 / mean interval. Not the mean of
  // per-interval Hz values, which a single short gap would drag upwards.
  function averageHz(stats) {
    return stats.n > 0 ? hzFromInterval(stats.mean) : 0;
  }

  // Population standard deviation of the intervals, in ms. This is the
  // jitter figure: 0 is perfectly even delivery.
  function stdDevMs(stats) {
    return stats.n > 1 ? Math.sqrt(stats.m2 / stats.n) : 0;
  }

  // Smoothed "current" Hz over the last windowMs of recent intervals.
  // samples is an array of { t, dt } (event time and the gap before it).
  // Returns 0 when the window has fewer than minCount intervals, so a lone
  // pair of events at the start of a flick cannot read as a rate.
  function rollingHz(samples, now, windowMs, minCount) {
    const min = minCount === undefined ? 8 : minCount;
    let n = 0;
    let total = 0;
    for (let i = samples.length - 1; i >= 0; i--) {
      if (samples[i].t < now - windowMs) break;
      n += 1;
      total += samples[i].dt;
    }
    return n >= min && total > 0 ? hzFromInterval(total / n) : 0;
  }

  // Drops samples older than keepMs. Returns a new array.
  function trimSamples(samples, now, keepMs) {
    let i = 0;
    while (i < samples.length && samples[i].t < now - keepMs) i++;
    return i === 0 ? samples : samples.slice(i);
  }

  // Closest standard rate, compared on a log scale: 700 Hz is nearer to
  // 500 than 1000 in ratio terms (1.4x vs 1.43x), which is how rates relate.
  function nearestStandardRate(hz) {
    if (!(hz > 0)) return null;
    let best = STANDARD_RATES[0];
    let bestDist = Infinity;
    for (let i = 0; i < STANDARD_RATES.length; i++) {
      const dist = Math.abs(Math.log(hz / STANDARD_RATES[i]));
      if (dist < bestDist) {
        bestDist = dist;
        best = STANDARD_RATES[i];
      }
    }
    return best;
  }

  // How far a reading sits from the rate it was matched to, as a fraction.
  // 0.04 means 4% away.
  function offsetFromRate(hz, rate) {
    return rate > 0 ? Math.abs(hz - rate) / rate : 0;
  }

  // Chart ceiling: the smallest standard rate that clears the peak, so the
  // axis lands on a number people recognise. Above 8000 it just scales.
  function chartCeiling(peakHz) {
    for (let i = 0; i < STANDARD_RATES.length; i++) {
      if (peakHz <= STANDARD_RATES[i] * 1.1) return STANDARD_RATES[i];
    }
    return Math.ceil(peakHz / 1000) * 1000;
  }

  // Which measurement route a browser can offer, best first.
  //   raw       pointerrawupdate: one event per mouse report
  //   coalesced pointermove + getCoalescedEvents(): the batched reports,
  //             each with its own timestamp
  //   plain     mousemove / pointermove: roughly one event per frame, so it
  //             measures the display, not the mouse
  function pickMethod(caps) {
    if (caps.rawUpdate && caps.secureContext) return "raw";
    if (caps.coalesced) return "coalesced";
    return "plain";
  }

  // Chromium family check. Brands from userAgentData when present, else the
  // UA string. Chrome, Edge and Firefox on iOS are WebKit underneath, so
  // they are not Chromium for this purpose.
  function isChromium(userAgent, brands) {
    const ua = userAgent || "";
    if (/iPhone|iPad|iPod|CriOS|EdgiOS|FxiOS/.test(ua)) return false;
    if (brands && brands.length) {
      return brands.some(function (b) { return /Chromium/i.test(b.brand); });
    }
    return /Chrome\/|Chromium\//.test(ua);
  }

  // Plain-English verdict for a finished run. Returns { rate, headline, body }.
  // rate is null when the method cannot say anything about the mouse.
  function verdict(hz, method) {
    if (method === "plain") {
      return {
        rate: null,
        headline: "This browser can only report once per frame",
        body: "Without raw or coalesced pointer events, the page sees about one movement per screen refresh, so the reading below reflects your display, not your mouse. Try a Chromium-based browser for a real measurement."
      };
    }
    const rate = nearestStandardRate(hz);
    if (!rate) {
      return { rate: null, headline: "Not enough movement yet", body: "Keep moving the mouse fast in circles inside the box." };
    }
    const off = offsetFromRate(hz, rate);
    const close = off <= 0.15;
    const lead = close
      ? "Closest standard rate: " + rate + " Hz."
      : "Closest standard rate: " + rate + " Hz, though your reading is about " + Math.round(off * 100) + "% away from it, so treat that as a rough match.";
    const notes = {
      125: "That is the old default for basic office mice and it is plenty for documents and browsing. If your mouse is meant to go faster, check its software or a button on the underside, or try another USB port.",
      250: "An uncommon middle setting. Fine for general use. Most gaming mice can go to 1000 Hz if you want smoother tracking.",
      500: "A good everyday rate that keeps battery use and CPU load down. Games get a small gain from 1000 Hz, if your mouse supports it.",
      1000: "The usual standard for gaming mice. There is little reason to go higher unless you have a fast display and a mouse built for it.",
      2000: "Above the usual gaming standard. Worth keeping only if you can feel it, because it costs more CPU and battery than 1000 Hz.",
      4000: "A high-rate mouse running at its high setting. Check your CPU load in games, because very high rates can cost frames.",
      8000: "The top of today's consumer range. Browsers tend to read lower than the real rate this high, so if anything the true figure is at least this."
    };
    return { rate: rate, headline: "About " + Math.round(hz) + " Hz", body: lead + " " + notes[rate] };
  }

  return {
    STANDARD_RATES: STANDARD_RATES,
    IDLE_GAP_MS: IDLE_GAP_MS,
    hzFromInterval: hzFromInterval,
    isUsableInterval: isUsableInterval,
    createStats: createStats,
    addInterval: addInterval,
    averageHz: averageHz,
    stdDevMs: stdDevMs,
    rollingHz: rollingHz,
    trimSamples: trimSamples,
    nearestStandardRate: nearestStandardRate,
    offsetFromRate: offsetFromRate,
    chartCeiling: chartCeiling,
    pickMethod: pickMethod,
    isChromium: isChromium,
    verdict: verdict
  };
});
