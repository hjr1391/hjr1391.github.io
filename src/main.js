import {
  PROFILE,
  SWARM_PAPER,
  THREE_PILLARS,
  VALUE_OFFERS,
  CAREER_HIGHLIGHTS,
  GROWTH_TIMELINE,
  YEARLY_EVOLUTION,
  BSIDE_LOVES,
  MOMENTS_QUOTES,
  BLOG_POSTS,
  WORKS_ITEMS
} from './data.js';
import { createMakerStudioScene } from './scene3d.js';

let studioApi = null;

// ==================== 1. 共享 32x32 LED 点阵渲染器 ====================
const ledSourceCanvas = document.createElement('canvas');
ledSourceCanvas.width = 352;
ledSourceCanvas.height = 352;
const ledCtx = ledSourceCanvas.getContext('2d');

const offLed = document.createElement('canvas');
offLed.width = 32;
offLed.height = 32;
const octx = offLed.getContext('2d');

let ledText = '今晴\n3-14';
let ledColor = '#fbbf24';

function drawHeart(x0, y0) {
  const pattern = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
  octx.fillStyle = '#ffffff';
  pattern.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') octx.fillRect(x0 + c, y0 + r, 1, 1);
    }
  });
}

function renderLedMatrix(text, color) {
  ledText = text;
  ledColor = color;

  octx.fillStyle = '#000000';
  octx.fillRect(0, 0, 32, 32);

  const lines = text.split('\n');
  octx.fillStyle = '#ffffff';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';

  if (text === '♥G\n♥F') {
    drawHeart(4, 4);
    octx.font = 'bold 12px monospace';
    octx.fillText('G', 22, 9);
    drawHeart(4, 19);
    octx.fillText('F', 22, 24);
  } else if (lines.length === 2) {
    octx.font = '500 13px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    octx.fillText(lines[0], 16, 8.5);
    octx.font = '600 12px "PingFang SC", monospace';
    octx.fillText(lines[1], 16, 24);
  } else if (text.length >= 3) {
    octx.font = '500 13px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    octx.fillText(text.slice(0, 2), 16, 8.5);
    octx.fillText(text.slice(2, 4), 16, 24);
  } else {
    octx.font = '500 13px "PingFang SC", sans-serif';
    octx.fillText(text.slice(0, 2), 16, 16);
  }

  const imgData = octx.getImageData(0, 0, 32, 32).data;
  ledCtx.fillStyle = '#090807';
  ledCtx.fillRect(0, 0, 352, 352);

  const pitch = 11;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const idx = (y * 32 + x) * 4;
      const lum = imgData[idx];
      const cx = x * pitch + 5.5;
      const cy = y * pitch + 5.5;

      ledCtx.beginPath();
      ledCtx.arc(cx, cy, 3.8, 0, Math.PI * 2);
      if (lum > 125) {
        ledCtx.fillStyle = color;
        ledCtx.shadowColor = color;
        ledCtx.shadowBlur = 7;
        ledCtx.fill();
        ledCtx.shadowBlur = 0;
      } else {
        ledCtx.fillStyle = '#1e1915';
        ledCtx.fill();
      }
    }
  }

  const preview = document.getElementById('drawerLedPreview');
  if (preview) {
    const pctx = preview.getContext('2d');
    pctx.drawImage(ledSourceCanvas, 0, 0, preview.width, preview.height);
  }

  if (studioApi) studioApi.refreshLedTexture();
}

// ==================== 2. 实时自组织集群涌现引擎（3D圆盘 + 互动沙盒同步） ====================
const swarmSourceCanvas = document.createElement('canvas');
swarmSourceCanvas.width = 280;
swarmSourceCanvas.height = 280;
const swarmCtx = swarmSourceCanvas.getContext('2d');

const SWARM_COLORS = [
  '#38bdf8', '#f472b6', '#fbbf24', '#34d399',
  '#a78bfa', '#fb7185', '#22d3ee', '#f97316'
];

const NUM_AGENTS = 36;
const TRAIL_LEN = 18;
let swarmCoupling = 0.82;
let swarmNoise = 0.14;
let swarmOrderM = 0;
let swarmAgents = [];

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function scrambleSwarm() {
  swarmAgents = [];
  for (let i = 0; i < NUM_AGENTS; i++) {
    const rad = 0.18 + Math.sqrt(Math.random()) * 0.62;
    const phi = Math.random() * Math.PI * 2;
    const x = Math.cos(phi) * rad;
    const y = Math.sin(phi) * rad;
    const theta = Math.random() * Math.PI * 2;
    swarmAgents.push({
      x,
      y,
      theta,
      color: SWARM_COLORS[i % SWARM_COLORS.length],
      trail: [{ x, y }]
    });
  }
}

