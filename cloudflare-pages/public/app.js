/* Oráculo do Véu / The Oracle of the Veil — Static Frontend Controller (Cloudflare Pages)
 * Zero external dependencies, zero API keys in client code.
 */
(function () {
  "use strict";

  var D = window.ORACLE_DATA;
  if (!D) return;

  var STORAGE_LANG_KEY = "oraculo_veu_lang";
  var STORAGE_DECKS_KEY = "oraculo_veu_decks_v1";
  var STORAGE_CONSENT_KEY = "oraculo_veu_consent_v1";
  var LEADING_GLYPH_RE = /^[\s♡☽◈✦✧◇↺]+\s*/;
  var VIEW_HASHES = {
    cover: "#/",
    veil: "#/veu",
    lithomancy: "#/litomancia",
    daily: "#/recado",
    about: "#/sobre",
    terms: "#/termos",
    privacy: "#/privacidade",
    contact: "#/contato",
  };
  var HASH_TO_VIEW = {
    "": "cover",
    "#": "cover",
    "#/": "cover",
    "#/portal": "cover",
    "#/veu": "veil",
    "#/veil": "veil",
    "#/litomancia": "lithomancy",
    "#/lithomancy": "lithomancy",
    "#/recado": "daily",
    "#/daily": "daily",
    "#/sobre": "about",
    "#/about": "about",
    "#/termos": "terms",
    "#/terms": "terms",
    "#/privacidade": "privacy",
    "#/privacy": "privacy",
    "#/contato": "contact",
    "#/contact": "contact",
  };

  var COMPILED_CRISIS = D.CRISIS_PATTERNS.map(function (p) {
    return new RegExp(p);
  });

  var LITHO_SHAPES = [
    "M12 38 C10 22 22 10 34 11 C50 12 58 26 54 40 C50 54 36 58 25 55 C16 52 13 45 12 38 Z",
    "M10 34 C12 18 26 9 38 12 C52 15 58 30 53 43 C48 55 32 58 22 52 C13 47 9 41 10 34 Z",
    "M14 40 C9 26 18 12 31 10 C46 8 58 22 55 37 C52 52 38 59 26 56 C19 54 16 47 14 40 Z",
  ];

  var iconCounter = 0;
  var activeCleanups = [];

  /* ---- Local anti-repetition deck store (100% local, zero personal data, silent memory fallback) ---- */
  var memoryDeckStore = { decks: {}, recentLitho: [] };

  function loadDeckStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_DECKS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.decks) {
          if (!Array.isArray(parsed.recentLitho)) parsed.recentLitho = [];
          return parsed;
        }
      }
    } catch (_err) {}
    return memoryDeckStore;
  }

  function saveDeckStore(store) {
    memoryDeckStore = store;
    try {
      window.localStorage.setItem(STORAGE_DECKS_KEY, JSON.stringify(store));
    } catch (_err) {
      // Storage blocked or full — keep running seamlessly in memory
    }
  }

  function drawFromDeck(deckKey, items, preferredFn) {
    if (!items || !items.length) return null;
    if (items.length === 1) return items[0];

    var store = loadDeckStore();
    var deck = store.decks[deckKey] || { seen: [], lastId: null };
    var validIds = new Set(items.map(function (it) { return it.id; }));
    var seenSet = new Set(
      (deck.seen || []).filter(function (id) { return validIds.has(id); })
    );

    var unseen = items.filter(function (it) { return !seenSet.has(it.id); });
    if (!unseen.length) {
      // Full cycle completed: reset deck while avoiding immediate repeat of lastId
      seenSet.clear();
      unseen = items.filter(function (it) { return it.id !== deck.lastId; });
      if (!unseen.length) unseen = items.slice();
    }

    var pool = unseen;
    if (typeof preferredFn === "function") {
      var preferred = unseen.filter(preferredFn);
      if (preferred.length) pool = preferred;
    }

    var chosen = pool[Math.floor(Math.random() * pool.length)];
    seenSet.add(chosen.id);
    store.decks[deckKey] = { seen: Array.from(seenSet), lastId: chosen.id };
    saveDeckStore(store);
    return chosen;
  }

  /* ---- Lazy-loaded approved static banks (with instant fallback to embedded data.js) ---- */
  var bankCache = { pouches: {}, litho: {} };
  var bankPromises = { pouches: {}, litho: {} };

  function loadPouchBank(lang) {
    var safeLang = lang === "en" ? "en" : "pt";
    if (bankCache.pouches[safeLang]) return Promise.resolve(bankCache.pouches[safeLang]);
    if (bankPromises.pouches[safeLang]) return bankPromises.pouches[safeLang];
    bankPromises.pouches[safeLang] = fetch("/banks/pouches-" + safeLang + ".json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (json && json.categories) bankCache.pouches[safeLang] = json;
        return bankCache.pouches[safeLang] || null;
      })
      .catch(function () { return null; });
    return bankPromises.pouches[safeLang];
  }

  function loadLithoBank(lang) {
    var safeLang = lang === "en" ? "en" : "pt";
    if (bankCache.litho[safeLang]) return Promise.resolve(bankCache.litho[safeLang]);
    if (bankPromises.litho[safeLang]) return bankPromises.litho[safeLang];
    bankPromises.litho[safeLang] = fetch("/banks/litho-" + safeLang + ".json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (json && Array.isArray(json.stones)) bankCache.litho[safeLang] = json;
        return bankCache.litho[safeLang] || null;
      })
      .catch(function () { return null; });
    return bankPromises.litho[safeLang];
  }

  function getPouchPool(lang, category) {
    var safeLang = lang === "en" ? "en" : "pt";
    var loaded = bankCache.pouches[safeLang];
    if (loaded && loaded.categories && Array.isArray(loaded.categories[category]) && loaded.categories[category].length) {
      return loaded.categories[category];
    }
    var fallback = (D.POUCH_MESSAGES[safeLang] && D.POUCH_MESSAGES[safeLang][category]) || [];
    return fallback.map(function (item, idx) {
      return {
        id: "pouch-" + category + "-" + String(idx + 1).padStart(3, "0"),
        stone: item.stone,
        text: item.text,
        tone: "serena",
      };
    });
  }

  function getLithoData(lang) {
    var safeLang = lang === "en" ? "en" : "pt";
    var loaded = bankCache.litho[safeLang];
    if (loaded && Array.isArray(loaded.stones) && loaded.stones.length) {
      return loaded;
    }
    var ui = D.LITHOMANCY_UI[safeLang] || D.LITHOMANCY_UI.pt;
    return {
      stones: D.LITHOMANCY_STONES.map(function (s) {
        var block = s[safeLang] || s.pt;
        return {
          key: s.key,
          colors: s.colors,
          name: block.name,
          meaning: block.meaning,
          themes: {
            love: { base: { id: "litho-" + s.key + "-love-base", text: block.love, tone: "serena" }, positions: { "0": [], "1": [], "2": [] } },
            prosperity: { base: { id: "litho-" + s.key + "-prosperity-base", text: block.prosperity, tone: "firme" }, positions: { "0": [], "1": [], "2": [] } },
            guidance: { base: { id: "litho-" + s.key + "-guidance-base", text: block.guidance, tone: "serena" }, positions: { "0": [], "1": [], "2": [] } },
          },
        };
      }),
      closings: {
        love: ui.closings.love.map(function (txt, idx) { return { id: "litho-close-love-" + String(idx + 1).padStart(3, "0"), text: txt, tone: "serena" }; }),
        prosperity: ui.closings.prosperity.map(function (txt, idx) { return { id: "litho-close-prosperity-" + String(idx + 1).padStart(3, "0"), text: txt, tone: "serena" }; }),
        guidance: ui.closings.guidance.map(function (txt, idx) { return { id: "litho-close-guidance-" + String(idx + 1).padStart(3, "0"), text: txt, tone: "serena" }; }),
      },
    };
  }

  function loadInitialLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "pt" || saved === "en") return saved;
    } catch (_err) {}
    return "pt";
  }

  function loadInitialConsent() {
    try {
      return window.localStorage.getItem(STORAGE_CONSENT_KEY) === "1";
    } catch (_err) {}
    return false;
  }

  function saveConsent(accepted) {
    try {
      if (accepted) {
        window.localStorage.setItem(STORAGE_CONSENT_KEY, "1");
      } else {
        window.localStorage.removeItem(STORAGE_CONSENT_KEY);
      }
    } catch (_err) {}
  }

  function viewFromHash() {
    var h = (window.location.hash || "").toLowerCase();
    return HASH_TO_VIEW[h] || "cover";
  }

  var state = {
    language: loadInitialLang(),
    view: viewFromHash(),
    consentAccepted: loadInitialConsent(),
    styleKey: D.STYLE_KEYS[0],
    crystalKey: D.CRYSTAL_KEYS[0],
    categoryKey: D.CATEGORY_KEYS[0],
    addressingKey: D.ADDRESSING_KEYS[0],
    userName: "",
    answers: ["", "", ""],
    lastReading: null,
    lastReadingMeta: null,
    pdfTipVisible: false,
    crisisAlert: false,
    statusMessage: null, // { kind: "warning" | "error", key: string, params?: object }
    isLoading: false,
    lastRequestTs: null,
    consultationCount: 0,
    crystalSelectSeq: 0,
    pouchSelected: null, // { category, id, msg }
    lithoTheme: D.LITHO_THEME_KEYS[0],
    lithoLastCast: null, // { theme, picks: [{ stoneKey, interpId }], closingId }
    lithoCast: false,
  };

  function getT() {
    return D.TRANSLATIONS[state.language] || D.TRANSLATIONS.pt;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function visibleLabel(text) {
    return String(text || "").replace(LEADING_GLYPH_RE, "").trim();
  }

  function normalizeText(text) {
    var lowered = String(text || "").toLowerCase();
    var stripped = lowered.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
    return stripped.replace(/\s+/g, " ").trim();
  }

  function detectCrisis(texts) {
    var combined = normalizeText(texts.join(" "));
    if (!combined) return false;
    for (var i = 0; i < COMPILED_CRISIS.length; i++) {
      if (COMPILED_CRISIS[i].test(combined)) return true;
    }
    return false;
  }

  function checkRateLimit() {
    if (state.consultationCount >= D.MAX_CONSULTATIONS_PER_SESSION) {
      return { allowed: false, reason: "session_limit", waitSeconds: 0 };
    }
    if (state.lastRequestTs !== null) {
      var elapsed = (Date.now() - state.lastRequestTs) / 1000;
      if (elapsed < D.COOLDOWN_SECONDS) {
        var waitSeconds = Math.max(1, Math.ceil(D.COOLDOWN_SECONDS - elapsed));
        return { allowed: false, reason: "cooldown", waitSeconds: waitSeconds };
      }
    }
    return { allowed: true, reason: null, waitSeconds: 0 };
  }

  function iconStarPath(cx, cy, points, rLong, rShort, startDeg) {
    var deg = typeof startDeg === "number" ? startDeg : -90;
    var verts = points * 2;
    var step = 360 / verts;
    var coords = [];
    for (var i = 0; i < verts; i++) {
      var angle = ((deg + i * step) * Math.PI) / 180;
      var radius = i % 2 === 0 ? rLong : rShort;
      coords.push(
        (cx + radius * Math.cos(angle)).toFixed(2) +
          "," +
          (cy + radius * Math.sin(angle)).toFixed(2)
      );
    }
    return "M" + coords.join(" L") + "Z";
  }

  function mysticIcon(name, size) {
    var sz = size || 26;
    iconCounter += 1;
    var uid = "vi" + iconCounter;
    var inner = "";
    if (name === "moon") {
      inner =
        '<defs><linearGradient id="' + uid + '-g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#fffaf6"/><stop offset=".42" stop-color="#e9d5ff"/>' +
        '<stop offset="1" stop-color="#67e8f9"/></linearGradient>' +
        '<radialGradient id="' + uid + '-a" cx=".38" cy=".32" r=".8">' +
        '<stop offset="0" stop-color="#ffffff" stop-opacity=".7"/>' +
        '<stop offset="1" stop-color="#c4b5fd" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="12" cy="12" r="11" fill="url(#' + uid + '-a)"/>' +
        '<path fill="url(#' + uid + '-g)" d="M14.8 3.15A9.1 9.1 0 1 0 14.8 20.85 7 7 0 0 1 14.8 3.15Z"/>' +
        '<path fill="#67e8f9" d="M18.3 4.1 18.85 5.6 20.35 6.15 18.85 6.7 18.3 8.2 17.75 6.7 16.25 6.15 17.75 5.6Z"/>' +
        '<path fill="#ffffff" d="M20.55 8.55 20.9 9.55 21.9 9.9 20.9 10.25 20.55 11.25 20.2 10.25 19.2 9.9 20.2 9.55Z"/>';
    } else if (name === "compass") {
      var rose = iconStarPath(12, 12, 8, 9.4, 4.2);
      inner =
        '<defs><linearGradient id="' + uid + '-g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#f5f3ff"/><stop offset=".5" stop-color="#c4b5fd"/>' +
        '<stop offset="1" stop-color="#67e8f9"/></linearGradient>' +
        '<radialGradient id="' + uid + '-o" cx=".5" cy=".5" r=".5">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c4b5fd"/>' +
        '<stop offset="1" stop-color="#22d3ee"/></radialGradient></defs>' +
        '<circle cx="12" cy="12" r="10.6" fill="rgba(103,232,249,.12)" stroke="#c4b5fd" stroke-width="1.05"/>' +
        '<path fill="url(#' + uid + '-g)" d="' + rose + '"/>' +
        '<circle cx="12" cy="12" r="3.05" fill="url(#' + uid + '-o)" stroke="#e9d5ff" stroke-width=".6"/>';
    } else if (name === "star") {
      var spark = iconStarPath(12, 12, 4, 10.2, 2.15);
      var tiny = iconStarPath(19.2, 5.2, 4, 2.3, 0.55);
      inner =
        '<defs><linearGradient id="' + uid + '-g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e9d5ff"/>' +
        '<stop offset="1" stop-color="#67e8f9"/></linearGradient></defs>' +
        '<path fill="url(#' + uid + '-g)" d="' + spark + '"/>' +
        '<path fill="#67e8f9" d="' + tiny + '"/>';
    } else {
      var shape = D.ICON_SHAPES[name] || D.ICON_SHAPES.star;
      inner =
        '<path d="' + shape[0] + '" fill="none" stroke="#e9d5ff" stroke-width="1.7" ' +
        'stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + shape[1] + '" fill="#67e8f9" stroke="#a5f3fc" stroke-width=".7" ' +
        'stroke-linejoin="round"/>';
    }
    return (
      '<svg class="vi" viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" ' +
      'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
      inner +
      "</svg>"
    );
  }

  function iconHeading(iconName, text, cssClass, tag, size) {
    var cls = cssClass || "veil-section";
    var el = tag || "div";
    var sz = size || 26;
    return (
      "<" + el + ' class="' + cls + '">' +
      mysticIcon(iconName, sz) +
      "<span>" + escapeHtml(text) + "</span></" + el + ">"
    );
  }

  function starSpansHtml(spec, extraClass, idPrefix) {
    var suffix = extraClass ? " " + extraClass : "";
    var out = [];
    for (var i = 0; i < spec.length; i++) {
      var kind = spec[i][5];
      out.push(
        '<span class="vs vs-' + kind + suffix + " vs-" + idPrefix + "-" + (i + 1) + '" aria-hidden="true"></span>'
      );
    }
    return out.join("");
  }

  function runCleanups() {
    while (activeCleanups.length) {
      var fn = activeCleanups.pop();
      try { fn(); } catch (_err) {}
    }
  }

  function addCleanup(fn) {
    activeCleanups.push(fn);
  }

  function setLanguage(lang) {
    if (lang !== "pt" && lang !== "en") return;
    if (state.language === lang) return;
    state.language = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (_err) {}
    if (state.view === "daily") {
      loadPouchBank(lang).then(function () {
        if (state.language === lang && state.view === "daily" && state.pouchSelected) {
          var pool = getPouchPool(lang, state.pouchSelected.category);
          var match = pool.find(function (m) { return m.id === state.pouchSelected.id; });
          if (match) {
            state.pouchSelected = { category: state.pouchSelected.category, id: match.id, msg: match };
            render();
          }
        }
      });
    } else if (state.view === "lithomancy") {
      loadLithoBank(lang).then(function () {
        if (state.language === lang && state.view === "lithomancy" && state.lithoCast) {
          render();
        }
      });
    }
    if (state.pouchSelected) {
      var poolNow = getPouchPool(lang, state.pouchSelected.category);
      var found = poolNow.find(function (m) { return m.id === state.pouchSelected.id; });
      if (found) {
        state.pouchSelected = { category: state.pouchSelected.category, id: found.id, msg: found };
      }
    }
    render();
  }

  function setView(view, updateHash) {
    var next = VIEW_HASHES[view] ? view : "cover";
    state.view = next;
    if (updateHash !== false) {
      var targetHash = VIEW_HASHES[next];
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    render();
    try {
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (_err) {
      window.scrollTo(0, 0);
    }
  }

  function buildLanguageToggleEl(groupName) {
    var fs = document.createElement("fieldset");
    fs.className = "lang-toggle";
    fs.setAttribute("aria-label", "Idioma / Language");

    var options = [
      { code: "pt", label: "Português" },
      { code: "en", label: "English" },
    ];
    options.forEach(function (opt) {
      var lbl = document.createElement("label");
      lbl.className = "veil-radio";
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = groupName;
      inp.value = opt.code;
      inp.checked = state.language === opt.code;
      inp.addEventListener("change", function () {
        if (inp.checked) setLanguage(opt.code);
      });
      var sp = document.createElement("span");
      sp.textContent = opt.label;
      lbl.appendChild(inp);
      lbl.appendChild(sp);
      fs.appendChild(lbl);
    });
    return fs;
  }

  function buildTopBarEl(t) {
    var bar = document.createElement("header");
    bar.className = "top-bar";
    bar.appendChild(buildLanguageToggleEl("lang-topbar"));

    var backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "back-btn";
    backBtn.textContent = t.back_to_cover;
    backBtn.addEventListener("click", function () {
      setView("cover");
    });
    bar.appendChild(backBtn);
    return bar;
  }

  function attachTapFeedback(btn) {
    btn.addEventListener("pointerdown", function () {
      btn.classList.remove("veil-tap");
      void btn.offsetWidth;
      btn.classList.add("veil-tap");
    }, { passive: true });
  }

  /* ==================== COVER VIEW ==================== */
  function initCoverAwaken(wrap) {
    var portal = wrap.querySelector(".veil-portal");
    var canvas = wrap.querySelector("canvas.veil-star-canvas");
    if (!portal || !canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var alive = true;
    var rafId = 0;
    var awakeTimer = null;
    var COLORS = ["#ffffff", "#fde68a", "#fbbf24", "#fff7cc", "#67e8f9", "#a5f3fc", "#d8b4fe", "#e9d5ff"];
    var cssW = 0;
    var cssH = 0;
    var lastT = 0;
    var ambient = [];
    var bursts = [];
    var ripples = [];
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var handled = false;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(rect.width * dpr));
      var h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cssW = rect.width;
      cssH = rect.height;
    }

    function spawnAmbient(randomY) {
      ambient.push({
        x: Math.random() * cssW,
        y: randomY ? Math.random() * cssH : cssH + 10,
        vy: -(10 + Math.random() * 18),
        vx: (Math.random() - 0.5) * 8,
        size: 1.6 + Math.random() * 2.8,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        spark: Math.random() > 0.42,
        phase: Math.random() * Math.PI * 2,
        tw: 1.1 + Math.random() * 2.2,
        alpha: 0.4 + Math.random() * 0.5,
      });
    }

    function seedAmbient() {
      ambient = [];
      var n = reduce ? 6 : 28;
      for (var i = 0; i < n; i++) spawnAmbient(true);
    }

    function burstAt(x, y) {
      var n = 35 + ((Math.random() * 11) | 0);
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        var spd = 50 + Math.random() * 170;
        bursts.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: Math.cos(ang) * spd * 0.6 + (Math.random() - 0.5) * 36,
          vy: Math.sin(ang) * spd - 40,
          size: Math.random() > 0.3 ? 4 + Math.random() * 7.5 : 2.2 + Math.random() * 3,
          color: COLORS[(Math.random() * COLORS.length) | 0],
          spark: Math.random() > 0.28,
          life: 0,
          max: 1.9 + Math.random() * 1.3,
          spin: (Math.random() - 0.5) * 5,
          rot: Math.random() * Math.PI,
        });
      }
      ripples.push({ x: x, y: y, r: 8, max: 100 + Math.random() * 40, life: 0, maxLife: 1.05 });
      portal.classList.remove("is-awake");
      void portal.offsetWidth;
      portal.classList.add("is-awake");
      if (awakeTimer) clearTimeout(awakeTimer);
      awakeTimer = setTimeout(function () {
        portal.classList.remove("is-awake");
      }, 1700);
    }

    function drawSpark(x, y, size, color, alpha, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot || 0);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 2.6;
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var ang = (i * Math.PI) / 4 - Math.PI / 2;
        var rad = i % 2 === 0 ? size : size * 0.32;
        var px = Math.cos(ang) * rad;
        var py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawOrb(x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 3.2;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function frame(ts) {
      if (!alive || !document.contains(canvas)) return;
      rafId = requestAnimationFrame(frame);
      resize();
      var t = ts / 1000;
      var dt = lastT ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;
      ctx.clearRect(0, 0, cssW, cssH);

      if (!reduce) {
        for (var i = 0; i < ambient.length; i++) {
          var p = ambient[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y < -14 || p.x < -24 || p.x > cssW + 24) {
            p.x = Math.random() * cssW;
            p.y = cssH + 10;
          }
          var tw = 0.45 + 0.55 * Math.abs(Math.sin(t * p.tw + p.phase));
          if (p.spark) drawSpark(p.x, p.y, p.size * 1.9, p.color, p.alpha * tw, t * 0.5 + p.phase);
          else drawOrb(p.x, p.y, p.size, p.color, p.alpha * tw);
        }
      }

      for (var j = bursts.length - 1; j >= 0; j--) {
        var b = bursts[j];
        b.life += dt;
        if (b.life >= b.max || b.y < -40) {
          bursts.splice(j, 1);
          continue;
        }
        b.vy -= 28 * dt;
        b.vx *= 0.986;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.spin * dt;
        var k = b.life / b.max;
        var alpha = k < 0.1 ? k / 0.1 : k > 0.62 ? 1 - (k - 0.62) / 0.38 : 1;
        alpha = Math.max(0, alpha);
        if (b.spark) drawSpark(b.x, b.y, b.size, b.color, alpha, b.rot);
        else drawOrb(b.x, b.y, b.size * 0.72, b.color, alpha);
      }

      for (var r = ripples.length - 1; r >= 0; r--) {
        var rp = ripples[r];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(r, 1);
          continue;
        }
        var k2 = rp.life / rp.maxLife;
        var rad = rp.r + (rp.max - rp.r) * k2;
        ctx.save();
        ctx.globalAlpha = (1 - k2) * 0.9;
        ctx.strokeStyle = k2 < 0.5 ? "#67e8f9" : "#d8b4fe";
        ctx.shadowColor = "#fde68a";
        ctx.shadowBlur = 18;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    function evXY(e) {
      var src = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]) || e;
      var rect = canvas.getBoundingClientRect();
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    }

    function awaken(e) {
      if (!cssW) resize();
      var pt = evXY(e);
      if (pt.x < -8 || pt.y < -8 || pt.x > cssW + 8 || pt.y > cssH + 8) return;
      burstAt(pt.x, pt.y);
    }

    function markAwaken(e) {
      handled = true;
      awaken(e);
      setTimeout(function () { handled = false; }, 320);
    }
    function maybeAwaken(e) {
      if (handled) return;
      markAwaken(e);
    }

    portal.addEventListener("pointerdown", markAwaken, { passive: true });
    portal.addEventListener("touchstart", maybeAwaken, { passive: true });
    portal.addEventListener("click", maybeAwaken, { passive: true });

    var ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(function () { resize(); });
      ro.observe(wrap);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }

    resize();
    seedAmbient();
    rafId = requestAnimationFrame(frame);

    addCleanup(function () {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (awakeTimer) clearTimeout(awakeTimer);
      portal.removeEventListener("pointerdown", markAwaken);
      portal.removeEventListener("touchstart", maybeAwaken);
      portal.removeEventListener("click", maybeAwaken);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
    });
  }

  function renderCover(root, t) {
    var topBar = document.createElement("div");
    topBar.className = "cover-top-bar";
    topBar.appendChild(buildLanguageToggleEl("lang-cover"));
    root.appendChild(topBar);

    var portalWrap = document.createElement("div");
    portalWrap.className = "veil-portal-wrap";
    portalWrap.innerHTML =
      '<div class="veil-portal" role="img" aria-label="' + escapeHtml(t.cover_alt) + '">' +
      '<picture>' +
      '<source srcset="/logo.webp" type="image/webp">' +
      '<img alt="' + escapeHtml(t.cover_alt) + '" src="/logo.png" decoding="async">' +
      "</picture>" +
      '<canvas class="veil-star-canvas" aria-hidden="true"></canvas>' +
      '<span class="veil-awaken-hint">' + escapeHtml(t.cover_hint) + "</span>" +
      "</div>";
    root.appendChild(portalWrap);
    initCoverAwaken(portalWrap);

    var invite = document.createElement("div");
    invite.className = "veil-invite";
    t.portal_invitation.split("\n\n").forEach(function (para) {
      var trimmed = para.trim();
      if (!trimmed) return;
      var p = document.createElement("p");
      p.textContent = trimmed;
      invite.appendChild(p);
    });
    root.appendChild(invite);

    var hub = document.createElement("div");
    hub.className = "hub-cards";
    var cards = [
      { cls: "hub-card hub-card-enter", label: t.enter_button, desc: t.hub_enter_desc, target: "veil", primary: true },
      { cls: "hub-card", label: t.hub_litho_button, desc: t.hub_litho_desc, target: "lithomancy", primary: false },
      { cls: "hub-card", label: t.hub_daily_button, desc: t.hub_daily_desc, target: "daily", primary: false },
    ];
    cards.forEach(function (item) {
      var card = document.createElement("div");
      card.className = item.cls;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = item.primary ? "btn-primary" : "btn-secondary";
      btn.textContent = item.label;
      attachTapFeedback(btn);
      btn.addEventListener("click", function () {
        setView(item.target);
      });
      var desc = document.createElement("div");
      desc.className = "hub-desc";
      var p = document.createElement("p");
      p.textContent = item.desc;
      desc.appendChild(p);
      card.appendChild(btn);
      card.appendChild(desc);
      hub.appendChild(card);
    });
    root.appendChild(hub);
  }

  /* ==================== DAILY POUCHES VIEW ==================== */
  function renderDaily(root, t) {
    root.appendChild(buildTopBarEl(t));

    var titleWrap = document.createElement("div");
    titleWrap.innerHTML = iconHeading("star", t.daily_title, "veil-title", "h1");
    root.appendChild(titleWrap.firstElementChild);

    var intro = document.createElement("div");
    intro.className = "veil-invite";
    var introP = document.createElement("p");
    introP.textContent = t.daily_intro;
    intro.appendChild(introP);
    root.appendChild(intro);

    var wrap = document.createElement("section");
    wrap.className = "pouches-wrap";
    wrap.setAttribute("aria-label", t.pouch_title);

    var hint = document.createElement("p");
    hint.className = "pouches-hint";
    hint.textContent = t.pouch_hint;
    wrap.appendChild(hint);

    var row = document.createElement("div");
    row.className = "pouch-row";

    var card = document.createElement("div");
    card.className = "pouch-card";
    card.hidden = true;
    card.innerHTML =
      '<p class="card-kicker"></p>' +
      '<p class="card-text"></p>' +
      '<p class="card-again"></p>';

    var stoneEl = card.querySelector(".card-kicker");
    var textEl = card.querySelector(".card-text");
    var againEl = card.querySelector(".card-again");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Prefetch approved static pouch bank in background (instant fallback if still loading)
    loadPouchBank(state.language);

    function pickPouchMessage(category) {
      var pool = getPouchPool(state.language, category);
      return drawFromDeck("pouch:" + category, pool);
    }

    function burstPouch(btn) {
      var sparks = btn.querySelector(".pouch-sparks");
      if (!sparks) return;
      sparks.innerHTML = "";
      if (reduce) return;
      for (var i = 0; i < 14; i++) {
        var s = document.createElement("span");
        s.className = "pouch-spark";
        var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
        var dist = 26 + Math.random() * 40;
        s.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
        s.style.setProperty("--dy", (Math.sin(angle) * dist).toFixed(1) + "px");
        s.style.animationDelay = (Math.random() * 0.14).toFixed(3) + "s";
        s.style.background = ["#fff8dc", "#fde68a", "#e9d5ff", "#f9a8d4"][i % 4];
        sparks.appendChild(s);
      }
    }

    function revealPouch(btn, category) {
      var msg = pickPouchMessage(category);
      if (!msg) return;
      state.pouchSelected = { category: category, id: msg.id, msg: msg };
      row.querySelectorAll(".pouch-btn").forEach(function (el) {
        if (el !== btn) el.classList.remove("is-drawing");
      });
      card.hidden = false;
      card.classList.remove("is-open", "is-unveiling", "is-love", "is-prosperity", "is-daily");
      void card.offsetWidth;

      btn.classList.remove("is-drawing");
      void btn.offsetWidth;
      burstPouch(btn);
      btn.classList.add("is-drawing");

      stoneEl.textContent = msg.stone || "";
      textEl.textContent = msg.text || "";
      againEl.textContent = t.pouch_again || "";
      card.classList.add("is-unveiling", "is-open", "is-" + category);
    }

    D.POUCH_KEYS.forEach(function (key) {
      var label = t.pouches[key];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pouch-btn pouch-" + key;
      btn.setAttribute("data-pouch", key);
      btn.setAttribute("aria-label", label);
      btn.innerHTML =
        '<span class="pouch-art">' +
        '<span class="pouch-aura" aria-hidden="true"></span>' +
        '<span class="pouch-float">' +
        D.POUCH_SVGS[key] +
        '<span class="pouch-light" aria-hidden="true">' +
        '<span class="light-glow"></span>' +
        '<span class="light-beam"></span>' +
        '<span class="pouch-sparks"></span>' +
        "</span></span>" +
        '<span class="pouch-ground-shadow" aria-hidden="true"></span>' +
        "</span>" +
        '<span class="pouch-name">' + escapeHtml(label) + "</span>";
      btn.addEventListener("click", function () {
        revealPouch(btn, key);
      });
      row.appendChild(btn);
    });

    wrap.appendChild(row);
    wrap.appendChild(card);

    // Restore already-drawn message if user switched language
    if (state.pouchSelected) {
      card.hidden = false;
      stoneEl.textContent = state.pouchSelected.msg.stone || "";
      textEl.textContent = state.pouchSelected.msg.text || "";
      againEl.textContent = t.pouch_again || "";
      card.classList.add("is-open", "is-unveiling", "is-" + state.pouchSelected.category);
    }

    root.appendChild(wrap);
  }

  /* ==================== LITHOMANCY VIEW ==================== */
  function lithoGemSvg(colors, uid, shapeIdx) {
    return (
      '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="g' + uid + '" cx="35%" cy="30%" r="75%">' +
      '<stop offset="0" stop-color="' + colors[0] + '"/>' +
      '<stop offset=".55" stop-color="' + colors[1] + '"/>' +
      '<stop offset="1" stop-color="' + colors[2] + '"/></radialGradient></defs>' +
      '<ellipse cx="32" cy="60" rx="17" ry="2.6" fill="rgba(0,0,0,.4)"/>' +
      '<path d="' + LITHO_SHAPES[shapeIdx % LITHO_SHAPES.length] + '" fill="url(#g' + uid + ')" ' +
      'stroke="rgba(255,255,255,.35)" stroke-width="1"/>' +
      '<path d="M21 22 C25 17 33 16 38 18" stroke="rgba(255,255,255,.55)" stroke-width="2.2" ' +
      'fill="none" stroke-linecap="round"/></svg>'
    );
  }

  function renderLithomancy(root, t) {
    root.appendChild(buildTopBarEl(t));

    var titleWrap = document.createElement("div");
    titleWrap.innerHTML = iconHeading("crystal", t.litho_title, "veil-title", "h1");
    root.appendChild(titleWrap.firstElementChild);

    var article = document.createElement("article");
    article.className = "veil-litho";
    t.litho_paragraphs.forEach(function (para) {
      var p = document.createElement("p");
      p.textContent = para;
      article.appendChild(p);
    });
    var closeP = document.createElement("p");
    closeP.className = "litho-close";
    var em = document.createElement("em");
    em.textContent = t.litho_closing;
    closeP.appendChild(em);
    article.appendChild(closeP);
    root.appendChild(article);

    var secWrap = document.createElement("div");
    secWrap.innerHTML = iconHeading("compass", t.litho_reading_title);
    root.appendChild(secWrap.firstElementChild);

    var ui = D.LITHOMANCY_UI[state.language] || D.LITHOMANCY_UI.pt;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Prefetch approved static lithomancy bank in background
    loadLithoBank(state.language);

    var ltWrap = document.createElement("section");
    ltWrap.className = "lt-wrap";

    var label = document.createElement("p");
    label.className = "lt-label";
    label.textContent = ui.theme_label;
    ltWrap.appendChild(label);

    var themesEl = document.createElement("div");
    themesEl.className = "lt-themes";
    themesEl.setAttribute("role", "group");
    ltWrap.appendChild(themesEl);

    var castBtn = document.createElement("button");
    castBtn.type = "button";
    castBtn.className = "lt-cast";
    castBtn.textContent = state.lithoCast ? ui.recast : ui.cast;
    ltWrap.appendChild(castBtn);

    var stage = document.createElement("div");
    stage.className = "lt-stage";
    stage.setAttribute("aria-live", "polite");
    ltWrap.appendChild(stage);

    var closing = document.createElement("p");
    closing.className = "lt-closing";
    closing.hidden = true;
    ltWrap.appendChild(closing);

    var note = document.createElement("p");
    note.className = "lt-note";
    note.textContent = ui.note;
    ltWrap.appendChild(note);

    var sparkTimers = [];
    addCleanup(function () {
      sparkTimers.forEach(function (id) { clearTimeout(id); });
      sparkTimers = [];
    });

    function getPosPool(stone, theme, posIdx) {
      var themeObj = stone.themes && stone.themes[theme];
      if (!themeObj) return [];
      var posList = themeObj.positions && themeObj.positions[String(posIdx)];
      if (Array.isArray(posList) && posList.length) return posList;
      return themeObj.base ? [themeObj.base] : [];
    }

    function pickStones(stones) {
      var store = loadDeckStore();
      var recent = Array.isArray(store.recentLitho) ? store.recentLitho : [];
      var recentSet = new Set(recent);
      var lastKeys = recent.length ? recent[recent.length - 1].split(",") : [];
      var idx = stones.map(function (_, i) { return i; });
      var chosen = [];
      for (var tries = 0; tries < 16; tries++) {
        var pool = idx.slice();
        chosen = [];
        for (var n = 0; n < D.LITHO_STONE_COUNT; n++) {
          chosen.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        }
        var sig = chosen.map(function (si) { return stones[si].key; }).join(",");
        var sameSlot = chosen.some(function (si, pos) { return lastKeys[pos] === stones[si].key; });
        if (!recentSet.has(sig) && (!sameSlot || tries >= 8)) break;
      }
      var chosenSig = chosen.map(function (si) { return stones[si].key; }).join(",");
      recent.push(chosenSig);
      if (recent.length > 3) recent = recent.slice(-3);
      store.recentLitho = recent;
      saveDeckStore(store);
      return chosen;
    }

    function lithoSparks(art) {
      if (reduce) return;
      for (var i = 0; i < 8; i++) {
        var s = document.createElement("span");
        s.className = "lt-spark";
        var a = Math.random() * Math.PI * 2;
        var d = 22 + Math.random() * 22;
        s.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "px");
        s.style.setProperty("--dy", (Math.sin(a) * d).toFixed(1) + "px");
        s.style.background = ["#fff8dc", "#fde68a", "#e9d5ff", "#f9a8d4"][i % 4];
        s.style.animationDelay = (Math.random() * 0.12).toFixed(3) + "s";
        art.appendChild(s);
      }
    }

    function dominantTone(tones) {
      var counts = {};
      var best = tones[0] || "serena";
      var bestN = 0;
      tones.forEach(function (tn) {
        if (!tn) return;
        counts[tn] = (counts[tn] || 0) + 1;
        if (counts[tn] > bestN) {
          bestN = counts[tn];
          best = tn;
        }
      });
      return best;
    }

    function renderCast(castRecord, animate) {
      var lithoData = getLithoData(state.language);
      var stoneMap = new Map();
      lithoData.stones.forEach(function (s, idx) { stoneMap.set(s.key, { stone: s, idx: idx }); });

      stage.innerHTML = "";
      closing.hidden = true;
      closing.style.animation = "none";
      var positions = ui.positions[castRecord.theme];
      var stamp = Date.now();

      castRecord.picks.forEach(function (pick, i) {
        var entry = stoneMap.get(pick.stoneKey);
        if (!entry) return;
        var st = entry.stone;
        var posPool = getPosPool(st, castRecord.theme, i);
        var chosenInterp =
          posPool.find(function (p) { return p.id === pick.interpId; }) ||
          (st.themes[castRecord.theme] && st.themes[castRecord.theme].base) ||
          posPool[0];

        var card = document.createElement("div");
        card.className = "lt-stone";
        if (animate) {
          card.style.animationDelay = (i * 0.28) + "s";
        } else {
          card.style.animation = "none";
          card.style.opacity = "1";
        }
        var art = document.createElement("div");
        art.className = "lt-art";
        art.innerHTML = lithoGemSvg(st.colors, i + "-" + stamp, entry.idx + i);

        var body = document.createElement("div");
        var pos = document.createElement("p");
        pos.className = "lt-pos";
        pos.textContent = (i + 1) + " · " + positions[i];
        var nm = document.createElement("p");
        nm.className = "lt-name";
        nm.textContent = st.name;
        var mn = document.createElement("p");
        mn.className = "lt-meaning";
        var lb = document.createElement("b");
        lb.textContent = ui.meaning_label + ": ";
        mn.appendChild(lb);
        mn.appendChild(document.createTextNode(st.meaning));
        var ln = document.createElement("p");
        ln.className = "lt-line";
        ln.textContent = chosenInterp ? chosenInterp.text : "";
        body.appendChild(pos);
        body.appendChild(nm);
        body.appendChild(mn);
        body.appendChild(ln);

        card.appendChild(art);
        card.appendChild(body);
        stage.appendChild(card);
        if (animate) {
          var tid = setTimeout(function () { lithoSparks(art); }, i * 280 + 120);
          sparkTimers.push(tid);
        }
      });

      var closingsPool = (lithoData.closings && lithoData.closings[castRecord.theme]) || [];
      var chosenClosing =
        closingsPool.find(function (c) { return c.id === castRecord.closingId; }) || closingsPool[0];
      closing.textContent = chosenClosing ? chosenClosing.text : "";
      void closing.offsetWidth;
      closing.style.animation = animate ? "" : "none";
      if (!animate) closing.style.opacity = "1";
      closing.hidden = false;
      castBtn.textContent = ui.recast;
    }

    function doCast() {
      state.lithoCast = true;
      var lithoData = getLithoData(state.language);
      var stones = lithoData.stones;
      var pickedIndices = pickStones(stones);
      var tones = [];
      var picks = pickedIndices.map(function (si, posIdx) {
        var st = stones[si];
        var posPool = getPosPool(st, state.lithoTheme, posIdx);
        var interp = drawFromDeck(
          "litho:interp:" + st.key + ":" + state.lithoTheme + ":" + posIdx,
          posPool
        );
        if (interp && interp.tone) tones.push(interp.tone);
        return {
          stoneKey: st.key,
          interpId: interp ? interp.id : null,
        };
      });
      var domTone = dominantTone(tones);
      var closingsPool = (lithoData.closings && lithoData.closings[state.lithoTheme]) || [];
      var chosenClosing = drawFromDeck(
        "litho:close:" + state.lithoTheme,
        closingsPool,
        function (c) { return c.tone === domTone; }
      );
      state.lithoLastCast = {
        theme: state.lithoTheme,
        picks: picks,
        closingId: chosenClosing ? chosenClosing.id : null,
      };
      renderCast(state.lithoLastCast, true);
    }

    D.LITHO_THEME_KEYS.forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lt-theme";
      b.setAttribute("data-theme", k);
      b.textContent = ui.themes[k];
      b.setAttribute("aria-pressed", k === state.lithoTheme ? "true" : "false");
      b.addEventListener("click", function () {
        state.lithoTheme = k;
        themesEl.querySelectorAll(".lt-theme").forEach(function (el) {
          el.setAttribute("aria-pressed", el.getAttribute("data-theme") === k ? "true" : "false");
        });
        if (state.lithoCast) doCast();
      });
      themesEl.appendChild(b);
    });

    castBtn.addEventListener("click", doCast);

    // If user switched language after casting, keep the same stones & interpretations translated
    if (state.lithoCast && state.lithoLastCast) {
      renderCast(state.lithoLastCast, false);
    }

    root.appendChild(ltWrap);
  }

  /* ==================== VEIL CONSULTATION VIEW ==================== */
  function buildCrystalShowcaseEl(crystalKey, t, seq) {
    var safeKey = D.CRYSTAL_KEYS.indexOf(crystalKey) >= 0 ? crystalKey : D.CRYSTAL_KEYS[0];
    var c1 = D.CRYSTAL_AURA[safeKey][0];
    var essence = (D.CRYSTAL_ESSENCES[state.language] || D.CRYSTAL_ESSENCES.pt)[safeKey];
    var crystalName = t.crystals[safeKey];
    var hint = t.crystal_tap_hint;
    var svg = D.CRYSTAL_SHOWCASE_SVGS[safeKey];
    var cardStars = starSpansHtml(D.SHOWCASE_STARS, "vs-card", "sh");
    var stageStars = starSpansHtml(D.STAGE_STARS, "vs-card", "st");
    var palette = D.CRYSTAL_GLITTER_PALETTES[safeKey];

    var sparksHtml = palette
      .map(function (color, i) {
        var angle = ((205 + 24 * i) * Math.PI) / 180;
        var dx = Math.round(87 * Math.cos(angle));
        var dy = Math.round(93 * Math.sin(angle));
        var lag = (i % 3) * 55;
        return '<i style="--dx:' + dx + "px;--dy:" + dy + "px;--tint:" + color + ";--lag:" + lag + 'ms"></i>';
      })
      .join("");

    var safeSeq = Math.max(0, seq | 0);
    var firstOpen = safeSeq % 2 === 1;

    var wrap = document.createElement("div");
    wrap.className = "veil-showcase vc-tone-" + safeKey + " vc-seq-" + safeSeq;
    wrap.style.setProperty("--c1", c1);
    wrap.innerHTML =
      '<div class="veil-showcase-stars">' + cardStars + "</div>" +
      '<button type="button" class="veil-stage veil-resonator' + (firstOpen ? " spray-bank-open" : "") + '" ' +
      'aria-label="' + escapeHtml(crystalName + ". " + hint) + '">' +
      '<span class="veil-halo"></span><span class="veil-halo two"></span>' +
      '<span class="veil-stage-stars">' + stageStars + "</span>" +
      svg +
      '<span class="veil-spray spray-open" aria-hidden="true">' + sparksHtml + "</span>" +
      '<span class="veil-spray spray-closed" aria-hidden="true">' + sparksHtml + "</span>" +
      "</button>" +
      '<div class="veil-showcase-name">' + escapeHtml(crystalName) + "</div>" +
      '<div class="veil-showcase-essence">' + escapeHtml(essence) + "</div>" +
      '<div class="veil-showcase-hint">&#10023; ' + escapeHtml(hint) + "</div>" +
      '<canvas class="veil-crystal-canvas" aria-hidden="true"></canvas>';
    return wrap;
  }

  function initCrystalResonate(card, triggerArrival) {
    var canvas = card.querySelector("canvas.veil-crystal-canvas");
    if (!canvas) return function () {};
    var ctx = canvas.getContext("2d");
    if (!ctx) return function () {};

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return function () {};

    var alive = true;
    var rafId = 0;
    var resTimer = null;
    var arrivalTimer = null;
    var cssW = 0;
    var cssH = 0;
    var lastT = 0;
    var bursts = [];
    var ripples = [];
    var running = false;
    var handled = false;
    var arrivalFired = false;
    var keepAliveUntil = 0;

    function palette() {
      var tone = "amethyst";
      var classes = card.className.split(/\s+/);
      for (var i = 0; i < classes.length; i++) {
        if (classes[i].indexOf("vc-tone-") === 0) {
          tone = classes[i].slice(8);
          break;
        }
      }
      return D.CRYSTAL_GLITTER_PALETTES[tone] || D.CRYSTAL_GLITTER_PALETTES.amethyst;
    }

    function pickColor() {
      var p = palette();
      return p[(Math.random() * p.length) | 0];
    }

    function resize() {
      var crect = canvas.getBoundingClientRect();
      var cardRect = card.getBoundingClientRect();
      var rw = crect.width;
      var rh = crect.height;
      if (rw < 8 || rh < 8) {
        rw = cardRect.width;
        rh = cardRect.height;
        if (rw >= 8 && rh >= 8) {
          canvas.style.width = rw + "px";
          canvas.style.height = rh + "px";
        }
      }
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(Math.max(0, rw) * dpr));
      var h = Math.max(1, Math.round(Math.max(0, rh) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cssW = rw;
      cssH = rh;
      return cssW >= 8 && cssH >= 8;
    }

    function whenSized(fn) {
      var tries = 0;
      function tick() {
        if (!alive || !document.contains(canvas)) return;
        if (resize()) {
          fn();
          return;
        }
        tries += 1;
        if (tries < 60) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function pulse() {
      var stage = card.querySelector(".veil-stage");
      if (stage && stage.classList) stage.classList.toggle("spray-bank-open");
      card.classList.remove("is-resonating");
      void card.offsetWidth;
      card.classList.add("is-resonating");
      if (resTimer) clearTimeout(resTimer);
      resTimer = setTimeout(function () {
        card.classList.remove("is-resonating");
      }, 1800);
    }

    function spawnBurst(x, y, count, spread) {
      for (var i = 0; i < count; i++) {
        var ang = -Math.PI / 2 + (Math.random() - 0.5) * spread;
        var spd = 30 + Math.random() * 110;
        var kind = Math.random();
        bursts.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 18,
          vx: Math.cos(ang) * spd * 0.58 + (Math.random() - 0.5) * 26,
          vy: Math.sin(ang) * spd - 24,
          size: kind > 0.5 ? 3.2 + Math.random() * 2.8 : 2 + Math.random() * 2.4,
          color: pickColor(),
          spark: kind > 0.36,
          life: 0,
          max: 1.4 + Math.random() * 0.8,
          spin: (Math.random() - 0.5) * 3.2,
          rot: Math.random() * Math.PI,
          bright: 0.95 + Math.random() * 0.05,
        });
      }
      var pal = palette();
      ripples.push({
        x: x, y: y, r: 10, max: 84 + Math.random() * 22,
        life: 0, maxLife: 1.2, color: pal[1] || "#ffffff", width: 2.8,
      });
      ripples.push({
        x: x, y: y, r: 18, max: 118 + Math.random() * 28,
        life: 0, maxLife: 1.65, color: pal[3] || pal[0] || "#67e8f9", width: 2.1,
      });
      pulse();
      ensureLoop();
    }

    function stageCenter() {
      var stage = card.querySelector(".veil-stage");
      var crect = canvas.getBoundingClientRect();
      if (crect.width < 8 || crect.height < 8) crect = card.getBoundingClientRect();
      if (stage) {
        var r = stage.getBoundingClientRect();
        return { x: r.left - crect.left + r.width / 2, y: r.top - crect.top + r.height / 2 };
      }
      return { x: cssW / 2, y: cssH * 0.42 };
    }

    function arrivalBurst() {
      if (arrivalFired || !alive) return;
      arrivalFired = true;
      resize();
      var c = stageCenter();
      spawnBurst(c.x, c.y, 42 + ((Math.random() * 7) | 0), 2.45);
    }

    function starPath(size) {
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var ang = (i * Math.PI) / 4 - Math.PI / 2;
        var rad = i % 2 === 0 ? size : size * 0.32;
        var px = Math.cos(ang) * rad;
        var py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawSpark(x, y, size, color, alpha, rot) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot || 0);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 3.6;
      starPath(size);
      ctx.fill();
      ctx.shadowBlur = size * 1.3;
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = Math.min(1, alpha * 0.95);
      starPath(size * 0.46);
      ctx.fill();
      ctx.restore();
    }

    function drawOrb(x, y, size, color, alpha) {
      if (alpha <= 0) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 4.2;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = size * 1.4;
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = Math.min(1, alpha * 0.9);
      ctx.beginPath();
      ctx.arc(x, y, Math.max(0.6, size * 0.42), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function ensureLoop() {
      if (running || !alive) return;
      running = true;
      lastT = 0;
      rafId = requestAnimationFrame(frame);
    }

    function frame(ts) {
      if (!alive || !document.contains(canvas)) {
        running = false;
        return;
      }
      resize();
      var t = ts / 1000;
      var dt = lastT ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;
      ctx.clearRect(0, 0, cssW, cssH);

      for (var j = bursts.length - 1; j >= 0; j--) {
        var b = bursts[j];
        b.life += dt;
        if (b.life >= b.max || b.y < -48) {
          bursts.splice(j, 1);
          continue;
        }
        b.vy -= 24 * dt;
        b.vx *= 0.99;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.spin * dt;
        var k = b.life / b.max;
        var alpha = k < 0.03 ? 0.8 + 0.2 * (k / 0.03) : k > 0.72 ? 1 - (k - 0.72) / 0.28 : 1;
        alpha = Math.max(0, alpha) * (b.bright || 1);
        if (b.spark) drawSpark(b.x, b.y, b.size, b.color, alpha, b.rot);
        else drawOrb(b.x, b.y, b.size, b.color, alpha);
      }

      for (var r = ripples.length - 1; r >= 0; r--) {
        var rp = ripples[r];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(r, 1);
          continue;
        }
        var k2 = rp.life / rp.maxLife;
        var rad = rp.r + (rp.max - rp.r) * k2;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = (1 - k2) * 0.95;
        ctx.strokeStyle = rp.color || "#67e8f9";
        ctx.shadowColor = rp.color || "#ffffff";
        ctx.shadowBlur = 22;
        ctx.lineWidth = rp.width || 2.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      var hold = (typeof performance !== "undefined" ? performance.now() : Date.now()) < keepAliveUntil;
      if (bursts.length === 0 && ripples.length === 0 && !hold) {
        ctx.clearRect(0, 0, cssW, cssH);
        running = false;
        return;
      }
      rafId = requestAnimationFrame(frame);
    }

    function eventPoint(e) {
      var src = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]) || e;
      return { cx: src.clientX, cy: src.clientY };
    }

    function pointOnCanvas(cx, cy) {
      var rect = canvas.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) rect = card.getBoundingClientRect();
      return { x: cx - rect.left, y: cy - rect.top };
    }

    function resonate(e) {
      var src = eventPoint(e);
      function fire() {
        if (!resize()) return false;
        var pt = pointOnCanvas(src.cx, src.cy);
        if (pt.x < -8 || pt.y < -8 || pt.x > cssW + 8 || pt.y > cssH + 8) {
          pt = stageCenter();
        }
        spawnBurst(pt.x, pt.y, 38 + ((Math.random() * 9) | 0), 2.2);
        return true;
      }
      if (!fire()) whenSized(fire);
    }

    function markResonate(e) {
      handled = true;
      resonate(e);
      setTimeout(function () { handled = false; }, 320);
    }
    function maybeResonate(e) {
      if (handled) return;
      markResonate(e);
    }

    card.addEventListener("pointerdown", markResonate, { passive: true });
    card.addEventListener("touchstart", maybeResonate, { passive: true });
    card.addEventListener("click", maybeResonate, { passive: true });

    var ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(function () { resize(); });
      ro.observe(card);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }

    resize();
    if (triggerArrival) {
      keepAliveUntil = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 2500;
      ensureLoop();
      whenSized(function () {
        arrivalTimer = setTimeout(arrivalBurst, 120);
      });
    }

    return function cleanup() {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (resTimer) clearTimeout(resTimer);
      if (arrivalTimer) clearTimeout(arrivalTimer);
      card.removeEventListener("pointerdown", markResonate);
      card.removeEventListener("touchstart", maybeResonate);
      card.removeEventListener("click", maybeResonate);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
    };
  }

  function renderCrisisContent(container, t) {
    var box = document.createElement("div");
    box.className = "veil-alert veil-alert-crisis";
    box.setAttribute("role", "alert");

    var h2 = document.createElement("h2");
    h2.textContent = t.crisis_title;
    box.appendChild(h2);

    var parts = t.crisis_body.split("\n\n");
    var lead = document.createElement("p");
    lead.textContent = parts[0] || "";
    box.appendChild(lead);

    if (parts[1]) {
      var ul = document.createElement("ul");
      parts[1].split("\n").forEach(function (line) {
        var clean = line.replace(/^\s*-\s*/, "").trim();
        if (!clean) return;
        var li = document.createElement("li");
        appendSafeInlineMarkdown(li, clean);
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
    container.appendChild(box);
  }

  // Safely parses only **bold**, `code`, and [label](https://...) from trusted static translations.
  function appendSafeInlineMarkdown(parent, text) {
    var tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)]+\))/g;
    var last = 0;
    var m;
    while ((m = tokenRe.exec(text)) !== null) {
      if (m.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      }
      var tok = m[0];
      if (tok.slice(0, 2) === "**") {
        var strong = document.createElement("strong");
        strong.textContent = tok.slice(2, -2);
        parent.appendChild(strong);
      } else if (tok.charAt(0) === "`") {
        var code = document.createElement("code");
        code.textContent = tok.slice(1, -1);
        parent.appendChild(code);
      } else {
        var linkMatch = /^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/.exec(tok);
        if (linkMatch) {
          var a = document.createElement("a");
          a.href = linkMatch[2];
          a.textContent = linkMatch[1];
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          parent.appendChild(a);
        }
      }
      last = m.index + tok.length;
    }
    if (last < text.length) {
      parent.appendChild(document.createTextNode(text.slice(last)));
    }
  }

  function getReadingExportData(t) {
    var meta = state.lastReadingMeta || {};
    var readingLang = meta.lang === "en" ? "en" : (meta.lang === "pt" ? "pt" : state.language);
    var docT = D.TRANSLATIONS[readingLang] || t;
    var crystalKey = meta.crystalKey || state.crystalKey;
    var categoryKey = meta.categoryKey || state.categoryKey;
    var crystalLabel = (docT.crystals && docT.crystals[crystalKey]) || "";
    var categoryLabel = visibleLabel((docT.categories && docT.categories[categoryKey]) || "");
    var createdAt = meta.createdAt instanceof Date ? meta.createdAt : new Date();
    var dateStr = window.ORACLE_PDF
      ? window.ORACLE_PDF.formatReadingDate(createdAt, readingLang)
      : createdAt.toISOString().slice(0, 10);

    return {
      lang: readingLang,
      crystalKey: crystalKey,
      crystalLabel: crystalLabel,
      categoryLabel: categoryLabel,
      userName: typeof meta.userName === "string" ? meta.userName : state.userName.trim(),
      createdAt: createdAt,
      dateStr: dateStr,
      reading: state.lastReading || "",
      thanksText: docT.reading_pdf_thanks,
      forPrefix: docT.reading_pdf_for,
      pageLabelTpl: docT.reading_pdf_page,
      emailSubject: docT.reading_email_subject + (crystalLabel ? " — " + crystalLabel : ""),
      brandTitle: readingLang === "en" ? "THE ORACLE OF THE VEIL" : "ORÁCULO DO VÉU",
    };
  }

  function buildReadingPlainText(exp) {
    var metaLine = [];
    if (exp.crystalLabel) metaLine.push("✦ " + exp.crystalLabel);
    if (exp.categoryLabel) metaLine.push(exp.categoryLabel);
    if (exp.userName) metaLine.push(exp.forPrefix + " " + exp.userName);

    var lines = [
      "☽ ✧ ☾  " + exp.brandTitle,
      exp.dateStr,
      metaLine.join(" · "),
      "",
      exp.reading,
      "",
      "─── ✦ ───",
      exp.thanksText,
      "https://oraculodoveu.com",
    ];
    return lines.join("\n");
  }

  function triggerBlobDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      try { URL.revokeObjectURL(url); } catch (_err) {}
    }, 15000);
  }

  function openMailtoReading(exp) {
    var body = buildReadingPlainText(exp);
    if (body.length > 1800) {
      var trimmed = exp.reading.slice(0, 1300).trim() + "...";
      body = buildReadingPlainText(Object.assign({}, exp, { reading: trimmed }));
    }
    var mailtoUrl =
      "mailto:?subject=" + encodeURIComponent(exp.emailSubject) +
      "&body=" + encodeURIComponent(body);
    window.location.href = mailtoUrl;
  }

  function buildReadingActionsEl(t) {
    var wrap = document.createElement("div");
    wrap.className = "reading-export-wrap";

    var bar = document.createElement("div");
    bar.className = "reading-actions";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", t.reading_actions_label);

    var tipEl = document.createElement("p");
    tipEl.className = "reading-pdf-tip";
    tipEl.setAttribute("role", "status");
    tipEl.textContent = t.reading_pdf_tip || "";
    tipEl.hidden = !state.pdfTipVisible;

    // 1. Download Mystical PDF
    var pdfBtn = document.createElement("button");
    pdfBtn.type = "button";
    pdfBtn.className = "reading-action-btn reading-action-pdf";
    pdfBtn.textContent = t.reading_pdf_btn;
    attachTapFeedback(pdfBtn);

    var pdfTimer = null;
    pdfBtn.addEventListener("click", function () {
      if (!window.ORACLE_PDF || pdfBtn.disabled) return;
      var curT = getT();
      pdfBtn.disabled = true;
      pdfBtn.textContent = curT.reading_pdf_busy;
      var exp = getReadingExportData(curT);
      window.ORACLE_PDF.buildReadingPdf(exp)
        .then(function (result) {
          triggerBlobDownload(result.blob, result.filename);
          state.pdfTipVisible = true;
          tipEl.textContent = getT().reading_pdf_tip || "";
          tipEl.hidden = false;
          pdfBtn.textContent = getT().reading_pdf_done;
          pdfBtn.classList.add("is-done");
          if (pdfTimer) clearTimeout(pdfTimer);
          pdfTimer = setTimeout(function () {
            pdfBtn.textContent = getT().reading_pdf_btn;
            pdfBtn.classList.remove("is-done");
          }, 2600);
        })
        .catch(function () {
          pdfBtn.textContent = getT().reading_pdf_btn;
        })
        .finally(function () {
          pdfBtn.disabled = false;
        });
    });

    // 2. Email / Native Share (attaches PDF on mobile/Safari when supported, mailto on desktop)
    var shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "reading-action-btn";
    shareBtn.textContent = t.reading_share_btn;
    attachTapFeedback(shareBtn);

    shareBtn.addEventListener("click", function () {
      if (shareBtn.disabled) return;
      var curT = getT();
      var exp = getReadingExportData(curT);
      var canFileShare =
        window.ORACLE_PDF &&
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        typeof File === "function";

      if (!canFileShare) {
        openMailtoReading(exp);
        return;
      }

      shareBtn.disabled = true;
      window.ORACLE_PDF.buildReadingPdf(exp)
        .then(function (result) {
          var pdfFile = new File([result.blob], result.filename, { type: "application/pdf" });
          if (navigator.canShare({ files: [pdfFile] })) {
            return navigator.share({
              title: exp.emailSubject,
              text: exp.thanksText,
              files: [pdfFile],
            });
          }
          openMailtoReading(exp);
        })
        .catch(function (err) {
          if (err && err.name === "AbortError") return;
          openMailtoReading(exp);
        })
        .finally(function () {
          shareBtn.disabled = false;
        });
    });

    // 3. Copy formatted reading
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "reading-action-btn";
    copyBtn.textContent = t.reading_copy_btn;
    attachTapFeedback(copyBtn);

    var copyTimer = null;
    copyBtn.addEventListener("click", function () {
      var exp = getReadingExportData(getT());
      copyTextToClipboard(buildReadingPlainText(exp)).then(function (ok) {
        if (!ok) return;
        copyBtn.textContent = getT().reading_copied_btn;
        copyBtn.classList.add("is-done");
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.textContent = getT().reading_copy_btn;
          copyBtn.classList.remove("is-done");
        }, 2600);
      });
    });

    addCleanup(function () {
      if (pdfTimer) clearTimeout(pdfTimer);
      if (copyTimer) clearTimeout(copyTimer);
    });

    if (window.ORACLE_PDF) {
      bar.appendChild(pdfBtn);
    }
    bar.appendChild(shareBtn);
    bar.appendChild(copyBtn);
    wrap.appendChild(bar);
    wrap.appendChild(tipEl);
    return wrap;
  }

  function renderVeilOutput(outputEl, t) {
    outputEl.innerHTML = "";
    if (state.isLoading) {
      var sp = document.createElement("div");
      sp.className = "veil-spinner";
      sp.setAttribute("role", "status");
      sp.innerHTML = '<span class="veil-spinner-ring" aria-hidden="true"></span>';
      var txt = document.createElement("span");
      txt.textContent = t.spinner;
      sp.appendChild(txt);
      outputEl.appendChild(sp);
      return;
    }

    if (state.statusMessage) {
      var alert = document.createElement("div");
      alert.className = "veil-alert " + (state.statusMessage.kind === "error" ? "veil-alert-error" : "veil-alert-warning");
      alert.setAttribute("role", "alert");
      alert.style.whiteSpace = "pre-line";
      var rawMsg = t[state.statusMessage.key] || "";
      if (state.statusMessage.params && typeof state.statusMessage.params.seconds !== "undefined") {
        rawMsg = rawMsg.replace("{seconds}", String(state.statusMessage.params.seconds));
      }
      alert.textContent = rawMsg;
      outputEl.appendChild(alert);
    }

    if (state.crisisAlert) {
      renderCrisisContent(outputEl, t);
    } else if (state.lastReading) {
      var okWrap = document.createElement("div");
      okWrap.innerHTML = iconHeading("star", t.success, "veil-success");
      outputEl.appendChild(okWrap.firstElementChild);

      var readingBox = document.createElement("div");
      readingBox.className = "oracle-reading";
      readingBox.textContent = state.lastReading;
      outputEl.appendChild(readingBox);

      outputEl.appendChild(buildReadingActionsEl(t));

      var hr = document.createElement("hr");
      hr.className = "veil-divider";
      outputEl.appendChild(hr);

      var footer = document.createElement("footer");
      footer.className = "veil-footer";
      footer.innerHTML =
        mysticIcon("moon", 24) +
        "<div><strong>" + escapeHtml(t.footer_title) + "</strong><br>" +
        escapeHtml(t.footer_body) + "</div>";
      outputEl.appendChild(footer);
    }
  }

  function renderVeil(root, t) {
    root.appendChild(buildTopBarEl(t));

    var titleWrap = document.createElement("div");
    titleWrap.innerHTML = iconHeading("star", t.title, "veil-title", "h1");
    root.appendChild(titleWrap.firstElementChild);

    var intro = document.createElement("div");
    intro.className = "veil-intro";
    intro.innerHTML =
      mysticIcon("lotus", 26) +
      "<div><strong>" + escapeHtml(t.intro_title) + "</strong><br>" +
      escapeHtml(t.intro_body) + "</div>";
    root.appendChild(intro);

    // 1. Style selector
    var styleHead = document.createElement("div");
    styleHead.innerHTML = iconHeading("moon", visibleLabel(t.style_label));
    root.appendChild(styleHead.firstElementChild);

    var styleWrap = document.createElement("div");
    styleWrap.className = "veil-select-wrap";
    var styleSel = document.createElement("select");
    styleSel.className = "veil-select";
    styleSel.setAttribute("aria-label", visibleLabel(t.style_label));
    D.STYLE_KEYS.forEach(function (k) {
      var opt = document.createElement("option");
      opt.value = k;
      opt.textContent = t.styles[k];
      opt.selected = k === state.styleKey;
      styleSel.appendChild(opt);
    });
    styleSel.addEventListener("change", function () {
      state.styleKey = styleSel.value;
    });
    styleWrap.appendChild(styleSel);
    root.appendChild(styleWrap);

    // 2. Crystal picker (showcase + 7-card grid)
    var crystalHead = document.createElement("div");
    crystalHead.innerHTML = iconHeading("crystal", t.crystal_label);
    root.appendChild(crystalHead.firstElementChild);

    var showcaseSlot = document.createElement("div");
    root.appendChild(showcaseSlot);

    var showcaseCleanup = null;
    function mountShowcase(triggerArrival) {
      if (showcaseCleanup) {
        try { showcaseCleanup(); } catch (_err) {}
        showcaseCleanup = null;
      }
      showcaseSlot.innerHTML = "";
      var sc = buildCrystalShowcaseEl(state.crystalKey, t, state.crystalSelectSeq);
      showcaseSlot.appendChild(sc);
      showcaseCleanup = initCrystalResonate(sc, triggerArrival);
    }
    addCleanup(function () {
      if (showcaseCleanup) {
        try { showcaseCleanup(); } catch (_err) {}
        showcaseCleanup = null;
      }
    });
    mountShowcase(false);

    var grid = document.createElement("div");
    grid.className = "crystal-grid";
    grid.setAttribute("role", "radiogroup");
    grid.setAttribute("aria-label", t.crystal_label);

    function renderCrystalGrid() {
      grid.innerHTML = "";
      D.CRYSTAL_KEYS.forEach(function (key) {
        var isActive = key === state.crystalKey;
        var card = document.createElement("div");
        card.className = "crystal-card" + (isActive ? " is-active" : "");

        var art = document.createElement("div");
        art.className = "crystal-card-art";
        art.innerHTML = D.CRYSTAL_GRID_SVGS[key][isActive ? "on" : "off"];

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "crystal-card-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", isActive ? "true" : "false");
        btn.textContent = isActive ? "✦ " + t.crystals[key] : t.crystals[key];
        attachTapFeedback(btn);

        function choose() {
          if (state.crystalKey !== key) {
            state.crystalKey = key;
          }
          state.crystalSelectSeq += 1;
          mountShowcase(true);
          renderCrystalGrid();
        }
        card.addEventListener("click", choose);
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          choose();
        });

        card.appendChild(art);
        card.appendChild(btn);
        grid.appendChild(card);
      });
    }
    renderCrystalGrid();
    root.appendChild(grid);

    // 3. Area selector
    var catHead = document.createElement("div");
    catHead.innerHTML = iconHeading("compass", visibleLabel(t.category_label));
    root.appendChild(catHead.firstElementChild);

    var catWrap = document.createElement("div");
    catWrap.className = "veil-select-wrap";
    var catSel = document.createElement("select");
    catSel.className = "veil-select";
    catSel.setAttribute("aria-label", visibleLabel(t.category_label));
    D.CATEGORY_KEYS.forEach(function (k) {
      var opt = document.createElement("option");
      opt.value = k;
      opt.textContent = visibleLabel(t.categories[k]);
      opt.selected = k === state.categoryKey;
      catSel.appendChild(opt);
    });
    catWrap.appendChild(catSel);
    root.appendChild(catWrap);

    // 4. Optional name input
    var nameHead = document.createElement("div");
    nameHead.innerHTML = iconHeading("star", visibleLabel(t.name_label));
    root.appendChild(nameHead.firstElementChild);

    var nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "veil-input";
    nameInput.maxLength = D.MAX_NAME_CHARS;
    nameInput.placeholder = t.name_placeholder;
    nameInput.value = state.userName;
    nameInput.setAttribute("aria-label", visibleLabel(t.name_label));
    nameInput.addEventListener("input", function () {
      state.userName = nameInput.value;
    });
    root.appendChild(nameInput);

    // 5. Addressing preference (Neutral / Feminine / Masculine)
    var addrHead = document.createElement("div");
    addrHead.innerHTML = iconHeading("lotus", visibleLabel(t.addressing_label));
    root.appendChild(addrHead.firstElementChild);

    var addrFs = document.createElement("fieldset");
    addrFs.className = "addressing-toggle";
    addrFs.setAttribute("aria-label", visibleLabel(t.addressing_label));
    D.ADDRESSING_KEYS.forEach(function (k) {
      var lbl = document.createElement("label");
      lbl.className = "veil-radio";
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "veil-addressing";
      inp.value = k;
      inp.checked = state.addressingKey === k;
      inp.addEventListener("change", function () {
        if (inp.checked) state.addressingKey = k;
      });
      var sp = document.createElement("span");
      sp.textContent = t.addressings[k];
      lbl.appendChild(inp);
      lbl.appendChild(sp);
      addrFs.appendChild(lbl);
    });
    root.appendChild(addrFs);

    var divider = document.createElement("hr");
    divider.className = "veil-divider";
    root.appendChild(divider);

    // 6. Questions section (updates dynamically when area changes)
    var questionsSection = document.createElement("div");
    root.appendChild(questionsSection);

    function renderQuestions() {
      questionsSection.innerHTML = "";
      var qIcon = D.CATEGORY_ICONS[state.categoryKey] || "star";
      var qHead = document.createElement("div");
      qHead.innerHTML = iconHeading(qIcon, t.questions_heading);
      questionsSection.appendChild(qHead.firstElementChild);

      var questions = t.questions[state.categoryKey];
      questions.forEach(function (question, idx) {
        var qLabel = document.createElement("div");
        qLabel.innerHTML = iconHeading(qIcon, visibleLabel(question), "veil-question", "label", 24);
        var labelEl = qLabel.firstElementChild;
        var fieldId = "veil-answer-" + (idx + 1);
        labelEl.setAttribute("for", fieldId);
        questionsSection.appendChild(labelEl);

        var ta = document.createElement("textarea");
        ta.id = fieldId;
        ta.className = "veil-textarea";
        ta.rows = 3;
        ta.maxLength = D.MAX_ANSWER_CHARS;
        ta.value = state.answers[idx] || "";
        ta.addEventListener("input", function () {
          state.answers[idx] = ta.value;
          counter.textContent = ta.value.length + "/" + D.MAX_ANSWER_CHARS;
        });
        questionsSection.appendChild(ta);

        var counter = document.createElement("div");
        counter.className = "veil-char-count";
        counter.textContent = ta.value.length + "/" + D.MAX_ANSWER_CHARS;
        questionsSection.appendChild(counter);
      });
    }
    renderQuestions();

    catSel.addEventListener("change", function () {
      state.categoryKey = catSel.value;
      renderQuestions();
    });

    // 7. Privacy notice & Option A saved-once 18+ / Terms consent checkbox
    var privacy = document.createElement("p");
    privacy.className = "veil-privacy";
    privacy.textContent = t.privacy_notice;
    root.appendChild(privacy);

    var consentLabel = document.createElement("label");
    consentLabel.className = "veil-consent-check";

    var consentInput = document.createElement("input");
    consentInput.type = "checkbox";
    consentInput.id = "veil-consent-checkbox";
    consentInput.checked = state.consentAccepted;
    consentLabel.appendChild(consentInput);

    var consentText = document.createElement("span");
    consentText.appendChild(document.createTextNode(t.consult_terms_before));
    var termsLink = document.createElement("a");
    termsLink.href = VIEW_HASHES.terms;
    termsLink.textContent = t.nav_terms;
    termsLink.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      setView("terms");
    });
    consentText.appendChild(termsLink);
    consentText.appendChild(document.createTextNode(t.consult_terms_and));
    var privacyLink = document.createElement("a");
    privacyLink.href = VIEW_HASHES.privacy;
    privacyLink.textContent = t.nav_privacy;
    privacyLink.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      setView("privacy");
    });
    consentText.appendChild(privacyLink);
    consentText.appendChild(document.createTextNode(t.consult_terms_after));
    consentLabel.appendChild(consentText);
    root.appendChild(consentLabel);

    // 8. Action buttons
    var actions = document.createElement("div");
    actions.className = "form-actions";

    var consultBtn = document.createElement("button");
    consultBtn.type = "button";
    consultBtn.className = "btn-primary";
    consultBtn.textContent = t.consult_button;
    consultBtn.disabled = state.isLoading;
    attachTapFeedback(consultBtn);

    var clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn-secondary";
    clearBtn.textContent = t.clear_button;
    clearBtn.disabled = state.isLoading;
    attachTapFeedback(clearBtn);

    actions.appendChild(consultBtn);
    actions.appendChild(clearBtn);
    root.appendChild(actions);

    // 9. Output slot
    var outputEl = document.createElement("div");
    outputEl.id = "veil-output";
    root.appendChild(outputEl);
    renderVeilOutput(outputEl, t);

    consentInput.addEventListener("change", function () {
      state.consentAccepted = Boolean(consentInput.checked);
      saveConsent(state.consentAccepted);
      if (state.consentAccepted && state.statusMessage && state.statusMessage.key === "consent_required") {
        state.statusMessage = null;
        renderVeilOutput(outputEl, getT());
      }
    });

    clearBtn.addEventListener("click", function () {
      state.styleKey = D.STYLE_KEYS[0];
      state.crystalKey = D.CRYSTAL_KEYS[0];
      state.categoryKey = D.CATEGORY_KEYS[0];
      state.addressingKey = D.ADDRESSING_KEYS[0];
      state.userName = "";
      state.answers = ["", "", ""];
      state.lastReading = null;
      state.lastReadingMeta = null;
      state.pdfTipVisible = false;
      state.crisisAlert = false;
      state.statusMessage = null;
      render();
    });

    consultBtn.addEventListener("click", function () {
      if (state.isLoading) return;
      var curT = getT();
      var nome = state.userName.trim();
      var r1 = (state.answers[0] || "").trim();
      var r2 = (state.answers[1] || "").trim();
      var r3 = (state.answers[2] || "").trim();

      state.statusMessage = null;

      if (detectCrisis([nome, r1, r2, r3])) {
        state.lastReading = null;
        state.lastReadingMeta = null;
        state.pdfTipVisible = false;
        state.crisisAlert = true;
        renderVeilOutput(outputEl, curT);
        outputEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      if (!r1 || !r2 || !r3) {
        state.statusMessage = { kind: "warning", key: "missing_fields" };
        renderVeilOutput(outputEl, curT);
        return;
      }

      if (!state.consentAccepted) {
        state.statusMessage = { kind: "warning", key: "consent_required" };
        renderVeilOutput(outputEl, curT);
        consentInput.focus();
        return;
      }

      state.crisisAlert = false;
      var rate = checkRateLimit();
      if (!rate.allowed) {
        state.statusMessage =
          rate.reason === "cooldown"
            ? { kind: "warning", key: "cooldown_warning", params: { seconds: rate.waitSeconds } }
            : { kind: "warning", key: "session_limit_warning" };
        renderVeilOutput(outputEl, curT);
        return;
      }

      var reqLang = state.language;
      var reqStyle = state.styleKey;
      var reqCrystal = state.crystalKey;
      var reqCategory = state.categoryKey;
      var reqAddressing = state.addressingKey;

      state.pdfTipVisible = false;
      state.isLoading = true;
      consultBtn.disabled = true;
      clearBtn.disabled = true;
      renderVeilOutput(outputEl, curT);

      fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang: reqLang,
          style_key: reqStyle,
          crystal_key: reqCrystal,
          category_key: reqCategory,
          addressing_key: reqAddressing,
          name: nome,
          answers: [r1, r2, r3],
        }),
      })
        .then(function (resp) {
          return resp.json().catch(function () { return {}; }).then(function (data) {
            return { ok: resp.ok, status: resp.status, data: data };
          });
        })
        .then(function (res) {
          if (res.data && res.data.crisis) {
            state.lastReading = null;
            state.lastReadingMeta = null;
            state.crisisAlert = true;
            return;
          }
          if (res.ok && res.data && typeof res.data.reading === "string" && res.data.reading.trim()) {
            state.lastRequestTs = Date.now();
            state.consultationCount += 1;
            state.lastReading = res.data.reading.trim();
            state.lastReadingMeta = {
              lang: reqLang,
              styleKey: reqStyle,
              crystalKey: reqCrystal,
              categoryKey: reqCategory,
              userName: nome,
              createdAt: new Date(),
            };
            state.statusMessage = null;
            return;
          }
          state.lastReading = null;
          state.lastReadingMeta = null;
          var code = res.data && res.data.error;
          if (code === "daily_limit") {
            state.statusMessage = { kind: "warning", key: "daily_limit_warning" };
          } else if (code === "quota_unavailable") {
            state.statusMessage = { kind: "warning", key: "quota_unavailable_warning" };
          } else if (code === "cooldown") {
            var secs = Math.max(1, Number(res.data.retry_after) || D.COOLDOWN_SECONDS);
            state.statusMessage = {
              kind: "warning",
              key: "cooldown_warning",
              params: { seconds: secs },
            };
          } else if (code === "quota") {
            state.statusMessage = { kind: "error", key: "quota_error" };
          } else if (code === "blocked") {
            state.lastRequestTs = Date.now();
            state.consultationCount += 1;
            state.statusMessage = { kind: "warning", key: "blocked_error" };
          } else if (code === "missing_fields") {
            state.statusMessage = { kind: "warning", key: "missing_fields" };
          } else if (code === "config") {
            state.statusMessage = { kind: "error", key: "config_error" };
          } else {
            state.statusMessage = { kind: "warning", key: "generic_error" };
          }
        })
        .catch(function () {
          state.lastReading = null;
          state.lastReadingMeta = null;
          state.statusMessage = { kind: "warning", key: "generic_error" };
        })
        .finally(function () {
          state.isLoading = false;
          consultBtn.disabled = false;
          clearBtn.disabled = false;
          renderVeilOutput(outputEl, getT());
          outputEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });
  }

  /* ==================== INSTITUTIONAL & LEGAL VIEWS ==================== */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return false; });
    }
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Promise.resolve(Boolean(ok));
    } catch (_err) {
      return Promise.resolve(false);
    }
  }

  function renderLegalPage(root, t, pageKey) {
    root.appendChild(buildTopBarEl(t));

    var pagesByLang = (D.LEGAL_PAGES && (D.LEGAL_PAGES[state.language] || D.LEGAL_PAGES.pt)) || {};
    var page = pagesByLang[pageKey];
    if (!page) {
      renderCover(root, t);
      return;
    }

    var titleWrap = document.createElement("div");
    titleWrap.innerHTML = iconHeading(page.icon || "star", page.title, "veil-title", "h1");
    root.appendChild(titleWrap.firstElementChild);

    var article = document.createElement("article");
    article.className = "veil-legal-doc";

    if (page.lead) {
      var lead = document.createElement("p");
      lead.className = "veil-legal-lead";
      lead.textContent = page.lead;
      article.appendChild(lead);
    }

    (page.sections || []).forEach(function (sec) {
      var sectionEl = document.createElement("section");
      sectionEl.className = "veil-legal-section";

      if (sec.heading) {
        var h2 = document.createElement("h2");
        h2.textContent = sec.heading;
        sectionEl.appendChild(h2);
      }

      (sec.paragraphs || []).forEach(function (para) {
        var p = document.createElement("p");
        appendSafeInlineMarkdown(p, para);
        sectionEl.appendChild(p);
      });

      if (Array.isArray(sec.bullets) && sec.bullets.length) {
        var ul = document.createElement("ul");
        sec.bullets.forEach(function (item) {
          var li = document.createElement("li");
          appendSafeInlineMarkdown(li, item);
          ul.appendChild(li);
        });
        sectionEl.appendChild(ul);
      }

      (sec.afterParagraphs || []).forEach(function (para) {
        var pAfter = document.createElement("p");
        appendSafeInlineMarkdown(pAfter, para);
        sectionEl.appendChild(pAfter);
      });

      article.appendChild(sectionEl);
    });

    if (page.showContactBox) {
      var email = D.CONTACT_EMAIL || "contato@oraculodoveu.com";
      var box = document.createElement("div");
      box.className = "veil-contact-box";

      var mailLink = document.createElement("a");
      mailLink.className = "veil-contact-email";
      mailLink.href = "mailto:" + email;
      mailLink.textContent = email;
      box.appendChild(mailLink);

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "veil-copy-btn";
      copyBtn.textContent = t.contact_copy;
      attachTapFeedback(copyBtn);

      var copyTimer = null;
      copyBtn.addEventListener("click", function () {
        copyTextToClipboard(email).then(function (ok) {
          if (!ok) return;
          copyBtn.textContent = t.contact_copied;
          copyBtn.classList.add("is-copied");
          if (copyTimer) clearTimeout(copyTimer);
          copyTimer = setTimeout(function () {
            copyBtn.textContent = getT().contact_copy;
            copyBtn.classList.remove("is-copied");
          }, 2600);
        });
      });
      addCleanup(function () {
        if (copyTimer) clearTimeout(copyTimer);
      });

      box.appendChild(copyBtn);
      article.appendChild(box);
    }

    if (page.closing) {
      var closing = document.createElement("p");
      closing.className = "veil-legal-closing";
      closing.textContent = page.closing;
      article.appendChild(closing);
    }

    root.appendChild(article);
  }

  function renderSiteFooter(root, t) {
    var footer = document.createElement("footer");
    footer.className = "veil-site-footer";

    var sigil = document.createElement("div");
    sigil.className = "veil-footer-sigil";
    sigil.setAttribute("aria-hidden", "true");
    sigil.textContent = "☽ ✧ ☾";
    footer.appendChild(sigil);

    var brand = document.createElement("div");
    brand.className = "veil-footer-brand";
    brand.textContent = state.language === "en" ? "The Oracle of the Veil" : "Oráculo do Véu";
    footer.appendChild(brand);

    var quote = document.createElement("p");
    quote.className = "veil-footer-quote";
    quote.textContent = t.site_footer_quote;
    footer.appendChild(quote);

    var nav = document.createElement("nav");
    nav.className = "veil-footer-nav";
    nav.setAttribute("aria-label", state.language === "en" ? "Institutional links" : "Informações institucionais");

    var links = [
      { view: "about", label: t.nav_about },
      { view: "terms", label: t.nav_terms },
      { view: "privacy", label: t.nav_privacy },
      { view: "contact", label: t.nav_contact },
    ];
    links.forEach(function (item, idx) {
      if (idx > 0) {
        var sep = document.createElement("span");
        sep.className = "veil-footer-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        nav.appendChild(sep);
      }
      var a = document.createElement("a");
      a.href = VIEW_HASHES[item.view];
      a.textContent = item.label;
      if (state.view === item.view) {
        a.className = "is-active";
        a.setAttribute("aria-current", "page");
      }
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        setView(item.view);
      });
      nav.appendChild(a);
    });
    footer.appendChild(nav);

    var copy = document.createElement("p");
    copy.className = "veil-footer-copy";
    copy.textContent = t.site_footer_copy;
    footer.appendChild(copy);

    root.appendChild(footer);
  }

  /* ==================== MAIN RENDER ==================== */
  function initPageStarfield() {
    var sf = document.getElementById("page-starfield");
    if (!sf) return;
    sf.innerHTML = starSpansHtml(D.PAGE_STARS, "", "p");
  }

  function render() {
    runCleanups();
    var t = getT();
    document.documentElement.lang = state.language === "en" ? "en" : "pt-BR";
    document.title = t.page_title + " | " + (state.language === "en" ? "Oráculo do Véu" : "Oracle of the Veil");

    var sf = document.getElementById("page-starfield");
    if (sf) {
      sf.hidden = state.view === "cover";
    }

    var root = document.getElementById("app");
    if (!root) return;
    root.innerHTML = "";

    if (state.view === "cover") {
      renderCover(root, t);
    } else if (state.view === "daily") {
      renderDaily(root, t);
    } else if (state.view === "lithomancy") {
      renderLithomancy(root, t);
    } else if (
      state.view === "about" ||
      state.view === "terms" ||
      state.view === "privacy" ||
      state.view === "contact"
    ) {
      renderLegalPage(root, t, state.view);
    } else {
      renderVeil(root, t);
    }

    renderSiteFooter(root, t);
  }

  window.addEventListener("hashchange", function () {
    var next = viewFromHash();
    if (next !== state.view) {
      state.view = next;
      render();
      window.scrollTo(0, 0);
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    initPageStarfield();
    render();
  });
})();
