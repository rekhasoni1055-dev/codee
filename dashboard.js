import { sampleAnalytics } from './data.js';

export function initDashboard() {
  const dash = document.getElementById('dashboard-panel');
  if (!dash) return;

  renderDashboard();
}

function renderDashboard() {
  const a = sampleAnalytics;

  // Stat cards
  document.getElementById('dash-resumes').textContent = a.resumesCreated;
  document.getElementById('dash-score').textContent = a.avgAtsScore;
  document.getElementById('dash-downloads').textContent = a.downloads;
  document.getElementById('dash-views').textContent = a.profileViews;

  // Weekly activity bar chart
  const maxVal = Math.max(...a.weeklyActivity);
  const chart = document.getElementById('bar-chart');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  chart.innerHTML = a.weeklyActivity.map((val, i) => `
    <div class="bar-col">
      <div class="bar-fill-wrap">
        <div class="bar-fill-bar" style="height:0%" data-height="${(val / maxVal) * 100}"></div>
      </div>
      <span class="bar-label">${days[i]}</span>
    </div>
  `).join('');

  // Animate bars
  setTimeout(() => {
    chart.querySelectorAll('.bar-fill-bar').forEach((bar, i) => {
      setTimeout(() => { bar.style.height = bar.dataset.height + '%'; }, i * 80);
    });
  }, 200);

  // Template usage donut
  renderDonut(a.templateUsage);
}

function renderDonut(usage) {
  const entries = Object.entries(usage);
  const total = entries.reduce((sum, [, v]) => sum + v, 0);
  const colors = { Modern: '#10b981', Classic: '#3b82f6', Minimal: '#f59e0b' };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = entries.map(([name, val]) => {
    const pct = val / total;
    const dash = pct * circumference;
    const seg = `<circle cx="70" cy="70" r="${radius}" fill="none"
      stroke="${colors[name]}" stroke-width="18"
      stroke-dasharray="${dash} ${circumference - dash}"
      stroke-dashoffset="${-offset}"
      transform="rotate(-90 70 70)" />`;
    offset += dash;
    return seg;
  }).join('');

  const donut = document.getElementById('donut-chart');
  donut.innerHTML = `
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--border)" stroke-width="18" />
      ${segments}
    </svg>
  `;

  const legend = document.getElementById('donut-legend');
  legend.innerHTML = entries.map(([name, val]) => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${colors[name]}"></span>
      ${name} — ${val}%
    </div>
  `).join('');
}