function stepSwarm() {
  const n = swarmAgents.length;
  const nextThetas = new Array(n);
  const speed = 0.024;
  const maxTurn = 0.24;

  for (let i = 0; i < n; i++) {
    const a = swarmAgents[i];
    // Find 3 nearest neighbors (nearest-one weighted highest, matching LabVIEW strategy)
    let n1 = -1, n2 = -1, n3 = -1;
    let d1 = 99, d2 = 99, d3 = 99;
    let repX = 0;
    let repY = 0;

    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const b = swarmAgents[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 0.14 && dist > 0.0001) {
        const push = (0.14 - dist) / 0.14;
        repX -= (dx / dist) * push * 1.45;
        repY -= (dy / dist) * push * 1.45;
      }

      if (dist < d1) {
        d3 = d2; n3 = n2;
        d2 = d1; n2 = n1;
        d1 = dist; n1 = j;
      } else if (dist < d2) {
        d3 = d2; n3 = n2;
        d2 = dist; n2 = j;
      } else if (dist < d3) {
        d3 = dist; n3 = j;
      }
    }

    let vx = Math.cos(a.theta) * 0.48 + repX;
    let vy = Math.sin(a.theta) * 0.48 + repY;

    // Nearest-one & top-3 local information coupling
    const nbrs = [
      { idx: n1, w: 0.62, dist: d1 },
      { idx: n2, w: 0.24, dist: d2 },
      { idx: n3, w: 0.14, dist: d3 }
    ];
    for (const nb of nbrs) {
      if (nb.idx < 0) continue;
      const b = swarmAgents[nb.idx];
      // Heading alignment
      vx += Math.cos(b.theta) * nb.w * swarmCoupling * 2.15;
      vy += Math.sin(b.theta) * nb.w * swarmCoupling * 2.15;
      // Gentle cohesion when slightly far
      if (nb.dist > 0.24 && nb.dist < 0.95) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        vx += (dx / nb.dist) * nb.w * swarmCoupling * 0.55;
        vy += (dy / nb.dist) * nb.w * swarmCoupling * 0.55;
      }
    }

    // Circular arena wall interaction (tangential steering + gentle inward confinement)
    const r = Math.hypot(a.x, a.y);
    if (r > 0.04) {
      const rx = a.x / r;
      const ry = a.y / r;
      const cvx = Math.cos(a.theta);
      const cvy = Math.sin(a.theta);
      const cross = rx * cvy - ry * cvx;
      const sense = cross >= 0 ? 1 : -1;
      const tx = -ry * sense;
      const ty = rx * sense;

      if (r > 0.64) {
        const wallForce = Math.min(1.6, (r - 0.64) / 0.22);
        const tangWeight = 0.25 + 0.95 * swarmCoupling;
        vx += tx * wallForce * tangWeight - rx * wallForce * 1.15;
        vy += ty * wallForce * tangWeight - ry * wallForce * 1.15;
      } else if (r < 0.26) {
        // Gentle core clearance so ring forms naturally like the lab arena
        vx += rx * 0.35 * swarmCoupling;
        vy += ry * 0.35 * swarmCoupling;
      }
    }

    let targetAngle = Math.atan2(vy, vx);
    targetAngle += (Math.random() * 2 - 1) * swarmNoise * 0.85;

    let diff = wrapAngle(targetAngle - a.theta);
    if (diff > maxTurn) diff = maxTurn;
    if (diff < -maxTurn) diff = -maxTurn;
    nextThetas[i] = wrapAngle(a.theta + diff);
  }

  let angMomSum = 0;
  for (let i = 0; i < n; i++) {
    const a = swarmAgents[i];
    a.theta = nextThetas[i];
    a.x += Math.cos(a.theta) * speed;
    a.y += Math.sin(a.theta) * speed;

    const r = Math.hypot(a.x, a.y);
    if (r > 0.90) {
      a.x = (a.x / r) * 0.90;
      a.y = (a.y / r) * 0.90;
      // Reflect tangentially
      const phi = Math.atan2(a.y, a.x);
      const cross = Math.cos(phi) * Math.sin(a.theta) - Math.sin(phi) * Math.cos(a.theta);
      a.theta = wrapAngle(phi + (cross >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5));
    }

    a.trail.push({ x: a.x, y: a.y });
    if (a.trail.length > TRAIL_LEN) a.trail.shift();

    const rr = Math.max(Math.hypot(a.x, a.y), 0.05);
    angMomSum += (a.x * Math.sin(a.theta) - a.y * Math.cos(a.theta)) / rr;
  }

  swarmOrderM = Math.min(1, Math.abs(angMomSum / n));
}

function drawSwarm() {
  const W = swarmSourceCanvas.width;
  const H = swarmSourceCanvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const R = W * 0.455;

  // Deep circular lab dish background
  swarmCtx.fillStyle = '#071120';
  swarmCtx.fillRect(0, 0, W, H);

  const grad = swarmCtx.createRadialGradient(cx, cy, 8, cx, cy, R);
  grad.addColorStop(0, '#0d1e36');
  grad.addColorStop(0.72, '#081325');
  grad.addColorStop(1, '#040914');
  swarmCtx.fillStyle = grad;
  swarmCtx.beginPath();
  swarmCtx.arc(cx, cy, R, 0, Math.PI * 2);
  swarmCtx.fill();

  // Concentric radar reference circles & axes
  swarmCtx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  swarmCtx.lineWidth = 1;
  [0.34, 0.67, 0.96].forEach(frac => {
    swarmCtx.beginPath();
    swarmCtx.arc(cx, cy, R * frac, 0, Math.PI * 2);
    swarmCtx.stroke();
  });

  swarmCtx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
  swarmCtx.beginPath();
  swarmCtx.moveTo(cx - R, cy);
  swarmCtx.lineTo(cx + R, cy);
  swarmCtx.moveTo(cx, cy - R);
  swarmCtx.lineTo(cx, cy + R);
  swarmCtx.stroke();

  // Draw colorful multi-agent trajectories (echoing 自组织.mp4 XY plots)
  for (const a of swarmAgents) {
    const tr = a.trail;
    if (tr.length > 1) {
      for (let k = 1; k < tr.length; k++) {
        const p0 = tr[k - 1];
        const p1 = tr[k];
        const alpha = (k / tr.length) * 0.85;
        swarmCtx.strokeStyle = a.color;
        swarmCtx.globalAlpha = alpha;
        swarmCtx.lineWidth = 1.4 + (k / tr.length) * 1.4;
        swarmCtx.beginPath();
        swarmCtx.moveTo(cx + p0.x * R, cy + p0.y * R);
        swarmCtx.lineTo(cx + p1.x * R, cy + p1.y * R);
        swarmCtx.stroke();
      }
    }

    // Glowing agent head
    const px = cx + a.x * R;
    const py = cy + a.y * R;
    swarmCtx.globalAlpha = 1;
    swarmCtx.fillStyle = a.color;
    swarmCtx.beginPath();
    swarmCtx.arc(px, py, 3.6, 0, Math.PI * 2);
    swarmCtx.fill();

    swarmCtx.fillStyle = '#ffffff';
    swarmCtx.beginPath();
    swarmCtx.arc(px + Math.cos(a.theta) * 1.2, py + Math.sin(a.theta) * 1.2, 1.5, 0, Math.PI * 2);
    swarmCtx.fill();
  }
  swarmCtx.globalAlpha = 1;

  // Outer luminous cyan bezel
  swarmCtx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  swarmCtx.lineWidth = 2.5;
  swarmCtx.beginPath();
  swarmCtx.arc(cx, cy, R, 0, Math.PI * 2);
  swarmCtx.stroke();

  // Sync to drawer preview canvas if open
  const preview = document.getElementById('drawerSwarmPreview');
  if (preview) {
    const pctx = preview.getContext('2d');
    pctx.drawImage(swarmSourceCanvas, 0, 0, preview.width, preview.height);

    const valEl = document.getElementById('swarmOrderVal');
    const barEl = document.getElementById('swarmOrderBar');
    const stEl = document.getElementById('swarmOrderState');
    if (valEl) valEl.textContent = swarmOrderM.toFixed(2);
    if (barEl) barEl.style.width = Math.round(swarmOrderM * 100) + '%';
    if (stEl) {
      if (swarmOrderM >= 0.72) {
        stEl.textContent = '稳定涡旋涌现';
        stEl.style.color = '#34d399';
      } else if (swarmOrderM >= 0.42) {
        stEl.textContent = '局部聚拢过渡';
        stEl.style.color = '#fbbf24';
      } else {
        stEl.textContent = '无序探索态';
        stEl.style.color = '#fb7185';
      }
    }
  }

  if (studioApi) studioApi.refreshSwarmTexture();
}

