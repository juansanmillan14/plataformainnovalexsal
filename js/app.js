// Plataforma Innovalexsal — Controlador Principal de la Interfaz Interactiva
import { DEADLINES_DATA } from './data/deadlines.js';
import {
  PROCEDURAL_ROUTES,
  TIMELINE_STEPS,
  ANEXOS_ACORDADA,
  PROVIDENCIAS_MERO_TRAMITE
} from './data/protocols.js';
import {
  ACCUSATORY_PRINCIPLES,
  FUNDAMENTAL_GUARANTEES,
  STRUCTURAL_ARTICLES,
  AVAILABILITY_RULES
} from './data/principles.js';
import { FLOWCHARTS } from './data/flowcharts.js';
import { calculateDeadline, formatDateTimeAR } from './calculator.js';
import {
  USER_ROLES,
  GUIDED_SCENARIOS,
  buildLocalAgentResponse,
  queryLiveGeminiNotebook
} from './agent.js';
import {
  getLexsaliRoute,
  buildLexsaliFriendlyReply,
  askLexsaliLive
} from './lexsali.js';
import { initAuthGate } from './auth.js';

const state = {
  activeTab: 'timeline',
  activeRouteId: PROCEDURAL_ROUTES[0].id,
  activeStepId: PROCEDURAL_ROUTES[0].stepIds[0],
  activeFlowchartId: FLOWCHARTS[0].id,
  activeFlowNodeId: FLOWCHARTS[0].nodes[0].id,
  flowZoom: 1,
  activePrinciplesGroup: 'ALL',
  activeRoleId: 'ofiju',
  lexsaliRouteId: PROCEDURAL_ROUTES[0].id,
  lexsaliStepIdx: 0,
  lexsaliCompleted: new Set(),
  lexsaliScore: 0,
  lexsaliAnsweredQuizzes: new Set(),
  lexsaliShowTrick: false,
  lexsaliTrickIdx: 0,
  lexsaliShowQuiz: false,
  lexsaliQuizIdx: 0,
  lexsaliQuizPick: null,
  liveServerAvailable: false,
  chatHistory: [],
  ogaJudges: []
};

const STEP_MAP = new Map(TIMELINE_STEPS.map((s) => [s.id, s]));

