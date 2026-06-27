import './style.css';
import { initTheme, toggleTheme, initReveal, initNavScroll } from './src/theme.js';
import { initAtsChecker } from './src/ats.js';
import { initSummaryGenerator } from './src/summary.js';
import { initSkillsEngine } from './src/skills.js';
import { initResumeBuilder } from './src/builder.js';
import { initDashboard } from './src/dashboard.js';
import { skillsDatabase } from './src/data.js';

initTheme();

const app = document.getElementById('app');
app.innerHTML = renderApp();

// Wire up interactions
document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
document.getElementById('nav-toggle')?.addEventListener('click', () => {
  document.querySelector('.nav-links')?.classList.toggle('open');
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = link.getAttribute('href');
    if (target.length > 1) {
      e.preventDefault();
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      document.querySelector('.nav-links')?.classList.remove('open');
    }
  });
});

// Tab switching
document.querySelectorAll('.app-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.app-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.app-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel)?.classList.add('active');
  });
});

// Initialize modules
initNavScroll();
initReveal();
initAtsChecker();
initSummaryGenerator();
initSkillsEngine();
initResumeBuilder();
initDashboard();

// ============================================================
// App HTML
// ============================================================

function renderApp() {
  return `
    <nav class="nav">
      <div class="container nav-inner">
        <a href="#" class="logo">
          <span class="logo-mark">R</span>
          ResumeForge
        </a>
        <ul class="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#tools">Tools</a></li>
          <li><a href="#builder">Builder</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
        </ul>
        <div class="nav-actions">
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme">☾</button>
          <a href="#builder" class="btn btn-primary btn-sm">Get Started</a>
          <button class="nav-toggle" id="nav-toggle" aria-label="Menu">☰</button>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <span class="dot"></span>
          AI-powered resume optimization
        </div>
        <h1>
          Build resumes that get
          <span class="line2 gradient-text">hired, not filtered out.</span>
        </h1>
        <p>
          ResumeForge uses AI to score your resume against ATS systems, generate
          compelling summaries, suggest the right skills, and export polished,
          recruiter-ready documents in seconds.
        </p>
        <div class="hero-cta">
          <a href="#builder" class="btn btn-primary">Start Building Free →</a>
          <a href="#tools" class="btn btn-ghost">Try the Tools</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><div class="num">98%</div><div class="label">ATS pass rate</div></div>
          <div class="stat"><div class="num">3x</div><div class="label">More interviews</div></div>
          <div class="stat"><div class="num">50k+</div><div class="label">Resumes built</div></div>
          <div class="stat"><div class="num">4.9/5</div><div class="label">User rating</div></div>
        </div>
        <div class="hero-mockup">
          <div class="hero-mockup-inner">
            <div class="mockup-form">
              <div class="mockup-line w-30 accent"></div>
              <div class="mockup-line w-70"></div>
              <div class="mockup-line w-50"></div>
              <div class="mockup-line w-90"></div>
              <div class="mockup-line w-70"></div>
              <div class="mockup-line w-50"></div>
              <div class="mockup-line w-90"></div>
            </div>
            <div class="mockup-preview">
              <div class="mockup-preview-head">
                <div class="mockup-avatar"></div>
                <div style="flex:1">
                  <div class="mockup-line w-50 accent"></div>
                  <div class="mockup-line w-30"></div>
                </div>
              </div>
              <div class="mockup-line w-90"></div>
              <div class="mockup-line w-70"></div>
              <div class="mockup-line w-90"></div>
              <div class="mockup-line w-50"></div>
              <div class="mockup-line w-70"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="section" id="features">
      <div class="container">
        <div class="reveal">
          <span class="section-label">✦ Features</span>
          <h2 class="section-title">Everything you need to land the interview</h2>
          <p class="section-subtitle">A complete toolkit for job seekers — from ATS optimization to beautiful, downloadable templates.</p>
        </div>
        <div class="features-grid">
          ${featureCards()}
        </div>
      </div>
    </section>

    <!-- TOOLS -->
    <section class="app-section" id="tools">
      <div class="container">
        <div class="reveal">
          <span class="section-label">⚡ AI Tools</span>
          <h2 class="section-title">Try the tools</h2>
          <p class="section-subtitle">Score your resume, generate a summary, and discover skills — all in your browser.</p>
        </div>
        <div class="app-tabs reveal">
          <button class="app-tab active" data-panel="ats-panel">📊 ATS Score Checker</button>
          <button class="app-tab" data-panel="summary-panel">✍ Summary Generator</button>
          <button class="app-tab" data-panel="skills-panel">🎯 Skills Engine</button>
        </div>

        <!-- ATS Panel -->
        <div class="app-panel active glass" id="ats-panel" style="padding:32px">
          <div class="ats-layout">
            <div>
              <h3 style="font-size:20px;margin-bottom:8px">Check your ATS score</h3>
              <p style="color:var(--text-muted);font-size:14px;margin-bottom:24px">
                Paste your resume and optionally the job description. We analyze keyword density, action verbs, quantifiable results, and structure.
              </p>
              <form id="ats-form">
                <div class="form-group">
                  <label>Resume Text</label>
                  <textarea id="ats-resume" placeholder="Paste your full resume text here..." style="min-height:160px"></textarea>
                </div>
                <div class="form-group">
                  <label>Job Description (optional, improves match score)</label>
                  <textarea id="ats-jobdesc" placeholder="Paste the job description to check keyword alignment..." style="min-height:100px"></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Analyze Resume →</button>
              </form>
            </div>
            <div id="ats-result">
              <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:400px;color:var(--text-dim);text-align:center;font-style:italic">
                Your score breakdown will appear here after analysis.
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Panel -->
        <div class="app-panel glass" id="summary-panel" style="padding:32px">
          <h3 style="font-size:20px;margin-bottom:8px">AI Professional Summary Generator</h3>
          <p style="color:var(--text-muted);font-size:14px;margin-bottom:24px">
            Enter your details and pick a tone. We'll generate a polished professional summary you can drop into your resume.
          </p>
          <div class="tone-pills">
            <span class="tone-pill active" data-tone="professional">Professional</span>
            <span class="tone-pill" data-tone="creative">Creative</span>
            <span class="tone-pill" data-tone="concise">Concise</span>
            <span class="tone-pill" data-tone="executive">Executive</span>
            <span class="tone-pill" data-tone="technical">Technical</span>
          </div>
          <form id="summary-form">
            <div class="form-row">
              <div class="form-group">
                <label>Job Title</label>
                <input type="text" id="sum-role" placeholder="e.g. Senior Frontend Engineer" />
              </div>
              <div class="form-group">
                <label>Years of Experience</label>
                <input type="text" id="sum-years" placeholder="e.g. 5" />
              </div>
            </div>
            <div class="form-group">
              <label>Key Skills (comma-separated)</label>
              <input type="text" id="sum-skills" placeholder="e.g. React, TypeScript, Node.js, AWS" />
            </div>
            <button type="submit" class="btn btn-primary" id="summary-generate">✨ Generate Summary</button>
          </form>
          <div style="margin-top:24px">
            <label>Generated Summary</label>
            <div class="summary-output empty" id="summary-output">Your generated summary will appear here...</div>
            <div class="summary-actions">
              <button class="btn btn-ghost btn-sm" id="summary-copy">📋 Copy</button>
              <button class="btn btn-ghost btn-sm" id="summary-use">→ Add to Resume</button>
            </div>
          </div>
        </div>

        <!-- Skills Panel -->
        <div class="app-panel glass" id="skills-panel" style="padding:32px">
          <h3 style="font-size:20px;margin-bottom:8px">Skills Suggestion Engine</h3>
          <p style="color:var(--text-muted);font-size:14px;margin-bottom:24px">
            Search or browse skills by category. Click to add them to your resume.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
            ${Object.keys(skillsDatabase).map(cat =>
              `<button class="btn btn-ghost btn-sm skill-cat-btn" data-cat="${cat}">${cat}</button>`
            ).join('')}
          </div>
          <div class="skills-search">
            <input type="text" id="skills-search" placeholder="Search skills... (e.g. React, Python, AWS)" />
          </div>
          <label>Selected Skills</label>
          <div class="selected-skills empty" id="selected-skills"></div>
          <label style="margin-top:20px">Suggestions</label>
          <div class="skills-suggestions" id="skills-suggestions"></div>
        </div>
      </div>
    </section>

    <!-- BUILDER -->
    <section class="app-section" id="builder">
      <div class="container">
        <div class="reveal">
          <span class="section-label">📝 Resume Builder</span>
          <h2 class="section-title">Build your resume, live</h2>
          <p class="section-subtitle">Fill in the form and watch your resume update in real time. Switch templates and download as PDF.</p>
        </div>
        <div class="builder-layout">
          <div class="builder-form glass">
            <form id="builder-form" onsubmit="return false">
              <div class="form-section-title">👤 Personal Info</div>
              <div class="form-row">
                <div class="form-group"><label>Full Name</label><input type="text" id="rb-name" placeholder="Jane Doe" /></div>
                <div class="form-group"><label>Job Title</label><input type="text" id="rb-title" placeholder="Product Designer" /></div>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Email</label><input type="email" id="rb-email" placeholder="jane@email.com" /></div>
                <div class="form-group"><label>Phone</label><input type="text" id="rb-phone" placeholder="(555) 123-4567" /></div>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Location</label><input type="text" id="rb-location" placeholder="San Francisco, CA" /></div>
                <div class="form-group"><label>LinkedIn / Website</label><input type="text" id="rb-linkedin" placeholder="linkedin.com/in/jane" /></div>
              </div>
              <div class="form-group"><label>Professional Summary</label><textarea id="rb-summary" placeholder="Write or generate your summary..."></textarea></div>
              <input type="hidden" id="rb-skills-hidden" />

              <div class="form-section-title">💼 Experience</div>
              <div id="experience-list"></div>
              <button type="button" class="btn-add" id="add-experience">+ Add Experience</button>

              <div class="form-section-title">🎓 Education</div>
              <div id="education-list"></div>
              <button type="button" class="btn-add" id="add-education">+ Add Education</button>

              <div style="display:flex;gap:10px;margin-top:28px">
                <button type="button" class="btn btn-primary" id="download-pdf">⬇ Download PDF</button>
                <button type="button" class="btn btn-ghost" id="save-resume">💾 Save</button>
              </div>
            </form>
          </div>
          <div class="resume-preview-wrap">
            <div class="template-bar">
              <button class="template-btn active" data-template="modern">Modern</button>
              <button class="template-btn" data-template="classic">Classic</button>
              <button class="template-btn" data-template="minimal">Minimal</button>
            </div>
            <div class="resume-paper rp-modern" id="resume-preview"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- DASHBOARD -->
    <section class="app-section" id="dashboard">
      <div class="container">
        <div class="reveal">
          <span class="section-label">📈 Dashboard</span>
          <h2 class="section-title">Track your progress</h2>
          <p class="section-subtitle">Monitor your resume performance, activity, and template usage.</p>
        </div>
        <div class="dash-grid reveal">
          <div class="dash-card glass">
            <div class="dash-label">📄 Resumes Created</div>
            <div class="dash-value" id="dash-resumes">0</div>
            <div class="dash-trend up">↑ 12% this month</div>
          </div>
          <div class="dash-card glass">
            <div class="dash-label">📊 Avg ATS Score</div>
            <div class="dash-value" id="dash-score">0</div>
            <div class="dash-trend up">↑ 8 pts improved</div>
          </div>
          <div class="dash-card glass">
            <div class="dash-label">⬇ Downloads</div>
            <div class="dash-value" id="dash-downloads">0</div>
            <div class="dash-trend up">↑ 23% this week</div>
          </div>
          <div class="dash-card glass">
            <div class="dash-label">👁 Profile Views</div>
            <div class="dash-value" id="dash-views">0</div>
            <div class="dash-trend down">↓ 3% this week</div>
          </div>
        </div>
        <div class="dash-charts reveal">
          <div class="chart-card glass">
            <h3>Weekly Activity</h3>
            <div class="bar-chart" id="bar-chart"></div>
          </div>
          <div class="chart-card glass">
            <h3>Template Usage</h3>
            <div class="donut-chart">
              <div class="donut-wrap" id="donut-chart"></div>
              <div class="donut-legend" id="donut-legend"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-box glass reveal">
          <h2>Ready to land your next role?</h2>
          <p>Start building your ATS-optimized resume for free. No signup required.</p>
          <a href="#builder" class="btn btn-primary">Build My Resume →</a>
        </div>
      </div>
    </section>

    <footer>
      <div class="container footer-inner">
        <a href="#" class="logo"><span class="logo-mark">R</span> ResumeForge</a>
        <ul class="footer-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#tools">Tools</a></li>
          <li><a href="#builder">Builder</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
        </ul>
        <span class="footer-copy">© 2026 ResumeForge. Built for job seekers.</span>
      </div>
    </footer>
  `;
}