let lastSwarmTime = 0;
function swarmLoop(ts) {
  requestAnimationFrame(swarmLoop);
  if (ts - lastSwarmTime < 34) return;
  lastSwarmTime = ts;
  stepSwarm();
  drawSwarm();
}

// ==================== 3. 渲染清晰主线与各视图内容 ====================
function focusAndOpenStation(key) {
  const homeView = document.getElementById('view-home');
  if (!homeView.classList.contains('active')) {
    navigate('home');
  }
  document.querySelectorAll('[data-cam]').forEach(b => {
    b.classList.toggle('active', b.dataset.cam === key);
  });
  if (studioApi) studioApi.focusStation(key);
  openStationDrawer(key);
}

function initStaticViews() {
  // Badges
  document.getElementById('heroBadges').innerHTML = PROFILE.badges
    .map((b, i) => `<span class="badge-chip ${i === 1 || i === 2 ? 'teal' : ''}">${b}</span>`)
    .join('');

  // Three Pillars on Left Spine
  document.getElementById('pillarsContainer').innerHTML = THREE_PILLARS.map(p => `
    <div class="pillar-card" data-focus="${p.focusKey}">
      <div class="pillar-tag">${p.tag}</div>
      <div class="pillar-title">${p.title}</div>
      <p class="pillar-desc">${p.summary}</p>
      <span class="pillar-link">${p.actionLabel}</span>
    </div>
  `).join('');

  document.querySelectorAll('.pillar-card').forEach(el => {
    el.addEventListener('click', () => {
      focusAndOpenStation(el.dataset.focus);
    });
  });

  // Value Offers (3-column "我能为你提供什么")
  const offerGridHtml = VALUE_OFFERS.map(v => `
    <div class="offer-card">
      <div class="offer-who">${v.who}</div>
      <p class="offer-desc">${v.offer}</p>
      <button class="btn small" data-tview="${v.targetView || ''}" data-tdrawer="${v.targetDrawer || ''}">${v.cta} →</button>
    </div>
  `).join('');
  document.getElementById('homeOffersGrid').innerHTML = offerGridHtml;
  document.getElementById('careerOffersGrid').innerHTML = offerGridHtml;

  document.querySelectorAll('.offer-card button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tview) navigate(btn.dataset.tview);
      if (btn.dataset.tdrawer) focusAndOpenStation(btn.dataset.tdrawer);
    });
  });

  // Career Highlights
  document.getElementById('careerGrid').innerHTML = CAREER_HIGHLIGHTS.map(c => `
    <div class="career-card">
      <div class="career-kicker">${c.kicker}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
  `).join('');

  // Growth Timeline (2015 - 2026)
  const timelineEl = document.getElementById('timelineContainer');
  if (timelineEl) {
    timelineEl.innerHTML = GROWTH_TIMELINE.map(item => `
      <div class="timeline-item">
        <div class="tl-period">${item.period}</div>
        <div class="tl-card">
          <span class="tl-tag">${item.tag}</span>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // Yearly Evolution (1,180+ Diaries)
  const evoEl = document.getElementById('yearlyEvolutionGrid');
  if (evoEl) {
    evoEl.innerHTML = YEARLY_EVOLUTION.map(e => `
      <div class="evo-step">
        <span class="evo-year">${e.year}</span>
        <strong class="evo-word">${e.word}</strong>
        <p class="evo-note">${e.note}</p>
      </div>
    `).join('');
  }

  // Moments & Thinking Quotes
  const momentsEl = document.getElementById('momentsQuotesGrid');
  if (momentsEl) {
    momentsEl.innerHTML = MOMENTS_QUOTES.map(q => `
      <div class="quote-card">
        <div class="quote-tag">${q.tag}</div>
        <blockquote>“${q.quote}”</blockquote>
        <p class="quote-note">${q.note}</p>
      </div>
    `).join('');
  }

  // B-Side Loves (Hua Chenyu / One Piece / Travel)
  const bsideEl = document.getElementById('bsideGrid');
  if (bsideEl) {
    bsideEl.innerHTML = BSIDE_LOVES.map(item => `
      <div class="bside-card">
        <div class="bside-top">
          <span class="bside-icon">${item.icon}</span>
          <span class="bside-tag">${item.tag}</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    `).join('');
  }

  // Now list
  document.getElementById('nowListHome').innerHTML = PROFILE.nowList
    .map(item => `<li>${item}</li>`)
    .join('');

  // Dynamic Dedao days hydration (auto-increments daily from 2026-11-24 = 3607)
  document.querySelectorAll('[data-dedao-days]').forEach(el => {
    el.textContent = PROFILE.dedaoDaysFmt;
  });

  // Blog lists
  renderPostList('homeBlogList', BLOG_POSTS.slice(0, 4));
  renderPostList('allBlogList', BLOG_POSTS);
}

let worksRendered = false;
function ensureWorksRendered() {
  if (worksRendered) return;
  worksRendered = true;
  renderWorksGrid();
  hydrateGitHubStars();
}

function toThumbSrc(src) {
  const file = src.split('/').pop() || '';
  const base = file.replace(/\.[^.]+$/, '');
  return `./assets/thumbs/${base}.webp`;
}

// ==================== LIGHTBOX STATE ====================
let lbItems = [];
let lbIdx = 0;

function openLightbox(items, startIdx = 0) {
  if (!items || !items.length) return;
  lbItems = items;
  lbIdx = Math.max(0, Math.min(startIdx, items.length - 1));
  const modal = document.getElementById('mediaLightbox');
  if (!modal) return;
  renderLightboxFrame();
  modal.classList.add('open');
}

function closeLightbox() {
  const modal = document.getElementById('mediaLightbox');
  if (modal) modal.classList.remove('open');
}

function renderLightboxFrame() {
  const cur = lbItems[lbIdx];
  if (!cur) return;
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCap');
  const cnt = document.getElementById('lightboxCount');
  const prev = document.getElementById('lightboxPrevBtn');
  const next = document.getElementById('lightboxNextBtn');
  img.src = cur.src;
  img.alt = cur.cap || '';
  cap.textContent = cur.cap || '';
  cnt.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : '';
  prev.classList.toggle('hidden', lbItems.length <= 1);
  next.classList.toggle('hidden', lbItems.length <= 1);
}

function initLightbox() {
  const modal = document.getElementById('mediaLightbox');
  if (!modal) return;
  document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrevBtn').addEventListener('click', () => {
    if (lbItems.length <= 1) return;
    lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
    renderLightboxFrame();
  });
  document.getElementById('lightboxNextBtn').addEventListener('click', () => {
    if (lbItems.length <= 1) return;
    lbIdx = (lbIdx + 1) % lbItems.length;
    renderLightboxFrame();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft' && lbItems.length > 1) {
      lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
      renderLightboxFrame();
    } else if (e.key === 'ArrowRight' && lbItems.length > 1) {
      lbIdx = (lbIdx + 1) % lbItems.length;
      renderLightboxFrame();
    }
  });

  // Also allow click-to-zoom on Lifelong Learning gallery images
  document.querySelectorAll('.life-media img').forEach(img => {
    img.addEventListener('click', () => {
      openLightbox([{ src: img.src, cap: img.alt || '' }], 0);
    });
  });
}

function renderWorksGrid() {
  const grid = document.getElementById('worksGrid');
  if (!grid) return;

  grid.innerHTML = WORKS_ITEMS.map(item => {
    const first = item.images[0];
    const hasMulti = item.images.length > 1;
    const thumbsHtml = hasMulti
      ? `<div class="card-thumbs">${item.images.map((im, i) => `
          <button type="button" class="card-thumb ${i === 0 ? 'active' : ''}" data-thumb-idx="${i}" aria-label="切换图 ${i + 1}">
            <img src="${toThumbSrc(im.src)}" alt="${im.cap}" loading="lazy" />
          </button>
        `).join('')}</div>`
      : '';

    const actions = [];
    if (item.demoUrl) {
      actions.push(`<a class="btn warm small" href="${item.demoUrl}" target="_blank" rel="noopener">${item.demoLabel}</a>`);
    }
    if (item.repo) {
      actions.push(`<a class="btn small" href="https://github.com/${item.repo}" target="_blank" rel="noopener">🐙 GitHub 源码 <span class="gh-star" data-gh-star="${item.repo}"></span></a>`);
    }
    if (item.drawerKey) {
      actions.push(`<button class="btn primary small" data-open-drawer="${item.drawerKey}">${item.drawerLabel}</button>`);
    }

    return `
      <article class="work-card" data-work-id="${item.id}" data-wcat="${item.cats.join(' ')}">
        <div class="card-media ${first.contain ? 'contain' : ''}" data-active-idx="0" title="点击查看大图">
          <img src="${first.src}" alt="${first.cap}" />
          <span class="media-zoom-pill">${hasMulti ? `🔍 1 / ${item.images.length}` : '🔍 大图'}</span>
          <span class="media-tag">${first.cap}</span>
        </div>
        ${thumbsHtml}
        <div class="card-body">
          <div class="work-meta-row">
            <span class="work-status ${item.statusTone || ''}">${item.status}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.desc}</p>
          <div class="hl-note">${item.note}</div>
          ${actions.length ? `<div class="card-actions">${actions.join('')}</div>` : ''}
        </div>
      </article>
    `;
  }).join('');

  // Bind thumbnail switcher + click-to-zoom lightbox + drawer buttons
  grid.querySelectorAll('.work-card').forEach(card => {
    const item = WORKS_ITEMS.find(w => w.id === card.dataset.workId);
    if (!item) return;
    const media = card.querySelector('.card-media');
    const mainImg = media.querySelector('img');
    const capEl = media.querySelector('.media-tag');
    const zoomPill = media.querySelector('.media-zoom-pill');

    card.querySelectorAll('.card-thumb').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.thumbIdx);
        const target = item.images[idx];
        if (!target) return;
        mainImg.src = target.src;
        mainImg.alt = target.cap;
        capEl.textContent = target.cap;
        media.dataset.activeIdx = String(idx);
        media.classList.toggle('contain', Boolean(target.contain));
        if (zoomPill && item.images.length > 1) {
          zoomPill.textContent = `🔍 ${idx + 1} / ${item.images.length}`;
        }
        card.querySelectorAll('.card-thumb').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    media.addEventListener('click', () => {
      const idx = Number(media.dataset.activeIdx || 0);
      openLightbox(item.images, idx);
    });
  });

  grid.querySelectorAll('[data-open-drawer]').forEach(btn => {
    btn.addEventListener('click', () => focusAndOpenStation(btn.dataset.openDrawer));
  });
}

async function hydrateGitHubStars() {
  const applyMap = (starMap) => {
    document.querySelectorAll('[data-gh-star]').forEach(el => {
      const key = el.dataset.ghStar;
      if (Object.prototype.hasOwnProperty.call(starMap, key) && starMap[key] > 0) {
        el.textContent = `★ ${starMap[key]}`;
      }
    });
  };

  try {
    const cacheKey = 'gh_stars_hjr1391_v1';
    const raw = sessionStorage.getItem(cacheKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts < 10 * 60 * 1000 && parsed.stars) {
        applyMap(parsed.stars);
        return;
      }
    }
    const resp = await fetch(`https://api.github.com/users/${PROFILE.githubUser}/repos?per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!resp.ok) return;
    const repos = await resp.json();
    const starMap = {};
    if (Array.isArray(repos)) {
      repos.forEach(r => {
        if (r && r.full_name) starMap[r.full_name] = Number(r.stargazers_count || 0);
      });
    }
    sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), stars: starMap }));
    applyMap(starMap);
  } catch {
    // Offline or API rate-limited: silently omit star counters
  }
}

