import { toast } from './theme.js';

let currentTemplate = 'modern';
let resumeData = {
  name: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  summary: '',
  experience: [],
  education: [],
  skills: [],
};

export function initResumeBuilder() {
  const form = document.getElementById('builder-form');
  if (!form) return;

  // Template switcher
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTemplate = btn.dataset.template;
      document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPreview();
    });
  });

  // Personal info inputs
  bindInput('rb-name', 'name');
  bindInput('rb-title', 'title');
  bindInput('rb-email', 'email');
  bindInput('rb-phone', 'phone');
  bindInput('rb-location', 'location');
  bindInput('rb-linkedin', 'linkedin');
  bindInput('rb-summary', 'summary');

  // Hidden skills field from skills engine
  const skillsHidden = document.getElementById('rb-skills-hidden');
  if (skillsHidden) {
    skillsHidden.addEventListener('input', () => {
      resumeData.skills = skillsHidden.value.split(',').map(s => s.trim()).filter(Boolean);
      renderPreview();
    });
  }

  // Experience entries
  document.getElementById('add-experience')?.addEventListener('click', () => addExperience());
  document.getElementById('add-education')?.addEventListener('click', () => addEducation());

  // PDF download
  document.getElementById('download-pdf')?.addEventListener('click', downloadPDF);
  document.getElementById('save-resume')?.addEventListener('click', saveResume);

  // Load saved data
  loadSaved();

  // Initial render
  renderPreview();
}

function bindInput(id, field) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    resumeData[field] = el.value;
    renderPreview();
  });
}

function addExperience(data = {}) {
  const id = 'exp-' + Date.now();
  const entry = { id, role: data.role || '', org: data.org || '', date: data.date || '', desc: data.desc || '' };
  resumeData.experience.push(entry);
  renderExperienceEntry(entry);
  renderPreview();
}

function addEducation(data = {}) {
  const id = 'edu-' + Date.now();
  const entry = { id, degree: data.degree || '', school: data.school || '', date: data.date || '' };
  resumeData.education.push(entry);
  renderEducationEntry(entry);
  renderPreview();
}

function renderExperienceEntry(entry) {
  const container = document.getElementById('experience-list');
  const div = document.createElement('div');
  div.className = 'repeatable-entry';
  div.dataset.id = entry.id;
  div.innerHTML = `
    <div class="entry-header">
      <span>Experience</span>
      <button class="btn-remove" type="button">×</button>
    </div>
    <div class="form-row">
      <div class="form-group" style="margin:0">
        <input type="text" placeholder="Job Title" value="${escape(entry.role)}" data-field="role" />
      </div>
      <div class="form-group" style="margin:0">
        <input type="text" placeholder="Company" value="${escape(entry.org)}" data-field="org" />
      </div>
    </div>
    <div class="form-group" style="margin:12px 0 0">
      <input type="text" placeholder="Dates (e.g. Jan 2022 - Present)" value="${escape(entry.date)}" data-field="date" />
    </div>
    <div class="form-group" style="margin:12px 0 0">
      <textarea placeholder="Describe your achievements and responsibilities..." data-field="desc">${escape(entry.desc)}</textarea>
    </div>
  `;
  container.appendChild(div);

  div.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
      const idx = resumeData.experience.findIndex(e => e.id === entry.id);
      if (idx >= 0) {
        resumeData.experience[idx][input.dataset.field] = input.value;
        renderPreview();
      }
    });
  });

  div.querySelector('.btn-remove').addEventListener('click', () => {
    resumeData.experience = resumeData.experience.filter(e => e.id !== entry.id);
    div.remove();
    renderPreview();
  });
}

function renderEducationEntry(entry) {
  const container = document.getElementById('education-list');
  const div = document.createElement('div');
  div.className = 'repeatable-entry';
  div.dataset.id = entry.id;
  div.innerHTML = `
    <div class="entry-header">
      <span>Education</span>
      <button class="btn-remove" type="button">×</button>
    </div>
    <div class="form-row">
      <div class="form-group" style="margin:0">
        <input type="text" placeholder="Degree" value="${escape(entry.degree)}" data-field="degree" />
      </div>
      <div class="form-group" style="margin:0">
        <input type="text" placeholder="School" value="${escape(entry.school)}" data-field="school" />
      </div>
    </div>
    <div class="form-group" style="margin:12px 0 0">
      <input type="text" placeholder="Dates (e.g. 2018 - 2022)" value="${escape(entry.date)}" data-field="date" />
    </div>
  `;
  container.appendChild(div);

  div.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
      const idx = resumeData.education.findIndex(e => e.id === entry.id);
      if (idx >= 0) {
        resumeData.education[idx][input.dataset.field] = input.value;
        renderPreview();
      }
    });
  });

  div.querySelector('.btn-remove').addEventListener('click', () => {
    resumeData.education = resumeData.education.filter(e => e.id !== entry.id);
    div.remove();
    renderPreview();
  });
}