// =========================================================================
// Helpers
// =========================================================================
function escapeHTML(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderMarkdownLite(text) {
  return escapeHTML(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabId}`);
  });
}

// =========================================================================
// 1. LÍNEA DE TIEMPO INTERACTIVA
// =========================================================================
function renderRoutes() {
  const grid = document.getElementById('routeGrid');
  grid.innerHTML = PROCEDURAL_ROUTES.map((r) => `
    <button type="button" class="route-card ${r.id === state.activeRouteId ? 'active' : ''}" data-route="${r.id}">
      <span class="route-badge">${escapeHTML(r.badge)}</span>
      <h3 class="route-name">${escapeHTML(r.name)}</h3>
      <p class="route-desc">${escapeHTML(r.description)}</p>
    </button>
  `).join('');

  grid.querySelectorAll('.route-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const route = PROCEDURAL_ROUTES.find((r) => r.id === btn.dataset.route);
      if (!route) return;
      state.activeRouteId = route.id;
      if (!route.stepIds.includes(state.activeStepId)) {
        state.activeStepId = route.stepIds[0];
      }
      renderRoutes();
      renderTimeline();
      renderStepDetail();
    });
  });
}

function renderTimeline() {
  const route = PROCEDURAL_ROUTES.find((r) => r.id === state.activeRouteId) || PROCEDURAL_ROUTES[0];
  const track = document.getElementById('timelineTrack');
  const dotColors = {
    OFIJU_GAR: '#1d4ed8',
    OFIJU_JUI: '#9f1239',
    OFIJU_IMP: '#6d28d9',
    OFIJU_EJE: '#047857',
    TODAS: '#b45309'
  };

  track.innerHTML = route.stepIds.map((id, idx) => {
    const step = STEP_MAP.get(id);
    if (!step) return '';
    const isActive = step.id === state.activeStepId;
    return `
      <article class="step-card ${isActive ? 'active' : ''}" data-step="${step.id}" tabindex="0" role="button">
        <span class="step-dot" style="background:${dotColors[step.ofiju] || '#1d4ed8'}"></span>
        <div class="step-phase">Paso ${idx + 1} · ${escapeHTML(step.phase)}</div>
        <div class="step-meta">
          <span class="ofiju-badge bg-${step.ofiju}">${escapeHTML(step.ofijuLabel)}</span>
          <span class="deadline-chip">⏱ ${escapeHTML(step.shortDeadline)}</span>
        </div>
        <h3 class="step-title">${escapeHTML(step.title)}</h3>
        <div class="step-norm">${escapeHTML(step.normativa)}</div>
      </article>
    `;
  }).join('');

  track.querySelectorAll('.step-card').forEach((card) => {
    const select = () => {
      state.activeStepId = card.dataset.step;
      renderTimeline();
      renderStepDetail();
    };
    card.addEventListener('click', select);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });
}

function renderStepDetail() {
  const step = STEP_MAP.get(state.activeStepId) || TIMELINE_STEPS[0];
  const panel = document.getElementById('stepDetailPanel');
  const linkedDeadline = DEADLINES_DATA.find((d) => d.id === step.deadlineId && d.calculable);

  panel.innerHTML = `
    <div class="detail-header">
      <div class="step-meta">
        <span class="ofiju-badge bg-${step.ofiju}">${escapeHTML(step.ofijuLabel)}</span>
        <span class="deadline-chip">⏱ ${escapeHTML(step.shortDeadline)}</span>
      </div>
      <h3 class="detail-title">${escapeHTML(step.title)}</h3>
      <p class="detail-summary">${escapeHTML(step.summary)}</p>
      <div class="step-norm" style="margin-top:8px">📜 ${escapeHTML(step.normativa)}</div>
    </div>

    <div class="detail-block">
      <h4>Checklist Operativo y Reglas del Protocolo</h4>
      <ul class="action-list">
        ${step.actions.map((a) => `<li><span>${escapeHTML(a)}</span></li>`).join('')}
      </ul>
    </div>

    <div class="detail-block">
      <h4>Actores Intervinientes</h4>
      <div class="actors-row">
        ${step.actors.map((act) => `<span class="actor-tag">${escapeHTML(act)}</span>`).join('')}
      </div>
    </div>

    <div class="detail-block">
      <h4>Ejemplo Práctico (Fuero Penal de Salta)</h4>
      <div class="example-box">${escapeHTML(step.example)}</div>
    </div>

    <div class="detail-footer">
      ${linkedDeadline ? `<button type="button" class="btn btn-primary btn-sm" id="jumpCalcBtn">🧮 Calcular este plazo</button>` : ''}
      <button type="button" class="btn btn-gold btn-sm" id="jumpAgentBtn">🤖 Consultar al Agente Innovalexsal</button>
    </div>
  `;

  const jumpCalc = document.getElementById('jumpCalcBtn');
  if (jumpCalc && linkedDeadline) {
    jumpCalc.addEventListener('click', () => {
      document.getElementById('calcDeadlineSelect').value = linkedDeadline.id;
      runCalculator();
      switchTab('calculator');
    });
  }

  document.getElementById('jumpAgentBtn').addEventListener('click', () => {
    switchTab('agent');
    submitAgentQuestion(`Explícame detalladamente el paso "${step.title}" (${step.normativa}) y sus alertas operativas.`);
  });
}

// =========================================================================
// 1A. DIAGRAMAS DE FLUJO INTERACTIVOS (SVG NATIVO)
// =========================================================================
const OFIJU_SVG_STYLES = {
  OFIJU_GAR: { fill: '#102447', stroke: '#3b82f6', badge: '#1d4ed8', label: 'OfiJu Gar' },
  OFIJU_JUI: { fill: '#351022', stroke: '#e11d48', badge: '#9f1239', label: 'OfiJu Jui' },
  OFIJU_IMP: { fill: '#241447', stroke: '#8b5cf6', badge: '#6d28d9', label: 'OfiJu Imp' },
  OFIJU_EJE: { fill: '#0b2d23', stroke: '#10b981', badge: '#047857', label: 'OfiJu Eje' },
  TODAS:     { fill: '#2c200d', stroke: '#c99a3b', badge: '#b45309', label: 'Decisión / OGA' }
};

function computeEdgeAnchors(a, b) {
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;
  const dx = bx - ax;
  const dy = by - ay;

  // Conexión primordialmente horizontal
  if (Math.abs(dy) < 42) {
    if (dx > 0) {
      return { x1: a.x + a.w, y1: ay, x2: b.x, y2: by };
    }
    return { x1: a.x, y1: ay, x2: b.x + b.w, y2: by };
  }
  // Conexión vertical / diagonal hacia abajo
  if (dy >= 42) {
    // Si sale de un bloque lateral hacia el centro abajo
    if (Math.abs(dx) > 220 && a.y < b.y) {
      return {
        x1: dx > 0 ? a.x + a.w / 2 : a.x + a.w / 2,
        y1: a.y + a.h,
        x2: dx > 0 ? b.x : b.x + b.w,
        y2: by
      };
    }
    return { x1: ax, y1: a.y + a.h, x2: bx, y2: b.y };
  }
  return { x1: ax, y1: a.y, x2: bx, y2: b.y + b.h };
}

function buildEdgePath(a, b) {
  const { x1, y1, x2, y2 } = computeEdgeAnchors(a, b);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  if (Math.abs(x1 - x2) < 4 || Math.abs(y1 - y2) < 4) {
    return { d: `M ${x1} ${y1} L ${x2} ${y2}`, lx: mx, ly: my };
  }
  // Curva cúbica suave para bifurcaciones
  const c1x = x1;
  const c1y = y1 + (y2 - y1) * 0.55;
  const c2x = x2;
  const c2y = y2 - (y2 - y1) * 0.45;
  return {
    d: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
    lx: (x1 + x2) / 2,
    ly: (y1 + y2) / 2
  };
}

function renderFlowchartSelector() {
  const sel = document.getElementById('flowchartSelector');
  if (!sel) return;
  sel.innerHTML = FLOWCHARTS.map((f) => `
    <button type="button" class="flow-tab-btn ${f.id === state.activeFlowchartId ? 'active' : ''}" data-flow="${f.id}">
      <span class="flow-tab-badge">${escapeHTML(f.badge)}</span>
      <span class="flow-tab-title">${escapeHTML(f.shortTitle)}</span>
    </button>
  `).join('');

  sel.querySelectorAll('.flow-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const flow = FLOWCHARTS.find((f) => f.id === btn.dataset.flow);
      if (!flow) return;
      state.activeFlowchartId = flow.id;
      state.activeFlowNodeId = flow.nodes[0].id;
      renderFlowchartSelector();
      renderFlowchartCanvas();
      renderFlowchartInspector();
    });
  });
}

function renderFlowchartCanvas() {
  const flow = FLOWCHARTS.find((f) => f.id === state.activeFlowchartId) || FLOWCHARTS[0];
  const meta = document.getElementById('flowchartMeta');
  const canvas = document.getElementById('flowchartCanvas');
  if (!meta || !canvas) return;

  meta.innerHTML = `
    <h3>${escapeHTML(flow.title)}</h3>
    <p>${escapeHTML(flow.description)}</p>
  `;

  const nodeMap = new Map(flow.nodes.map((n) => [n.id, n]));
  const zoomPct = Math.round(state.flowZoom * 100);
  document.getElementById('flowZoomLabel').textContent = `${zoomPct}%`;
  const svgSizeAttrs = state.flowZoom === 1
    ? `width="100%" style="max-width:${flow.width}px; height:auto"`
    : `width="${Math.round(flow.width * state.flowZoom)}" height="${Math.round(flow.height * state.flowZoom)}"`;

  const edgePathsSVG = [];
  const edgeLabelsSVG = [];

  flow.edges.forEach((e) => {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) return;
    const { d, lx, ly } = buildEdgePath(a, b);
    edgePathsSVG.push(`<path d="${d}" fill="none" stroke="#94a3b8" stroke-width="2.1" marker-end="url(#innovalexArrow)" />`);
    if (e.label) {
      const labelW = Math.max(54, e.label.length * 6.5 + 18);
      edgeLabelsSVG.push(`
        <g class="flow-edge-label" pointer-events="none">
          <rect x="${lx - labelW / 2}" y="${ly - 11}" width="${labelW}" height="21" rx="10.5" fill="#0b192c" stroke="#c99a3b" stroke-width="1.1" />
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${escapeHTML(e.label)}</text>
        </g>
      `);
    }
  });

  const nodesSVG = flow.nodes.map((n) => {
    const sty = OFIJU_SVG_STYLES[n.ofiju] || OFIJU_SVG_STYLES.TODAS;
    const isSelected = n.id === state.activeFlowNodeId;
    const cx = n.x + n.w / 2;
    const cy = n.y + n.h / 2;

    let shapeSVG = '';
    if (n.type === 'decision') {
      // Hexágono decisional con puntas laterales en diamante (amplio espacio interior para el texto)
      const tip = 22;
      const pts = `${n.x + tip},${n.y} ${n.x + n.w - tip},${n.y} ${n.x + n.w},${cy} ${n.x + n.w - tip},${n.y + n.h} ${n.x + tip},${n.y + n.h} ${n.x},${cy}`;
      shapeSVG = `<polygon class="flow-shape" points="${pts}" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="2.3" />`;
    } else {
      const rx = n.type === 'start' || n.type === 'end' ? 22 : 12;
      shapeSVG = `<rect class="flow-shape" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="2.2" />`;
    }

    const badgeW = Math.max(70, (n.deadline || '').length * 6.5 + 16);
    const titleY = n.type === 'decision' ? cy - 3 : n.y + 30;
    const subY = n.type === 'decision' ? cy + 15 : n.y + 50;

    return `
      <g class="flow-node ${isSelected ? 'selected' : ''}" data-node-id="${n.id}" tabindex="0" role="button" aria-label="${escapeHTML(n.title)}">
        ${shapeSVG}
        ${n.deadline ? `
          <rect x="${n.x + n.w - badgeW - (n.type === 'decision' ? 22 : 10)}" y="${n.y - 10}" width="${badgeW}" height="19" rx="9.5" fill="${sty.badge}" stroke="#fde68a" stroke-width="0.9" />
          <text x="${n.x + n.w - badgeW / 2 - (n.type === 'decision' ? 22 : 10)}" y="${n.y + 3}" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">${escapeHTML(n.deadline)}</text>
        ` : ''}
        <text x="${cx}" y="${titleY}" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${escapeHTML(n.title)}</text>
        <text x="${cx}" y="${subY}" text-anchor="middle" fill="#cbd5e1" font-size="10.2" font-weight="500" font-family="Plus Jakarta Sans, sans-serif">${escapeHTML(n.sub)}</text>
      </g>
    `;
  }).join('');

  canvas.innerHTML = `
    <svg id="activeFlowchartSvg" class="flowchart-svg" xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${flow.width} ${flow.height}" ${svgSizeAttrs}>
      <defs>
        <marker id="innovalexArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#c99a3b" />
        </marker>
      </defs>
      <rect width="100%" height="100%" rx="12" fill="rgba(8, 17, 31, 0.72)" />
      <g class="flow-edges">${edgePathsSVG.join('')}</g>
      <g class="flow-nodes">${nodesSVG}</g>
      <g class="flow-edge-labels">${edgeLabelsSVG.join('')}</g>
    </svg>
  `;

  canvas.querySelectorAll('.flow-node').forEach((el) => {
    const pick = () => {
      state.activeFlowNodeId = el.dataset.nodeId;
      renderFlowchartCanvas();
      renderFlowchartInspector();
    };
    el.addEventListener('click', pick);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });
}

function renderFlowchartInspector() {
  const flow = FLOWCHARTS.find((f) => f.id === state.activeFlowchartId) || FLOWCHARTS[0];
  const node = flow.nodes.find((n) => n.id === state.activeFlowNodeId) || flow.nodes[0];
  const box = document.getElementById('flowchartInspector');
  if (!box || !node) return;

  const sty = OFIJU_SVG_STYLES[node.ofiju] || OFIJU_SVG_STYLES.TODAS;
  const linkedDeadline = node.deadlineId
    ? DEADLINES_DATA.find((d) => d.id === node.deadlineId && d.calculable)
    : null;

  box.innerHTML = `
    <div class="step-meta" style="margin-bottom:8px">
      <span class="ofiju-badge bg-${node.ofiju}">${escapeHTML(sty.label)}</span>
      <span class="deadline-chip">⏱ ${escapeHTML(node.deadline || 'Operativo')}</span>
    </div>
    <h3 style="margin:0 0 6px; font-family:var(--font-serif); font-size:1.25rem">${escapeHTML(node.title)}</h3>
    <p style="margin:0 0 10px; font-size:0.89rem; color:var(--text-muted)">${escapeHTML(node.detail)}</p>
    <div class="step-norm" style="margin-bottom:14px">📜 ${escapeHTML(node.norm)}</div>
    <div style="display:flex; gap:10px; flex-wrap:wrap">
      ${linkedDeadline ? `<button type="button" class="btn btn-primary btn-sm" id="flowJumpCalcBtn">🧮 Calcular este plazo</button>` : ''}
      <button type="button" class="btn btn-gold btn-sm" id="flowJumpAgentBtn">🤖 Consultar al Agente Innovalexsal</button>
    </div>
  `;

  const calcBtn = document.getElementById('flowJumpCalcBtn');
  if (calcBtn && linkedDeadline) {
    calcBtn.addEventListener('click', () => {
      document.getElementById('calcDeadlineSelect').value = linkedDeadline.id;
      runCalculator();
      switchTab('calculator');
    });
  }

  document.getElementById('flowJumpAgentBtn')?.addEventListener('click', () => {
    switchTab('agent');
    submitAgentQuestion(`Explícame en detalle el nodo "${node.title}" (${node.norm}) del diagrama "${flow.title}".`);
  });
}

function initFlowcharts() {
  renderFlowchartSelector();
  renderFlowchartCanvas();
  renderFlowchartInspector();

  document.getElementById('flowZoomInBtn')?.addEventListener('click', () => {
    state.flowZoom = Math.min(1.5, +(state.flowZoom + 0.15).toFixed(2));
    renderFlowchartCanvas();
  });
  document.getElementById('flowZoomOutBtn')?.addEventListener('click', () => {
    state.flowZoom = Math.max(0.65, +(state.flowZoom - 0.15).toFixed(2));
    renderFlowchartCanvas();
  });
  document.getElementById('flowDownloadBtn')?.addEventListener('click', () => {
    const svgEl = document.getElementById('activeFlowchartSvg');
    if (!svgEl) return;
    const flow = FLOWCHARTS.find((f) => f.id === state.activeFlowchartId) || FLOWCHARTS[0];
    const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `innovalexsal-${flow.id}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

// =========================================================================
// 1B. PRINCIPIOS Y GARANTÍAS DEL CPP SALTA (LEY 8.520)
// =========================================================================
function matchesPrincipleQuery(obj, q) {
  if (!q) return true;
  const hay = Object.values(obj)
    .filter((v) => typeof v === 'string')
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function buildFlipCard({ id, accent, tall = false, icon, badge, article, title, bodyText, calloutLabel, calloutText, isLimit = false, agentTopic }) {
  return `
    <article class="flip-card ${tall ? 'tall' : ''}" data-card-id="${escapeHTML(id)}" tabindex="0" role="button" aria-pressed="false" aria-label="${escapeHTML(title)} — tocar para dar vuelta">
      <div class="flip-card-inner">
        <div class="flip-face flip-front ${accent}">
          <div class="flip-front-top">
            ${badge ? `<span class="route-badge" style="margin:0">${escapeHTML(badge)}</span>` : '<span></span>'}
            <span class="deadline-chip">${escapeHTML(article)}</span>
          </div>
          <div class="flip-front-center">
            <div class="flip-icon" aria-hidden="true">${icon}</div>
            <h4 class="flip-front-title">${escapeHTML(title)}</h4>
          </div>
          <span class="flip-hint">↻ Tocar para ver información</span>
        </div>

        <div class="flip-face flip-back ${accent}">
          <div class="principle-head">
            <h4 class="principle-title">${icon} ${escapeHTML(title)}</h4>
            <span class="deadline-chip">${escapeHTML(article)}</span>
          </div>
          <p class="principle-text">${escapeHTML(bodyText)}</p>
          <div class="principle-callout ${isLimit ? 'limit' : ''}">
            ${calloutLabel ? `<strong>${escapeHTML(calloutLabel)}:</strong> ` : ''}${escapeHTML(calloutText)}
          </div>
          <div class="flip-back-foot">
            <span class="flip-back-hint">↺ Tocar para volver</span>
            <button type="button" class="btn btn-outline btn-sm ask-principle-btn" data-topic="${escapeHTML(agentTopic)}">🤖 Consultar al Agente</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderPrinciples() {
  const q = (document.getElementById('searchPrinciples')?.value || '').toLowerCase().trim();
  const group = state.activePrinciplesGroup;
  const container = document.getElementById('principlesContainer');
  if (!container) return;

  const acc = (group === 'ALL' || group === 'acusatorio')
    ? ACCUSATORY_PRINCIPLES.filter((p) => matchesPrincipleQuery(p, q))
    : [];
  const guar = (group === 'ALL' || group === 'garantias')
    ? FUNDAMENTAL_GUARANTEES.filter((p) => matchesPrincipleQuery(p, q))
    : [];
  const struc = (group === 'ALL' || group === 'estructura')
    ? STRUCTURAL_ARTICLES.filter((p) => matchesPrincipleQuery(p, q))
    : [];
  const avail = (group === 'ALL' || group === 'disponibilidad')
    ? AVAILABILITY_RULES.filter((p) => matchesPrincipleQuery(p, q))
    : [];

  const totalShown = acc.length + guar.length + struc.length + avail.length;
  const totalAll =
    ACCUSATORY_PRINCIPLES.length +
    FUNDAMENTAL_GUARANTEES.length +
    STRUCTURAL_ARTICLES.length +
    AVAILABILITY_RULES.length;

  document.getElementById('principlesCount').textContent = `${totalShown} de ${totalAll} normas fundamentales`;

  if (totalShown === 0) {
    container.innerHTML = `<div class="card" style="text-align:center; color:var(--text-muted)">No se encontraron principios o garantías para "${escapeHTML(q)}".</div>`;
    return;
  }

  let html = '';

  if (acc.length > 0) {
    html += `
      <div class="principle-block">
        <div class="principle-block-head">
          <h3>🎙️ Art. 2º CPP — Los 9 Principios del Proceso Acusatorio</h3>
          <span class="step-norm">Toca cada tarjeta para darla vuelta</span>
        </div>
        <div class="principles-grid-3">
          ${acc.map((p) => buildFlipCard({
            id: p.id,
            accent: 'accent-gold',
            tall: false,
            icon: p.icon,
            badge: 'Proceso Acusatorio',
            article: p.article,
            title: p.title,
            bodyText: p.definition,
            calloutLabel: 'En Acordada 14565',
            calloutText: p.acordadaLink,
            agentTopic: `principio de ${p.title} (${p.article})`
          })).join('')}
        </div>
      </div>
    `;
  }

  if (guar.length > 0) {
    html += `
      <div class="principle-block">
        <div class="principle-block-head">
          <h3>🛡️ Art. 1º CPP — Las 12 Garantías Fundamentales Operativas</h3>
          <span class="step-norm">Constitución Nacional, Tratados de DD.HH., Constitución de Salta y Ley 8.520</span>
        </div>
        <div class="principles-grid-2">
          ${guar.map((g) => buildFlipCard({
            id: g.id,
            accent: 'accent-navy',
            tall: true,
            icon: '🛡️',
            badge: g.category,
            article: g.article,
            title: g.title,
            bodyText: g.text,
            calloutLabel: 'Aplicación en Salta',
            calloutText: g.practicalNote,
            agentTopic: `garantía de ${g.title} (${g.article})`
          })).join('')}
        </div>
      </div>
    `;
  }

  if (struc.length > 0) {
    html += `
      <div class="principle-block">
        <div class="principle-block-head">
          <h3>🏛️ Arts. 3º y 4º CPP — Solución de Conflictos y Participación Ciudadana</h3>
          <span class="step-norm">Justicia restaurativa, acuerdos procesales y Ley 8.478</span>
        </div>
        <div class="principles-grid-2">
          ${struc.map((s) => buildFlipCard({
            id: s.id,
            accent: 'accent-burgundy',
            tall: true,
            icon: s.id.includes('jurados') ? '🏛️' : '🤝',
            badge: 'Principio Rector',
            article: s.article,
            title: s.title,
            bodyText: s.text,
            calloutLabel: 'Operatividad en OfiJu',
            calloutText: s.protocolApplication,
            agentTopic: `${s.title} (${s.article})`
          })).join('')}
        </div>
      </div>
    `;
  }

  if (avail.length > 0) {
    html += `
      <div class="principle-block">
        <div class="principle-block-head">
          <h3>🤝 Arts. 9º a 16 CPP — Reglas de Disponibilidad de la Acción y Límites</h3>
          <span class="step-norm">Criterios de oportunidad, mediación, conciliación y suspensión a prueba</span>
        </div>
        <div class="principles-grid-2">
          ${avail.map((a) => buildFlipCard({
            id: a.id,
            accent: 'accent-emerald',
            tall: true,
            icon: '📜',
            badge: 'Disponibilidad',
            article: a.article,
            title: a.title,
            bodyText: a.summary,
            calloutLabel: '',
            calloutText: a.limits,
            isLimit: true,
            agentTopic: `${a.title} (${a.article})`
          })).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = html;

  const flipAllBtn = document.getElementById('flipAllPrinciplesBtn');
  if (flipAllBtn) {
    flipAllBtn.dataset.allFlipped = 'false';
    flipAllBtn.textContent = '🔄 Dar vuelta todas';
  }

  container.querySelectorAll('.flip-card').forEach((card) => {
    const toggleFlip = () => {
      const flipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', String(flipped));
    };
    card.addEventListener('click', toggleFlip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });
  });

  container.querySelectorAll('.ask-principle-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      switchTab('agent');
      submitAgentQuestion(`Explícame el alcance práctico y aplicación de ${btn.dataset.topic} en el Nuevo Código Procesal Penal de Salta y la Acordada 14565.`);
    });
  });
}