function renderPostList(targetId, posts) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = posts.map(p => `
    <article class="post-row" data-slug="${p.slug}">
      <div class="post-meta-col">
        <span class="post-date">${p.date}</span>
        <span class="post-cat ${p.catClass}">${p.category}</span>
      </div>
      <div>
        <h3>${p.title}</h3>
        <p class="post-excerpt">${p.excerpt}</p>
      </div>
      <span class="post-read">读全文 · ${p.readTime} →</span>
    </article>
  `).join('');

  el.querySelectorAll('.post-row').forEach(row => {
    row.addEventListener('click', () => openPost(row.dataset.slug));
  });
}

// ==================== 4. 3D 书桌物件联动抽屉（Station Drawer） ====================
const STATION_DRAWERS = {
  swarm: {
    badge: '03 · 科学原点 · 复杂性科学与自组织涌现',
    title: '没有指挥官，秩序如何自己“长”出来？',
    render: () => `
      <div class="paper-box">
        <div class="paper-meta">${SWARM_PAPER.journal} · ${SWARM_PAPER.award}</div>
        <div class="paper-cite">${SWARM_PAPER.citation}</div>
        <div class="paper-sub">${SWARM_PAPER.lab} · 与恩师刘磊老师早八晚十抠代码、春节向日葵+UiBot 跑 3080 炼丹留档</div>
      </div>

      <p class="dr-lead">${SWARM_PAPER.summary}</p>

      <div class="dr-img-grid" style="align-items:center;">
        <img src="./assets/exp-swarm-attention-single.jpg" alt="深度网络学出的扇形感知视野 attention 热力图" style="aspect-ratio:1/1;object-fit:contain;background:#fff;" />
        <img src="./assets/exp-swarm-nas-log.jpg" alt="凌晨一点到三点跑通的实验文件夹" style="aspect-ratio:1/1;object-fit:cover;object-position:left center;" />
      </div>

      <div class="dr-video-wrap">
        <video src="./assets/self-organization.mp4" poster="./assets/exp-swarm-vortex.jpg" controls loop muted playsinline preload="metadata"></video>
        <div class="dr-video-cap">原版实验录屏（自组织.mp4 · LabVIEW 仿真/实验平台 · nearest-one 策略）</div>
      </div>

      <div class="dr-swarm-panel">
        <div class="swarm-panel-head">
          <span>🌀 实时互动涌现沙盒（同步 3D 书桌圆盘）</span>
          <span class="swarm-m-badge">序参量 M = <strong id="swarmOrderVal">${swarmOrderM.toFixed(2)}</strong> · <em id="swarmOrderState">稳定涡旋涌现</em></span>
        </div>

        <div class="swarm-order-track">
          <div class="swarm-order-bar" id="swarmOrderBar" style="width:${Math.round(swarmOrderM * 100)}%"></div>
        </div>

        <div class="swarm-sandbox-row">
          <canvas id="drawerSwarmPreview" width="176" height="176"></canvas>
          <div class="swarm-controls">
            <label class="slider-row">
              <span>邻域耦合强度 <strong id="swarmCouplingText">${swarmCoupling.toFixed(2)}</strong></span>
              <input type="range" id="swarmCouplingRange" min="0" max="100" value="${Math.round(swarmCoupling * 100)}" />
            </label>
            <label class="slider-row">
              <span>个体转向噪声 <strong id="swarmNoiseText">${swarmNoise.toFixed(2)}</strong></span>
              <input type="range" id="swarmNoiseRange" min="0" max="100" value="${Math.round(swarmNoise * 100)}" />
            </label>
            <div class="swarm-presets">
              <button class="led-chip active" id="btnSwarmScramble">🎲 打乱重聚</button>
              <button class="led-chip" id="btnSwarmVortex">🌪️ 强耦合</button>
              <button class="led-chip" id="btnSwarmChaos">🌫️ 高噪声</button>
            </div>
          </div>
        </div>
      </div>

      <div class="dr-actions">
        <button class="btn primary" data-action="go-post" data-slug="swarm-emergence-origin">📖 读完整科研初心手记 →</button>
        <a class="btn" href="https://github.com/hjr1391/AgentNet" target="_blank" rel="noopener">🐙 GitHub (AgentNet)</a>
        <button class="btn" data-action="go-career">🧭 跨界时间线</button>
      </div>
    `
  },
  arm: {
    badge: '01 · 芯片与具身主业',
    title: '国产 RISC-V 边缘 AI SoC 的 0→1 商业闭环探索',
    render: () => `
      <p class="dr-lead">核心在探索国产 RISC-V 边缘 AI SoC（EA6530 / TopsBot）从 0 到 1 的商业落地闭环——一手深入前沿听懂真实客户，一手自己动手把芯片能力跑成真机方案。</p>
      <div class="dr-img-grid">
        <img src="./assets/exp-04-robot-arm.jpg" alt="SO101 机械臂自主抓取" />
        <img src="./assets/exp-05-gesture-webviz.webp" alt="WebViz 15FPS 65ms 手势识别" />
      </div>
      <ul class="dr-list">
        <li><strong>市场前沿调研 → 给研发提供产品输入：</strong>深入机器人“小脑”、AI 医疗与智能安防一线，高频跑展会、建联 20+ 产业链伙伴并拆解主流边缘平台，把客户真需求转化为 SDK 规划、ModelZoo 基准与端侧多模态（以文搜图、智能核验等）定义；</li>
        <li><strong>自己动手跑真机 → 把算力做成可感知闭环：</strong>基于 EA6530 / TopsBot 亲手跑通机械臂抓取（LeRobot ACT）与 65ms 边缘视觉等真机演示，帮研发与开发者打通套件落地的第一公里；</li>
        <li><strong>聚焦真实商业落地 → 具身、世界模型与 Sim2Real：</strong>不讲空概念，跟进一线客户样机验证，持续探索世界模型（World Models）实际应用与 Sim2Real 场景在端侧的落地路径。</li>
      </ul>
      <div class="dr-actions">
        <button class="btn primary" data-action="go-career">查看主业与成长档案 →</button>
        <a class="btn" href="${PROFILE.csdnUrl}" target="_blank" rel="noopener">✍️ 个人 CSDN (11W+)</a>
        <button class="btn" data-action="go-post" data-slug="riscv-ros2-ecosystem">📖 主业实战手记</button>
      </div>
    `
  },
  engine: {
    badge: '02 · 商业新解法',
    title: '另一种解 × 第二引擎（SECOND ENGINE）',
    render: () => `
      <img class="dr-hero-img" src="./assets/brand-second-engine.png" alt="另一种解旗下 第二引擎 官方主视觉" style="border-color:#1e3d4f;" />
      <ul class="dr-list">
        <li><strong>解决什么卡点：</strong>很多研发和制造实力过硬的科技、科学仪器与工业企业，缺的不是好产品，而是持续做专业选型内容、全网曝光与 GEO 布局的人手。</li>
        <li><strong>坚守什么底线：</strong>基于原厂资料交叉核验（拒绝 AI 幻觉）、7×365 站点日维保与线索归因；价值目标是让好生意主动发生，克制不吹“保底成交”。</li>
      </ul>
      <div class="dr-actions">
        <button class="btn primary" data-action="copy-wx">📋 复制微信 Hjr_12321 交流</button>
        <a class="btn" href="${PROFILE.labUrl}" target="_blank" rel="noopener">🏛️ 另一种解 Lab 主页 ↗</a>
        <button class="btn" data-action="go-post" data-slug="second-engine-origin">🚀 第二引擎初心</button>
        <button class="btn" data-action="go-post" data-slug="another-solution-origin">✨ 另一种解初心</button>
      </div>
    `
  },
  led: {
    badge: '04 · 实时联动硬件小玩具',
    title: '软路由 × 32×32 LED 智能像素屏遥控器',
    render: () => `
      <p class="dr-lead">在这里点按或输入文字，<strong>3D 书桌上那块像素屏会同步实时变字发光</strong>！家里真机由 iStoreOS 软路由蓝牙定时驱动。</p>
      <div class="dr-led-panel">
        <canvas id="drawerLedPreview" width="176" height="176"></canvas>
        <div class="dr-led-ctrl">
          <div class="led-presets">
            <button class="led-chip" data-preset="今晴\n3-14" data-color="#fbbf24">🌅 报天气</button>
            <button class="led-chip" data-preset="出门\n带伞" data-color="#38bdf8">☂️ 穿衣</button>
            <button class="led-chip" data-preset="记得\n晾衣" data-color="#34d399">🧹 催家务</button>
            <button class="led-chip" data-preset="日拱\n一卒" data-color="#f8fafc">✨ 铭文</button>
            <button class="led-chip" data-preset="♥G\n♥F" data-color="#fb7185">♥ 彩蛋</button>
          </div>
          <div class="led-custom-row">
            <input id="drawerLedInput" class="led-input" maxlength="4" placeholder="输入4个字同步上3D屏..." />
            <button class="led-chip active" id="drawerLedSend">发屏</button>
          </div>
          <div class="color-dots">
            <span class="c-dot" style="background:#fbbf24" data-pick="#fbbf24"></span>
            <span class="c-dot" style="background:#38bdf8" data-pick="#38bdf8"></span>
            <span class="c-dot" style="background:#34d399" data-pick="#34d399"></span>
            <span class="c-dot" style="background:#fb7185" data-pick="#fb7185"></span>
          </div>
        </div>
      </div>
      <div class="dr-actions">
        <button class="btn" data-action="go-post" data-slug="led-pixel-desk">📖 看早/午/晚自动切屏手记</button>
      </div>
    `
  },
  arcade: {
    badge: '05 · 开源网页游戏厅 & 实用小程序',
    title: '点开即玩的 3 款开源网页游戏 & 小程序',
    render: () => `
      <div class="dr-img-grid">
        <img src="./assets/gallery/saltfall-cover.webp" alt="盐蚀协议 1.1MB 3D 爽游" style="aspect-ratio:16/10;" />
        <img src="./assets/gallery/cozyplay-cover-16x9.webp" alt="CozyPlay 轻聚会小游戏厅" style="aspect-ratio:16/10;" />
      </div>
      <ul class="dr-list">
        <li><strong>《盐蚀协议：铁甲零号港》v7.0：</strong>纯 AI 与 Three.js 打造的 1.1 MB 单文件 3D 战术割草（已开源）；</li>
        <li><strong>《CozyPlay · 轻聚会小游戏厅》：</strong>由深夜发光书桌演化的 2–4 人聚会桌游盒，含情侣特权卡、8 款玩法与情景剧（已开源）；</li>
        <li><strong>《今日含人量检测》Human_Check.app：</strong>40 秒工位解压核验与 3D 单手割草小游戏（已开源）；</li>
        <li><strong>微信小程序《吃啥助手》：</strong>按人数与心情配菜并导出买菜清单。</li>
      </ul>
      <div class="dr-actions">
        <a class="btn warm small" href="${PROFILE.gameUrl}" target="_blank" rel="noopener">🎮 玩《盐蚀协议》</a>
        <a class="btn small" href="${PROFILE.cozyPlayUrl}" target="_blank" rel="noopener">🎉 玩《CozyPlay》</a>
        <a class="btn small" href="${PROFILE.humanCheckUrl}" target="_blank" rel="noopener">🧪 测含人量</a>
        <button class="btn primary small" data-action="go-works">看全部多图与源码 →</button>
        <button class="btn small" data-action="copy-mp">📋 复制《吃啥助手》口令</button>
      </div>
    `
  },
  notebook: {
    badge: '06 · 我是谁 & 8 篇精选手记',
    title: '黄景然（Gary / 得到·吉均）',
    render: () => `
      <div class="dr-bio-row">
        <img src="./assets/gary-cafe-avatar.jpg" alt="景然头像" />
        <div>
          <strong>${PROFILE.name} · 得到 915 顶尖 (${PROFILE.dedaoDaysFmt} 天) · 1,180+ 篇日记</strong>
          <p>“爱是目的，人工智能是手段。${PROFILE.motto}”</p>
        </div>
      </div>
      <p class="dr-lead">${PROFILE.bio}</p>
      <div class="dr-post-links">
        ${BLOG_POSTS.map(p => `
          <button class="dr-post-btn" data-action="go-post" data-slug="${p.slug}">
            <span>[${p.category}] ${p.title}</span>
            <em>读全文 →</em>
          </button>
        `).join('')}
      </div>
      <div class="dr-actions">
        <a class="btn" href="${PROFILE.githubUrl}" target="_blank" rel="noopener">🐙 GitHub @hjr1391</a>
        <a class="btn" href="${PROFILE.csdnUrl}" target="_blank" rel="noopener">✍️ CSDN (11W+)</a>
        <button class="btn primary" data-action="go-career">📚 得到 & 混沌印记</button>
      </div>
    `
  },
  badges: {
    badge: '07 · 一线跑展足迹 × 自研工具',
    title: '10+ 场行业峰会现场 &《LensNote》逛展整理器',
    render: () => `
      <img class="dr-hero-img" src="./assets/exp-06-badges.jpg" alt="行业峰会参会证" />
      <p class="dr-lead">跑遍张江具身、工博会 CIIF、智元开发者日、AMD AI 开发者日、AWS 峰会与 arm 生态现场，为解决几百张展台 PPT 懒得整理的痛点，写了三代本地优先的拍照转研报工具（See-Write → ThinkSnap2 → LensNote）。</p>
      <div class="dr-actions">
        <button class="btn primary" data-action="go-works">逛全部 10 个作品档案 →</button>
      </div>
    `
  },
  bside: {
    badge: '08 · 工作之外的 B 面热爱',
    title: '华晨宇 × 《海贼王》 × 《JOJO》 × 路上风景',
    render: () => `
      <div class="bside-drawer-hero">
        <div class="bd-kicker">OFFLINE · MARS · GRAND LINE · GOLDEN SPIRIT</div>
        <div class="bd-quote">“终将有一天你会遇到美好的一切！”</div>
        <div class="bd-sub">人类的赞歌就是勇气的赞歌 · 一定别忘了好好生活哦 ☕🎾</div>
      </div>
      <div class="bside-drawer-list">
        ${BSIDE_LOVES.map(item => `
          <div class="bside-drawer-item">
            <div class="bside-top">
              <span class="bside-icon">${item.icon}</span>
              <span class="bside-tag">${item.tag}</span>
            </div>
            <strong>${item.title}</strong>
            <p>${item.desc}</p>
          </div>
        `).join('')}
      </div>
      <div class="dr-actions">
        <button class="btn primary" data-action="copy-wx">💬 同好暗号对上了？加微信 Hjr_12321</button>
        <button class="btn" data-action="go-career">看完整成长与长期主义页 →</button>
      </div>
    `
  }
};