function renderPreview() {
  const preview = document.getElementById('resume-preview');
  if (!preview) return;

  preview.className = `resume-paper rp-${currentTemplate}`;
  const d = resumeData;

  const contactParts = [d.email, d.phone, d.location, d.linkedin].filter(Boolean);
  const contactHtml = contactParts.map(c => `<span>${escape(c)}</span>`).join('');

  const expHtml = d.experience.filter(e => e.role || e.org).map(e => `
    <div class="rp-entry">
      <div class="rp-entry-head">
        <span class="rp-entry-role">${escape(e.role) || '<span data-empty>Job Title</span>'}</span>
        <span class="rp-entry-date">${escape(e.date)}</span>
      </div>
      <div class="rp-entry-org">${escape(e.org)}</div>
      <div class="rp-entry-desc">${escape(e.desc).replace(/\n/g, '<br>')}</div>
    </div>
  `).join('');

  const eduHtml = d.education.filter(e => e.degree || e.school).map(e => `
    <div class="rp-entry">
      <div class="rp-entry-head">
        <span class="rp-entry-role">${escape(e.degree) || '<span data-empty>Degree</span>'}</span>
        <span class="rp-entry-date">${escape(e.date)}</span>
      </div>
      <div class="rp-entry-org">${escape(e.school)}</div>
    </div>
  `).join('');

  const skillsHtml = d.skills.length
    ? d.skills.map(s => `<span class="rp-skill">${escape(s)}</span>`).join('')
    : '<span data-empty>Add skills to see them here</span>';

  const summaryHtml = d.summary
    ? `<div class="rp-summary">${escape(d.summary)}</div>`
    : '<div class="rp-summary" data-empty>Your professional summary will appear here...</div>';

  const nameHtml = d.name ? escape(d.name) : '<span data-empty>Your Name</span>';
  const titleHtml = d.title ? escape(d.title) : '<span data-empty>Job Title</span>';

  preview.innerHTML = `
    <div class="rp-header">
      <div class="rp-name">${nameHtml}</div>
      <div class="rp-title">${titleHtml}</div>
      <div class="rp-contact">${contactHtml || '<span data-empty>email@example.com · (555) 123-4567</span>'}</div>
    </div>
    <div class="rp-section">
      <div class="rp-section-title">Summary</div>
      ${summaryHtml}
    </div>
    ${expHtml ? `<div class="rp-section"><div class="rp-section-title">Experience</div>${expHtml}</div>` : ''}
    ${eduHtml ? `<div class="rp-section"><div class="rp-section-title">Education</div>${eduHtml}</div>` : ''}
    <div class="rp-section">
      <div class="rp-section-title">Skills</div>
      <div class="rp-skills">${skillsHtml}</div>
    </div>
  `;
}

function downloadPDF() {
  if (!resumeData.name) {
    toast('Add at least your name before downloading');
    return;
  }
  // Use browser print dialog — user can "Save as PDF"
  toast('Opening print dialog — choose "Save as PDF"');
  setTimeout(() => window.print(), 400);
}

function saveResume() {
  localStorage.setItem('resumeforge-data', JSON.stringify(resumeData));
  toast('Resume saved locally');
}

function loadSaved() {
  const saved = localStorage.getItem('resumeforge-data');
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    resumeData = { ...resumeData, ...data };

    // Populate form fields
    setInput('rb-name', data.name);
    setInput('rb-title', data.title);
    setInput('rb-email', data.email);
    setInput('rb-phone', data.phone);
    setInput('rb-location', data.location);
    setInput('rb-linkedin', data.linkedin);
    setInput('rb-summary', data.summary);

    if (data.experience) data.experience.forEach(e => renderExperienceEntry(e));
    if (data.education) data.education.forEach(e => renderEducationEntry(e));
    if (data.skills) {
      const hidden = document.getElementById('rb-skills-hidden');
      if (hidden) {
        hidden.value = data.skills.join(', ');
        resumeData.skills = data.skills;
      }
    }
  } catch (e) { /* ignore parse errors */ }
}

function setInput(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.value = value;
}

function escape(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