function initPrinciples() {
  document.getElementById('searchPrinciples')?.addEventListener('input', renderPrinciples);
  document.querySelectorAll('#principlesFilterPills .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.activePrinciplesGroup = pill.dataset.group;
      document.querySelectorAll('#principlesFilterPills .filter-pill').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderPrinciples();
    });
  });

  const flipAllBtn = document.getElementById('flipAllPrinciplesBtn');
  if (flipAllBtn) {
    flipAllBtn.addEventListener('click', () => {
      const nextState = flipAllBtn.dataset.allFlipped !== 'true';
      flipAllBtn.dataset.allFlipped = String(nextState);
      flipAllBtn.textContent = nextState ? '↩️ Mostrar solo títulos' : '🔄 Dar vuelta todas';
      document.querySelectorAll('#principlesContainer .flip-card').forEach((card) => {
        card.classList.toggle('flipped', nextState);
        card.setAttribute('aria-pressed', String(nextState));
      });
    });
  }

  renderPrinciples();
}

// =========================================================================
// 2. MATRIZ DE PLAZOS
// =========================================================================
function renderDeadlinesTable() {
  const q = (document.getElementById('searchDeadlines').value || '').toLowerCase().trim();
  const ofiju = document.getElementById('filterOfiju').value;
  const cat = document.getElementById('filterCategory').value;
  const comp = document.getElementById('filterComp').value;

  const filtered = DEADLINES_DATA.filter((d) => {
    if (ofiju !== 'ALL' && d.ofiju !== ofiju) return false;
    if (cat !== 'ALL' && d.category !== cat) return false;
    if (comp !== 'ALL' && d.computation !== comp) return false;
    if (q) {
      const hay = `${d.plazoLabel} ${d.stage} ${d.acto} ${d.normativa} ${d.ejemplo}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById('deadlinesCount').textContent = `${filtered.length} de ${DEADLINES_DATA.length} plazos`;
  const tbody = document.getElementById('deadlinesTableBody');

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--text-muted)">No se encontraron plazos con esos filtros.</td></tr>`;
    return;
  }

  const compLabels = {
    habiles: 'Días hábiles',
    corridos: 'Corridos',
    inmediato: 'Inmediato'
  };

  tbody.innerHTML = filtered.map((d) => `
    <tr>
      <td>
        <strong style="font-family:var(--font-mono); font-size:0.84rem">${escapeHTML(d.plazoLabel)}</strong>
        ${d.critical ? '<div style="font-size:0.68rem; color:#b91c1c; font-weight:700; margin-top:2px">● PLAZO CRÍTICO</div>' : ''}
      </td>
      <td><span class="comp-pill comp-${d.computation}">${compLabels[d.computation] || d.computation}</span></td>
      <td>
        <span class="ofiju-badge bg-${d.ofiju}" style="margin-bottom:4px">${escapeHTML(d.ofiju.replace('OFIJU_', 'OfiJu '))}</span>
        <div style="font-size:0.75rem; color:var(--text-soft)">${escapeHTML(d.stage)}</div>
      </td>
      <td>
        <div><strong>${escapeHTML(d.acto)}</strong></div>
        <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px"><em>Ej.:</em> ${escapeHTML(d.ejemplo)}</div>
      </td>
      <td style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted)">${escapeHTML(d.normativa)}</td>
      <td>
        ${d.calculable
          ? `<button type="button" class="btn btn-outline btn-sm calc-jump-btn" data-id="${d.id}">🧮 Calcular</button>`
          : `<span style="font-size:0.74rem; color:var(--text-soft)">Operativo</span>`}
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.calc-jump-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('calcDeadlineSelect').value = btn.dataset.id;
      runCalculator();
      switchTab('calculator');
    });
  });
}

// =========================================================================
// 3. CALCULADORA ART. 171
// =========================================================================
function initCalculator() {
  const select = document.getElementById('calcDeadlineSelect');
  const calculables = DEADLINES_DATA.filter((d) => d.calculable);
  select.innerHTML = calculables.map((d) =>
    `<option value="${d.id}">[${d.plazoLabel}] ${d.acto.slice(0, 78)}${d.acto.length > 78 ? '…' : ''}</option>`
  ).join('');

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  document.getElementById('calcStartDate').value = `${yyyy}-${mm}-${dd}`;

  ['calcDeadlineSelect', 'calcStartDate', 'calcStartTime', 'calcComplexToggle', 'calcFeriaToggle'].forEach((id) => {
    document.getElementById(id).addEventListener('change', runCalculator);
  });
  document.getElementById('calcRunBtn').addEventListener('click', runCalculator);
  runCalculator();
}

function runCalculator() {
  const deadlineId = document.getElementById('calcDeadlineSelect').value;
  const startDateStr = document.getElementById('calcStartDate').value;
  const startTimeStr = document.getElementById('calcStartTime').value || '09:00';
  const isComplex = document.getElementById('calcComplexToggle').checked;
  const includeFeria = document.getElementById('calcFeriaToggle').checked;

  if (!deadlineId || !startDateStr) return;

  const res = calculateDeadline({ deadlineId, startDateStr, startTimeStr, isComplex, includeFeria });
  if (!res) return;

  const container = document.getElementById('calcResultCard');
  const showTime = res.item.unit === 'hours';
  const unitName = res.item.unit === 'hours' ? 'horas corridas' : res.item.unit === 'years' ? 'año(s) corrido(s)' : res.item.computation === 'corridos' ? 'días corridos' : 'días hábiles';

  container.innerHTML = `
    <div class="calc-result-hero">
      <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.06em; color:#cbd5e1">
        Vencimiento Estimado · ${res.effectiveAmount} ${unitName} ${res.isComplexApplied ? '(Duplicado Art. 399)' : ''}
      </div>
      <div class="calc-result-date">${escapeHTML(formatDateTimeAR(res.dueDate, showTime))}${!showTime ? ' · 24:00 hs' : ' hs'}</div>
      <div style="font-size:0.82rem; color:#e2e8f0">
        Inicio computado: ${escapeHTML(formatDateTimeAR(res.start, true))} hs
      </div>
    </div>

    ${res.graceDate ? `
      <div class="grace-banner">
        <strong>⏳ Plazo de Gracia (Art. 171 CPP):</strong> Si el término vence fuera del horario judicial, el acto podrá cumplirse durante las <strong>dos (2) primeras horas hábiles</strong> del:<br />
        <strong>${escapeHTML(formatDateTimeAR(res.graceDate, false))}</strong> (referencia horario judicial: hasta 10:00 hs).
      </div>
    ` : ''}

    <div class="detail-block">
      <h4>Supuesto y Normativa</h4>
      <p style="margin:0 0 6px; font-size:0.88rem"><strong>${escapeHTML(res.item.acto)}</strong></p>
      <div class="step-norm">📜 ${escapeHTML(res.item.normativa)}</div>
    </div>

    <div class="detail-block">
      <h4>Regla Aplicada</h4>
      <p style="margin:0; font-size:0.84rem; color:var(--text-muted)">${escapeHTML(res.ruleExplanation)}</p>
    </div>

    ${res.skippedDays.length > 0 ? `
      <div class="detail-block">
        <h4>Días Inhábiles / Feriados de Salta Excluidos (${res.skippedDays.length})</h4>
        <div class="skipped-list">
          ${res.skippedDays.slice(0, 14).map((s) => `<span class="skipped-chip">${escapeHTML(s.date)} · ${escapeHTML(s.reason)}</span>`).join('')}
          ${res.skippedDays.length > 14 ? `<span class="skipped-chip">+${res.skippedDays.length - 14} días más</span>` : ''}
        </div>
      </div>
    ` : ''}
  `;
}

// =========================================================================
// 4. PROTOCOLOS OFIJU & SIMULADOR OGA
// =========================================================================
function renderProtocols() {
  const grid = document.getElementById('anexosGrid');
  grid.innerHTML = ANEXOS_ACORDADA.map((a) => `
    <article class="anexo-card" style="--accent:${a.color}">
      <div class="step-meta">
        <span class="ofiju-badge bg-${a.code}">${escapeHTML(a.anexo)} · ${escapeHTML(a.shortName)}</span>
        <span class="step-norm">${escapeHTML(a.articlesRange)}</span>
      </div>
      <h3 style="margin:6px 0 6px; font-family:var(--font-serif); font-size:1.25rem">${escapeHTML(a.title)}</h3>
      <p style="margin:0 0 12px; font-size:0.85rem; color:var(--text-muted)">${escapeHTML(a.role)}</p>

      <h4 style="margin:10px 0 4px; font-size:0.75rem; text-transform:uppercase; color:var(--text-soft)">Plazos Clave del Protocolo</h4>
      <ul class="anexo-list">${a.keyPlazos.map((p) => `<li>${escapeHTML(p)}</li>`).join('')}</ul>

      <h4 style="margin:12px 0 4px; font-size:0.75rem; text-transform:uppercase; color:var(--text-soft)">Categorías en Flujo de Casos (OGA)</h4>
      <ul class="anexo-list">${a.categories.map((c) => `<li>${escapeHTML(c)}</li>`).join('')}</ul>

      <h4 style="margin:12px 0 4px; font-size:0.75rem; text-transform:uppercase; color:var(--text-soft)">Reglas Operativas Destacadas</h4>
      <ul class="anexo-list">${a.specialRules.map((r) => `<li>${escapeHTML(r)}</li>`).join('')}</ul>
    </article>
  `).join('');

  document.getElementById('ofijuProvidenciasList').innerHTML =
    PROVIDENCIAS_MERO_TRAMITE.ofijuPuedeProveer.map((p) => `<li>${escapeHTML(p)}</li>`).join('');
  document.getElementById('juezExclusivoList').innerHTML =
    PROVIDENCIAS_MERO_TRAMITE.exclusivoJuez.map((p) => `<li><strong>${escapeHTML(p)}</strong></li>`).join('');

  generateOgaJudges();
  document.getElementById('ogaResetBtn').addEventListener('click', generateOgaJudges);
  document.getElementById('ogaRunBtn').addEventListener('click', runOgaSimulation);
}

function generateOgaJudges() {
  const names = [
    'Juez/a Dr. A. Morales',
    'Juez/a Dra. M. Cornejo',
    'Juez/a Dr. F. Arias',
    'Juez/a Dra. L. Saravia',
    'Juez/a Dr. R. Figueroa',
    'Juez/a Dra. C. López',
    'Juez/a Dr. G. Zavaleta',
    'Juez/a Dra. P. Aramayo',
    'Juez/a Dr. J. Torino'
  ];

  state.ogaJudges = names.map((name, i) => ({
    id: i + 1,
    name,
    hours: Math.floor(Math.random() * 48) + 8,
    hearings: Math.floor(Math.random() * 18) + 3,
    excludedReason: i === 2 ? 'En licencia (Art. 17)' : i === 7 ? 'Causal obj. Art. 59 CPP' : null,
    stage: 'idle'
  }));

  document.getElementById('ogaLog').textContent =
    'Colegio de 9 jueces listo. Pulsa "Ejecutar Sorteo OGA" para aplicar el algoritmo auditable (Exclusiones → Top 4 menor carga horaria → Top 2 menos audiencias → Sorteo aleatorio).';
  renderOgaJudges();
}

function renderOgaJudges() {
  const pool = document.getElementById('ogaJudgePool');
  pool.innerHTML = state.ogaJudges.map((j) => `
    <div class="judge-box ${j.excludedReason ? 'excluded' : j.stage}">
      <strong>${escapeHTML(j.name)}</strong>
      <div style="margin-top:4px; color:var(--text-muted)">
        ⏱ Horas efectivas: <strong>${j.hours} hs</strong><br />
        📅 Audiencias asignadas: <strong>${j.hearings}</strong>
      </div>
      ${j.excludedReason ? `<div style="margin-top:5px; color:#b91c1c; font-weight:700">⛔ ${escapeHTML(j.excludedReason)}</div>` : ''}
      ${j.stage === 'top4' ? `<div style="margin-top:5px; color:var(--ofiju-gar); font-weight:700">① Top 4 menor carga horaria</div>` : ''}
      ${j.stage === 'top2' ? `<div style="margin-top:5px; color:#a16207; font-weight:700">② Finalista (Top 2 menos audiencias)</div>` : ''}
      ${j.stage === 'winner' ? `<div style="margin-top:5px; color:var(--ofiju-eje); font-weight:800">🏆 JUEZ SORTEADO POR OGA</div>` : ''}
    </div>
  `).join('');
}

function runOgaSimulation() {
  state.ogaJudges.forEach((j) => { j.stage = 'idle'; });
  const eligible = state.ogaJudges.filter((j) => !j.excludedReason);
  const top4 = [...eligible].sort((a, b) => a.hours - b.hours).slice(0, 4);
  top4.forEach((j) => { j.stage = 'top4'; });

  const top2 = [...top4].sort((a, b) => a.hearings - b.hearings).slice(0, 2);
  top2.forEach((j) => { j.stage = 'top2'; });

  const winner = top2[Math.floor(Math.random() * top2.length)];
  winner.stage = 'winner';

  document.getElementById('ogaLog').innerHTML =
    `<strong>Resultado auditable:</strong> Excluidos: 2 · Top 4 menor carga horaria seleccionados · Finalistas por menos audiencias: <strong>${escapeHTML(top2[0].name)}</strong> (${top2[0].hearings} aud.) y <strong>${escapeHTML(top2[1].name)}</strong> (${top2[1].hearings} aud.) → <strong>Sorteado: ${escapeHTML(winner.name)}</strong>.`;
  renderOgaJudges();
}

// =========================================================================
// 5. AGENTE INNOVALEXSAL
// =========================================================================
function initAgent() {
  renderRoles();
  renderScenarios();

  appendAgentMessage({
    title: '¡Bienvenido a Plataforma Innovalexsal!',
    body:
      'Soy el **Agente Innovalexsal**, tu asistente procesal penal especializado en el **Nuevo Código Procesal Penal de Salta (Texto Ordenado Ley 8520, act. Mayo 2026)** y la **Acordada Nº 14565** (OfiJu Gar, Jui, Imp y Eje).\n\n' +
      'Puedes elegir tu **rol** a la izquierda, disparar un **escenario guiado paso a paso**, o hacerme cualquier consulta sobre plazos, audiencias, competencias y protocolos.',
    citations: ['CPP Salta Ley 8520', 'Acordada Nº 14565 (Anexos I–IV)']
  });

  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    submitAgentQuestion(q);
  });

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => submitAgentQuestion(chip.dataset.prompt));
  });

  document.getElementById('exportChatBtn').addEventListener('click', () => {
    const text = state.chatHistory
      .map((m) => `[${m.sender}] ${m.title ? m.title + '\n' : ''}${m.body}`)
      .join('\n\n---\n\n');
    navigator.clipboard?.writeText(text).then(() => {
      const btn = document.getElementById('exportChatBtn');
      const prev = btn.textContent;
      btn.textContent = '✅ Copiado al portapapeles';
      setTimeout(() => { btn.textContent = prev; }, 2200);
    });
  });
}

function renderRoles() {
  const container = document.getElementById('roleList');
  container.innerHTML = USER_ROLES.map((r) => `
    <button type="button" class="role-btn ${r.id === state.activeRoleId ? 'active' : ''}" data-role="${r.id}">
      <strong>${r.icon} ${escapeHTML(r.label)}</strong>
      <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px">${escapeHTML(r.focus)}</div>
    </button>
  `).join('');

  container.querySelectorAll('.role-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeRoleId = btn.dataset.role;
      const roleObj = USER_ROLES.find((r) => r.id === state.activeRoleId);
      document.getElementById('agentRoleSubtitle').textContent = `Enfoque: ${roleObj.label}`;
      renderRoles();
    });
  });
}

function renderScenarios() {
  const container = document.getElementById('scenarioList');
  container.innerHTML = GUIDED_SCENARIOS.map((sc) => `
    <button type="button" class="scenario-btn" data-scenario="${sc.id}">
      <div style="font-size:0.7rem; font-weight:700; color:var(--salta-burgundy)">${escapeHTML(sc.tag)}</div>
      <strong style="font-size:0.84rem">${escapeHTML(sc.title)}</strong>
    </button>
  `).join('');

  container.querySelectorAll('.scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = GUIDED_SCENARIOS.find((s) => s.id === btn.dataset.scenario);
      if (!sc) return;
      appendUserMessage(`Hoja de ruta guiada: ${sc.title}`);
      appendAgentMessage({
        title: `🧭 Hoja de Ruta Operativa: ${sc.title}`,
        body: sc.steps.join('\n\n'),
        citations: ['CPP Salta Ley 8520', 'Acordada Nº 14565']
      });
    });
  });
}

function appendUserMessage(text) {
  state.chatHistory.push({ sender: 'Usuario', body: text });
  const box = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'msg msg-user';
  el.textContent = text;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
}

function appendAgentMessage({ title, body, citations = [], mode = 'local' }) {
  state.chatHistory.push({ sender: 'Agente Innovalexsal', title, body });
  const box = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'msg msg-agent';
  const badge = mode === 'live'
    ? '<span class="ofiju-badge bg-OFIJU_EJE" style="font-size:0.65rem">Gemini Notebook Live</span>'
    : '<span class="ofiju-badge bg-OFIJU_GAR" style="font-size:0.65rem">Base Verificada</span>';

  el.innerHTML = `
    <div class="msg-title">${escapeHTML(title || 'Agente Innovalexsal')} ${badge}</div>
    <div>${renderMarkdownLite(body)}</div>
    ${citations.length ? `<div class="msg-cites">${citations.map((c) => `<span class="cite-chip">📜 ${escapeHTML(c)}</span>`).join('')}</div>` : ''}
  `;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
  return el;
}

async function submitAgentQuestion(question) {
  appendUserMessage(question);
  const useLive = document.getElementById('liveNotebookToggle').checked;

  if (useLive && state.liveServerAvailable) {
    const loadingEl = appendAgentMessage({
      title: 'Consultando Gemini Notebook en vivo...',
      body: 'Analizando el cuaderno *"Protocolos Procesales Penales de Salta"* (CPP 2026 + Acordada 14565)...',
      mode: 'live'
    });
    try {
      const data = await queryLiveGeminiNotebook(question, state.activeRoleId);
      loadingEl.remove();
      appendAgentMessage({
        title: 'Respuesta Profunda — Gemini Notebook (Salta)',
        body: data.answer || 'No se recibió contenido del cuaderno.',
        citations: ['Cuaderno: Protocolos Procesales Penales de Salta (Gemini Notebook)'],
        mode: 'live'
      });
      return;
    } catch (err) {
      loadingEl.remove();
      appendAgentMessage({
        title: 'Aviso de conexión Live (fallback a Base Local)',
        body: `No se pudo completar la consulta remota (${err.message}). Respondo con la base normativa local verificada:`,
        mode: 'local'
      });
    }
  }

  const localRes = buildLocalAgentResponse(question, state.activeRoleId);
  appendAgentMessage(localRes);
}

// =========================================================================
// 6. TUTOR AMIGABLE LEXSALI (ENSEÑANZA PASO A PASO)
// =========================================================================
function renderLexsaliCourses() {
  const grid = document.getElementById('lexsaliCourseGrid');
  if (!grid) return;
  grid.innerHTML = PROCEDURAL_ROUTES.map((r) => `
    <button type="button" class="route-card ${r.id === state.lexsaliRouteId ? 'active' : ''}" data-lex-route="${r.id}">
      <span class="route-badge">${escapeHTML(r.badge)}</span>
      <h3 class="route-name">🎓 ${escapeHTML(r.name)}</h3>
      <p class="route-desc">${r.stepIds.length} pasos guiados con Lexsali</p>
    </button>
  `).join('');

  grid.querySelectorAll('.route-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lexsaliRouteId = btn.dataset.lexRoute;
      state.lexsaliStepIdx = 0;
      state.lexsaliShowTrick = false;
      state.lexsaliTrickIdx = 0;
      state.lexsaliShowQuiz = false;
      state.lexsaliQuizIdx = 0;
      state.lexsaliQuizPick = null;
      renderLexsali();
    });
  });
}

function renderLexsali() {
  const { route, steps } = getLexsaliRoute(state.lexsaliRouteId);
  if (!steps.length) return;
  if (state.lexsaliStepIdx >= steps.length) state.lexsaliStepIdx = 0;

  const current = steps[state.lexsaliStepIdx];
  const { step, lesson } = current;
  const completedInRoute = steps.filter((s) => state.lexsaliCompleted.has(`${route.id}:${s.step.id}`)).length;
  const pct = Math.max(Math.round(((state.lexsaliStepIdx + 1) / steps.length) * 100), Math.round((completedInRoute / steps.length) * 100));

  document.getElementById('lexsaliRouteSubtitle').textContent = `Te acompaño paso a paso por: ${route.name}`;
  document.getElementById('lexsaliProgressText').textContent = `Paso ${state.lexsaliStepIdx + 1} de ${steps.length}`;
  document.getElementById('lexsaliProgressPct').textContent = `${pct}%`;
  document.getElementById('lexsaliProgressFill').style.width = `${pct}%`;
  document.getElementById('lexsaliScoreBadge').textContent = `🏅 ${state.lexsaliScore} acierto${state.lexsaliScore === 1 ? '' : 's'}`;

  renderLexsaliCourses();

  // Lista lateral de pasos
  const listEl = document.getElementById('lexsaliStepList');
  listEl.innerHTML = steps.map((item, idx) => {
    const isDone = state.lexsaliCompleted.has(`${route.id}:${item.step.id}`);
    const isActive = idx === state.lexsaliStepIdx;
    return `
      <button type="button" class="lexsali-step-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-lex-idx="${idx}">
        <span class="lexsali-step-num">${isDone ? '✓' : idx + 1}</span>
        <span>
          <strong style="display:block; line-height:1.25">${escapeHTML(item.step.title)}</strong>
          <small style="color:var(--text-soft); font-size:0.7rem">${escapeHTML(item.step.shortDeadline)}</small>
        </span>
      </button>
    `;
  }).join('');

  listEl.querySelectorAll('.lexsali-step-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lexsaliStepIdx = Number(btn.dataset.lexIdx);
      state.lexsaliShowTrick = false;
      state.lexsaliTrickIdx = 0;
      state.lexsaliShowQuiz = false;
      state.lexsaliQuizIdx = 0;
      state.lexsaliQuizPick = null;
      renderLexsali();
    });
  });

  // Tarjeta principal de enseñanza del paso actual
  const card = document.getElementById('lexsaliLessonCard');
  const isFirst = state.lexsaliStepIdx === 0;
  const isLast = state.lexsaliStepIdx === steps.length - 1;
  const tricks = lesson?.memoryTricks || [];
  const quizzes = lesson?.quizzes || [];
  const activeTrick = tricks[state.lexsaliTrickIdx] || tricks[0] || null;
  const activeQuiz = quizzes[state.lexsaliQuizIdx] || quizzes[0] || null;
  const linkedDeadline = DEADLINES_DATA.find((d) => d.id === step.deadlineId && d.calculable);

  let trickHTML = '';
  if (state.lexsaliShowTrick && tricks.length > 0 && activeTrick) {
    trickHTML = `
      <div class="lexsali-trick-box">
        <div class="lexsali-choice-head">
          <strong>💡 Truco para recordar (2 posibilidades):</strong>
          <div class="lexsali-choice-pills">
            ${tricks.map((t, ti) => `
              <button type="button" class="lexsali-mini-pill ${ti === state.lexsaliTrickIdx ? 'active' : ''}" data-trick-idx="${ti}">
                ${escapeHTML(t.label)}
              </button>
            `).join('')}
          </div>
        </div>
        <p style="margin:8px 0 0; font-size:0.86rem; line-height:1.5">${escapeHTML(activeTrick.text)}</p>
      </div>
    `;
  }

  let quizHTML = '';
  if (state.lexsaliShowQuiz && activeQuiz) {
    const picked = state.lexsaliQuizPick;
    const isRight = picked !== null && picked === activeQuiz.correctIndex;
    quizHTML = `
      <div class="lexsali-quiz-box">
        <div class="lexsali-choice-head">
          <strong>🧩 Practicar con pregunta rápida (2 posibilidades):</strong>
          <div class="lexsali-choice-pills">
            ${quizzes.map((_, qi) => `
              <button type="button" class="lexsali-mini-pill ${qi === state.lexsaliQuizIdx ? 'active' : ''}" data-quiz-idx="${qi}">
                Pregunta ${qi + 1}
              </button>
            `).join('')}
          </div>
        </div>
        <p style="margin:8px 0 0; font-size:0.88rem; font-weight:600">${escapeHTML(activeQuiz.question)}</p>
        <div class="lexsali-quiz-options two-choices">
          ${activeQuiz.options.map((opt, oi) => {
            let cls = '';
            if (picked !== null) {
              if (oi === activeQuiz.correctIndex) cls = 'correct';
              else if (oi === picked) cls = 'wrong';
            }
            return `
              <button type="button" class="lexsali-quiz-opt ${cls}" data-quiz-opt="${oi}">
                <span class="quiz-letter">${oi === 0 ? 'A' : 'B'}</span>
                <span>${escapeHTML(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${picked !== null ? `
          <div class="lexsali-quiz-feedback ${isRight ? 'ok' : 'retry'}">
            ${isRight ? '🎉 ' : '💡 '}${escapeHTML(isRight ? activeQuiz.feedbackOk : activeQuiz.feedbackWrong)}
          </div>
        ` : ''}
      </div>
    `;
  }

  card.innerHTML = `
    <div class="step-meta" style="margin-bottom:8px">
      <span class="ofiju-badge bg-${step.ofiju}">Paso ${state.lexsaliStepIdx + 1} · ${escapeHTML(step.ofijuLabel)}</span>
      <span class="deadline-chip">⏱ ${escapeHTML(step.shortDeadline)}</span>
    </div>

    <h3 style="margin:4px 0 10px; font-family:var(--font-serif); font-size:1.38rem">${escapeHTML(step.title)}</h3>

    <div class="lexsali-speech">
      <strong>🎓 Lexsali te cuenta:</strong> ${escapeHTML(lesson ? lesson.friendlyIntro : step.summary)}
    </div>

    <div class="detail-block">
      <h4>¿Qué ocurre exactamente en este paso?</h4>
      <ul class="action-list">
        ${step.actions.map((a) => `<li><span>${escapeHTML(a)}</span></li>`).join('')}
      </ul>
    </div>

    <div class="detail-block">
      <h4>Ejemplo cotidiano para fijarlo</h4>
      <div class="example-box">${escapeHTML(step.example)}</div>
      <div class="step-norm" style="margin-top:8px">📜 Fundamento: ${escapeHTML(step.normativa)}</div>
    </div>

    <div class="lexsali-study-actions">
      ${tricks.length ? `<button type="button" class="btn ${state.lexsaliShowTrick ? 'btn-gold' : 'btn-outline'} btn-sm" id="lexToggleTrickBtn">${state.lexsaliShowTrick ? '🙈 Ocultar truco' : '💡 Truco para recordar'}</button>` : ''}
      ${quizzes.length ? `<button type="button" class="btn ${state.lexsaliShowQuiz ? 'btn-lexsali' : 'btn-outline'} btn-sm" id="lexToggleQuizBtn">${state.lexsaliShowQuiz ? '✖ Cerrar pregunta' : '🧩 Practicar con pregunta rápida'}</button>` : ''}
      <button type="button" class="btn btn-outline btn-sm" id="lexJumpTimelineBtn">🗺️ Ver en Línea de Tiempo</button>
      ${linkedDeadline ? `<button type="button" class="btn btn-outline btn-sm" id="lexJumpCalcBtn">🧮 Calcular plazo</button>` : ''}
    </div>

    ${trickHTML}
    ${quizHTML}

    <div class="lexsali-nav-bar">
      <button type="button" class="btn btn-outline btn-sm" id="lexPrevBtn" ${isFirst ? 'disabled style="opacity:0.45; cursor:not-allowed"' : ''}>◀ Paso anterior</button>
      <button type="button" class="btn btn-lexsali" id="lexNextBtn">
        ${isLast ? '🏆 ¡Completé este recorrido!' : '✅ Entendido, siguiente paso ▶'}
      </button>
    </div>
  `;

  document.getElementById('lexToggleTrickBtn')?.addEventListener('click', () => {
    state.lexsaliShowTrick = !state.lexsaliShowTrick;
    renderLexsali();
  });

  document.getElementById('lexToggleQuizBtn')?.addEventListener('click', () => {
    state.lexsaliShowQuiz = !state.lexsaliShowQuiz;
    renderLexsali();
  });

  card.querySelectorAll('[data-trick-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lexsaliTrickIdx = Number(btn.dataset.trickIdx);
      renderLexsali();
    });
  });

  card.querySelectorAll('[data-quiz-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lexsaliQuizIdx = Number(btn.dataset.quizIdx);
      state.lexsaliQuizPick = null;
      renderLexsali();
    });
  });

  card.querySelectorAll('.lexsali-quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.quizOpt);
      state.lexsaliQuizPick = idx;
      const key = `${route.id}:${step.id}:q${state.lexsaliQuizIdx}`;
      if (activeQuiz && idx === activeQuiz.correctIndex && !state.lexsaliAnsweredQuizzes.has(key)) {
        state.lexsaliAnsweredQuizzes.add(key);
        state.lexsaliScore += 1;
      }
      renderLexsali();
    });
  });

  document.getElementById('lexJumpTimelineBtn')?.addEventListener('click', () => {
    state.activeRouteId = route.id;
    state.activeStepId = step.id;
    renderRoutes();
    renderTimeline();
    renderStepDetail();
    switchTab('timeline');
  });

  document.getElementById('lexJumpCalcBtn')?.addEventListener('click', () => {
    if (!linkedDeadline) return;
    document.getElementById('calcDeadlineSelect').value = linkedDeadline.id;
    runCalculator();
    switchTab('calculator');
  });

  document.getElementById('lexPrevBtn')?.addEventListener('click', () => {
    if (state.lexsaliStepIdx > 0) {
      state.lexsaliStepIdx -= 1;
      state.lexsaliShowTrick = false;
      state.lexsaliTrickIdx = 0;
      state.lexsaliShowQuiz = false;
      state.lexsaliQuizIdx = 0;
      state.lexsaliQuizPick = null;
      renderLexsali();
    }
  });

  document.getElementById('lexNextBtn')?.addEventListener('click', () => {
    state.lexsaliCompleted.add(`${route.id}:${step.id}`);
    if (!isLast) {
      state.lexsaliStepIdx += 1;
      state.lexsaliShowTrick = false;
      state.lexsaliTrickIdx = 0;
      state.lexsaliShowQuiz = false;
      state.lexsaliQuizIdx = 0;
      state.lexsaliQuizPick = null;
      renderLexsali();
    } else {
      appendLexsaliMessage({
        title: '🎉 ¡Felicitaciones! Completaste todo el recorrido',
        body: `¡Excelente trabajo! Recorriste los **${steps.length} pasos** de **«${route.name}»** con **${state.lexsaliScore} aciertos**. Puedes elegir otro recorrido arriba o preguntarme cualquier duda aquí abajo.`
      });
      renderLexsali();
    }
  });
}

