// ═══════════════════════════════════════════════════════════
//  home.js — BrewHaus POS Dashboard Home
// ═══════════════════════════════════════════════════════════

// ── PAGE SWITCHING ─────────────────────────────────────────
function switchPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('page-hidden'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.remove('page-hidden');

  document.querySelectorAll('.sb-item[id^="nav-"]').forEach(b => b.classList.remove('active'));
  const navBtn = document.getElementById('nav-' + page);
  if (navBtn) navBtn.classList.add('active');
}

// ── GREETING + DATE ────────────────────────────────────────
function setGreeting() {
  const hour = new Date().getHours();
  let g = 'Good morning ☀️';
  if (hour >= 12 && hour < 17) g = 'Good afternoon ☕';
  else if (hour >= 17) g = 'Good evening 🌙';
  const el = document.getElementById('homeGreeting');
  if (el) el.textContent = g;
}

function startLiveClock() {
  function tick() {
    const now = new Date();
    const el = document.getElementById('homeDate');
    if (el) el.textContent = now.toLocaleDateString('en-PH', { weekday:'short', month:'short', day:'numeric' }) + '  ' + now.toLocaleTimeString('en-PH', { hour:'2-digit', minute:'2-digit' });
  }
  tick();
  setInterval(tick, 60000);
}

// ── SHIFT TIMER ─────────────────────────────────────────────
function startShiftTimer() {
  const shiftStart = new Date();
  shiftStart.setHours(8, 0, 0, 0);
  function update() {
    const diff = Math.max(0, Math.floor((Date.now() - shiftStart) / 60000));
    const h = Math.floor(diff / 60), m = diff % 60;
    const el = document.getElementById('shiftTimer');
    if (el) el.textContent = h + 'h ' + m + 'm';
  }
  update();
  setInterval(update, 30000);
}

// ── SALES CHART (Chart.js line) ────────────────────────────
function initSalesChart() {
  const canvas = document.getElementById('salesChart');
  if (!canvas || !window.Chart) return;
  const labels = ['6AM','7AM','8AM','9AM','10AM','11AM','12PM','1PM','2PM','3PM','4PM','5PM'];
  new window.Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Coffee',
          data: [120,210,380,540,820,1100,950,870,760,640,510,390],
          borderColor: '#C07A20',
          backgroundColor: 'rgba(192,122,32,0.08)',
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#C07A20',
          tension: 0.45,
          fill: true,
        },
        {
          label: 'Juice',
          data: [60,90,140,200,310,420,510,480,370,290,220,160],
          borderColor: '#7AB050',
          backgroundColor: 'rgba(122,176,80,0.06)',
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#7AB050',
          tension: 0.45,
          fill: true,
        },
        {
          label: 'Snack',
          data: [30,45,80,120,170,220,260,240,190,150,110,70],
          borderColor: '#E86070',
          backgroundColor: 'rgba(232,96,112,0.05)',
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#E86070',
          tension: 0.45,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#2C1708',
          titleColor: '#F2DDB8',
          bodyColor: '#C89060',
          padding: 10,
          cornerRadius: 10,
          callbacks: {
            label: ctx => ' ₱' + ctx.parsed.y.toLocaleString(),
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 10, family: 'Sora' }, color: '#B09070' },
        },
        y: {
          grid: { color: 'rgba(176,144,112,0.1)', drawBorder: false },
          border: { display: false, dash: [4,4] },
          ticks: { font: { size: 10, family: 'Sora' }, color: '#B09070', callback: v => '₱' + (v/1000).toFixed(v>=1000?1:0) + (v>=1000?'k':'') },
        },
      },
      interaction: { mode: 'index', intersect: false },
    },
  });
}

// ── RADAR CHART (Chart.js radar) ───────────────────────────
function initRadarChart() {
  const canvas = document.getElementById('radarChart');
  if (!canvas || !window.Chart) return;
  new window.Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['Espresso','Americano','Mocha','Flat White','Salted Caramel','Latte','Ice Coffee'],
      datasets: [{
        data: [85, 72, 68, 90, 60, 78, 65],
        backgroundColor: 'rgba(192,122,32,0.15)',
        borderColor: '#C07A20',
        borderWidth: 2,
        pointBackgroundColor: '#2C1708',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 5,
      }],
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          grid: { color: 'rgba(176,144,112,0.18)' },
          angleLines: { color: 'rgba(176,144,112,0.18)' },
          pointLabels: { font: { size: 10, family: 'Sora' }, color: '#7A5A3A' },
          ticks: { display: false },
          min: 0, max: 100,
        },
      },
    },
  });
}

// ── TRANSACTIONS TABLE ─────────────────────────────────────
const TRANSACTIONS = [
  { name: 'John Smith',    email: 'smithjohn@gmail.com',  phone: '+21 34567890', items: 'Tea, Snack, Coffee',   value: '₱280' },
  { name: 'Will Turner',   email: 'john@gmail.com',       phone: '+25 12345678', items: 'Coffee, Tea, Snack',   value: '₱340' },
  { name: 'Anna Brown',    email: 'johnsmith@gmail.com',  phone: '+24 98765432', items: 'Coffee, Tea, Snack',   value: '₱340' },
  { name: 'Jay Simpson',   email: 'smith@gmail.com',      phone: '+22 87654321', items: 'Snack, Coffee, Tea',   value: '₱185' },
  { name: 'Maria Cruz',    email: 'maria@gmail.com',      phone: '+63 91234567', items: 'Juice, Coffee',        value: '₱315' },
  { name: 'Dave Reyes',    email: 'dave@gmail.com',       phone: '+63 99876543', items: 'Coffee, Dessert',      value: '₱320' },
];

function renderTransactions() {
  const tbody = document.getElementById('txTableBody');
  if (!tbody) return;
  tbody.innerHTML = TRANSACTIONS.map(tx => `
    <tr>
      <td style="font-weight:700">${tx.name}</td>
      <td class="td-email">${tx.email}</td>
      <td>${tx.phone}</td>
      <td class="td-items">${tx.items}</td>
      <td class="td-value">${tx.value}</td>
      <td class="td-more">⋯</td>
    </tr>
  `).join('');
}

// ── TAB CLICK HANDLING ─────────────────────────────────────
document.addEventListener('click', e => {
  const tab = e.target.closest('.dash-tab');
  if (!tab) return;
  const group = tab.closest('.dash-tab-group');
  if (!group) return;
  group.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
});

// ── WRAP DASH CONTENT ──────────────────────────────────────
// Ensures the inner content div exists after DOM is ready
function wrapDashContent() {
  const wrap = document.querySelector('.home-wrap');
  if (!wrap) return;
  // Move all children except topbar into dash-content
  const topbar = wrap.querySelector('.home-topbar');
  if (!topbar) return;
  let content = wrap.querySelector('.dash-content');
  if (!content) {
    content = document.createElement('div');
    content.className = 'dash-content';
    // Move everything after topbar into content
    const children = Array.from(wrap.children).filter(c => c !== topbar);
    children.forEach(c => content.appendChild(c));
    wrap.appendChild(content);
  }
}

// ── LOAD CHART.JS THEN INIT ────────────────────────────────
function loadChartJS(callback) {
  if (window.Chart) { callback(); return; }
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
  s.onload = callback;
  document.head.appendChild(s);
}

// ── INIT HOME ──────────────────────────────────────────────
function initHome() {
  setGreeting();
  startLiveClock();
  startShiftTimer();
  renderTransactions();
  wrapDashContent();
  loadChartJS(() => {
    initSalesChart();
    initRadarChart();
  });
}

document.addEventListener('DOMContentLoaded', initHome);