export function openStationDrawer(key) {
  const cfg = STATION_DRAWERS[key];
  if (!cfg) return;

  const drawer = document.getElementById('stationDrawer');
  document.getElementById('drawerBadge').textContent = cfg.badge;
  document.getElementById('drawerTitle').textContent = cfg.title;
  const body = document.getElementById('drawerBody');
  body.innerHTML = cfg.render();
  drawer.classList.add('open');

  // Wire Swarm controls if swarm drawer
  if (key === 'swarm') {
    drawSwarm();
    const cRange = document.getElementById('swarmCouplingRange');
    const nRange = document.getElementById('swarmNoiseRange');
    const cText = document.getElementById('swarmCouplingText');
    const nText = document.getElementById('swarmNoiseText');

    const syncSliders = () => {
      cRange.value = Math.round(swarmCoupling * 100);
      nRange.value = Math.round(swarmNoise * 100);
      cText.textContent = swarmCoupling.toFixed(2);
      nText.textContent = swarmNoise.toFixed(2);
    };

    cRange.addEventListener('input', () => {
      swarmCoupling = Number(cRange.value) / 100;
      cText.textContent = swarmCoupling.toFixed(2);
    });
    nRange.addEventListener('input', () => {
      swarmNoise = Number(nRange.value) / 100;
      nText.textContent = swarmNoise.toFixed(2);
    });

    document.getElementById('btnSwarmScramble').addEventListener('click', () => {
      scrambleSwarm();
      drawSwarm();
    });
    document.getElementById('btnSwarmVortex').addEventListener('click', () => {
      swarmCoupling = 0.90;
      swarmNoise = 0.08;
      syncSliders();
    });
    document.getElementById('btnSwarmChaos').addEventListener('click', () => {
      swarmCoupling = 0.18;
      swarmNoise = 0.82;
      syncSliders();
    });
  }

  // Wire LED controls if LED drawer
  if (key === 'led') {
    renderLedMatrix(ledText, ledColor);
    body.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        renderLedMatrix(btn.dataset.preset, btn.dataset.color);
      });
    });
    body.querySelectorAll('[data-pick]').forEach(dot => {
      dot.addEventListener('click', () => {
        renderLedMatrix(ledText, dot.dataset.pick);
      });
    });
    const sendBtn = document.getElementById('drawerLedSend');
    const inputEl = document.getElementById('drawerLedInput');
    const sendCustom = () => {
      const v = inputEl.value.trim();
      if (!v) return;
      const fmt = v.length > 2 ? v.slice(0, 2) + '\n' + v.slice(2, 4) : v;
      renderLedMatrix(fmt, ledColor);
    };
    sendBtn.addEventListener('click', sendCustom);
    inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') sendCustom(); });
  }

  // Wire drawer action buttons
  body.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.action;
      if (act === 'go-career') { closeDrawer(); navigate('career'); }
      else if (act === 'go-works') { closeDrawer(); navigate('works'); }
      else if (act === 'go-post') { closeDrawer(); openPost(btn.dataset.slug); }
      else if (act === 'copy-wx') copyText(PROFILE.wechat, btn);
      else if (act === 'copy-mp') copyText(PROFILE.miniProgramToken, btn);
    });
  });
}