function appendLexsaliMessage({ sender = 'lexsali', title = '', body = '', citations = [], mode = 'local' }) {
  const log = document.getElementById('lexsaliChatLog');
  if (!log) return null;
  const el = document.createElement('div');
  if (sender === 'user') {
    el.className = 'msg msg-user';
    el.textContent = body;
  } else {
    el.className = 'msg msg-agent';
    const badge = mode === 'live'
      ? '<span class="ofiju-badge bg-OFIJU_EJE" style="font-size:0.64rem">Gemini Live</span>'
      : '<span class="ofiju-badge bg-OFIJU_EJE" style="font-size:0.64rem">Lexsali</span>';
    el.innerHTML = `
      <div class="msg-title">${escapeHTML(title || '🎓 Lexsali')} ${badge}</div>
      <div>${renderMarkdownLite(body)}</div>
      ${citations.length ? `<div class="msg-cites">${citations.map((c) => `<span class="cite-chip">📜 ${escapeHTML(c)}</span>`).join('')}</div>` : ''}
    `;
  }
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

async function submitLexsaliQuestion(question) {
  appendLexsaliMessage({ sender: 'user', body: question });
  const { steps } = getLexsaliRoute(state.lexsaliRouteId);
  const currentStep = steps[state.lexsaliStepIdx]?.step || null;
  const useLive = document.getElementById('lexsaliLiveToggle')?.checked;

  if (useLive && state.liveServerAvailable) {
    const loading = appendLexsaliMessage({
      title: '🎓 Lexsali está consultando Gemini Notebook...',
      body: 'Buscando la explicación más clara y precisa en el Código Procesal Penal de Salta y la Acordada 14565...',
      mode: 'live'
    });
    try {
      const data = await askLexsaliLive(question, currentStep);
      loading?.remove();
      appendLexsaliMessage({
        title: '🎓 Lexsali (Consulta Profunda Gemini Notebook)',
        body: data.answer || 'No se recibió contenido del cuaderno.',
        citations: ['Cuaderno: Protocolos Procesales Penales de Salta'],
        mode: 'live'
      });
      return;
    } catch (err) {
      loading?.remove();
    }
  }

  const res = buildLexsaliFriendlyReply(question, currentStep);
  appendLexsaliMessage(res);
}

function initLexsali() {
  renderLexsali();
  appendLexsaliMessage({
    title: '👋 ¡Hola! Soy Lexsali',
    body: 'Estoy aquí para enseñarte de forma amigable y sin vueltas cómo funciona cada paso del proceso penal de Salta. Usa los botones **«Truco para recordar»**, **«Practicar con pregunta rápida»** o escríbeme cualquier duda aquí abajo.'
  });

  document.getElementById('lexsaliRestartBtn')?.addEventListener('click', () => {
    state.lexsaliStepIdx = 0;
    state.lexsaliCompleted.clear();
    state.lexsaliShowTrick = false;
    state.lexsaliShowQuiz = false;
    state.lexsaliQuizPick = null;
    renderLexsali();
  });

  document.getElementById('lexsaliChatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('lexsaliChatInput');
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    submitLexsaliQuestion(q);
  });

  document.querySelectorAll('.lexsali-chip').forEach((chip) => {
    chip.addEventListener('click', () => submitLexsaliQuestion(chip.dataset.q));
  });
}

