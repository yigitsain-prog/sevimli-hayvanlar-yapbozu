/* ==========================================================================
   Sevimli Hayvanlar Yapbozu (3-4-5 Yaş)
   Interactive Montessori Jigsaw Puzzle Game Engine
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA: 10 CUTE ANIMALS & AGE DIFFICULTY LEVELS
     ------------------------------------------------------------------------ */
  const ANIMALS = [
    { id: 'aslan',         name: 'Aslan',         emoji: '🦁', image: 'assets/animals/aslan.jpg',         accent: '#ffd97d', accentDark: '#e0ac3a' },
    { id: 'fil',           name: 'Fil',           emoji: '🐘', image: 'assets/animals/fil.svg',           accent: '#b8e4ff', accentDark: '#69b3e7' },
    { id: 'kedi',          name: 'Kedi',          emoji: '🐱', image: 'assets/animals/kedi.jpg',          accent: '#ffc49b', accentDark: '#e38c52' },
    { id: 'kopek',         name: 'Köpek',         emoji: '🐶', image: 'assets/animals/kopek.svg',         accent: '#ffe0a3', accentDark: '#d9a44a' },
    { id: 'tavsan',        name: 'Tavşan',        emoji: '🐰', image: 'assets/animals/tavsan.jpg',        accent: '#ffc9de', accentDark: '#e384a8' },
    { id: 'panda',         name: 'Panda',         emoji: '🐼', image: 'assets/animals/panda.svg',         accent: '#baf2c9', accentDark: '#66c782' },
    { id: 'zurafa',        name: 'Zürafa',        emoji: '🦒', image: 'assets/animals/zurafa.jpg',        accent: '#fff099', accentDark: '#dfc43b' },
    { id: 'penguen',       name: 'Penguen',       emoji: '🐧', image: 'assets/animals/penguen.svg',       accent: '#c9e8ff', accentDark: '#73b3e6' },
    { id: 'ayi',           name: 'Ayı',           emoji: '🐻', image: 'assets/animals/ayi.jpg',           accent: '#e8c7a7', accentDark: '#ba8c60' },
    { id: 'kurbaga',       name: 'Kurbağa',       emoji: '🐸', image: 'assets/animals/kurbaga.svg',       accent: '#c7f5a3', accentDark: '#79c949' },
    { id: 'maymun',        name: 'Maymun',        emoji: '🐒', image: 'assets/animals/maymun.svg',        accent: '#f5cfa0', accentDark: '#cc8f4d' },
    { id: 'civciv',        name: 'Civciv',        emoji: '🐤', image: 'assets/animals/civciv.svg',        accent: '#fff299', accentDark: '#e6c229' },
    { id: 'zebra',         name: 'Zebra',         emoji: '🦓', image: 'assets/animals/zebra.svg',         accent: '#d9e2f0', accentDark: '#92a2bd' },
    { id: 'tembel_hayvan', name: 'Tembel Hayvan', emoji: '🦥', image: 'assets/animals/tembel_hayvan.svg', accent: '#c9f0cb', accentDark: '#77c27c' },
    { id: 'karga',         name: 'Karga',         emoji: '🐦', image: 'assets/animals/karga.svg',         accent: '#c9d1f5', accentDark: '#7c8ad6' },
    { id: 'flamingo',      name: 'Flamingo',      emoji: '🦩', image: 'assets/animals/flamingo.svg',      accent: '#ffc2dc', accentDark: '#e374a4' },
    { id: 'pelikan',       name: 'Pelikan',       emoji: '🦤', image: 'assets/animals/pelikan.svg',       accent: '#bae8ff', accentDark: '#63b4e0' },
    { id: 'vatoz',         name: 'Vatoz',         emoji: '🐠', image: 'assets/animals/vatoz.svg',         accent: '#b5e8ff', accentDark: '#52a8e6' },
    { id: 'leylek',        name: 'Leylek',        emoji: '🦢', image: 'assets/animals/leylek.svg',        accent: '#ffd4c7', accentDark: '#e3886d' },
    { id: 'ahtapot',       name: 'Ahtapot',       emoji: '🐙', image: 'assets/animals/ahtapot.svg',       accent: '#e3c7ff', accentDark: '#a773e6' },
    { id: 'dinozor',       name: 'Dinozor',       emoji: '🦕', image: 'assets/animals/dinozor.svg',       accent: '#bdf5c8', accentDark: '#5ec975' },
    { id: 'at',            name: 'At',            emoji: '🐴', image: 'assets/animals/at.svg',            accent: '#f5ccb0', accentDark: '#cc895e' },
    { id: 'esek',          name: 'Eşek',          emoji: '🫏', image: 'assets/animals/esek.svg',          accent: '#d7e0eb', accentDark: '#94a4b8' },
    { id: 'kapibara',      name: 'Kapibara',      emoji: '🦫', image: 'assets/animals/kapibara.svg',      accent: '#ffe0b5', accentDark: '#de9d4b' },
    { id: 'kaplumbaga',    name: 'Kaplumbağa',    emoji: '🐢', image: 'assets/animals/kaplumbaga.svg',    accent: '#c7f2a4', accentDark: '#74bd42' },
    { id: 'yunus',         name: 'Yunus',         emoji: '🐬', image: 'assets/animals/yunus.svg',         accent: '#b5e8ff', accentDark: '#4da8e3' },
    { id: 'baykus',        name: 'Baykuş',        emoji: '🦉', image: 'assets/animals/baykus.svg',        accent: '#c9d4ff', accentDark: '#7585d9' },
    { id: 'tilki',         name: 'Tilki',         emoji: '🦊', image: 'assets/animals/tilki.svg',         accent: '#ffd1a8', accentDark: '#e3843e' },
    { id: 'koala',         name: 'Koala',         emoji: '🐨', image: 'assets/animals/koala.svg',         accent: '#d5e6eb', accentDark: '#8aa4b3' },
    { id: 'inek',          name: 'İnek',          emoji: '🐮', image: 'assets/animals/inek.svg',          accent: '#ffd4e5', accentDark: '#e084a8' },
    { id: 'koyun',         name: 'Koyun',         emoji: '🐑', image: 'assets/animals/koyun.svg',         accent: '#d4f2c9', accentDark: '#7ec46b' },
    { id: 'kirpi',         name: 'Kirpi',         emoji: '🦔', image: 'assets/animals/kirpi.svg',         accent: '#e8ceb0', accentDark: '#b8895a' },
    { id: 'sincap',        name: 'Sincap',        emoji: '🐿️', image: 'assets/animals/sincap.svg',        accent: '#ffd4b0', accentDark: '#db8642' },
    { id: 'balina',        name: 'Balina',        emoji: '🐳', image: 'assets/animals/balina.svg',        accent: '#b8dfff', accentDark: '#5298db' },
    { id: 'kelebek',       name: 'Kelebek',       emoji: '🦋', image: 'assets/animals/kelebek.svg',       accent: '#ffc4e6', accentDark: '#e072b2' },
    { id: 'ugur_bocegi',   name: 'Uğur Böceği',   emoji: '🐞', image: 'assets/animals/ugur_bocegi.svg',   accent: '#ffc4c9', accentDark: '#e36470' },
  ];

  const LEVELS = {
    3: { age: 3, cols: 2, rows: 2, pieces: 4, label: '3 Yaş · 4 Parça', snapFactor: 0.48 },
    4: { age: 4, cols: 3, rows: 2, pieces: 6, label: '4 Yaş · 6 Parça', snapFactor: 0.42 },
    5: { age: 5, cols: 3, rows: 3, pieces: 9, label: '5 Yaş · 9 Parça', snapFactor: 0.38 },
  };

  const PRAISE_PHRASES = [
    'Aferin! Harikasın!',
    'Süpersin! Çok güzel oldu!',
    'Yaşasın! Başardın!',
    'Bravo! Şahane bir yapboz!',
  ];

  const BOARD_LOGICAL = 600;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STORAGE_KEY = 'sevimli_hayvanlar_yapboz_v1';

  /* ------------------------------------------------------------------------
     2. STATE
     ------------------------------------------------------------------------ */
  const state = {
    level: 3,
    currentAnimalIndex: 0,
    soundOn: true,
    guideOn: true,
    progress: loadProgress(), // { [animalId]: { 3: true, 4: true, 5: true } }
    pieces: [],               // Active puzzle piece objects
    placedCount: 0,
    totalPieces: 4,
    boardSizePx: 460,
    hintPieceId: null,
    activeDrag: null,
    uidCounter: 0,
    isCompleted: false,
  };

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const els = {
    homeScreen: document.getElementById('home-screen'),
    gameScreen: document.getElementById('game-screen'),
    animalGrid: document.getElementById('animal-grid'),
    ageBtns: document.querySelectorAll('.age-btn'),
    miniAgeBtns: document.querySelectorAll('.mini-age-btn'),
    soundBtns: document.querySelectorAll('.sound-toggle'),

    backBtn: document.getElementById('back-btn'),
    currentAnimalEmoji: document.getElementById('current-animal-emoji'),
    currentAnimalName: document.getElementById('current-animal-name'),
    progressStars: document.getElementById('progress-stars'),
    guideBtn: document.getElementById('guide-btn'),
    hintBtn: document.getElementById('hint-btn'),
    restartBtn: document.getElementById('restart-btn'),

    playStage: document.getElementById('play-stage'),
    woodFrame: document.getElementById('wood-frame'),
    puzzleBoard: document.getElementById('puzzle-board'),
    ghostImage: document.getElementById('ghost-image'),
    completedImage: document.getElementById('completed-image'),
    boardSlotsSvg: document.getElementById('board-slots-svg'),
    snappedLayer: document.getElementById('snapped-layer'),
    sparkleLayer: document.getElementById('sparkle-layer'),
    pieceTray: document.getElementById('piece-tray'),
    dragLayer: document.getElementById('drag-layer'),

    victoryOverlay: document.getElementById('victory-overlay'),
    victoryTitle: document.getElementById('victory-title'),
    victorySubtitle: document.getElementById('victory-subtitle'),
    victoryImage: document.getElementById('victory-image'),
    victoryNextBtn: document.getElementById('victory-next-btn'),
    victoryReplayBtn: document.getElementById('victory-replay-btn'),
    victoryHomeBtn: document.getElementById('victory-home-btn'),

    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  /* ------------------------------------------------------------------------
     4. SOUND & SPEECH ENGINE (100% Offline Web Audio API + Optional TTS)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.18, type = 'triangle', volume = 0.18, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const Sound = {
    click() {
      playTone(540, 0.08, 'sine', 0.14);
      playTone(720, 0.09, 'triangle', 0.10, 0.03);
    },
    pick() {
      playTone(440, 0.09, 'sine', 0.13);
      playTone(587.33, 0.10, 'triangle', 0.11, 0.035);
    },
    snap(stepIndex) {
      // Cheerful ascending pentatonic marimba scale
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1567.98];
      const base = scale[Math.min(stepIndex, scale.length - 1)];
      playTone(base, 0.22, 'triangle', 0.22, 0);
      playTone(base * 1.5, 0.26, 'sine', 0.13, 0.055);
    },
    bounce() {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    },
    hint() {
      playTone(783.99, 0.14, 'sine', 0.15, 0);
      playTone(1046.5, 0.22, 'triangle', 0.16, 0.09);
    },
    victory() {
      const notes = [
        { f: 523.25, d: 0.16, t: 0.00 },
        { f: 659.25, d: 0.16, t: 0.11 },
        { f: 783.99, d: 0.16, t: 0.22 },
        { f: 1046.5, d: 0.36, t: 0.34 },
        { f: 880.00, d: 0.16, t: 0.52 },
        { f: 1046.5, d: 0.50, t: 0.65 },
      ];
      notes.forEach((n) => {
        playTone(n.f, n.d, 'triangle', 0.22, n.t);
        playTone(n.f * 0.5, n.d, 'sine', 0.10, n.t);
      });
    },
  };

  function speakTurkish(text) {
    if (!state.soundOn || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'tr-TR';
      utter.rate = 0.96;
      utter.pitch = 1.15;
      const voices = window.speechSynthesis.getVoices();
      const trVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
      if (trVoice) utter.voice = trVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Speech synthesis is purely optional
    }
  }

  /* ------------------------------------------------------------------------
     5. PERSISTENCE (Star badges per animal & difficulty)
     ------------------------------------------------------------------------ */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  function markCompleted(animalId, level) {
    if (!state.progress[animalId]) state.progress[animalId] = {};
    state.progress[animalId][level] = true;
    saveProgress();
  }

  function getAnimalStarsCount(animalId) {
    const rec = state.progress[animalId];
    if (!rec) return 0;
    return [3, 4, 5].filter((lvl) => rec[lvl]).length;
  }

  /* ------------------------------------------------------------------------
     6. CONFETTI CELEBRATION ENGINE
     ------------------------------------------------------------------------ */
  let confettiParticles = [];
  let confettiAnimId = null;

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ff6b6b', '#ffbe3b', '#4cd97b', '#4db8ff', '#9b72ff', '#ff85c0'];
    confettiParticles = [];

    for (let i = 0; i < 110; i++) {
      const fromLeft = i % 2 === 0;
      confettiParticles.push({
        x: fromLeft ? window.innerWidth * 0.15 : window.innerWidth * 0.85,
        y: window.innerHeight * 0.55,
        vx: (fromLeft ? 1 : -1) * (3 + Math.random() * 8) + (Math.random() - 0.5) * 4,
        vy: -9 - Math.random() * 10,
        size: 7 + Math.random() * 8,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        shape: i % 3, // 0: rect, 1: circle, 2: star-ish diamond
        life: 1,
      });
    }

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;

      for (const p of confettiParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.008;

        if (p.life > 0 && p.y < window.innerHeight + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 0) {
            ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
          } else if (p.shape === 1) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.55);
            ctx.lineTo(p.size * 0.45, 0);
            ctx.lineTo(0, p.size * 0.55);
            ctx.lineTo(-p.size * 0.45, 0);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive > 0) {
        confettiAnimId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        confettiAnimId = null;
      }
    };

    confettiAnimId = requestAnimationFrame(tick);
  }

  function stopConfetti() {
    if (confettiAnimId) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    const ctx = els.confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, els.confettiCanvas.width, els.confettiCanvas.height);
  }

  /* ------------------------------------------------------------------------
     7. JIGSAW PATH GENERATOR (Mathematically Exact Interlocking Beziers)
     ------------------------------------------------------------------------ */
  function buildEdgeCommands(x1, y1, x2, y2, dir, tabDepth) {
    if (dir === 0) {
      return `L ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // Right-hand perpendicular (points inward when tracing cell clockwise)
    const nx = -uy * dir;
    const ny = ux * dir;

    const pt = (s, h) => {
      const px = x1 + dx * s + nx * (h * tabDepth);
      const py = y1 + dy * s + ny * (h * tabDepth);
      return `${px.toFixed(2)} ${py.toFixed(2)}`;
    };

    // Symmetric 4-cubic rounded jigsaw knob (exact reverse-invariant around s = 0.5)
    return [
      `C ${pt(0.20, 0.00)}, ${pt(0.34, -0.08)}, ${pt(0.38, 0.08)}`,
      `C ${pt(0.42, 0.24)}, ${pt(0.28, 0.88)}, ${pt(0.50, 0.88)}`,
      `C ${pt(0.72, 0.88)}, ${pt(0.58, 0.24)}, ${pt(0.62, 0.08)}`,
      `C ${pt(0.66, -0.08)}, ${pt(0.80, 0.00)}, ${pt(1.00, 0.00)}`,
    ].join(' ');
  }

  function generateJigsawGrid(cols, rows) {
    const cellW = BOARD_LOGICAL / cols;
    const cellH = BOARD_LOGICAL / rows;
    const tabDepth = Math.min(cellW, cellH) * 0.25;
    const tabMaxOut = tabDepth * 0.92;
    const pad = 10;

    // Random interlocking directions for internal edges
    const hEdges = [];
    for (let r = 0; r < rows - 1; r++) {
      const rowArr = [];
      for (let c = 0; c < cols; c++) {
        rowArr.push(Math.random() < 0.5 ? 1 : -1);
      }
      hEdges.push(rowArr);
    }

    const vEdges = [];
    for (let r = 0; r < rows; r++) {
      const rowArr = [];
      for (let c = 0; c < cols - 1; c++) {
        rowArr.push(Math.random() < 0.5 ? 1 : -1);
      }
      vEdges.push(rowArr);
    }

    const pieces = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = c * cellW;
        const y0 = r * cellH;
        const x1 = x0 + cellW;
        const y1 = y0 + cellH;

        // Clockwise edge dirs: -1 protrudes OUTWARD, +1 indents INWARD, 0 is flat border
        const topDir    = r === 0 ? 0 : hEdges[r - 1][c];
        const rightDir  = c === cols - 1 ? 0 : -vEdges[r][c];
        const bottomDir = r === rows - 1 ? 0 : -hEdges[r][c];
        const leftDir   = c === 0 ? 0 : vEdges[r][c - 1];

        const d = [
          `M ${x0.toFixed(2)} ${y0.toFixed(2)}`,
          buildEdgeCommands(x0, y0, x1, y0, topDir, tabDepth),
          buildEdgeCommands(x1, y0, x1, y1, rightDir, tabDepth),
          buildEdgeCommands(x1, y1, x0, y1, bottomDir, tabDepth),
          buildEdgeCommands(x0, y1, x0, y0, leftDir, tabDepth),
          'Z',
        ].join(' ');

        const outTop    = topDir === -1 ? tabMaxOut : 0;
        const outRight  = rightDir === -1 ? tabMaxOut : 0;
        const outBottom = bottomDir === -1 ? tabMaxOut : 0;
        const outLeft   = leftDir === -1 ? tabMaxOut : 0;

        const vbX = x0 - outLeft - pad;
        const vbY = y0 - outTop - pad;
        const vbW = cellW + outLeft + outRight + pad * 2;
        const vbH = cellH + outTop + outBottom + pad * 2;

        pieces.push({
          id: `p_${r}_${c}`,
          row: r,
          col: c,
          pathD: d,
          vbX,
          vbY,
          vbW,
          vbH,
          centerX: x0 + cellW / 2,
          centerY: y0 + cellH / 2,
          cellW,
          cellH,
          placed: false,
          el: null,
          slotEl: null,
          outlineEl: null,
        });
      }
    }

    return pieces;
  }

  function createPieceElement(piece, animal) {
    const uid = `clip_${++state.uidCounter}`;
    const wrapper = document.createElement('div');
    wrapper.className = 'puzzle-piece';
    wrapper.dataset.pieceId = piece.id;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `${piece.vbX.toFixed(2)} ${piece.vbY.toFixed(2)} ${piece.vbW.toFixed(2)} ${piece.vbH.toFixed(2)}`);

    const defs = document.createElementNS(SVG_NS, 'defs');
    const clipPath = document.createElementNS(SVG_NS, 'clipPath');
    clipPath.setAttribute('id', uid);
    const clipShape = document.createElementNS(SVG_NS, 'path');
    clipShape.setAttribute('d', piece.pathD);
    clipPath.appendChild(clipShape);
    defs.appendChild(clipPath);
    svg.appendChild(defs);

    // Clipped animal artwork
    const img = document.createElementNS(SVG_NS, 'image');
    img.setAttribute('href', animal.image);
    img.setAttribute('x', '0');
    img.setAttribute('y', '0');
    img.setAttribute('width', String(BOARD_LOGICAL));
    img.setAttribute('height', String(BOARD_LOGICAL));
    img.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    img.setAttribute('clip-path', `url(#${uid})`);
    svg.appendChild(img);

    // Subtle wooden/cardboard bevel highlight + soft edge stroke
    const innerBevel = document.createElementNS(SVG_NS, 'path');
    innerBevel.setAttribute('d', piece.pathD);
    innerBevel.setAttribute('fill', 'none');
    innerBevel.setAttribute('stroke', 'rgba(255, 255, 255, 0.58)');
    innerBevel.setAttribute('stroke-width', '5');
    innerBevel.setAttribute('stroke-linejoin', 'round');
    innerBevel.setAttribute('clip-path', `url(#${uid})`);
    svg.appendChild(innerBevel);

    const outerEdge = document.createElementNS(SVG_NS, 'path');
    outerEdge.setAttribute('d', piece.pathD);
    outerEdge.setAttribute('fill', 'none');
    outerEdge.setAttribute('stroke', 'rgba(72, 46, 20, 0.34)');
    outerEdge.setAttribute('stroke-width', '2.4');
    outerEdge.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(outerEdge);

    // Exact silhouette hit target
    const hitPath = document.createElementNS(SVG_NS, 'path');
    hitPath.setAttribute('d', piece.pathD);
    hitPath.setAttribute('fill', 'transparent');
    hitPath.setAttribute('class', 'piece-hit');
    svg.appendChild(hitPath);

    wrapper.appendChild(svg);

    // Size piece neatly inside its tray slot preserving aspect ratio
    const maxDim = Math.max(piece.vbW, piece.vbH);
    const pctW = (piece.vbW / maxDim) * 86;
    const pctH = (piece.vbH / maxDim) * 86;
    wrapper.style.width = `${pctW}%`;
    wrapper.style.height = `${pctH}%`;

    // Bind drag handler
    hitPath.addEventListener('pointerdown', (e) => onPiecePointerDown(e, piece));

    return wrapper;
  }

  /* ------------------------------------------------------------------------
     8. HOME SCREEN RENDERING
     ------------------------------------------------------------------------ */
  function renderHomeGrid() {
    els.animalGrid.innerHTML = '';

    ANIMALS.forEach((animal, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'animal-card';
      card.style.setProperty('--card-accent', animal.accent);
      card.style.setProperty('--card-accent-dark', animal.accentDark);
      card.setAttribute('aria-label', `${animal.name} yapbozunu oyna`);

      const starsEarned = getAnimalStarsCount(animal.id);
      let starsHtml = '';
      for (let i = 0; i < 3; i++) {
        starsHtml += `<span class="${i < starsEarned ? 'star-on' : 'star-off'}">⭐</span>`;
      }

      card.innerHTML = `
        <div class="animal-thumb-wrap">
          <img class="animal-thumb" src="${animal.image}" alt="${animal.name}" loading="eager" draggable="false" />
          <div class="animal-stars-badge" aria-label="${starsEarned} yıldız">${starsHtml}</div>
        </div>
        <div class="animal-card-footer">
          <span class="animal-card-emoji" aria-hidden="true">${animal.emoji}</span>
          <span class="animal-card-name">${animal.name}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        Sound.click();
        startPuzzle(index);
      });

      els.animalGrid.appendChild(card);
    });
  }

  function setLevel(level) {
    if (!LEVELS[level]) return;
    state.level = level;

    els.ageBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.level) === level);
    });
    els.miniAgeBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.level) === level);
    });

    if (els.gameScreen.classList.contains('active')) {
      buildPuzzle();
    }
  }

  /* ------------------------------------------------------------------------
     9. PUZZLE LIFECYCLE & LAYOUT SIZING
     ------------------------------------------------------------------------ */
  function showHome() {
    stopConfetti();
    clearActiveDrag();
    hideVictory();
    document.body.classList.remove('is-playing');
    els.gameScreen.classList.remove('active');
    els.homeScreen.classList.add('active');
    renderHomeGrid();
  }

  function startPuzzle(animalIndex) {
    state.currentAnimalIndex = (animalIndex + ANIMALS.length) % ANIMALS.length;
    document.body.classList.add('is-playing');
    els.homeScreen.classList.remove('active');
    els.gameScreen.classList.add('active');

    const animal = ANIMALS[state.currentAnimalIndex];
    speakTurkish(animal.name);

    buildPuzzle();
  }

  function computeBoardSize() {
    if (!els.gameScreen.classList.contains('active')) return;
    const isPortrait = window.innerWidth <= 860;
    const stageRect = els.playStage.getBoundingClientRect();

    let size;
    if (isPortrait) {
      const maxH = Math.max(220, stageRect.height * 0.56 - 24);
      const maxW = Math.max(220, stageRect.width - 36);
      size = Math.min(maxH, maxW, 480);
    } else {
      const trayW = Math.min(Math.max(270, window.innerWidth * 0.34), 400);
      const maxH = Math.max(260, stageRect.height - 44);
      const maxW = Math.max(260, stageRect.width - trayW - 72);
      size = Math.min(maxH, maxW, 560);
    }

    size = Math.floor(Math.max(210, size));
    state.boardSizePx = size;
    els.puzzleBoard.style.width = `${size}px`;
    els.puzzleBoard.style.height = `${size}px`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildPuzzle() {
    stopConfetti();
    clearActiveDrag();
    hideVictory();
    clearHint();

    const animal = ANIMALS[state.currentAnimalIndex];
    const levelCfg = LEVELS[state.level];

    state.placedCount = 0;
    state.totalPieces = levelCfg.pieces;
    state.isCompleted = false;

    // Header info
    els.currentAnimalEmoji.textContent = animal.emoji;
    els.currentAnimalName.textContent = animal.name;

    // Board images
    els.ghostImage.src = animal.image;
    els.ghostImage.classList.toggle('hidden', !state.guideOn);
    els.completedImage.src = animal.image;
    els.completedImage.classList.remove('visible');
    els.woodFrame.classList.remove('celebrate');

    // Progress stars
    els.progressStars.innerHTML = '';
    for (let i = 0; i < state.totalPieces; i++) {
      const star = document.createElement('span');
      star.className = 'p-star';
      star.textContent = '⭐';
      els.progressStars.appendChild(star);
    }

    // Clear layers
    els.boardSlotsSvg.innerHTML = '';
    els.snappedLayer.innerHTML = '';
    els.sparkleLayer.innerHTML = '';
    els.pieceTray.innerHTML = '';
    els.dragLayer.innerHTML = '';

    els.pieceTray.className = 'piece-tray';
    if (levelCfg.pieces === 6) els.pieceTray.classList.add('grid-6');
    if (levelCfg.pieces === 9) els.pieceTray.classList.add('grid-9');

    // Generate pieces & board slot outlines
    const pieces = generateJigsawGrid(levelCfg.cols, levelCfg.rows);
    state.pieces = pieces;

    pieces.forEach((piece) => {
      const outline = document.createElementNS(SVG_NS, 'path');
      outline.setAttribute('d', piece.pathD);
      outline.setAttribute('class', 'slot-outline');
      outline.dataset.pieceId = piece.id;
      els.boardSlotsSvg.appendChild(outline);
      piece.outlineEl = outline;
    });

    // Populate shuffled pieces into tray slots
    const shuffled = shuffleArray(pieces);
    shuffled.forEach((piece) => {
      const slot = document.createElement('div');
      slot.className = 'tray-slot';

      const pieceEl = createPieceElement(piece, animal);
      piece.el = pieceEl;
      piece.slotEl = slot;

      slot.appendChild(pieceEl);
      els.pieceTray.appendChild(slot);
    });

    // Layout sizing on next frame
    requestAnimationFrame(() => computeBoardSize());
  }

  /* ------------------------------------------------------------------------
     10. DRAG, MAGNETIC SNAP & SPRING-BACK INTERACTION
     ------------------------------------------------------------------------ */
  function clearActiveDrag() {
    if (!state.activeDrag) return;
    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('pointerup', onWindowPointerUp);
    window.removeEventListener('pointercancel', onWindowPointerUp);
    state.activeDrag = null;
  }

  function onPiecePointerDown(e, piece) {
    if (piece.placed || state.isCompleted || state.activeDrag) return;
    e.preventDefault();
    e.stopPropagation();

    ensureAudio();
    Sound.pick();

    if (state.hintPieceId === piece.id) {
      piece.el.classList.remove('hint-wiggle');
    }

    const pieceRect = piece.el.getBoundingClientRect();
    const boardRect = els.puzzleBoard.getBoundingClientRect();
    const scale = boardRect.width / BOARD_LOGICAL;

    const fullW = piece.vbW * scale;
    const fullH = piece.vbH * scale;

    // Preserve exact relative grab point under finger as piece scales up to board size
    const grabRatioX = Math.max(0.15, Math.min(0.85, (e.clientX - pieceRect.left) / Math.max(1, pieceRect.width)));
    const grabRatioY = Math.max(0.15, Math.min(0.85, (e.clientY - pieceRect.top) / Math.max(1, pieceRect.height)));

    const startLeft = e.clientX - grabRatioX * fullW;
    const startTop = e.clientY - grabRatioY * fullH;

    // Move piece element to floating drag layer
    els.dragLayer.appendChild(piece.el);
    piece.el.classList.remove('returning');
    piece.el.classList.add('dragging');
    piece.el.style.width = `${fullW}px`;
    piece.el.style.height = `${fullH}px`;
    piece.el.style.left = `${startLeft}px`;
    piece.el.style.top = `${startTop}px`;

    const targetLeft = boardRect.left + piece.vbX * scale;
    const targetTop = boardRect.top + piece.vbY * scale;
    const levelCfg = LEVELS[state.level];
    const snapRadius = Math.min(piece.cellW, piece.cellH) * scale * levelCfg.snapFactor;

    state.activeDrag = {
      pointerId: e.pointerId,
      piece,
      fullW,
      fullH,
      grabRatioX,
      grabRatioY,
      curLeft: startLeft,
      curTop: startTop,
      targetLeft,
      targetTop,
      snapRadius,
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: false });
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
  }

  function onWindowPointerMove(e) {
    const drag = state.activeDrag;
    if (!drag || e.pointerId !== drag.pointerId) return;
    e.preventDefault();

    drag.curLeft = e.clientX - drag.grabRatioX * drag.fullW;
    drag.curTop = e.clientY - drag.grabRatioY * drag.fullH;

    drag.piece.el.style.left = `${drag.curLeft}px`;
    drag.piece.el.style.top = `${drag.curTop}px`;

    // Show gentle green magnet glow when hovering over the correct slot
    const dist = Math.hypot(drag.curLeft - drag.targetLeft, drag.curTop - drag.targetTop);
    drag.piece.outlineEl.classList.toggle('magnet-ready', dist <= drag.snapRadius);
  }

  function onWindowPointerUp(e) {
    const drag = state.activeDrag;
    if (!drag || e.pointerId !== drag.pointerId) return;

    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('pointerup', onWindowPointerUp);
    window.removeEventListener('pointercancel', onWindowPointerUp);
    state.activeDrag = null;

    const { piece, curLeft, curTop, targetLeft, targetTop, snapRadius } = drag;
    piece.outlineEl.classList.remove('magnet-ready');

    const dist = Math.hypot(curLeft - targetLeft, curTop - targetTop);
    if (dist <= snapRadius) {
      snapPieceToBoard(piece);
    } else {
      returnPieceToTray(piece);
    }
  }

  function snapPieceToBoard(piece) {
    piece.placed = true;
    clearHint();

    // Remove drag styling and lock into snapped-layer using exact percentages (resize-proof!)
    const el = piece.el;
    el.classList.remove('dragging', 'returning', 'hint-wiggle');
    el.classList.add('snapped');
    el.style.left = `${(piece.vbX / BOARD_LOGICAL) * 100}%`;
    el.style.top = `${(piece.vbY / BOARD_LOGICAL) * 100}%`;
    el.style.width = `${(piece.vbW / BOARD_LOGICAL) * 100}%`;
    el.style.height = `${(piece.vbH / BOARD_LOGICAL) * 100}%`;

    els.snappedLayer.appendChild(el);
    piece.slotEl.classList.add('filled-done');
    piece.outlineEl.style.opacity = '0';

    // Sparkle burst at piece center
    spawnSparkles((piece.centerX / BOARD_LOGICAL) * 100, (piece.centerY / BOARD_LOGICAL) * 100);

    // Musical ascending chime & progress star update
    Sound.snap(state.placedCount);
    state.placedCount++;
    updateProgressStars();

    if (state.placedCount >= state.totalPieces) {
      onPuzzleComplete();
    }
  }

  function returnPieceToTray(piece) {
    Sound.bounce();

    const el = piece.el;
    const slotRect = piece.slotEl.getBoundingClientRect();
    const maxDim = Math.max(piece.vbW, piece.vbH);
    const pctW = (piece.vbW / maxDim) * 0.86;
    const pctH = (piece.vbH / maxDim) * 0.86;
    const targetW = slotRect.width * pctW;
    const targetH = slotRect.height * pctH;
    const targetLeft = slotRect.left + (slotRect.width - targetW) / 2;
    const targetTop = slotRect.top + (slotRect.height - targetH) / 2;

    el.classList.remove('dragging');
    el.classList.add('returning');

    requestAnimationFrame(() => {
      el.style.left = `${targetLeft}px`;
      el.style.top = `${targetTop}px`;
      el.style.width = `${targetW}px`;
      el.style.height = `${targetH}px`;
    });

    const finalize = () => {
      if (piece.placed) return;
      el.classList.remove('returning');
      el.style.left = '';
      el.style.top = '';
      el.style.width = `${pctW * 100}%`;
      el.style.height = `${pctH * 100}%`;
      piece.slotEl.appendChild(el);
    };

    setTimeout(finalize, 330);
  }

  function spawnSparkles(leftPct, topPct) {
    const emojis = ['✨', '⭐', '🌟', '💛', '💫'];
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      dot.textContent = emojis[i % emojis.length];
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 44;
      dot.style.left = `${leftPct}%`;
      dot.style.top = `${topPct}%`;
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      els.sparkleLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 750);
    }
  }

  function updateProgressStars() {
    const stars = els.progressStars.querySelectorAll('.p-star');
    stars.forEach((star, idx) => {
      star.classList.toggle('earned', idx < state.placedCount);
    });
  }

  /* ------------------------------------------------------------------------
     11. HINT & GUIDE CONTROLS
     ------------------------------------------------------------------------ */
  function clearHint() {
    state.hintPieceId = null;
    state.pieces.forEach((p) => {
      if (p.el) p.el.classList.remove('hint-wiggle');
      if (p.outlineEl) p.outlineEl.classList.remove('hint-glow');
    });
  }

  function triggerHint() {
    if (state.isCompleted) return;
    clearHint();

    const remaining = state.pieces.filter((p) => !p.placed);
    if (remaining.length === 0) return;

    const target = remaining[0];
    state.hintPieceId = target.id;
    target.el.classList.add('hint-wiggle');
    target.outlineEl.classList.add('hint-glow');
    Sound.hint();
  }

  function toggleGuide() {
    state.guideOn = !state.guideOn;
    els.guideBtn.classList.toggle('active', state.guideOn);
    els.ghostImage.classList.toggle('hidden', !state.guideOn);
    Sound.click();
  }

  function toggleSound() {
    state.soundOn = !state.soundOn;
    els.soundBtns.forEach((btn) => {
      btn.classList.toggle('muted', !state.soundOn);
      btn.querySelector('.btn-emoji').textContent = state.soundOn ? '🔊' : '🔇';
    });
    if (state.soundOn) {
      Sound.click();
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  /* ------------------------------------------------------------------------
     12. VICTORY CELEBRATION
     ------------------------------------------------------------------------ */
  function onPuzzleComplete() {
    state.isCompleted = true;
    const animal = ANIMALS[state.currentAnimalIndex];
    markCompleted(animal.id, state.level);

    // Smoothly fade in the seamless complete animal illustration & bounce the board
    els.completedImage.classList.add('visible');
    els.woodFrame.classList.add('celebrate');

    Sound.victory();
    launchConfetti();

    const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
    els.victoryTitle.textContent = `${praise} 🎉`;
    els.victorySubtitle.textContent = `${animal.emoji} ${animal.name} yapbozunu tamamladın!`;
    els.victoryImage.src = animal.image;
    els.victoryImage.alt = animal.name;

    setTimeout(() => {
      speakTurkish(`Aferin! Harika bir ${animal.name} yaptın!`);
      els.victoryOverlay.classList.add('show');
      els.victoryOverlay.setAttribute('aria-hidden', 'false');
    }, 680);
  }

  function hideVictory() {
    els.victoryOverlay.classList.remove('show');
    els.victoryOverlay.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     13. EVENT BINDINGS & INIT
     ------------------------------------------------------------------------ */
  function init() {
    renderHomeGrid();

    // Difficulty selectors (home + game)
    els.ageBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.click();
        setLevel(Number(btn.dataset.level));
      });
    });

    els.miniAgeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.click();
        setLevel(Number(btn.dataset.level));
      });
    });

    // Sound toggles
    els.soundBtns.forEach((btn) => {
      btn.addEventListener('click', toggleSound);
    });

    // Game topbar buttons
    els.backBtn.addEventListener('click', () => {
      Sound.click();
      showHome();
    });

    els.guideBtn.addEventListener('click', toggleGuide);
    els.hintBtn.addEventListener('click', triggerHint);

    els.restartBtn.addEventListener('click', () => {
      Sound.click();
      buildPuzzle();
    });

    // Victory buttons
    els.victoryNextBtn.addEventListener('click', () => {
      Sound.click();
      startPuzzle(state.currentAnimalIndex + 1);
    });

    els.victoryReplayBtn.addEventListener('click', () => {
      Sound.click();
      buildPuzzle();
    });

    els.victoryHomeBtn.addEventListener('click', () => {
      Sound.click();
      showHome();
    });

    // Responsive board resize
    window.addEventListener('resize', () => computeBoardSize());

    // Preload voices list on browsers that populate asynchronously
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    // Set initial level indicator
    setLevel(state.level);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