function featureCards() {
  const features = [
    { icon: '📊', title: 'ATS Score Checker', desc: 'Analyze your resume against Applicant Tracking Systems with a detailed breakdown and actionable recommendations.' },
    { icon: '✍', title: 'AI Summary Generator', desc: 'Generate compelling professional summaries in five tones — from concise to executive — tailored to your role.' },
    { icon: '🎯', title: 'Skills Suggestion Engine', desc: 'Browse 150+ skills across 10 categories. Search, filter, and add the right keywords to beat ATS filters.' },
    { icon: '📝', title: 'Live Resume Builder', desc: 'Fill in the form and watch your resume update in real time. Add experience and education entries on the fly.' },
    { icon: '🎨', title: 'Multiple Templates', desc: 'Switch between Modern, Classic, and Minimal templates instantly. Each is ATS-friendly and recruiter-approved.' },
    { icon: '⬇', title: 'PDF Download', desc: 'Export your finished resume as a clean, print-ready PDF with a single click. No watermarks, no signup.' },
    { icon: '🌗', title: 'Dark & Light Mode', desc: 'A beautiful glassmorphism interface that adapts to your preference and persists across sessions.' },
    { icon: '📱', title: 'Mobile Responsive', desc: 'Fully responsive from phone to desktop. Build and download your resume from any device.' },
    { icon: '📈', title: 'Dashboard Analytics', desc: 'Track resumes created, average ATS scores, downloads, and template usage with visual charts.' },
  ];
  return features.map(f => `
    <div class="card feature-card reveal">
      <div class="feature-icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>
  `).join('');
}
