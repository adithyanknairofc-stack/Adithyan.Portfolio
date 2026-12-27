/**
 * learning-curve.js
 * - Learning Curve (education / experience) timeline with scroll-driven spine fill
 * - Animated PCB circuit backdrop
 * - Rotating role line in the hero
 * - Scroll-reveal for cards
 *
 * To edit the timeline, change LEARNING_TIMELINE below (newest first).
 * `group` starts a new labelled cluster; `live: true` marks the current entry
 * (amber pulsing dot + "In Progress" badge).
 */

const LEARNING_TIMELINE = [
  {
    group: 'Industry Experience',
    title: 'Riod Logic Pvt Ltd',
    subtitle: 'Embedded Hardware Engineer · Feb 2025 – Present · Kochi, Kerala',
    live: true,
    bullets: [
      'Designing embedded hardware systems from concept to bring-up: schematic design, PCB layout and hardware validation.',
      'Developing 2–6 layer PCBs in Altium Designer, including high-speed interfaces such as USB 3.1 and MIPI display.',
      'Integrating RF and wireless modules (4G LTE, WiFi, GNSS and LoRa) into multi-layer PCB designs.',
      'Owning BOM generation, component selection and procurement; coordinating with firmware, mechanical teams and EMS manufacturers for production readiness.',
    ],
  },
  {
    title: 'Neona Embedded Labz',
    subtitle: 'Embedded Hardware Engineer · May 2024 – Dec 2024 · Kochi, Kerala',
    bullets: [
      'Designed a 4-layer LoRaWAN + GSM HAT module for Raspberry Pi in Altium Designer, with a focus on EMI/EMC.',
      'Worked on RF and cellular integration: LoRaWAN (SX1302 / SX1250) and GSM/LTE (EC25), validated against Semtech and Quectel reference designs.',
      'Took the board through PCB layout, BOM preparation and fabrication outputs (Gerber, NC drill, pick-and-place).',
    ],
  },
  {
    group: 'Formal Education',
    title: 'Indian Institute of Embedded Systems, Bangalore',
    subtitle: 'PG Diploma in Embedded System Design and Development · 2024',
    bullets: [
      'Hands-on training in microcontroller programming, PCB design and sensor integration.',
    ],
  },
  {
    title: 'University of Kerala',
    subtitle: 'MSc. Electronics · 2023',
    bullets: [
      'PG main project: Timetable Manager for Staff Rooms & Classrooms (ATmega328P), with the PCB designed in Proteus and fabricated by etching.',
      'PG mini project: Weather Monitoring System using ESP32.',
    ],
  },
  {
    title: 'University of Kerala',
    subtitle: 'BSc. Electronics · 2018',
    bullets: [
      'UG main project: Automatic Obstacle Avoidance Vehicle (ATmega16).',
      'UG mini project: Breath Alcohol Level Detector (LM3914).',
    ],
  },
];

const HERO_ROLES = [
  'Multi-Layer PCB Design',
  'High-Speed Layout · USB 3.1 · MIPI',
  'Schematic Design & Architecture',
  'RF & Wireless Integration',
  'Hardware Bring-Up & Validation',
  'Prototyping & EMS Coordination',
];