// =========================================================================
// Salud del servidor local / Gemini Notebook Bridge
// =========================================================================
async function checkServerHealth() {
  const pill = document.getElementById('liveStatusPill');
  const txt = document.getElementById('liveStatusText');
  const liveToggles = [
    document.getElementById('liveNotebookToggle')?.closest('label'),
    document.getElementById('lexsaliLiveToggle')?.closest('label')
  ].filter(Boolean);

  const isLocalHost = ['127.0.0.1', 'localhost'].includes(window.location.hostname);
  if (isLocalHost) {
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.notebook_bridge) {
          state.liveServerAvailable = true;
          pill.classList.add('live');
          txt.textContent = 'Gemini Notebook Live Conectado';
          liveToggles.forEach((el) => { el.style.display = 'flex'; });
          return;
        }
      }
    } catch {
      // Modo estático / sin backend Python
    }
  }

  state.liveServerAvailable = false;
  pill.classList.add('live');
  txt.textContent = 'Base Normativa Ley 8.520 Activa';
  liveToggles.forEach((el) => { el.style.display = 'none'; });
}

// =========================================================================
// Boot
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initAuthGate();

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.getElementById('openLexsaliTopBtn')?.addEventListener('click', () => switchTab('lexsali'));
  document.getElementById('openAgentTopBtn').addEventListener('click', () => switchTab('agent'));

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.textContent = isDark ? '🌙 Modo Oscuro' : '☀️ Modo Claro';
  });

  // Deadlines filters
  ['searchDeadlines', 'filterOfiju', 'filterCategory', 'filterComp'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderDeadlinesTable);
    document.getElementById(id).addEventListener('change', renderDeadlinesTable);
  });

  renderRoutes();
  renderTimeline();
  renderStepDetail();
  initFlowcharts();
  initPrinciples();
  renderDeadlinesTable();
  initCalculator();
  renderProtocols();
  initAgent();
  initLexsali();
  checkServerHealth();
});
