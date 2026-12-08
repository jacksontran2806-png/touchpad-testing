(function () {
  "use strict";

  /* ---------- Translations ----------
     Pages under /es/ and /de/ are translated in their HTML; this covers the
     text the tools write at runtime. Strings are keyed by their English text,
     so English needs no table and a missing translation falls back to
     English rather than to a blank. `{name}` placeholders are filled from
     `vars`. The page's <html lang> picks the table. */
  const STRINGS = {
    es: {
      "macOS detected": "macOS detectado",
      "Windows detected": "Windows detectado",
      "iOS device detected": "Dispositivo iOS detectado",
      "Android device detected": "Dispositivo Android detectado",
      "Linux detected": "Linux detectado",
      "Detected": "Detectado",
      "Waiting": "Esperando",
      "Start typing — what the browser receives shows up here.": "Empieza a escribir: lo que recibe el navegador aparece aquí.",
      "Space": "Espacio",
      "Left": "Izquierdo",
      "Middle": "Central",
      "Right": "Derecho",
      "Back": "Atrás",
      "Forward": "Adelante",
      "Misfire — {ms}ms after the previous click": "Fallo — {ms} ms después del clic anterior",
      "Click — first click": "Clic — primer clic",
      "Click — {ms}ms gap": "Clic — {ms} ms de separación",
      "Below average — most people land higher with practice.": "Por debajo de la media: con práctica, la mayoría consigue más.",
      "Average — right around where most visitors score.": "Promedio: justo donde puntúa la mayoría de visitantes.",
      "Fast — solidly above average clicking speed.": "Rápido: claramente por encima de la media.",
      "Very fast — competitive-gaming territory.": "Muy rápido: nivel de gaming competitivo.",
      "Exceptional — verify it's really a finger, not a macro.": "Excepcional: comprueba que sea un dedo y no una macro.",
      "{cps} CPS — {s}s run": "{cps} CPS — prueba de {s} s",
      "{n} clicks": "{n} clics",
      "Click as fast as you can!": "¡Haz clic lo más rápido que puedas!",
      "Press “Try again” to retry": "Pulsa «Repetir» para intentarlo de nuevo",
      "Click to start": "Haz clic para empezar",
      "Copied!": "¡Copiado!",
      "I scored {cps} CPS on the {s}-second Click Speed Test! Test yours: {url}": "¡He conseguido {cps} CPS en el test de clics de {s} segundos! Prueba el tuyo: {url}",
      "large jump": "salto grande",
      "Round {n} of {total}": "Ronda {n} de {total}",
      "Wait for green…": "Espera al verde…",
      "Click now!": "¡Clic ahora!",
      "Click to test again": "Haz clic para repetir la prueba",
      "Too soon! Click to try this round again": "¡Demasiado pronto! Haz clic para repetir esta ronda",
      "Round {n}: {ms}ms": "Ronda {n}: {ms} ms",
      "Nice — click for the next round": "Bien: haz clic para la siguiente ronda",
      "My reaction time: {ms}ms average over {n} rounds. Test yours: {url}": "Mi tiempo de reacción: {ms} ms de media en {n} rondas. Prueba el tuyo: {url}",
      "White": "Blanco",
      "Black": "Negro",
      "Red": "Rojo",
      "Green": "Verde",
      "Blue": "Azul",
      "Cyan": "Cian",
      "Magenta": "Magenta",
      "Yellow": "Amarillo",
      "Gray 25%": "Gris 25 %",
      "Gray 50%": "Gris 50 %",
      "Gray 75%": "Gris 75 %",
      "Black-to-white gradient": "Degradado de negro a blanco",
      "Color gradients": "Degradados de color",
      "Gray steps": "Escala de grises",
      "Grid & circles": "Cuadrícula y círculos",
      "Pixel patterns": "Patrones de píxeles",
      "Text sharpness": "Nitidez del texto",
      "Color cycle": "Ciclo de colores",
      "Click or → next · ← back · Esc exit": "Clic o → siguiente · ← atrás · Esc salir",
      "Click or Esc to stop": "Clic o Esc para parar",
      "Exit full screen": "Salir de pantalla completa",
      "The quick brown fox jumps over the lazy dog": "El veloz murciélago hindú comía feliz cardillo y kiwi",
      "Rec. 2020 (wide)": "Rec. 2020 (amplia)",
      "Display P3 (wide)": "Display P3 (amplia)",
      "sRGB (standard)": "sRGB (estándar)",
      "Supported": "Compatible",
      "Not reported": "No indicado",
      "Measuring…": "Midiendo…",
      "{hz} Hz": "{hz} Hz"
    },
    de: {
      "macOS detected": "macOS erkannt",
      "Windows detected": "Windows erkannt",
      "iOS device detected": "iOS-Gerät erkannt",
      "Android device detected": "Android-Gerät erkannt",
      "Linux detected": "Linux erkannt",
      "Detected": "Erkannt",
      "Waiting": "Warten",
      "Start typing — what the browser receives shows up here.": "Fang an zu tippen – was der Browser empfängt, erscheint hier.",
      "Space": "Leertaste",
      "Left": "Links",
      "Middle": "Mitte",
      "Right": "Rechts",
      "Back": "Zurück",
      "Forward": "Vorwärts",
      "Misfire — {ms}ms after the previous click": "Fehlauslösung – {ms} ms nach dem vorherigen Klick",
      "Click — first click": "Klick – erster Klick",
      "Click — {ms}ms gap": "Klick – {ms} ms Abstand",
      "Below average — most people land higher with practice.": "Unter dem Durchschnitt – mit etwas Übung schaffen die meisten mehr.",
      "Average — right around where most visitors score.": "Durchschnitt – genau dort, wo die meisten Besucher landen.",
      "Fast — solidly above average clicking speed.": "Schnell – deutlich über dem Durchschnitt.",
      "Very fast — competitive-gaming territory.": "Sehr schnell – Niveau von kompetitivem Gaming.",
      "Exceptional — verify it's really a finger, not a macro.": "Außergewöhnlich – prüf mal, ob das wirklich ein Finger war und kein Makro.",
      "{cps} CPS — {s}s run": "{cps} CPS – {s}-Sekunden-Durchgang",
      "{n} clicks": "{n} Klicks",
      "Click as fast as you can!": "Klick so schnell du kannst!",
      "Press “Try again” to retry": "Für einen neuen Versuch auf „Nochmal“ drücken",
      "Click to start": "Zum Starten klicken",
      "Copied!": "Kopiert!",
      "I scored {cps} CPS on the {s}-second Click Speed Test! Test yours: {url}": "Ich habe {cps} CPS im {s}-Sekunden-Klicktest geschafft! Teste dich selbst: {url}",
      "large jump": "großer Sprung",
      "Round {n} of {total}": "Runde {n} von {total}",
      "Wait for green…": "Warte auf Grün …",
      "Click now!": "Jetzt klicken!",
      "Click to test again": "Klicken, um erneut zu testen",
      "Too soon! Click to try this round again": "Zu früh! Klicken, um diese Runde zu wiederholen",
      "Round {n}: {ms}ms": "Runde {n}: {ms} ms",
      "Nice — click for the next round": "Gut – klicken für die nächste Runde",
      "My reaction time: {ms}ms average over {n} rounds. Test yours: {url}": "Meine Reaktionszeit: {ms} ms im Schnitt über {n} Runden. Teste dich selbst: {url}",
      "White": "Weiß",
      "Black": "Schwarz",
      "Red": "Rot",
      "Green": "Grün",
      "Blue": "Blau",
      "Cyan": "Cyan",
      "Magenta": "Magenta",
      "Yellow": "Gelb",
      "Gray 25%": "Grau 25 %",
      "Gray 50%": "Grau 50 %",
      "Gray 75%": "Grau 75 %",
      "Black-to-white gradient": "Verlauf Schwarz–Weiß",
      "Color gradients": "Farbverläufe",
      "Gray steps": "Graustufen",
      "Grid & circles": "Raster & Kreise",
      "Pixel patterns": "Pixelmuster",
      "Text sharpness": "Textschärfe",
      "Color cycle": "Farbwechsel",
      "Click or → next · ← back · Esc exit": "Klick oder → weiter · ← zurück · Esc beenden",
      "Click or Esc to stop": "Klick oder Esc zum Stoppen",
      "Exit full screen": "Vollbild beenden",
      "The quick brown fox jumps over the lazy dog": "Victor jagt zwölf Boxkämpfer quer über den großen Sylter Deich",
      "Rec. 2020 (wide)": "Rec. 2020 (erweitert)",
      "Display P3 (wide)": "Display P3 (erweitert)",
      "sRGB (standard)": "sRGB (Standard)",
      "Supported": "Unterstützt",
      "Not reported": "Nicht gemeldet",
      "Measuring…": "Wird gemessen …",
      "{hz} Hz": "{hz} Hz"
    }
  };
  const LANG = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();

  function t(text, vars) {
    const table = STRINGS[LANG];
    let out = (table && table[text]) || text;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        out = out.split("{" + name + "}").join(vars[name]);
      });
    }
    return out;
  }

  /* ---------- OS auto-detect ---------- */
  function detectOS() {
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    const ua = navigator.userAgent || "";
    if (/Mac/i.test(platform) && !/iPhone|iPad|iPod/i.test(ua)) return "mac";
    if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
    if (/Android/i.test(ua)) return "android";
    if (/Linux/i.test(platform)) return "linux";
    return "other";
  }

  const OS_LABEL = {
    mac: "macOS detected",
    windows: "Windows detected",
    ios: "iOS device detected",
    android: "Android device detected",
    linux: "Linux detected",
    other: null
  };

  const os = detectOS();
  const osBanner = document.getElementById("os-banner");
  if (osBanner && OS_LABEL[os]) {
    osBanner.textContent = t(OS_LABEL[os]);
    osBanner.hidden = false;
  }

  /* ============================================================
     TOUCHPAD TEST
     ============================================================ */
  (function touchpadTest() {
    const canvas = document.getElementById("test-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let dpr = window.devicePixelRatio || 1;

    function resizeCanvas() {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const emptyState = document.getElementById("canvas-empty-state");
    let emptyStateHidden = false;
    function hideEmptyState() {
      if (emptyStateHidden || !emptyState) return;
      emptyStateHidden = true;
      emptyState.classList.add("is-hidden");
    }

    const COLORS = ["#2f6fed", "#e0546b", "#17a673", "#d98c12", "#8b5cf6", "#0891b2"];
    function colorForId(id) {
      const n = typeof id === "number" ? id : Array.from(String(id)).reduce((a, c) => a + c.charCodeAt(0), 0);
      return COLORS[Math.abs(n) % COLORS.length];
    }

    const pointers = new Map();
    const state = { move: false, click: false, rightClick: false, doubleClick: false, drag: false, scrollV: false, scrollH: false, pinch: false };

    function markDetected(key) {
      if (state[key]) return;
      state[key] = true;
      const item = document.querySelector('[data-check="' + key + '"]');
      if (item) {
        item.classList.add("detected");
        const status = item.querySelector(".status");
        if (status) status.textContent = t("Detected");
      }
    }

    function setReadout(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    canvas.addEventListener("pointerdown", function (e) {
      hideEmptyState();
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, {
        downX: e.offsetX, downY: e.offsetY,
        x: e.offsetX, y: e.offsetY,
        downTime: performance.now(),
        dragging: false,
        color: colorForId(e.pointerId),
        points: []
      });
      setReadout("ro-pointertype", e.pointerType);
      if (e.button === 2) markDetected("rightClick");
      setReadout("ro-active", String(pointers.size));
    });

    canvas.addEventListener("pointermove", function (e) {
      hideEmptyState();
      const p = pointers.get(e.pointerId);
      setReadout("ro-coords", Math.round(e.offsetX) + ", " + Math.round(e.offsetY));
      markDetected("move");
      if (!p) return;
      const dist = Math.hypot(e.offsetX - p.downX, e.offsetY - p.downY);
      if (dist > 6) {
        p.dragging = true;
        markDetected("drag");
      }
      p.x = e.offsetX;
      p.y = e.offsetY;
      p.points.push({ x: e.offsetX, y: e.offsetY, age: 0 });
      if (p.points.length > 40) p.points.shift();
    });

    function endPointer(e) {
      const p = pointers.get(e.pointerId);
      if (p) {
        const elapsed = performance.now() - p.downTime;
        const dist = Math.hypot(p.x - p.downX, p.y - p.downY);
        if (!p.dragging && dist < 6 && elapsed < 500) {
          markDetected("click");
        }
        pointers.delete(e.pointerId);
      }
      setReadout("ro-active", String(pointers.size));
    }
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", endPointer);

    canvas.addEventListener("dblclick", function () { markDetected("doubleClick"); });
    canvas.addEventListener("contextmenu", function (e) { e.preventDefault(); markDetected("rightClick"); });

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        markDetected("pinch");
        setReadout("ro-wheel", "pinch Δ" + e.deltaY.toFixed(1));
      } else {
        if (Math.abs(e.deltaY) > 0) markDetected("scrollV");
        if (Math.abs(e.deltaX) > 0) markDetected("scrollH");
        setReadout("ro-wheel", "dx " + e.deltaX.toFixed(1) + " / dy " + e.deltaY.toFixed(1));
      }
    }, { passive: false });

    canvas.addEventListener("gesturestart", function (e) { e.preventDefault(); });
    canvas.addEventListener("gesturechange", function (e) {
      e.preventDefault();
      markDetected("pinch");
      setReadout("ro-wheel", "gesture scale " + e.scale.toFixed(2));
    });

    function frame() {
      const rect = canvas.getBoundingClientRect();
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(90,100,120,0.07)";
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.restore();

      pointers.forEach(function (p) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.dragging ? 3 : 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        p.points.forEach(function (pt, i) {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    const resetBtn = document.getElementById("reset-touchpad");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        Object.keys(state).forEach(function (k) { state[k] = false; });
        document.querySelectorAll(".check-item.detected").forEach(function (el) {
          el.classList.remove("detected");
          const status = el.querySelector(".status");
          if (status) status.textContent = t("Waiting");
        });
        pointers.clear();
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        emptyStateHidden = false;
        if (emptyState) emptyState.classList.remove("is-hidden");
      });
    }
  })();

  /* ============================================================
     KEYBOARD LAYOUT BUILDERS — shared by the keyboard test and the
     ghosting/NKRO test, so the on-screen board isn't built twice.
     ============================================================ */
  const KB = (function keyboardBuilders() {
    const BASE_LABELS = {
      KeyQ: "Q", KeyW: "W", KeyE: "E", KeyR: "R", KeyT: "T", KeyY: "Y", KeyU: "U", KeyI: "I", KeyO: "O", KeyP: "P",
      KeyA: "A", KeyS: "S", KeyD: "D", KeyF: "F", KeyG: "G", KeyH: "H", KeyJ: "J", KeyK: "K", KeyL: "L", Semicolon: ";", Quote: "'",
      KeyZ: "Z", KeyX: "X", KeyC: "C", KeyV: "V", KeyB: "B", KeyN: "N", KeyM: "M", Comma: ",", Period: ".", Slash: "/"
    };

    const LAYOUTS = {
      qwerty: {},
      qwertz: { KeyY: "Z", KeyZ: "Y" },
      azerty: { KeyQ: "A", KeyW: "Z", KeyA: "Q", KeyZ: "W", KeyM: ",", Semicolon: "M", Comma: ";", Period: ":", Slash: "!" },
      dvorak: {
        KeyQ: "'", KeyW: ",", KeyE: ".", KeyR: "P", KeyT: "Y", KeyY: "F", KeyU: "G", KeyI: "C", KeyO: "R", KeyP: "L",
        KeyA: "A", KeyS: "O", KeyD: "E", KeyF: "U", KeyG: "I", KeyH: "D", KeyJ: "H", KeyK: "T", KeyL: "N", Semicolon: "S", Quote: "-",
        KeyZ: ";", KeyX: "Q", KeyC: "J", KeyV: "K", KeyB: "X", KeyN: "B", KeyM: "M", Comma: "W", Period: "V", Slash: "Z"
      }
    };

    const ALPHA_CODES = new Set(Object.keys(BASE_LABELS));

    function labelFor(layout, code) {
      return (LAYOUTS[layout] && LAYOUTS[layout][code]) || BASE_LABELS[code];
    }

    /* ---------- key/row builders ----------
       A key is {code, label, w}. `code` null means the key exists physically
       but never reaches the browser (fn), so it renders dimmed and inert.
       A {gap: true, w} cell is invisible spacing that keeps rows aligned. */
    function k(code, label, w, opts) {
      return Object.assign({ code: code, label: label, w: w || 1 }, opts || {});
    }
    function gap(w) { return { gap: true, w: w }; }

    // Every main-block row totals 15 units wide so the rows line up.
    function buildMainRows(osKind, size) {
      const mac = osKind === "mac";
      const rows = [];

      if (size === "full") {
        const fnRow = [k("Escape", mac ? "esc" : "Esc"), gap(0.5)];
        for (let i = 1; i <= 12; i++) {
          fnRow.push(k("F" + i, "F" + i));
          if (i === 4 || i === 8) fnRow.push(gap(0.5));
        }
        fnRow.push(gap(0.5)); // pad the row out to the same 15u as the rest
        rows.push(fnRow);
      }

      rows.push([
        k("Backquote", "`"), k("Digit1", "1"), k("Digit2", "2"), k("Digit3", "3"), k("Digit4", "4"),
        k("Digit5", "5"), k("Digit6", "6"), k("Digit7", "7"), k("Digit8", "8"), k("Digit9", "9"),
        k("Digit0", "0"), k("Minus", "-"), k("Equal", "="),
        k("Backspace", mac ? "⌫" : "Bksp", 2)
      ]);

      rows.push([
        k("Tab", mac ? "tab" : "Tab", 1.5),
        k("KeyQ", "Q"), k("KeyW", "W"), k("KeyE", "E"), k("KeyR", "R"), k("KeyT", "T"),
        k("KeyY", "Y"), k("KeyU", "U"), k("KeyI", "I"), k("KeyO", "O"), k("KeyP", "P"),
        k("BracketLeft", "["), k("BracketRight", "]"), k("Backslash", "\\", 1.5)
      ]);

      rows.push([
        k("CapsLock", mac ? "caps" : "Caps", 1.75),
        k("KeyA", "A"), k("KeyS", "S"), k("KeyD", "D"), k("KeyF", "F"), k("KeyG", "G"),
        k("KeyH", "H"), k("KeyJ", "J"), k("KeyK", "K"), k("KeyL", "L"),
        k("Semicolon", ";"), k("Quote", "'"),
        k("Enter", mac ? "return" : "Enter", 2.25)
      ]);

      rows.push([
        k("ShiftLeft", mac ? "⇧" : "Shift", 2.25),
        k("KeyZ", "Z"), k("KeyX", "X"), k("KeyC", "C"), k("KeyV", "V"), k("KeyB", "B"),
        k("KeyN", "N"), k("KeyM", "M"), k("Comma", ","), k("Period", "."), k("Slash", "/"),
        k("ShiftRight", mac ? "⇧" : "Shift", 2.75)
      ]);

      if (mac) {
        rows.push([
          k(null, "fn"),
          k("ControlLeft", "⌃"), k("AltLeft", "⌥"), k("MetaLeft", "⌘", 1.25),
          k("Space", "", 8.5),
          k("MetaRight", "⌘", 1.25), k("AltRight", "⌥")
        ]);
      } else {
        rows.push([
          k("ControlLeft", "Ctrl", 1.25), k("MetaLeft", "Win", 1.25), k("AltLeft", "Alt", 1.25),
          k("Space", "", 6.25),
          k("AltRight", "Alt", 1.25), k("MetaRight", "Win", 1.25),
          k("ContextMenu", "Menu", 1.25), k("ControlRight", "Ctrl", 1.25)
        ]);
      }

      // Compact has no nav cluster, so the arrows ride along the bottom right.
      if (size === "compact") {
        rows.push([gap(10.75), k("ArrowLeft", "←"), k("ArrowUp", "↑"), k("ArrowDown", "↓"), k("ArrowRight", "→"), gap(0.25)]);
      }

      return rows;
    }

    // "space" marks a vertical gap between clusters.
    function buildNavRows(osKind) {
      if (osKind === "mac") {
        return [
          [k("F13", "F13"), k("F14", "F14"), k("F15", "F15")],
          "space",
          [k(null, "fn"), k("Home", "↖"), k("PageUp", "⇞")],
          [k("Delete", "⌦"), k("End", "↘"), k("PageDown", "⇟")],
          "space",
          [gap(1), k("ArrowUp", "↑"), gap(1)],
          [k("ArrowLeft", "←"), k("ArrowDown", "↓"), k("ArrowRight", "→")]
        ];
      }
      return [
        [k("PrintScreen", "PrtSc"), k("ScrollLock", "ScrLk"), k("Pause", "Pause")],
        "space",
        [k("Insert", "Ins"), k("Home", "Home"), k("PageUp", "PgUp")],
        [k("Delete", "Del"), k("End", "End"), k("PageDown", "PgDn")],
        "space",
        [gap(1), k("ArrowUp", "↑"), gap(1)],
        [k("ArrowLeft", "←"), k("ArrowDown", "↓"), k("ArrowRight", "→")]
      ];
    }

    // 4-column grid; tall/wide keys use rowSpan/colSpan.
    function buildNumpadCells(osKind) {
      if (osKind === "mac") {
        // Mac numpad: Clear instead of Num Lock, an "=" key, and no tall "+".
        return [
          k("NumLock", "⌧"), k("NumpadEqual", "="), k("NumpadDivide", "/"), k("NumpadMultiply", "*"),
          k("Numpad7", "7"), k("Numpad8", "8"), k("Numpad9", "9"), k("NumpadSubtract", "-"),
          k("Numpad4", "4"), k("Numpad5", "5"), k("Numpad6", "6"), k("NumpadAdd", "+"),
          k("Numpad1", "1"), k("Numpad2", "2"), k("Numpad3", "3"), k("NumpadEnter", "↩", 1, { rowSpan: 2 }),
          k("Numpad0", "0", 1, { colSpan: 2 }), k("NumpadDecimal", ".")
        ];
      }
      return [
        k("NumLock", "Num"), k("NumpadDivide", "/"), k("NumpadMultiply", "*"), k("NumpadSubtract", "-"),
        k("Numpad7", "7"), k("Numpad8", "8"), k("Numpad9", "9"), k("NumpadAdd", "+", 1, { rowSpan: 2 }),
        k("Numpad4", "4"), k("Numpad5", "5"), k("Numpad6", "6"),
        k("Numpad1", "1"), k("Numpad2", "2"), k("Numpad3", "3"), k("NumpadEnter", "Ent", 1, { rowSpan: 2 }),
        k("Numpad0", "0", 1, { colSpan: 2 }), k("NumpadDecimal", ".")
      ];
    }

    /* ---------- rendering ---------- */
    function makeKey(cell) {
      if (cell.gap) {
        const g = document.createElement("div");
        g.className = "kb-gap";
        g.style.flexGrow = String(cell.w);
        return g;
      }
      const el = document.createElement("div");
      el.className = "key";
      if (cell.code) el.dataset.code = cell.code;
      else {
        el.classList.add("dead");
        el.title = "Handled by the hardware — never reaches the browser";
      }
      if (cell.label.length >= 4) el.classList.add("wide-label");
      el.style.flexGrow = String(cell.w);
      if (cell.rowSpan) el.style.gridRow = "span " + cell.rowSpan;
      if (cell.colSpan) el.style.gridColumn = "span " + cell.colSpan;
      el.textContent = cell.label;
      return el;
    }

    function renderRows(container, rows) {
      rows.forEach(function (row) {
        if (row === "space") {
          const s = document.createElement("div");
          s.className = "kb-rowgap";
          container.appendChild(s);
          return;
        }
        const rowEl = document.createElement("div");
        rowEl.className = "kb-row";
        row.forEach(function (cell) { rowEl.appendChild(makeKey(cell)); });
        container.appendChild(rowEl);
      });
    }

    function section(className) {
      const el = document.createElement("div");
      el.className = "kb-section " + className;
      return el;
    }

    /* How wide each mode is in key units, so a board can be scaled to fit
       whatever space it actually has. Full size adds the nav cluster (3u) and
       numpad (4u) beside the main block (15u), plus the two 18px section gaps.
       Below `min` we stop shrinking and let the wrap scroll instead. */
    const METRICS = {
      compact: { max: 44, min: 24, gap: 6, units: 15, gaps: 14, extra: 0 },
      full: { max: 36, min: 20, gap: 5, units: 22, gaps: 19, extra: 36 }
    };

    // Watches `wrapEl` and rewrites `boardEl`'s --key-size/--key-gap to fit it.
    // `getMetrics` is called fresh on every fit so callers whose layout can
    // change at runtime (switching compact/full) stay correct; a caller with
    // one fixed layout can just return the same METRICS entry every time.
    function attachFit(boardEl, wrapEl, getMetrics) {
      let fittedTo = "";
      function fit() {
        if (!wrapEl) return;
        if (wrapEl.clientWidth <= 0) return; // hidden — refits once it's shown
        const m = getMetrics();
        const style = window.getComputedStyle(wrapEl);
        const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
        const avail = wrapEl.clientWidth - padding - 2; // keeps sub-pixel rounding from overflowing
        const raw = (avail - m.extra - m.gaps * m.gap) / m.units;
        const size = Math.max(m.min, Math.min(m.max, Math.floor(raw)));
        const next = size + "/" + m.gap;
        if (next === fittedTo) return; // no-op writes would just churn the observer
        fittedTo = next;
        boardEl.style.setProperty("--key-size", size + "px");
        boardEl.style.setProperty("--key-gap", m.gap + "px");
      }
      if (wrapEl && typeof ResizeObserver === "function") {
        new ResizeObserver(fit).observe(wrapEl);
      } else {
        window.addEventListener("resize", fit);
      }
      return fit;
    }

    return {
      ALPHA_CODES: ALPHA_CODES,
      labelFor: labelFor,
      buildMainRows: buildMainRows,
      buildNavRows: buildNavRows,
      buildNumpadCells: buildNumpadCells,
      makeKey: makeKey,
      renderRows: renderRows,
      section: section,
      METRICS: METRICS,
      attachFit: attachFit
    };
  })();

  /* ============================================================
     KEYBOARD TEST
     ============================================================ */
  (function keyboardTest() {
    const board = document.getElementById("keyboard");
    if (!board) return;

    const ALPHA_CODES = KB.ALPHA_CODES, labelFor = KB.labelFor, buildMainRows = KB.buildMainRows,
      buildNavRows = KB.buildNavRows, buildNumpadCells = KB.buildNumpadCells, makeKey = KB.makeKey,
      renderRows = KB.renderRows, section = KB.section;

    const wrap = document.querySelector(".keyboard-wrap");
    const testWrap = board.closest(".test-wrap");
    const osSelect = document.getElementById("kb-os");
    const sizeSelect = document.getElementById("kb-size");
    const layoutSelect = document.getElementById("layout-select");

    // Refits on window resize, on first layout, and when the sidebar appears/
    // disappears as the layout flips between full and compact.
    const fitBoard = KB.attachFit(board, wrap, function () {
      return KB.METRICS[sizeSelect ? sizeSelect.value : "full"] || KB.METRICS.full;
    });

    // Every code pressed since the last reset. Kept outside the DOM so the green
    // stays put when the board is rebuilt (OS / size / layout change).
    const tested = new Set();

    function applyTested() {
      tested.forEach(function (code) {
        const el = board.querySelector('[data-code="' + code + '"]');
        if (el) el.classList.add("tested");
      });
    }

    function buildBoard() {
      const osKind = osSelect ? osSelect.value : "windows";
      const size = sizeSelect ? sizeSelect.value : "full";

      board.textContent = "";
      board.className = "keyboard size-" + size;
      if (testWrap) testWrap.classList.toggle("kb-full", size === "full");

      const main = section("kb-main");
      renderRows(main, buildMainRows(osKind, size));
      board.appendChild(main);

      if (size === "full") {
        const nav = section("kb-nav");
        renderRows(nav, buildNavRows(osKind));
        board.appendChild(nav);

        const numpad = section("kb-numpad");
        const grid = document.createElement("div");
        grid.className = "kb-grid";
        buildNumpadCells(osKind).forEach(function (cell) { grid.appendChild(makeKey(cell)); });
        numpad.appendChild(grid);
        board.appendChild(numpad);
      }

      applyLayout(layoutSelect ? layoutSelect.value : "qwerty");
      applyTested();
      fitBoard();
    }

    function applyLayout(layout) {
      ALPHA_CODES.forEach(function (code) {
        const el = board.querySelector('[data-code="' + code + '"]');
        if (el) el.textContent = labelFor(layout, code);
      });
    }

    // Default the hardware picker to whatever we detected.
    if (osSelect) {
      osSelect.value = os === "mac" || os === "ios" ? "mac" : "windows";
      osSelect.addEventListener("change", buildBoard);
    }
    if (sizeSelect) sizeSelect.addEventListener("change", buildBoard);
    if (layoutSelect) {
      layoutSelect.addEventListener("change", function () { applyLayout(layoutSelect.value); });
    }
    buildBoard();

    /* ---------- typed-text readout ---------- */
    const TYPED_MAX = 2000;
    const typedEl = document.getElementById("typed-text");
    let typed = "";

    function renderTyped() {
      if (!typedEl) return;
      typedEl.classList.toggle("is-empty", typed === "");
      typedEl.textContent = typed === "" ? t("Start typing — what the browser receives shows up here.") : typed;
      typedEl.scrollTop = typedEl.scrollHeight;
    }

    function recordTyped(e) {
      // Shortcuts aren't typing — let Ctrl/Cmd/Alt combos through untouched.
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Backspace") typed = typed.slice(0, -1);
      else if (e.key === "Enter") typed += "\n";
      else if (e.key === "Tab") typed += "\t";
      else if (e.key.length === 1) typed += e.key;
      else return;
      if (typed.length > TYPED_MAX) typed = typed.slice(-TYPED_MAX);
      renderTyped();
    }

    renderTyped();

    const clearTypedBtn = document.getElementById("clear-typed");
    if (clearTypedBtn) {
      clearTypedBtn.addEventListener("click", function () { typed = ""; renderTyped(); });
    }

    let count = 0;
    const countEl = document.getElementById("kb-count");
    const lastKeyEl = document.getElementById("kb-lastkey");
    const lastCodeEl = document.getElementById("kb-lastcode");
    const mods = document.querySelectorAll(".mod-pill");

    // F5/F11/F12 are left alone on purpose — reload, fullscreen, and devtools
    // still fire keydown first, so the key lights up either way, and swallowing
    // them would be more annoying than useful.
    const PREVENT_DEFAULT_CODES = new Set([
      "Tab", "Space", "Backspace",
      "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
      "F1", "F2", "F3", "F4", "F6", "F7", "F8", "F9", "F10",
      "ContextMenu"
    ]);

    window.addEventListener("keydown", function (e) {
      if (PREVENT_DEFAULT_CODES.has(e.code)) e.preventDefault();
      recordTyped(e);

      const keyEl = board.querySelector('[data-code="' + e.code + '"]');
      if (keyEl) {
        keyEl.classList.add("pressed", "tested");
        // count is distinct keys covered, so a key already green doesn't re-count
        if (!tested.has(e.code)) {
          tested.add(e.code);
          count += 1;
          if (countEl) countEl.textContent = String(count);
        }
        if (lastKeyEl) lastKeyEl.textContent = e.key === " " ? t("Space") : e.key;
        if (lastCodeEl) lastCodeEl.textContent = e.code;
      }
      mods.forEach(function (pill) {
        pill.classList.toggle("active", e.getModifierState && e.getModifierState(pill.dataset.mod));
      });
    });

    window.addEventListener("keyup", function (e) {
      const keyEl = board.querySelector('[data-code="' + e.code + '"]');
      if (keyEl) keyEl.classList.remove("pressed");
      mods.forEach(function (pill) {
        pill.classList.toggle("active", e.getModifierState && e.getModifierState(pill.dataset.mod));
      });
    });

    const resetBtn = document.getElementById("reset-keyboard");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        count = 0;
        if (countEl) countEl.textContent = "0";
        if (lastKeyEl) lastKeyEl.textContent = "–";
        if (lastCodeEl) lastCodeEl.textContent = "–";
        tested.clear();
        board.querySelectorAll(".key.pressed, .key.tested").forEach(function (el) {
          el.classList.remove("pressed", "tested");
        });
        mods.forEach(function (pill) { pill.classList.remove("active"); });
        typed = "";
        renderTyped();
      });
    }
  })();

  /* ============================================================
     MOUSE TEST
     ============================================================ */
  (function mouseTest() {
    const surface = document.getElementById("mouse-surface");
    if (!surface) return;

    const state = { "m-move": false, "m-left": false, "m-right": false, "m-middle": false, "m-double": false, "m-drag": false, "m-scroll": false, "m-back": false, "m-forward": false };

    function markDetected(key) {
      if (state[key]) return;
      state[key] = true;
      const item = document.querySelector('[data-check="' + key + '"]');
      if (item) {
        item.classList.add("detected");
        const status = item.querySelector(".status");
        if (status) status.textContent = t("Detected");
      }
    }

    function setReadout(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    const BUTTON_ZONE = { 0: "left", 1: "middle", 2: "right", 3: "back", 4: "forward" };
    const BUTTON_CHECK = { 0: "m-left", 1: "m-middle", 2: "m-right", 3: "m-back", 4: "m-forward" };
    const BUTTON_NAME = { 0: "Left", 1: "Middle", 2: "Right", 3: "Back", 4: "Forward" };

    function flashZone(button) {
      const zoneName = BUTTON_ZONE[button];
      if (!zoneName) return;
      const zoneEl = surface.querySelector('[data-zone="' + zoneName + '"]');
      if (!zoneEl) return;
      zoneEl.classList.add("active");
      clearTimeout(zoneEl._flashTimer);
      zoneEl._flashTimer = setTimeout(function () { zoneEl.classList.remove("active"); }, 350);
    }

    let down = null;

    surface.addEventListener("pointerdown", function (e) {
      surface.setPointerCapture(e.pointerId);
      down = { x: e.clientX, y: e.clientY, time: performance.now(), dragging: false, button: e.button };
      flashZone(e.button);
      const check = BUTTON_CHECK[e.button];
      if (check) markDetected(check);
      setReadout("mo-button", BUTTON_NAME[e.button] ? t(BUTTON_NAME[e.button]) : String(e.button));
    });

    surface.addEventListener("pointermove", function (e) {
      const rect = surface.getBoundingClientRect();
      setReadout("mo-coords", Math.round(e.clientX - rect.left) + ", " + Math.round(e.clientY - rect.top));
      markDetected("m-move");
      if (!down) return;
      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (dist > 6) {
        down.dragging = true;
        markDetected("m-drag");
      }
    });

    function endPointer() { down = null; }
    surface.addEventListener("pointerup", endPointer);
    surface.addEventListener("pointercancel", endPointer);

    surface.addEventListener("dblclick", function () { markDetected("m-double"); });
    surface.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    surface.addEventListener("auxclick", function (e) { e.preventDefault(); });

    surface.addEventListener("wheel", function (e) {
      e.preventDefault();
      markDetected("m-scroll");
      setReadout("mo-wheel", "dx " + e.deltaX.toFixed(1) + " / dy " + e.deltaY.toFixed(1));
    }, { passive: false });

    const resetBtn = document.getElementById("reset-mouse");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        Object.keys(state).forEach(function (k) { state[k] = false; });
        document.querySelectorAll(".check-item.detected").forEach(function (el) {
          el.classList.remove("detected");
          const status = el.querySelector(".status");
          if (status) status.textContent = t("Waiting");
        });
        setReadout("mo-coords", "–");
        setReadout("mo-button", "–");
        setReadout("mo-wheel", "–");
      });
    }
  })();

  /* ============================================================
     MOUSE DOUBLE-CLICK TEST
     A worn switch fires two "click" events for one physical press.
     Two genuine human clicks are essentially never under ~100ms apart,
     so a gap shorter than the chosen threshold is flagged as a misfire.
     ============================================================ */
  (function doubleClickTest() {
    const zone = document.getElementById("dc-zone");
    if (!zone) return;

    const thresholdSelect = document.getElementById("dc-threshold");
    const totalEl = document.getElementById("dc-total");
    const misfireEl = document.getElementById("dc-misfires");
    const logEl = document.getElementById("dc-log");
    const resetBtn = document.getElementById("reset-dblclick");

    let lastClickTime = 0;
    let total = 0;
    let misfires = 0;
    const LOG_MAX = 8;

    function addLogEntry(gapMs, isMisfire) {
      if (!logEl) return;
      const row = document.createElement("div");
      row.className = "click-log-row" + (isMisfire ? " is-misfire" : "");
      row.textContent = isMisfire
        ? t("Misfire — {ms}ms after the previous click", { ms: gapMs.toFixed(1) })
        : lastClickTime === 0 ? t("Click — first click") : t("Click — {ms}ms gap", { ms: gapMs.toFixed(1) });
      logEl.prepend(row);
      while (logEl.children.length > LOG_MAX) logEl.removeChild(logEl.lastChild);
    }

    zone.addEventListener("click", function () {
      const now = performance.now();
      const threshold = thresholdSelect ? Number(thresholdSelect.value) : 50;
      const gap = now - lastClickTime;
      const isFirst = lastClickTime === 0;
      const isMisfire = !isFirst && gap < threshold;

      total += 1;
      if (totalEl) totalEl.textContent = String(total);

      if (isMisfire) {
        misfires += 1;
        if (misfireEl) misfireEl.textContent = String(misfires);
        zone.classList.add("flash-bad");
        setTimeout(function () { zone.classList.remove("flash-bad"); }, 250);
      } else {
        zone.classList.add("flash-ok");
        setTimeout(function () { zone.classList.remove("flash-ok"); }, 150);
      }
      addLogEntry(gap, isMisfire);
      lastClickTime = now;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        total = 0;
        misfires = 0;
        lastClickTime = 0;
        if (totalEl) totalEl.textContent = "0";
        if (misfireEl) misfireEl.textContent = "0";
        if (logEl) logEl.textContent = "";
      });
    }
  })();

  /* ============================================================
     MOUSE POLLING-RATE TEST
     Times the gap between movement reports from event.timeStamp and turns
     it into Hz. All the arithmetic lives in js/polling-math.js (pure, unit
     tested); this block only wires events, readouts and the canvas chart.
     English page only, so it does not use the STRINGS tables.
     ============================================================ */
  (function pollingRateTest() {
    const zone = document.getElementById("pr-zone");
    const canvas = document.getElementById("pr-chart");
    const PM = window.PollingMath;
    if (!zone || !canvas || !PM) return;

    const el = function (id) { return document.getElementById(id); };
    const curEl = el("pr-current"), avgEl = el("pr-average"), peakEl = el("pr-peak");
    const jitterEl = el("pr-jitter"), methodEl = el("pr-method"), tipEl = el("pr-tip");
    const progressEl = el("pr-progress"), progressTextEl = el("pr-progress-text");
    const rateEl = el("pr-rate"), headlineEl = el("pr-headline"), bodyEl = el("pr-verdict");
    const promptEl = el("pr-prompt"), resetBtn = el("pr-reset");

    const REQUIRED_MS = 5000;     // movement needed before a result is shown
    const WINDOW_MS = 250;        // "current Hz" smoothing window
    const CHART_MS = 8000;        // how much history the chart shows
    const REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const FRAME_GAP = REDUCED ? 250 : 0; // reduced motion: redraw 4x a second

    const caps = {
      rawUpdate: "onpointerrawupdate" in window,
      secureContext: !!window.isSecureContext,
      coalesced: typeof PointerEvent !== "undefined" && "getCoalescedEvents" in PointerEvent.prototype
    };
    const method = PM.pickMethod(caps);
    const METHOD_LABEL = {
      raw: "Using raw pointer events",
      coalesced: "Using coalesced pointer events",
      plain: "Using plain mouse events (one per frame)"
    };
    if (methodEl) methodEl.textContent = METHOD_LABEL[method];

    const chromium = PM.isChromium(navigator.userAgent, navigator.userAgentData && navigator.userAgentData.brands);
    if (tipEl && (!chromium || method !== "raw")) {
      tipEl.textContent = !chromium
        ? "This isn't a Chromium-based browser. Chrome, Edge, Brave and Opera usually give the closest reading; other browsers can read lower than your mouse's real rate."
        : "Raw pointer events need a secure (https) page in this browser, so this run is using a less direct method and may read lower.";
      tipEl.hidden = false;
    }

    // --- state ---
    let stats, samples, chart, lastT, activeMs, peak, lastEventAt, lastVerdictKey;
    let rafId = 0, lastDraw = 0;

    function reset() {
      stats = PM.createStats();
      samples = [];
      chart = [];
      lastT = null;
      activeMs = 0;
      peak = 0;
      lastEventAt = 0;
      lastVerdictKey = "";
      if (promptEl) promptEl.hidden = false;
      render(performance.now());
      draw(performance.now());
    }

    // --- measurement ---
    function take(ts) {
      if (lastT !== null) {
        const dt = ts - lastT;
        if (PM.isUsableInterval(dt)) {
          PM.addInterval(stats, dt);
          samples.push({ t: ts, dt: dt });
          activeMs += dt;
        }
      }
      lastT = ts;
    }

    function onEvent(e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (method === "coalesced" && e.getCoalescedEvents) {
        const list = e.getCoalescedEvents();
        if (list.length) {
          for (let i = 0; i < list.length; i++) take(list[i].timeStamp);
        } else take(e.timeStamp);
      } else {
        take(e.timeStamp);
      }
      lastEventAt = performance.now();
      if (promptEl && !promptEl.hidden) promptEl.hidden = true;
      if (!rafId) rafId = requestAnimationFrame(frame);
    }

    if (method === "raw") zone.addEventListener("pointerrawupdate", onEvent);
    else if (method === "coalesced") zone.addEventListener("pointermove", onEvent);
    else zone.addEventListener("mousemove", onEvent);
    // A gap across a leave/enter is the user moving elsewhere, not a report gap.
    zone.addEventListener("pointerleave", function () { lastT = null; });

    // --- readouts ---
    function fmtHz(hz) { return hz > 0 ? String(Math.round(hz)) : "—"; }

    function render(now) {
      const cur = PM.rollingHz(samples, samples.length ? samples[samples.length - 1].t : 0, WINDOW_MS);
      const live = lastEventAt && now - lastEventAt < WINDOW_MS ? cur : 0;
      if (live > peak) peak = live;
      const avg = PM.averageHz(stats);
      if (curEl) curEl.textContent = fmtHz(live);
      if (avgEl) avgEl.textContent = fmtHz(avg);
      if (peakEl) peakEl.textContent = fmtHz(peak);
      if (jitterEl) jitterEl.textContent = stats.n > 1 ? PM.stdDevMs(stats).toFixed(2) + " ms" : "—";

      const done = activeMs >= REQUIRED_MS && stats.n >= 100;
      const secs = Math.min(activeMs, REQUIRED_MS) / 1000;
      if (progressEl) progressEl.value = secs;
      if (progressTextEl) {
        progressTextEl.textContent = done
          ? "Done — keep moving if you like, or press Reset to start over."
          : "Measuring: " + secs.toFixed(1) + " of 5 seconds of movement";
      }
      if (!done) {
        if (lastVerdictKey !== "waiting") {
          lastVerdictKey = "waiting";
          if (rateEl) rateEl.textContent = "—";
          if (headlineEl) headlineEl.textContent = "Your result appears after 5 seconds of movement";
          if (bodyEl) bodyEl.textContent = "Move the mouse fast in circles inside the box above. Pauses don't count against you.";
        }
        return;
      }
      const v = PM.verdict(avg, method);
      const key = method + ":" + v.rate;
      if (key !== lastVerdictKey) {
        lastVerdictKey = key;
        if (rateEl) rateEl.textContent = v.rate ? v.rate + " Hz" : "—";
        if (headlineEl) headlineEl.textContent = v.headline;
        if (bodyEl) bodyEl.textContent = v.body;
      }
    }

    // --- chart ---
    const ctx = canvas.getContext("2d");
    let cssW = 0, cssH = 0, dpr = 1, colors = null;

    function readColors() {
      const s = getComputedStyle(document.documentElement);
      const get = function (name, fb) { return s.getPropertyValue(name).trim() || fb; };
      colors = { line: get("--accent", "#2f6fed"), grid: get("--border", "#d3d9e3"), text: get("--text-dim", "#565f70"), fill: get("--accent-dim", "#e4ecff") };
    }

    function resize() {
      dpr = window.devicePixelRatio || 1;
      cssW = canvas.clientWidth;
      cssH = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));
      readColors();
      draw(performance.now());
    }

    function draw(now) {
      if (!colors) readColors();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      const left = 44, right = 10, top = 10, bottom = 22;
      const w = cssW - left - right, h = cssH - top - bottom;
      if (w <= 0 || h <= 0) return;

      let maxHz = 0;
      for (let i = 0; i < chart.length; i++) if (chart[i].hz > maxHz) maxHz = chart[i].hz;
      const ceiling = PM.chartCeiling(Math.max(maxHz, 100));
      const xOf = function (t) { return left + w * (1 - (now - t) / CHART_MS); };
      const yOf = function (hz) { return top + h * (1 - hz / ceiling); };

      ctx.font = "11px " + getComputedStyle(document.body).fontFamily;
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.grid;
      ctx.fillStyle = colors.text;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let i = 0; i <= 4; i++) {
        const hz = ceiling * i / 4;
        const y = Math.round(yOf(hz)) + 0.5;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(left + w, y); ctx.stroke();
        ctx.fillText(String(Math.round(hz)), left - 6, y);
      }
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillText("8 s ago", left, cssH - 6);
      ctx.textAlign = "right";
      ctx.fillText("now", left + w, cssH - 6);

      // One line per unbroken run of readings; idle stretches leave a gap.
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      let open = false;
      ctx.beginPath();
      for (let i = 0; i < chart.length; i++) {
        const p = chart[i];
        if (p.hz <= 0) { open = false; continue; }
        const x = xOf(p.t), y = yOf(p.hz);
        if (open) ctx.lineTo(x, y); else { ctx.moveTo(x, y); open = true; }
      }
      ctx.stroke();
    }

    function frame(ts) {
      rafId = 0;
      const now = performance.now();
      if (now - lastDraw >= FRAME_GAP) {
        lastDraw = now;
        const lastSampleT = samples.length ? samples[samples.length - 1].t : 0;
        const hz = now - lastEventAt < WINDOW_MS ? PM.rollingHz(samples, lastSampleT, WINDOW_MS) : 0;
        chart.push({ t: now, hz: hz });
        while (chart.length && chart[0].t < now - CHART_MS - 500) chart.shift();
        // Keep ten seconds of intervals for the window; totals live in stats.
        samples = PM.trimSamples(samples, lastSampleT, 10000);
        render(now);
        draw(now);
      }
      // Keep drawing until the last reading has scrolled off the chart.
      if (now - lastEventAt < CHART_MS + 500) rafId = requestAnimationFrame(frame);
      else { render(now); draw(now); }
    }

    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);

    if (resetBtn) resetBtn.addEventListener("click", reset);
    reset();
    resize();
  })();

  /* ============================================================
     GAMEPAD TESTER
     Polls navigator.getGamepads() every frame (the API is poll-based, and
     browsers only expose a pad after a button press). Arithmetic and labels
     live in js/gamepad-math.js; this block wires the DOM and canvases.
     English page only, so it does not use the STRINGS tables.
     ============================================================ */
  (function gamepadTester() {
    const dash = document.getElementById("gp-dash");
    const GM = window.GamepadMath;
    if (!dash || !GM) return;
    const el = function (id) { return document.getElementById(id); };
    const $$ = function (sel, root) { return Array.prototype.slice.call((root || dash).querySelectorAll(sel)); };
    const statusEl = el("gp-status"), hintEl = el("gp-hint"), tabsEl = el("gp-tabs"), infoEl = el("gp-info"), emptyEl = el("gp-empty");
    const stageEl = $$(".gp-stage")[0];
    const REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const TRAIL_LEN = REDUCED ? 0 : 18;
    const DRIFT_MS = 3000;

    if (!navigator.getGamepads) {
      statusEl.textContent = "Not supported";
      hintEl.textContent = "This browser doesn't support the Gamepad API, so it can't see controllers. Try Chrome, Edge or Firefox.";
      return;
    }

    // --- state ---
    let selected = null, padKey = "", tabsKey = "", rafId = 0;
    let tested = {}, peaks = { 6: 0, 7: 0 };
    let trails = { l: [], r: [] };
    let drift = null;                       // { start, l: [], r: [] } while running
    let driftRes = { l: null, r: null };
    let circ = null;                        // { stick, pts } while running
    let traces = { l: [], r: [] };          // traced points, kept after stopping
    let circRes = { l: null, r: null };
    let totalButtons = 17, standard = true;
    let segEls = [], rawBtnEls = [], rawAxisEls = [];
    let colors = null;

    function connected() {
      const out = [];
      const list = navigator.getGamepads() || [];
      for (let i = 0; i < list.length; i++) if (list[i] && list[i].connected) out.push(list[i]);
      return out;
    }
    function currentPad() {
      return connected().filter(function (p) { return p.index === selected; })[0] || null;
    }

    // --- the controller drawing ---
    const svg = el("gp-svg");
    const parts = $$("[data-btn]", svg);
    const labelEls = $$("[data-label]", svg);
    const CAP_TRAVEL = 8; // ring radius 26 minus cap radius 17, less the ring stroke
    function moveCap(g, x, y) {
      if (!g) return;
      const m = Math.sqrt(x * x + y * y), k = m > 1 ? 1 / m : 1;
      g.setAttribute("transform", "translate(" + (x * k * CAP_TRAVEL).toFixed(2) + " " + (y * k * CAP_TRAVEL).toFixed(2) + ")");
    }
    const stickEls = {};
    $$("[data-stick]", svg).forEach(function (g) { stickEls[g.getAttribute("data-stick")] = g; });

    // --- stick canvases (dark panel) ---
    const canvases = {};
    function setupCanvas(key, id) {
      const c = el(id);
      if (!c) return;
      const entry = { c: c, ctx: c.getContext("2d"), w: 0, h: 0, dpr: 1 };
      canvases[key] = entry;
      const size = function () {
        entry.dpr = window.devicePixelRatio || 1;
        entry.w = c.clientWidth; entry.h = c.clientHeight;
        c.width = Math.max(1, Math.round(entry.w * entry.dpr));
        c.height = Math.max(1, Math.round(entry.h * entry.dpr));
        readColors();
        drawSticks();
      };
      size();
      if (window.ResizeObserver) new ResizeObserver(size).observe(c);
      else window.addEventListener("resize", size);
    }
    function readColors() {
      const s = getComputedStyle(document.documentElement);
      const get = function (n, fb) { return s.getPropertyValue(n).trim() || fb; };
      colors = { accent: get("--accent", "#2f6fed"), warn: get("--warn", "#d98c12"), ink: get("--text", "#1a2233") };
    }

    let lastSticks = { l: [0, 0], r: [0, 0] };
    function drawStick(key, x, y) {
      const e = canvases[key];
      if (!e || !colors) return;
      const ctx = e.ctx;
      ctx.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
      ctx.clearRect(0, 0, e.w, e.h);
      const cx = e.w / 2, cy = e.h / 2, R = Math.min(e.w, e.h) * 0.4;
      const dz = Number(el("gp-deadzone").value);
      ctx.strokeStyle = "rgba(100,112,135,0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2, len = i % 6 === 0 ? 8 : 4;
        ctx.strokeStyle = i % 6 === 0 ? "rgba(100,112,135,0.55)" : "rgba(100,112,135,0.28)";
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (R + 4), cy + Math.sin(a) * (R + 4));
        ctx.lineTo(cx + Math.cos(a) * (R + 4 + len), cy + Math.sin(a) * (R + 4 + len));
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(100,112,135,0.4)";
      ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
      if (dz > 0) {
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = colors.warn;
        ctx.beginPath(); ctx.arc(cx, cy, R * dz, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      const pts = circ && circ.stick === key ? circ.pts : traces[key];
      ctx.fillStyle = colors.accent;
      for (let i = 0; i < pts.length; i++) {
        ctx.globalAlpha = 0.6;
        ctx.beginPath(); ctx.arc(cx + pts[i].x * R, cy + pts[i].y * R, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      const trail = trails[key];
      for (let i = 0; i < trail.length; i++) {
        ctx.globalAlpha = (i + 1) / trail.length * 0.5;
        ctx.fillStyle = colors.accent;
        ctx.beginPath(); ctx.arc(cx + trail[i].x * R, cy + trail[i].y * R, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.ink;
      ctx.globalAlpha = GM.insideDeadzone(x, y, dz) ? 0.6 : 1;
      ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    function drawSticks() {
      drawStick("l", lastSticks.l[0], lastSticks.l[1]);
      drawStick("r", lastSticks.r[0], lastSticks.r[1]);
    }
    setupCanvas("l", "gp-stick-l");
    setupCanvas("r", "gp-stick-r");

    // --- building the per-pad pieces ---
    function buildSegments(brand, count, std) {
      const ol = el("gp-segs");
      ol.textContent = "";
      segEls = [];
      for (let i = 0; i < count; i++) {
        const li = document.createElement("li");
        li.textContent = GM.shortLabel(brand, i, std);
        ol.appendChild(li);
        segEls.push(li);
      }
    }
    function buildRaw(buttons, axes) {
      const bw = el("gp-raw-btns"), aw = el("gp-raw-axes");
      bw.textContent = ""; aw.textContent = "";
      rawBtnEls = []; rawAxisEls = [];
      for (let i = 0; i < buttons; i++) {
        const d = document.createElement("div");
        d.innerHTML = "B" + i + "<b>—</b>";
        bw.appendChild(d);
        rawBtnEls.push(d);
      }
      for (let i = 0; i < axes; i++) {
        const d = document.createElement("div");
        d.innerHTML = '<span class="k">AXIS ' + i + '</span><span class="v">—</span><span class="bar"><i></i></span>';
        aw.appendChild(d);
        rawAxisEls.push(d);
      }
    }
    function setStdOnly(on) {
      $$("[data-std-only]").forEach(function (n) { n.classList.toggle("gp-na", !on); });
      stageEl.classList.toggle("is-raw", !on);
      el("gp-raw-note").hidden = on;
    }

    function resetResults() {
      tested = {}; peaks = { 6: 0, 7: 0 };
      trails = { l: [], r: [] }; traces = { l: [], r: [] };
      driftRes = { l: null, r: null }; circRes = { l: null, r: null };
      drift = null; circ = null;
      el("gp-drift-btn").disabled = false;
      el("gp-circ-btn").textContent = "Start";
      el("gp-drift-result").textContent = "";
      el("gp-stick-status").textContent = "Drift check: let go of both sticks for three seconds. Circle test: push a stick to its rim and rotate it all the way around.";
      ["l", "r"].forEach(function (s) {
        setStat(el("gp-" + s + "-err"), "—", ""); setStat(el("gp-" + s + "-drift"), "—", "");
      });
      el("gp-stick-pill").textContent = "Not tested"; el("gp-stick-pill").className = "gp-pill";
      el("gp-trig-pill").textContent = "Not tested"; el("gp-trig-pill").className = "gp-pill";
    }
    function setStat(node, text, level) {
      node.textContent = text;
      node.className = level ? "is-" + level : "";
    }

    function buildForPad(pad) {
      standard = pad.mapping === "standard";
      const brand = GM.detectBrand(pad.id);
      totalButtons = pad.buttons.length;
      el("gp-name").textContent = pad.id.replace(/\s*\(.*$/, "").replace(/\s*Vendor:.*$/, "") || "Controller";
      el("gp-mapping").textContent = standard ? "standard" : (pad.mapping || "not reported") + " (not standard)";
      el("gp-counts").textContent = pad.axes.length + " axes, " + pad.buttons.length + " buttons";
      el("gp-layout").textContent = standard ? ({ xbox: "Xbox", playstation: "PlayStation", switch: "Nintendo Switch", generic: "Generic" })[brand] : "Raw numbering";
      infoEl.hidden = false;
      emptyEl.hidden = true;
      labelEls.forEach(function (t) {
        t.textContent = standard ? GM.shortLabel(brand, Number(t.getAttribute("data-label")), true) : t.textContent;
      });
      buildSegments(brand, pad.buttons.length, standard);
      buildRaw(pad.buttons.length, pad.axes.length);
      setStdOnly(standard);
      resetResults();
      updateRumbleUI(pad);
    }

    function renderIdle() {
      statusEl.textContent = "Not connected"; statusEl.className = "gp-pill";
      el("gp-name").textContent = "Gamepad tester";
      hintEl.textContent = "Press any button";
      infoEl.hidden = true; emptyEl.hidden = false;
      standard = true; totalButtons = 17;
      buildSegments("xbox", 17, true);
      buildRaw(17, 4);
      setStdOnly(true);
      parts.forEach(function (p) { p.classList.remove("is-down"); });
      $$("[data-trig]", svg).forEach(function (f) { f.style.transform = "scaleY(0)"; });
      ["l", "r"].forEach(function (s) { if (stickEls[s]) stickEls[s].setAttribute("transform", "translate(0 0)"); });
      ["gp-lt-val", "gp-rt-val", "gp-lxy", "gp-rxy"].forEach(function (id) { el(id).textContent = "—"; });
      ["lt", "rt"].forEach(function (s) { el("gp-" + s + "-fill").style.height = "0"; el("gp-" + s + "-peak").textContent = "0%"; });
      el("gp-tested").textContent = "0 / 17";
      resetResults();
      lastSticks = { l: [0, 0], r: [0, 0] };
      drawSticks();
      updateRumbleUI(null);
      labelEls.forEach(function (t) { t.textContent = GM.shortLabel("xbox", Number(t.getAttribute("data-label")), true); });
      padKey = ""; tabsKey = "";
      syncTabs([]);
    }

    function syncTabs(list) {
      const live = {};
      list.forEach(function (p) { live[p.index] = true; });
      const slots = [0, 1, 2, 3];
      list.forEach(function (p) { if (slots.indexOf(p.index) < 0) slots.push(p.index); });
      const key = slots.join(",") + "|" + Object.keys(live).join(",");
      if (key !== tabsKey) {
        tabsKey = key;
        tabsEl.textContent = "";
        slots.forEach(function (i) {
          const b = document.createElement("button");
          b.type = "button"; b.className = "gp-tab" + (live[i] ? " is-live" : "");
          b.setAttribute("data-slot", String(i)); b.textContent = "P" + (i + 1);
          b.disabled = !live[i];
          tabsEl.appendChild(b);
        });
      }
      $$(".gp-tab", tabsEl).forEach(function (b) {
        b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-slot")) === selected));
      });
    }

    // --- rumble ---
    function updateRumbleUI(pad) {
      const ok = !!(pad && pad.vibrationActuator && pad.vibrationActuator.playEffect);
      $$("[data-rumble], #gp-grip-l, #gp-grip-r").forEach(function (b) { b.disabled = !ok; });
      el("gp-rumble-note").textContent = !pad ? "Connect a controller to test rumble."
        : ok ? "Pick a motor or a pattern. A controller that can't vibrate over this connection will simply stay still."
        : "This browser or controller doesn't report vibration support.";
    }
    function rumble(steps) {
      const pad = currentPad();
      const act = pad && pad.vibrationActuator;
      if (!act || !act.playEffect) return;
      let at = 0;
      steps.forEach(function (s) {
        setTimeout(function () {
          try {
            const p = act.playEffect(act.type || "dual-rumble", { startDelay: 0, duration: s.ms, strongMagnitude: s.strong, weakMagnitude: s.weak });
            if (p && p.catch) p.catch(function () {});
          } catch (e) { /* the pad may have gone, or rejected the effect */ }
        }, at);
        at += s.ms + (s.gap || 0);
      });
    }
    function repeat(n, step) { const out = []; for (let i = 0; i < n; i++) out.push(typeof step === "function" ? step(i) : step); return out; }
    const PRESETS = {
      heavy: function () { return [{ strong: 1, weak: 0, ms: 600 }]; },
      light: function () { return [{ strong: 0, weak: 1, ms: 600 }]; },
      burst: function () { return repeat(3, { strong: 1, weak: 1, ms: 150, gap: 120 }); },
      pulse: function () { return repeat(4, function (i) { return i % 2 ? { strong: 0, weak: 0.8, ms: 200, gap: 80 } : { strong: 0.8, weak: 0, ms: 200, gap: 80 }; }); }
    };

    // --- drift check and circle test ---
    function cancelDrift(msg) {
      if (!drift) return;
      drift = null;
      el("gp-drift-btn").disabled = false;
      el("gp-stick-status").textContent = msg;
    }
    function startDrift() {
      if (circ) stopCirc(true);
      drift = { start: performance.now(), l: [], r: [] };
      el("gp-drift-btn").disabled = true;
      el("gp-drift-result").textContent = "";
      el("gp-stick-status").textContent = "Let go of both sticks. Recording…";
    }
    function finishDrift() {
      const d = drift; drift = null;
      el("gp-drift-btn").disabled = false;
      if (d.l.length < 20) { el("gp-stick-status").textContent = "Too few readings. Keep this tab in the foreground and try again."; return; }
      el("gp-stick-status").textContent = "Drift check done. Resting offset over 3 seconds:";
      const box = el("gp-drift-result"); box.textContent = "";
      let worst = "fine";
      [["l", "Left stick", d.l], ["r", "Right stick", d.r]].forEach(function (t) {
        const off = GM.maxOffset(t[2]), v = GM.driftVerdict(off);
        driftRes[t[0]] = v;
        setStat(el("gp-" + t[0] + "-drift"), GM.fmtAxis(off), v.level);
        if (v.level === "likely" || (v.level === "minor" && worst !== "likely")) worst = v.level;
        const p = document.createElement("p");
        p.className = "is-" + v.level;
        p.textContent = t[1] + ": max offset " + GM.fmtAxis(off) + ". " + v.label +
          (v.level === "minor" || v.level === "likely" ? ". A deadzone of about " + GM.deadzoneToCover(off).toFixed(2) + " would hide it." : ".");
        box.appendChild(p);
      });
      const pill = el("gp-stick-pill");
      pill.textContent = worst === "fine" ? "Looks fine" : worst === "minor" ? "Minor drift" : "Likely drift";
      pill.className = "gp-pill " + (worst === "fine" ? "is-on" : "is-warn");
    }
    function stopCirc(silent) {
      if (!circ) return;
      const c = circ; circ = null;
      traces[c.stick] = c.pts;
      el("gp-circ-btn").textContent = "Start";
      if (silent) return;
      const r = GM.circularity(c.pts);
      circRes[c.stick] = r;
      setStat(el("gp-" + c.stick + "-err"), r ? r.errorPct.toFixed(1) + "%" : "—", "");
      el("gp-stick-status").textContent = r
        ? (c.stick === "l" ? "Left" : "Right") + " stick circle test: average error " + r.errorPct.toFixed(1) + "%, covering " + Math.round(r.coveragePct) + "% of the circle." + (r.coveragePct < 80 ? " Rotate all the way around for a fairer score." : "")
        : "Not enough edge movement. Push the stick to its rim and rotate it all the way around.";
    }

    // --- per-frame update ---
    function pushFrame() {
      const list = connected();
      if (!list.length) { selected = null; renderIdle(); rafId = 0; return; }
      if (!list.some(function (p) { return p.index === selected; })) selected = list[0].index;
      const pad = list.filter(function (p) { return p.index === selected; })[0];
      const key = pad.index + "|" + pad.id + "|" + pad.mapping + "|" + pad.axes.length + "|" + pad.buttons.length;
      if (key !== padKey) { padKey = key; buildForPad(pad); }
      syncTabs(list);
      statusEl.textContent = "Connected"; statusEl.className = "gp-pill is-on";
      hintEl.textContent = list.length > 1 ? list.length + " controllers connected" : "Controller ready";

      // Buttons: tested ticks and live state, shared by both layouts.
      let count = 0;
      for (let i = 0; i < pad.buttons.length; i++) {
        const b = pad.buttons[i], isDown = !!(b && b.pressed);
        if (isDown) tested[i] = true;
        if (tested[i]) count++;
        if (segEls[i]) { segEls[i].classList.toggle("is-tested", !!tested[i]); segEls[i].classList.toggle("is-down", isDown); }
        if (rawBtnEls[i]) {
          rawBtnEls[i].lastChild.textContent = (b ? b.value : 0).toFixed(2);
          rawBtnEls[i].classList.toggle("is-down", isDown);
          rawBtnEls[i].classList.toggle("is-tested", !!tested[i]);
        }
      }
      el("gp-tested").textContent = count + " / " + pad.buttons.length;
      for (let i = 0; i < rawAxisEls.length; i++) {
        const v = pad.axes[i] || 0;
        rawAxisEls[i].querySelector("i").style.left = ((Math.max(-1, Math.min(1, v)) + 1) / 2 * 100) + "%";
        rawAxisEls[i].querySelector(".v").textContent = GM.fmtAxis(v);
      }

      if (standard) {
        const lx = pad.axes[0] || 0, ly = pad.axes[1] || 0, rx = pad.axes[2] || 0, ry = pad.axes[3] || 0;
        lastSticks = { l: [lx, ly], r: [rx, ry] };
        trails.l = GM.pushTrail(trails.l, { x: lx, y: ly }, TRAIL_LEN);
        trails.r = GM.pushTrail(trails.r, { x: rx, y: ry }, TRAIL_LEN);
        const xyL = GM.fmtAxis(lx) + ", " + GM.fmtAxis(ly), xyR = GM.fmtAxis(rx) + ", " + GM.fmtAxis(ry);
        el("gp-lxy").textContent = xyL; el("gp-rxy").textContent = xyR;
        // The drawn cap follows the raw reading every frame, no smoothing.
        // Square-gated pads report corners beyond 1, so the vector is capped
        // at the rim to keep the cap inside its well.
        moveCap(stickEls.l, lx, ly);
        moveCap(stickEls.r, rx, ry);

        for (let i = 0; i < parts.length; i++) {
          const idx = Number(parts[i].getAttribute("data-btn")), b = pad.buttons[idx];
          parts[i].classList.toggle("is-down", !!(b && b.pressed));
          const fill = parts[i].querySelector("[data-trig]");
          if (fill) fill.style.transform = "scaleY(" + (b ? Math.max(0, Math.min(1, b.value)) : 0) + ")";
        }
        [["lt", 6], ["rt", 7]].forEach(function (t) {
          const b = pad.buttons[t[1]], v = b ? b.value : 0, pc = GM.percent(v);
          if (pc > peaks[t[1]]) peaks[t[1]] = pc;
          el("gp-" + t[0] + "-fill").style.height = pc + "%";
          el("gp-" + t[0]).setAttribute("aria-valuenow", String(pc));
          el("gp-" + t[0] + "-val").textContent = pc + "%";
          el("gp-" + t[0] + "-peak").textContent = peaks[t[1]] + "%";
        });
        const tp = el("gp-trig-pill");
        if (peaks[6] >= 95 && peaks[7] >= 95) { tp.textContent = "Full travel"; tp.className = "gp-pill is-on"; }
        else if (peaks[6] > 0 || peaks[7] > 0) { tp.textContent = "Testing"; tp.className = "gp-pill"; }

        if (drift) {
          drift.l.push({ x: lx, y: ly }); drift.r.push({ x: rx, y: ry });
          const left = DRIFT_MS - (performance.now() - drift.start);
          if (left <= 0) finishDrift();
          else el("gp-stick-status").textContent = "Let go of both sticks. " + (left / 1000).toFixed(1) + " s left…";
        }
        if (circ) {
          const x = circ.stick === "l" ? lx : rx, y = circ.stick === "l" ? ly : ry;
          if (GM.magnitude(x, y) >= 0.5 && circ.pts.length < 6000) circ.pts.push({ x: x, y: y });
          el("gp-stick-status").textContent = "Rotating… " + circ.pts.length + " edge readings so far";
        }
        drawSticks();
      }
      rafId = requestAnimationFrame(frame);
    }
    function frame() {
      // A controller can vanish mid-frame; never let one bad read end the loop.
      try { pushFrame(); } catch (e) { rafId = requestAnimationFrame(frame); }
    }
    function ensureLoop() { if (!rafId) rafId = requestAnimationFrame(frame); }

    // --- wiring ---
    window.addEventListener("gamepadconnected", ensureLoop);
    window.addEventListener("gamepaddisconnected", function (e) {
      if (e.gamepad && e.gamepad.index === selected) {
        cancelDrift("Controller disconnected, so the check was cancelled.");
        stopCirc(true);
      }
      ensureLoop();
    });
    tabsEl.addEventListener("click", function (e) {
      const b = e.target.closest ? e.target.closest(".gp-tab") : null;
      if (!b || b.disabled) return;
      selected = Number(b.getAttribute("data-slot")); padKey = "";
    });
    el("gp-reset").addEventListener("click", function () { resetResults(); });
    el("gp-deadzone").addEventListener("input", function () { el("gp-deadzone-val").textContent = Number(el("gp-deadzone").value).toFixed(2); drawSticks(); });
    el("gp-drift-btn").addEventListener("click", startDrift);
    el("gp-circ-btn").addEventListener("click", function () {
      if (circ) { stopCirc(false); return; }
      if (drift) cancelDrift("Drift check cancelled.");
      circ = { stick: el("gp-circ-stick").value, pts: [] };
      traces[circ.stick] = [];
      el("gp-circ-btn").textContent = "Stop";
      el("gp-stick-status").textContent = "Push the stick to its rim and rotate it slowly all the way around.";
    });
    el("gp-grip-l").addEventListener("click", function () { rumble([{ strong: 1, weak: 0, ms: 600 }]); });
    el("gp-grip-r").addEventListener("click", function () { rumble([{ strong: 0, weak: 1, ms: 600 }]); });
    $$("[data-rumble]").forEach(function (b) {
      b.addEventListener("click", function () { rumble(PRESETS[b.getAttribute("data-rumble")]()); });
    });
    el("gp-deadzone-val").textContent = Number(el("gp-deadzone").value).toFixed(2);
    renderIdle();
    // A pad already exposed before this script ran (after a page reload).
    if (connected().length) ensureLoop();
  })();

  /* ============================================================
     CLICKS-PER-SECOND (CPS) TEST
     ============================================================ */
  (function cpsTest() {
    const button = document.getElementById("cps-button");
    if (!button) return;

    const durationSelect = document.getElementById("cps-duration");
    const timerEl = document.getElementById("cps-timer");
    const liveCountEl = document.getElementById("cps-count");
    const labelEl = document.getElementById("cps-label");
    const resultPanel = document.getElementById("cps-result");
    const scoreEl = document.getElementById("cps-score");
    const tierEl = document.getElementById("cps-tier");
    const copyBtn = document.getElementById("cps-copy");
    const againBtn = document.getElementById("cps-again");
    const historyWrap = document.getElementById("cps-history-wrap");
    const historyEl = document.getElementById("cps-history");

    const TIERS = [
      { max: 4, label: "Below average — most people land higher with practice." },
      { max: 6, label: "Average — right around where most visitors score." },
      { max: 9, label: "Fast — solidly above average clicking speed." },
      { max: 12, label: "Very fast — competitive-gaming territory." },
      { max: Infinity, label: "Exceptional — verify it's really a finger, not a macro." }
    ];
    function tierFor(cps) {
      return t(TIERS.find(function (tier) { return cps <= tier.max; }).label);
    }

    let state = "idle"; // idle | running | finished — box clicks only start a run from idle
    let clicks = 0;
    let endAt = 0;
    let rafId = null;
    let lastResult = null;
    const history = [];

    function tick() {
      const remaining = Math.max(0, endAt - performance.now());
      if (timerEl) timerEl.textContent = (remaining / 1000).toFixed(1) + "s";
      if (remaining <= 0) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    function renderHistory() {
      if (!historyEl) return;
      historyEl.innerHTML = "";
      for (let i = history.length - 1; i >= 0; i--) {
        const row = document.createElement("div");
        row.className = "click-log-row";
        row.textContent = t("{cps} CPS — {s}s run", { cps: history[i].cps.toFixed(2), s: history[i].duration });
        historyEl.appendChild(row);
      }
      if (historyWrap) historyWrap.hidden = history.length === 0;
    }

    function start() {
      state = "running";
      clicks = 0;
      const duration = durationSelect ? Number(durationSelect.value) : 5;
      endAt = performance.now() + duration * 1000;
      if (liveCountEl) liveCountEl.textContent = t("{n} clicks", { n: 0 });
      if (resultPanel) resultPanel.hidden = true;
      if (labelEl) labelEl.textContent = t("Click as fast as you can!");
      button.classList.add("is-running");
      rafId = requestAnimationFrame(tick);
    }

    function finish() {
      state = "finished";
      cancelAnimationFrame(rafId);
      const duration = durationSelect ? Number(durationSelect.value) : 5;
      const cps = clicks / duration;
      lastResult = cps;
      history.push({ cps: cps, duration: duration });
      renderHistory();
      if (labelEl) labelEl.textContent = t("Press “Try again” to retry");
      button.classList.remove("is-running");
      if (timerEl) timerEl.textContent = "0.0s";
      if (resultPanel) resultPanel.hidden = false;
      if (scoreEl) scoreEl.textContent = cps.toFixed(2);
      if (tierEl) tierEl.textContent = tierFor(cps);
    }

    button.addEventListener("click", function () {
      if (state === "finished") return;
      if (state === "idle") {
        start();
        return;
      }
      clicks += 1;
      if (liveCountEl) liveCountEl.textContent = t("{n} clicks", { n: clicks });
    });

    if (againBtn) {
      againBtn.addEventListener("click", function () {
        state = "idle";
        if (resultPanel) resultPanel.hidden = true;
        if (labelEl) labelEl.textContent = t("Click to start");
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (lastResult === null) return;
        const duration = durationSelect ? Number(durationSelect.value) : 5;
        const text = t("I scored {cps} CPS on the {s}-second Click Speed Test! Test yours: {url}", { cps: lastResult.toFixed(2), s: duration, url: location.href });
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            const original = copyBtn.textContent;
            copyBtn.textContent = t("Copied!");
            setTimeout(function () { copyBtn.textContent = original; }, 1500);
          });
        }
      });
    }
  })();

  /* ============================================================
     KEYBOARD GHOSTING / N-KEY ROLLOVER TEST
     A browser can't detect a keypress that never sends an event, so this
     doesn't diagnose ghosting automatically — it shows exactly how many
     simultaneous keys register, so you can compare against how many
     fingers you're actually holding down.
     ============================================================ */
  (function ghostingTest() {
    const board = document.getElementById("ghost-keyboard");
    if (!board) return;

    const main = KB.section("kb-main");
    KB.renderRows(main, KB.buildMainRows("windows", "compact"));
    board.appendChild(main);
    KB.ALPHA_CODES.forEach(function (code) {
      const el = board.querySelector('[data-code="' + code + '"]');
      if (el) el.textContent = KB.labelFor("qwerty", code);
    });

    const fitBoard = KB.attachFit(board, document.querySelector(".keyboard-wrap"), function () {
      return KB.METRICS.compact;
    });
    fitBoard();

    const held = new Set();
    let maxSeen = 0;

    const currentEl = document.getElementById("ghost-current");
    const maxEl = document.getElementById("ghost-max");
    const resetBtn = document.getElementById("reset-ghosting");

    window.addEventListener("keydown", function (e) {
      if (["Tab", "Space"].indexOf(e.code) !== -1) e.preventDefault();
      const keyEl = board.querySelector('[data-code="' + e.code + '"]');
      if (keyEl) keyEl.classList.add("pressed");
      if (!held.has(e.code)) {
        held.add(e.code);
        if (currentEl) currentEl.textContent = String(held.size);
        if (held.size > maxSeen) {
          maxSeen = held.size;
          if (maxEl) maxEl.textContent = String(maxSeen);
        }
      }
    });

    window.addEventListener("keyup", function (e) {
      const keyEl = board.querySelector('[data-code="' + e.code + '"]');
      if (keyEl) keyEl.classList.remove("pressed");
      held.delete(e.code);
      if (currentEl) currentEl.textContent = String(held.size);
    });

    window.addEventListener("blur", function () {
      held.forEach(function (code) {
        const keyEl = board.querySelector('[data-code="' + code + '"]');
        if (keyEl) keyEl.classList.remove("pressed");
      });
      held.clear();
      if (currentEl) currentEl.textContent = "0";
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        maxSeen = 0;
        if (maxEl) maxEl.textContent = "0";
      });
    }
  })();

  /* ============================================================
     MOUSE SCROLL TEST
     ============================================================ */
  (function scrollTest() {
    const zone = document.getElementById("scroll-zone");
    if (!zone) return;

    const totalEl = document.getElementById("scroll-total");
    const lastDyEl = document.getElementById("scroll-last-dy");
    const lastDxEl = document.getElementById("scroll-last-dx");
    const indicator = document.getElementById("scroll-indicator");
    const track = document.getElementById("scroll-track");
    const logEl = document.getElementById("scroll-log");
    const resetBtn = document.getElementById("reset-scroll");

    let total = 0;
    let pos = 0.5; // 0 = top of track, 1 = bottom
    const LOG_MAX = 8;

    zone.addEventListener("wheel", function (e) {
      e.preventDefault();
      total += 1;
      if (totalEl) totalEl.textContent = String(total);
      if (lastDyEl) lastDyEl.textContent = e.deltaY.toFixed(1);
      if (lastDxEl) lastDxEl.textContent = e.deltaX.toFixed(1);

      if (indicator && track) {
        const trackHeight = track.clientHeight - indicator.clientHeight;
        pos = Math.min(1, Math.max(0, pos + e.deltaY / 4000));
        indicator.style.top = (pos * trackHeight) + "px";
      }

      if (logEl) {
        const row = document.createElement("div");
        row.className = "scroll-log-row";
        const big = Math.abs(e.deltaY) > 150 || Math.abs(e.deltaX) > 150;
        if (big) row.classList.add("is-flagged");
        row.textContent = "dy " + e.deltaY.toFixed(1) + " / dx " + e.deltaX.toFixed(1) + (big ? "  — " + t("large jump") : "");
        logEl.prepend(row);
        while (logEl.children.length > LOG_MAX) logEl.removeChild(logEl.lastChild);
      }
    }, { passive: false });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        total = 0;
        pos = 0.5;
        if (totalEl) totalEl.textContent = "0";
        if (lastDyEl) lastDyEl.textContent = "–";
        if (lastDxEl) lastDxEl.textContent = "–";
        if (logEl) logEl.textContent = "";
        if (indicator && track) {
          indicator.style.top = (pos * (track.clientHeight - indicator.clientHeight)) + "px";
        }
      });
    }
  })();

  /* ============================================================
     REACTION TIME TEST
     ============================================================ */
  (function reactionTimeTest() {
    const box = document.getElementById("reaction-box");
    if (!box) return;

    const statusEl = document.getElementById("reaction-status");
    const roundEl = document.getElementById("reaction-round");
    const resultPanel = document.getElementById("reaction-result");
    const avgEl = document.getElementById("reaction-avg");
    const bestEl = document.getElementById("reaction-best");
    const listEl = document.getElementById("reaction-list");
    const copyBtn = document.getElementById("reaction-copy");
    const againBtn = document.getElementById("reaction-again");

    const TOTAL_ROUNDS = 5;
    // `phase` drives what a click does next; the CSS class (set separately
    // via setVisual) only controls how the box looks — they don't always
    // match 1:1 ("early" and "between-rounds" both look idle/neutral but
    // need different click handling).
    let phase = "idle"; // idle | waiting | ready | early | between
    let round = 0;
    let times = [];
    let readyAt = 0;
    let waitTimer = null;

    function setVisual(cssState, text) {
      box.className = "reaction-box state-" + cssState;
      if (statusEl) statusEl.textContent = text;
    }

    function startRound() {
      phase = "waiting";
      if (roundEl) roundEl.textContent = t("Round {n} of {total}", { n: round + 1, total: TOTAL_ROUNDS });
      setVisual("waiting", t("Wait for green…"));
      const delay = 1500 + Math.random() * 3000;
      waitTimer = setTimeout(function () {
        phase = "ready";
        readyAt = performance.now();
        setVisual("ready", t("Click now!"));
      }, delay);
    }

    function finishAll() {
      phase = "idle";
      const avg = times.reduce(function (a, b) { return a + b; }, 0) / times.length;
      const best = Math.min.apply(null, times);
      setVisual("idle", t("Click to test again"));
      if (roundEl) roundEl.textContent = "";
      if (resultPanel) resultPanel.hidden = false;
      if (avgEl) avgEl.textContent = Math.round(avg) + "ms";
      if (bestEl) bestEl.textContent = Math.round(best) + "ms";
    }

    box.addEventListener("click", function () {
      if (phase === "idle") {
        round = 0;
        times = [];
        if (resultPanel) resultPanel.hidden = true;
        if (listEl) listEl.textContent = "";
        startRound();
        return;
      }
      if (phase === "waiting") {
        clearTimeout(waitTimer);
        phase = "early";
        setVisual("early", t("Too soon! Click to try this round again"));
        return;
      }
      if (phase === "early") {
        startRound();
        return;
      }
      if (phase === "ready") {
        const ms = performance.now() - readyAt;
        times.push(ms);
        if (listEl) {
          const row = document.createElement("div");
          row.className = "reaction-round-row";
          row.textContent = t("Round {n}: {ms}ms", { n: round + 1, ms: Math.round(ms) });
          listEl.appendChild(row);
        }
        round += 1;
        if (round >= TOTAL_ROUNDS) {
          finishAll();
        } else {
          phase = "between";
          setVisual("idle", t("Nice — click for the next round"));
        }
        return;
      }
      if (phase === "between") {
        startRound();
      }
    });

    if (againBtn) {
      againBtn.addEventListener("click", function () {
        phase = "idle";
        if (resultPanel) resultPanel.hidden = true;
        setVisual("idle", t("Click to start"));
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!times.length) return;
        const avg = times.reduce(function (a, b) { return a + b; }, 0) / times.length;
        const text = t("My reaction time: {ms}ms average over {n} rounds. Test yours: {url}", { ms: Math.round(avg), n: TOTAL_ROUNDS, url: location.href });
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            const original = copyBtn.textContent;
            copyBtn.textContent = t("Copied!");
            setTimeout(function () { copyBtn.textContent = original; }, 1500);
          });
        }
      });
    }

    setVisual("idle", t("Click to start"));
  })();

  /* ============================================================
     SCREEN TEST
     Solid colors and patterns shown on a full-screen stage. Patterns
     that depend on exact pixels (grid, pixel patterns, gray steps) are
     drawn on a canvas sized in device pixels, so on a Retina display a
     1px line is one physical pixel rather than two.
     ============================================================ */
  (function screenTest() {
    const stage = document.getElementById("screen-stage");
    if (!stage) return;

    const canvas = stage.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const textLayer = stage.querySelector(".screen-text");
    const hud = stage.querySelector(".screen-hud");
    const hudLabel = stage.querySelector(".screen-hud-label");
    const hudHint = stage.querySelector(".screen-hud-hint");
    const closeBtn = stage.querySelector(".screen-hud-close");
    const startBtn = document.getElementById("screen-start");
    const cycleBtn = document.getElementById("screen-cycle");
    const cycleSpeed = document.getElementById("screen-cycle-speed");

    const SOLID = function (fill) { return { css: fill }; };
    const ITEMS = [
      { id: "white", name: "White", show: SOLID("#ffffff") },
      { id: "black", name: "Black", show: SOLID("#000000") },
      { id: "red", name: "Red", show: SOLID("#ff0000") },
      { id: "green", name: "Green", show: SOLID("#00ff00") },
      { id: "blue", name: "Blue", show: SOLID("#0000ff") },
      { id: "cyan", name: "Cyan", show: SOLID("#00ffff") },
      { id: "magenta", name: "Magenta", show: SOLID("#ff00ff") },
      { id: "yellow", name: "Yellow", show: SOLID("#ffff00") },
      { id: "gray25", name: "Gray 25%", show: SOLID("#404040") },
      { id: "gray50", name: "Gray 50%", show: SOLID("#808080") },
      { id: "gray75", name: "Gray 75%", show: SOLID("#bfbfbf") },
      { id: "gradient", name: "Black-to-white gradient", show: { css: "linear-gradient(to right, #000, #fff)" } },
      { id: "gradient-rgb", name: "Color gradients", show: {
        css: "linear-gradient(to right, #000, #fff) 0 0 / 100% 25% no-repeat," +
             "linear-gradient(to right, #000, #f00) 0 33.333% / 100% 25% no-repeat," +
             "linear-gradient(to right, #000, #0f0) 0 66.667% / 100% 25% no-repeat," +
             "linear-gradient(to right, #000, #00f) 0 100% / 100% 25% no-repeat #000"
      } },
      { id: "steps", name: "Gray steps", show: { draw: drawSteps } },
      { id: "grid", name: "Grid & circles", show: { draw: drawGrid } },
      { id: "pixels", name: "Pixel patterns", show: { draw: drawPixels } },
      { id: "text", name: "Text sharpness", show: { text: true } }
    ];
    const CYCLE = ["#ff0000", "#00ff00", "#0000ff", "#ffffff", "#000000"];

    let index = 0;
    let open = false;
    let cycleTimer = null;
    let cycleStep = 0;
    let hudTimer = null;
    let returnFocus = null;

    /* ---------- drawing ---------- */
    function sizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(stage.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(stage.clientHeight * dpr));
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      return dpr;
    }

    // Three rows: the full range in 16 steps, then the darkest and brightest
    // 16 values one level apart. On a well-set-up screen the first few
    // near-black bars are distinguishable from pure black; if they all merge,
    // shadows are being crushed (and the same for highlights on the right).
    function drawSteps() {
      const dpr = sizeCanvas();
      const w = canvas.width, h = canvas.height;
      const rows = [
        { values: range(16, function (i) { return Math.round(i * 255 / 15); }) },
        { values: range(16, function (i) { return i; }) },
        { values: range(16, function (i) { return 240 + i; }) }
      ];
      const rowH = h / rows.length;
      ctx.font = Math.round(11 * dpr) + "px " + getComputedStyle(document.body).fontFamily;
      ctx.textAlign = "center";
      rows.forEach(function (row, r) {
        const barW = w / row.values.length;
        row.values.forEach(function (v, i) {
          ctx.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
          ctx.fillRect(Math.round(i * barW), Math.round(r * rowH), Math.ceil(barW), Math.ceil(rowH));
          ctx.fillStyle = v > 128 ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.5)";
          ctx.fillText(String(v), i * barW + barW / 2, (r + 1) * rowH - 10 * dpr);
        });
      });
    }

    // Lines one device pixel wide on a black field, a border on the outermost
    // pixels (cropped edges show as a missing line), and circles that should
    // look perfectly round — an oval means the image is being stretched.
    function drawGrid() {
      const dpr = sizeCanvas();
      const w = canvas.width, h = canvas.height;
      const step = Math.round(40 * dpr);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#6b6b6b";
      for (let x = (w / 2) % step; x < w; x += step) ctx.fillRect(Math.floor(x), 0, 1, h);
      for (let y = (h / 2) % step; y < h; y += step) ctx.fillRect(0, Math.floor(y), w, 1);
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, 1); ctx.fillRect(0, h - 1, w, 1);
      ctx.fillRect(0, 0, 1, h); ctx.fillRect(w - 1, 0, 1, h);
      ctx.fillRect(Math.floor(w / 2), 0, 1, h); ctx.fillRect(0, Math.floor(h / 2), w, 1);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = Math.max(1, Math.round(dpr));
      const r = Math.min(w, h) / 2 - 2;
      circle(w / 2, h / 2, r);
      const cr = Math.min(w, h) / 6;
      circle(cr + 2, cr + 2, cr); circle(w - cr - 2, cr + 2, cr);
      circle(cr + 2, h - cr - 2, cr); circle(w - cr - 2, h - cr - 2, cr);
    }

    function circle(x, y, r) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Four single-pixel patterns. At the display's native resolution each one
    // looks like an even, flat texture; scaling (an OS "looks like" setting,
    // or a non-native monitor resolution) turns them into moiré or blur.
    function drawPixels() {
      sizeCanvas();
      const w = canvas.width, h = canvas.height;
      const halfW = Math.floor(w / 4) * 2, halfH = Math.floor(h / 4) * 2;
      const tiles = [
        [[1, 0], [0, 1]],                                   // 1px checkerboard
        [[1, 0], [1, 0]],                                   // 1px vertical lines
        [[1, 1], [0, 0]],                                   // 1px horizontal lines
        [[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 1], [0, 0, 1, 1]] // 2px checkerboard
      ];
      const areas = [[0, 0, halfW, halfH], [halfW, 0, w - halfW, halfH], [0, halfH, halfW, h - halfH], [halfW, halfH, w - halfW, h - halfH]];
      tiles.forEach(function (tile, i) {
        const tc = document.createElement("canvas");
        tc.width = tile[0].length; tc.height = tile.length;
        const tctx = tc.getContext("2d");
        tile.forEach(function (row, y) {
          row.forEach(function (on, x) {
            tctx.fillStyle = on ? "#fff" : "#000";
            tctx.fillRect(x, y, 1, 1);
          });
        });
        ctx.fillStyle = ctx.createPattern(tc, "repeat");
        ctx.fillRect.apply(ctx, areas[i]);
      });
    }

    function range(n, fn) {
      const out = [];
      for (let i = 0; i < n; i++) out.push(fn(i));
      return out;
    }

    function buildText() {
      if (textLayer.childElementCount) return;
      const sample = t("The quick brown fox jumps over the lazy dog");
      [0, 1].forEach(function () {
        const col = document.createElement("div");
        [9, 11, 13, 16, 20, 28].forEach(function (size) {
          const p = document.createElement("p");
          p.style.fontSize = size + "px";
          p.textContent = size + "px — " + sample + " 0123456789";
          col.appendChild(p);
        });
        textLayer.appendChild(col);
      });
    }

    function render() {
      const item = ITEMS[index];
      const show = item.show;
      stage.style.background = show.css || "#000";
      canvas.hidden = !show.draw;
      textLayer.hidden = !show.text;
      if (show.draw) show.draw();
      if (show.text) buildText();
      hudLabel.textContent = t(item.name) + " · " + (index + 1) + "/" + ITEMS.length;
    }

    /* ---------- HUD ---------- */
    // The HUD fades out completely after a moment and on every color change,
    // so nothing but the test color is lit while you inspect the screen.
    function showHud() {
      hud.classList.remove("is-hidden");
      stage.classList.add("show-cursor");
      clearTimeout(hudTimer);
      hudTimer = setTimeout(hideHud, 2200);
    }
    function hideHud() {
      hud.classList.add("is-hidden");
      stage.classList.remove("show-cursor");
    }

    /* ---------- open / close ---------- */
    function enterFullscreen() {
      const req = stage.requestFullscreen || stage.webkitRequestFullscreen;
      if (!req) return;
      try {
        const p = req.call(stage);
        if (p && p.catch) p.catch(function () { /* overlay mode still works */ });
      } catch (e) { /* overlay mode still works */ }
    }

    function fullscreenElement() {
      return document.fullscreenElement || document.webkitFullscreenElement || null;
    }

    function openStage(startIndex, cycle) {
      returnFocus = document.activeElement;
      open = true;
      stage.hidden = false;
      document.documentElement.style.overflow = "hidden";
      enterFullscreen();
      stage.focus();
      if (cycle) {
        startCycle();
      } else {
        index = startIndex;
        hudHint.textContent = t("Click or → next · ← back · Esc exit");
        render();
      }
      showHud();
    }

    function closeStage() {
      if (!open) return;
      open = false;
      stopCycle();
      stage.hidden = true;
      document.documentElement.style.overflow = "";
      clearTimeout(hudTimer);
      if (fullscreenElement()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
      }
      if (returnFocus && returnFocus.focus) returnFocus.focus();
    }

    function go(delta) {
      if (cycleTimer) return;
      index = (index + delta + ITEMS.length) % ITEMS.length;
      render();
      hideHud();
    }

    /* ---------- color cycle ---------- */
    // Capped at 3 changes per second: WCAG's general flash threshold. Faster
    // "pixel fixer" strobes are a seizure risk and have no reliable record of
    // actually fixing stuck pixels.
    function startCycle() {
      const perSecond = Math.min(3, Number(cycleSpeed ? cycleSpeed.value : 1) || 1);
      cycleStep = 0;
      canvas.hidden = true;
      textLayer.hidden = true;
      hudLabel.textContent = t("Color cycle");
      hudHint.textContent = t("Click or Esc to stop");
      function tick() {
        stage.style.background = CYCLE[cycleStep % CYCLE.length];
        cycleStep += 1;
      }
      tick();
      cycleTimer = setInterval(tick, 1000 / perSecond);
    }

    function stopCycle() {
      clearInterval(cycleTimer);
      cycleTimer = null;
    }

    /* ---------- wiring ---------- */
    document.querySelectorAll("[data-screen-item]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = ITEMS.findIndex(function (it) { return it.id === btn.getAttribute("data-screen-item"); });
        openStage(Math.max(0, i), false);
      });
    });
    if (startBtn) startBtn.addEventListener("click", function () { openStage(0, false); });
    if (cycleBtn) cycleBtn.addEventListener("click", function () { openStage(0, true); });
    if (closeBtn) closeBtn.addEventListener("click", function (e) { e.stopPropagation(); closeStage(); });
    if (closeBtn) closeBtn.setAttribute("aria-label", t("Exit full screen"));

    stage.addEventListener("click", function (e) {
      if (hud.contains(e.target)) return;
      if (cycleTimer) { closeStage(); return; }
      go(1);
    });
    stage.addEventListener("mousemove", showHud);

    document.addEventListener("keydown", function (e) {
      if (!open) return;
      if (e.key === "Escape") { closeStage(); return; }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown" || e.key === "Enter") {
        e.preventDefault();
        if (cycleTimer) { closeStage(); return; }
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "Backspace") {
        e.preventDefault();
        go(-1);
      }
    });

    // Leaving full screen with the browser's own Esc handling closes the test
    // too, rather than stranding the visitor on a page-sized color overlay.
    function onFullscreenChange() {
      if (open && !fullscreenElement()) closeStage();
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);

    // Canvas patterns are drawn for an exact pixel size; entering full screen
    // resizes the stage, so redraw once it settles.
    window.addEventListener("resize", function () {
      if (open && !cycleTimer) render();
    });

    /* ---------- display info ---------- */
    function setInfo(id, value) {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    }

    function updateInfo() {
      const dpr = window.devicePixelRatio || 1;
      setInfo("si-screen", screen.width + " × " + screen.height);
      setInfo("si-dpr", (Math.round(dpr * 100) / 100) + "×");
      setInfo("si-pixels", Math.round(screen.width * dpr) + " × " + Math.round(screen.height * dpr));
      setInfo("si-window", window.innerWidth + " × " + window.innerHeight);
      setInfo("si-depth", screen.colorDepth + "-bit");
      const mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
      setInfo("si-gamut",
        mq("(color-gamut: rec2020)") ? t("Rec. 2020 (wide)") :
        mq("(color-gamut: p3)") ? t("Display P3 (wide)") : t("sRGB (standard)"));
      setInfo("si-hdr", mq("(dynamic-range: high)") ? t("Supported") : t("Not reported"));
    }

    // Refresh rate is estimated from requestAnimationFrame timing: the median
    // frame interval over ~1 second, snapped to a common rate when close.
    function measureRefresh() {
      if (document.hidden) return;
      setInfo("si-hz", t("Measuring…"));
      const stamps = [];
      function frame(ts) {
        stamps.push(ts);
        if (stamps.length < 90) { requestAnimationFrame(frame); return; }
        const gaps = [];
        for (let i = 1; i < stamps.length; i++) gaps.push(stamps[i] - stamps[i - 1]);
        gaps.sort(function (a, b) { return a - b; });
        const hz = 1000 / gaps[Math.floor(gaps.length / 2)];
        const common = [30, 50, 60, 75, 90, 100, 120, 144, 165, 175, 200, 240, 360];
        const snap = common.find(function (c) { return Math.abs(c - hz) / c < 0.04; });
        setInfo("si-hz", t("{hz} Hz", { hz: snap || Math.round(hz) }));
      }
      requestAnimationFrame(frame);
    }

    updateInfo();
    measureRefresh();
    window.addEventListener("resize", updateInfo);
    const remeasure = document.getElementById("si-remeasure");
    if (remeasure) remeasure.addEventListener("click", measureRefresh);
  })();

  /* ============================================================
     FAQ ACCORDION — smooth open/close on <details class="faq-item">
     Native <details> toggles instantly; this animates the height
     with the Web Animations API while keeping the element itself
     as the source of truth (so no-JS / reduced-motion still works).
     ============================================================ */
  (function faqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    items.forEach(function (item) {
      const summary = item.querySelector("summary");
      const answer = item.querySelector(".faq-answer");
      if (!summary || !answer) return;

      let animation = null;
      let isClosing = false;
      let isExpanding = false;

      summary.addEventListener("click", function (e) {
        e.preventDefault();
        if (prefersReducedMotion) {
          item.open = !item.open;
          return;
        }
        item.style.overflow = "hidden";
        if (isClosing || !item.open) {
          openItem();
        } else if (isExpanding || item.open) {
          closeItem();
        }
      });

      function openItem() {
        item.style.height = item.offsetHeight + "px";
        item.open = true;
        window.requestAnimationFrame(function () { expand(); });
      }

      function expand() {
        isExpanding = true;
        const startHeight = item.offsetHeight + "px";
        const endHeight = (summary.offsetHeight + answer.offsetHeight) + "px";
        if (animation) animation.cancel();
        animation = item.animate(
          { height: [startHeight, endHeight] },
          { duration: 220, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
        );
        animation.onfinish = function () { onFinish(true); };
        animation.oncancel = function () { isExpanding = false; };
      }

      function closeItem() {
        isClosing = true;
        const startHeight = item.offsetHeight + "px";
        const endHeight = summary.offsetHeight + "px";
        if (animation) animation.cancel();
        animation = item.animate(
          { height: [startHeight, endHeight] },
          { duration: 200, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
        );
        animation.onfinish = function () { onFinish(false); };
        animation.oncancel = function () { isClosing = false; };
      }

      function onFinish(open) {
        item.open = open;
        animation = null;
        isClosing = false;
        isExpanding = false;
        item.style.height = "";
        item.style.overflow = "";
      }
    });
  })();

  /* ---------- Cookie consent banner ---------- */
  /* The banner markup ships in partials/footer.html, so it is on every page.
     Google Consent Mode starts denied (partials/adsense.html); accepting here
     is what flips it to granted. The choice is stored locally — no cookie of
     our own is set to record it. */
  (function () {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;

    const KEY = "hth-cookie-consent";
    const accept = document.getElementById("cookie-accept");
    const decline = document.getElementById("cookie-decline");

    // Private-mode and blocked-storage browsers throw on access; a visitor who
    // can't be remembered still gets a working site, they just see the banner
    // again next visit.
    function read() {
      try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function write(value) {
      try { localStorage.setItem(KEY, value); } catch (e) { /* ignore */ }
    }

    function updateConsent(granted) {
      if (typeof gtag !== "function") return; // 404.html carries no ad script
      const state = granted ? "granted" : "denied";
      gtag("consent", "update", {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state
      });
    }

    const stored = read();
    if (stored === "accepted") {
      updateConsent(true);
      return;
    }
    if (stored === "declined") return;

    banner.hidden = false;

    function choose(value) {
      write(value);
      updateConsent(value === "accepted");
      banner.hidden = true;
    }

    if (accept) accept.addEventListener("click", function () { choose("accepted"); });
    if (decline) decline.addEventListener("click", function () { choose("declined"); });
  })();
  // Used-hardware guide: the printable checklist. Ticks persist in
  // localStorage; private-mode and blocked-storage browsers throw on access,
  // so every touch is wrapped and the list still works without saving.
  (function usedChecklist() {
    const boxes = Array.prototype.slice.call(document.querySelectorAll("input[data-ck]"));
    if (!boxes.length) return;
    const KEY = "hth-used-checklist";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }
    function save() {
      const out = {};
      boxes.forEach(function (b) { if (b.checked) out[b.getAttribute("data-ck")] = 1; });
      try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* ignore */ }
    }
    boxes.forEach(function (b) {
      b.checked = !!saved[b.getAttribute("data-ck")];
      b.addEventListener("change", save);
    });
    const printBtn = document.getElementById("ck-print");
    const clearBtn = document.getElementById("ck-clear");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      boxes.forEach(function (b) { b.checked = false; });
      save();
    });
  })();
})();