const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Learning Curve timeline                                              */
/* ------------------------------------------------------------------ */
function renderLearningTimeline() {
  const root = document.getElementById('learningTimeline');
  if (!root) return;

  LEARNING_TIMELINE.forEach((entry, index) => {
    if (entry.group) {
      const g = document.createElement('div');
      g.className = 'timeline__group' + (index === 0 ? ' timeline__group--first' : '');
      g.textContent = entry.group;
      if (entry.live || index === 0) g.classList.add('timeline__group--live');
      root.appendChild(g);
    }

    const item = document.createElement('article');
    item.className = 'timeline__item' + (entry.live ? ' timeline__item--live' : '');
    item.style.transitionDelay = `${(index % 3) * 0.1}s`;

    const dot = document.createElement('span');
    dot.className = 'timeline__dot';
    dot.setAttribute('aria-hidden', 'true');
    item.appendChild(dot);

    const head = document.createElement('div');
    head.className = 'timeline__head';
    const h = document.createElement('h3');
    h.className = 'timeline__title';
    h.textContent = entry.title;
    head.appendChild(h);
    if (entry.live) {
      const badge = document.createElement('span');
      badge.className = 'timeline__badge';
      badge.textContent = 'In Progress';
      head.appendChild(badge);
    }
    item.appendChild(head);

    const sub = document.createElement('p');
    sub.className = 'timeline__subtitle';
    sub.textContent = entry.subtitle;
    item.appendChild(sub);

    if (entry.bullets && entry.bullets.length) {
      const ul = document.createElement('ul');
      ul.className = 'timeline__bullets';
      entry.bullets.forEach(b => {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      item.appendChild(ul);
    }

    root.appendChild(item);
  });

  // Reveal each entry as it enters the viewport
  const items = root.querySelectorAll('.timeline__item, .timeline__group');
  if ('IntersectionObserver' in window && !PREFERS_REDUCED_MOTION) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -80px 0px' });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('is-visible'));
  }

  // Spine fill tracks the timeline's own transit through the viewport:
  // 0% when its top reaches 75% of the viewport, 100% when its bottom reaches 40%.
  const fill = document.getElementById('timelineFill');
  if (!fill) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = root.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.75;
    const end = vh * 0.4;
    const total = r.height + (start - end);
    const progressed = start - r.top;
    const p = Math.min(1, Math.max(0, progressed / total));
    fill.style.height = `calc(${(p * 100).toFixed(2)}% - ${(p * 20).toFixed(2)}px)`;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/* ------------------------------------------------------------------ */
/* Animated PCB backdrop                                                */
/* ------------------------------------------------------------------ */
const TRACES = [
  { d: 'M -20 140 L 210 140 L 250 180 L 470 180 L 510 140 L 1020 140', dur: 5.5 },
  { d: 'M -20 390 L 140 390 L 180 350 L 400 350 L 440 390 L 690 390 L 730 430 L 1020 430', dur: 7 },
  { d: 'M -20 640 L 250 640 L 290 600 L 550 600 L 590 640 L 1020 640', dur: 6.2 },
  { d: 'M 110 -20 L 110 250 L 150 290 L 150 520', dur: 4.8 },
  { d: 'M 850 -20 L 850 210 L 810 250 L 810 470 L 850 510 L 850 1020', dur: 6.8 },
  { d: 'M 490 -20 L 490 120', dur: 3.2 },
  { d: 'M 490 820 L 490 1020', dur: 3.6 },
  { d: 'M 630 640 L 630 780 L 670 820 L 900 820', dur: 5.9 },
];
const NODES = [
  [210, 140, 6], [510, 140, 5], [140, 390, 5], [440, 390, 6], [730, 430, 5], [250, 640, 5],
  [590, 640, 6], [150, 300, 4], [810, 250, 5], [810, 470, 4], [490, 120, 5], [490, 820, 5], [670, 820, 5],
];
const CHIPS = [
  { x: 400, y: 350, w: 88, h: 46, pins: 6 },
  { x: 770, y: 210, w: 70, h: 70, pins: 5 },
  { x: 250, y: 640, w: 64, h: 42, pins: 5 },
];
const BOOT_LOG = [
  'PWR: VIN 12.0V  rev-pol OK',
  'BUCK AP64501 -> 5V0 PG=1',
  'LDO 3V3 rail stable  ripple 12mV',
  'SWD: STM32F103 IDCODE 0x1BA01477',
  'I2C scan -> 0x51 PCF8563 RTC',
  'UART2 -> EC200U  AT OK  CSQ 23',
  'GNSS LC29H: fix 3D  sats 14',
  'USB3.1 SS link trained  5Gbps',
  'MIPI DSI lanes x4 locked',
  'DRC: 0 errors  0 warnings',
];

function buildCircuitBackground() {
  const bg = document.getElementById('circuitBg');
  if (!bg) return;
  const svg = bg.querySelector('.circuit-bg__traces');
  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent) => {
    const n = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (parent) parent.appendChild(n);
    return n;
  };

  const defs = el('defs', {}, svg);
  const glow = el('filter', { id: 'cbGlow', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
  el('feGaussianBlur', { stdDeviation: '4', result: 'blur' }, glow);
  const merge = el('feMerge', {}, glow);
  el('feMergeNode', { in: 'blur' }, merge);
  el('feMergeNode', { in: 'SourceGraphic' }, merge);
  const wire = el('linearGradient', { id: 'cbWire', x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
  el('stop', { offset: '0%', 'stop-color': 'rgba(0,255,148,0.42)' }, wire);
  el('stop', { offset: '100%', 'stop-color': 'rgba(89,255,185,0.10)' }, wire);
  const node = el('radialGradient', { id: 'cbNode', cx: '50%', cy: '50%', r: '50%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#e6fff4' }, node);
  el('stop', { offset: '45%', 'stop-color': '#00FF94' }, node);
  el('stop', { offset: '100%', 'stop-color': 'rgba(0,255,148,0)' }, node);

  const traces = el('g', { stroke: 'url(#cbWire)', fill: 'none', 'stroke-width': '1.6' }, svg);
  TRACES.forEach(t => el('path', { d: t.d, class: 'circuit-bg__wire' }, traces));

  if (!PREFERS_REDUCED_MOTION) {
    TRACES.forEach(t => {
      const c = el('circle', { r: '2.4', fill: '#e6fff4', filter: 'url(#cbGlow)', class: 'circuit-bg__pulse' }, svg);
      el('animateMotion', { dur: `${t.dur}s`, repeatCount: 'indefinite', path: t.d, rotate: 'auto' }, c);
    });
  }

  CHIPS.forEach((c, i) => {
    const left = c.x - c.w / 2;
    const top = c.y - c.h / 2;
    const gap = c.w / (c.pins + 1);
    const g = el('g', { class: 'circuit-bg__chip', style: `animation-delay:${i * 1.1}s` }, svg);
    for (let p = 0; p < c.pins; p++) {
      const px = left + gap * (p + 1);
      el('line', { x1: px, y1: top, x2: px, y2: top - 9, stroke: 'rgba(89,255,185,0.4)', 'stroke-width': 1.4 }, g);
      el('line', { x1: px, y1: top + c.h, x2: px, y2: top + c.h + 9, stroke: 'rgba(89,255,185,0.4)', 'stroke-width': 1.4 }, g);
    }
    el('rect', { x: left, y: top, width: c.w, height: c.h, rx: 5, fill: 'rgba(8,20,15,0.75)', stroke: 'rgba(89,255,185,0.4)', 'stroke-width': 1.3 }, g);
    el('circle', { cx: left + 8, cy: top + 8, r: 2.2, fill: 'rgba(89,255,185,0.55)' }, g);
    el('rect', { x: left + c.w / 4, y: top + c.h / 4, width: c.w / 2, height: c.h / 2, rx: 2, fill: 'none', stroke: 'rgba(89,255,185,0.2)', 'stroke-width': 1 }, g);
  });

  NODES.forEach(([x, y, r], i) => {
    el('circle', { cx: x, cy: y, r, fill: 'url(#cbNode)', filter: 'url(#cbGlow)', class: 'circuit-bg__node', style: `animation-delay:${(i % 6) * 0.5}s` }, svg);
  });

  bg.querySelectorAll('.circuit-bg__log-track').forEach(track => {
    [...BOOT_LOG, ...BOOT_LOG].forEach(line => {
      const d = document.createElement('div');
      d.className = 'circuit-bg__log-line';
      d.textContent = line;
      track.appendChild(d);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Hero rotating role                                                   */
/* ------------------------------------------------------------------ */
function initHeroRoles() {
  const el = document.getElementById('heroRole');
  if (!el || PREFERS_REDUCED_MOTION) return;
  let i = 0;
  el.textContent = HERO_ROLES[0];
  setInterval(() => {
    el.classList.add('is-leaving');
    setTimeout(() => {
      i = (i + 1) % HERO_ROLES.length;
      el.textContent = HERO_ROLES[i];
      el.classList.remove('is-leaving');
      el.classList.add('is-entering');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-entering')));
    }, 400);
  }, 2800);
}

/* ------------------------------------------------------------------ */
/* Scroll reveal for existing cards                                     */
/* ------------------------------------------------------------------ */
function initReveals() {
  const targets = document.querySelectorAll('.technical_expertise-card__box, .work, .contact__form, .contact__illustration');
  if (!('IntersectionObserver' in window) || PREFERS_REDUCED_MOTION) return;
  targets.forEach((t, i) => {
    t.classList.add('reveal-up');
    t.style.transitionDelay = `${(i % 3) * 0.08}s`;
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px' });
  targets.forEach(t => io.observe(t));
}

/* ------------------------------------------------------------------ */
/* Live clock (top-left of the navbar) + auto-updating footer year      */
/* ------------------------------------------------------------------ */
function initClock() {
  const timeEl = document.getElementById('clockTime');
  const ampmEl = document.getElementById('clockAmPm');
  const dayEl = document.getElementById('clockDay');
  const dateEl = document.getElementById('clockDate');
  if (!timeEl) return;
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pad = n => String(n).padStart(2, '0');

  const tick = () => {
    const now = new Date();
    const h = now.getHours();
    timeEl.textContent = `${pad(h % 12 || 12)}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    ampmEl.textContent = h < 12 ? 'AM' : 'PM';
    dayEl.textContent = DAYS[now.getDay()];
    dateEl.textContent = `${pad(now.getDate())} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    updateYear(now);
    // re-align to the start of the next second so it never drifts
    setTimeout(tick, 1000 - now.getMilliseconds());
  };
  tick();
}

function updateYear(now = new Date()) {
  document.querySelectorAll('.js-year').forEach(el => {
    el.textContent = now.getFullYear();
  });
}

/* ------------------------------------------------------------------ */
/* Compact navbar on scroll + call button with WhatsApp fallback        */
/* ------------------------------------------------------------------ */
function initCompactNav() {
  const nav = document.getElementById('navBar');
  if (!nav) return;
  // In the compact bar, slide the clock group left into the empty side margin
  const container = nav.querySelector('.container');
  const setShift = () => {
    if (!container) return;
    const shift = Math.max(0, container.offsetLeft - 16);
    nav.style.setProperty('--nav-left-shift', shift + 'px');
  };
  setShift();
  window.addEventListener('resize', setShift);
  const THRESHOLD = 80;
  let ticking = false;
  const update = () => {
    ticking = false;
    const compact = window.scrollY > THRESHOLD;
    if (compact !== nav.classList.contains('nav--compact')) {
      nav.classList.toggle('nav--compact', compact);
      document.body.classList.toggle('nav-scrolled', compact);
      if (!compact) closeCallCard();
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

function closeCallCard() {
  const btn = document.getElementById('navCallBtn');
  const card = document.getElementById('navCallCard');
  if (!btn || !card || card.hidden) return;
  card.classList.remove('is-open');
  btn.setAttribute('aria-expanded', 'false');
  setTimeout(() => { if (!card.classList.contains('is-open')) card.hidden = true; }, 250);
}

function initCallButton() {
  const wrap = document.getElementById('navCall');
  const btn = document.getElementById('navCallBtn');
  const card = document.getElementById('navCallCard');
  const copy = document.getElementById('navCallCopy');
  if (!wrap || !btn || !card) return;

  // Desktop: sits in the navbar next to the clock. Tablet/phone: floating button, bottom-right.
  const navLeft = wrap.parentElement;
  const mq = window.matchMedia('(min-width: 62em)');
  const place = () => {
    closeCallCard();
    if (mq.matches) { navLeft.appendChild(wrap); wrap.classList.remove('nav__call--floating'); }
    else { document.body.appendChild(wrap); wrap.classList.add('nav__call--floating'); }
  };
  place();
  if (mq.addEventListener) mq.addEventListener('change', place); else mq.addListener(place);

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (card.hidden) {
      card.hidden = false;
      requestAnimationFrame(() => card.classList.add('is-open'));
      btn.setAttribute('aria-expanded', 'true');
    } else {
      closeCallCard();
    }
  });
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) closeCallCard(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCallCard(); });


  // Email: pick a mail app
  const mailBtn = document.getElementById('navMailBtn');
  const mailList = document.getElementById('navMailList');
  const mailCopy = document.getElementById('navMailCopy');
  if (mailBtn && mailList) {
    mailBtn.addEventListener('click', () => {
      const open = mailList.hidden;
      mailList.hidden = !open;
      mailBtn.setAttribute('aria-expanded', String(open));
    });
    btn.addEventListener('click', () => { mailList.hidden = true; mailBtn.setAttribute('aria-expanded', 'false'); });
  }
  if (mailCopy) {
    mailCopy.addEventListener('click', () => {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText('adithyanknair.ofc@gmail.com').then(() => {
        mailCopy.textContent = 'Copied ✓';
        setTimeout(() => { mailCopy.textContent = 'Copy address'; }, 1800);
      }, () => {});
    });
  }
  if (copy) {
    copy.addEventListener('click', () => {
      const done = () => {
        copy.textContent = 'Copied ✓';
        setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText('+919188708035').then(done, () => {});
    });
  }
}

function initEnhancements() {
  updateYear();
  initClock();
  initCompactNav();
  initCallButton();
  buildCircuitBackground();
  renderLearningTimeline();
  initHeroRoles();
  // Work cards are injected by index.js (also deferred and loaded first), so they exist now.
  initReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEnhancements);
} else {
  initEnhancements();
}