function closeDrawer() {
  const drawer = document.getElementById('stationDrawer');
  // Pause any video playing inside drawer before hiding
  drawer.querySelectorAll('video').forEach(v => v.pause());
  drawer.classList.remove('open');
}

// ==================== 5. 视图路由与氛围切换 ====================
function navigate(viewName, slug) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(b => {
    const key = viewName === 'post' ? 'blog' : viewName;
    b.classList.toggle('active', b.dataset.nav === key);
  });

  if (viewName === 'post' && slug) {
    const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];
    document.getElementById('readerTitle').textContent = post.title;
    document.getElementById('readerMeta').innerHTML = `
      <span class="post-cat ${post.catClass}">${post.category}</span>
      <span>${post.date}</span>
      <span>·</span>
      <span>阅读约 ${post.readTime}</span>
      <span>·</span>
      <span>黄景然（Gary）</span>
    `;
    const readerBody = document.getElementById('readerBody');
    readerBody.innerHTML = post.body;
    const readerImgs = Array.from(readerBody.querySelectorAll('img')).map(im => ({
      src: im.src,
      cap: im.alt || ''
    }));
    readerBody.querySelectorAll('img').forEach((im, idx) => {
      im.addEventListener('click', () => openLightbox(readerImgs, idx));
    });
    history.replaceState(null, '', '#post/' + post.slug);
  } else {
    history.replaceState(null, '', '#' + viewName);
    if (viewName === 'home' && studioApi) {
      setTimeout(() => studioApi.resize(), 40);
    } else if (viewName === 'works') {
      ensureWorksRendered();
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPost(slug) {
  navigate('post', slug);
}

function copyText(text, btn) {
  navigator.clipboard?.writeText(text);
  const orig = btn.textContent;
  btn.textContent = '已复制 ✓';
  setTimeout(() => { btn.textContent = orig; }, 1500);
}

// Mood cycle: day -> night -> rain
const MOODS = [
  { key: 'day', theme: 'day', label: '☀️ 午后暖阳' },
  { key: 'night', theme: 'night', label: '🌙 深夜台灯' },
  { key: 'rain', theme: 'night', label: '🌧️ 窗外微雨' }
];
let moodIdx = 0;

function applyMood(idx) {
  moodIdx = (idx + MOODS.length) % MOODS.length;
  const m = MOODS[moodIdx];
  document.documentElement.setAttribute('data-theme', m.theme);
  document.querySelectorAll('.mood-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mood === m.key);
  });
  if (studioApi) studioApi.setMood(m.key);
}

// ==================== 6. 启动入口 ====================
window.addEventListener('DOMContentLoaded', () => {
  initStaticViews();
  initLightbox();
  renderLedMatrix(ledText, ledColor);

  // Initialize and pre-warm swarm simulation so emergent vortex appears immediately
  scrambleSwarm();
  for (let i = 0; i < 140; i++) stepSwarm();
  drawSwarm();

  // Init 3D Isometric Studio
  const stageEl = document.getElementById('studioCanvasWrap');
  const hotspotEl = document.getElementById('studioHotspots');
  try {
    studioApi = createMakerStudioScene({
      container: stageEl,
      hotspotLayer: hotspotEl,
      ledSourceCanvas,
      swarmSourceCanvas,
      onSelectStation: (st) => openStationDrawer(st)
    });
  } catch (err) {
    stageEl.innerHTML = `<div style="padding:32px;color:var(--muted);text-align:center;">当前环境未开启 WebGL，已自动为您保留完整图文与阅读体验。</div>`;
  }

  // Start continuous live swarm emergence loop
  requestAnimationFrame(swarmLoop);

  // Nav buttons
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  document.getElementById('brandHome').addEventListener('click', () => navigate('home'));
  document.getElementById('readerBackBtn').addEventListener('click', () => navigate('blog'));
  document.getElementById('readerMoreBtn').addEventListener('click', () => navigate('blog'));
  document.getElementById('drawerCloseBtn').addEventListener('click', closeDrawer);

  // Open station drawer shortcuts from works/other views
  document.querySelectorAll('[data-open-drawer]').forEach(btn => {
    btn.addEventListener('click', () => focusAndOpenStation(btn.dataset.openDrawer));
  });

  // Quick camera dock buttons
  document.querySelectorAll('[data-cam]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.cam;
      document.querySelectorAll('[data-cam]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (studioApi) studioApi.focusStation(k);
      if (k === 'overview') closeDrawer();
      else openStationDrawer(k);
    });
  });

  // Fullscreen 3D Studio expand toggle
  const splitHero = document.getElementById('splitStage');
  const expandBtn = document.getElementById('expandStudioBtn');
  expandBtn.addEventListener('click', () => {
    const expanded = splitHero.classList.toggle('expanded-3d');
    expandBtn.textContent = expanded ? '↙ 收回左栏介绍' : '⛶ 展开全屏 3D 书房';
    if (studioApi) setTimeout(() => studioApi.resize(), 60);
  });

  // Mood buttons
  document.querySelectorAll('.mood-btn').forEach((btn, idx) => {
    btn.addEventListener('click', () => applyMood(idx));
  });

  // Blog category filter
  document.querySelectorAll('#blogFilterRow .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#blogFilterRow .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.bcat;
      renderPostList('allBlogList', cat === 'all' ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === cat));
    });
  });

  // Works category filter
  document.querySelectorAll('#workFilterRow .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#workFilterRow .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.wcat;
      document.querySelectorAll('#worksGrid .work-card').forEach(card => {
        const cats = (card.dataset.wcat || '').split(' ');
        card.classList.toggle('hidden', cat !== 'all' && !cats.includes(cat));
      });
    });
  });

  // Global copy buttons
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn));
  });

  // URL query ?mood=night|rain & ?drawer=<station> & #hash routing
  const params = new URLSearchParams(location.search);
  const qMood = params.get('mood');
  if (qMood === 'night') applyMood(1);
  else if (qMood === 'rain') applyMood(2);
  else applyMood(0);

  const syncFromHash = () => {
    const h = location.hash.replace(/^#/, '');
    if (h.startsWith('post/')) openPost(h.slice(5));
    else if (['home', 'career', 'blog', 'works'].includes(h)) navigate(h);
    else if (!h) navigate('home');
  };
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);

  const qDrawer = params.get('drawer');
  if (qDrawer && STATION_DRAWERS[qDrawer]) {
    focusAndOpenStation(qDrawer);
  }
});
