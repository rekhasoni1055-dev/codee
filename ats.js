import { atsKeywords } from './data.js';
import { toast } from './theme.js';

export function initAtsChecker() {
  const form = document.getElementById('ats-form');
  const jobInput = document.getElementById('ats-jobdesc');
  const resumeInput = document.getElementById('ats-resume');
  const resultArea = document.getElementById('ats-result');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const resume = resumeInput.value.trim();
    const jobDesc = jobInput.value.trim();

    if (!resume) {
      toast('Please paste your resume text first');
      return;
    }

    const score = calculateScore(resume, jobDesc);
    renderResult(score);
  });
}

function calculateScore(resume, jobDesc) {
  const resumeLower = resume.toLowerCase();
  const words = resume.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Keyword match
  const matched = atsKeywords.filter(k => resumeLower.includes(k));
  const keywordScore = Math.min(100, (matched.length / 12) * 100);

  // Length check (300-800 words ideal)
  let lengthScore;
  if (wordCount < 200) lengthScore = 40;
  else if (wordCount < 300) lengthScore = 70;
  else if (wordCount <= 800) lengthScore = 100;
  else if (wordCount <= 1000) lengthScore = 80;
  else lengthScore = 60;

  // Action verbs
  const actionVerbs = ['led', 'managed', 'developed', 'created', 'built', 'designed', 'implemented', 'launched', 'improved', 'optimized', 'achieved', 'delivered'];
  const verbCount = actionVerbs.filter(v => resumeLower.includes(v)).length;
  const verbScore = Math.min(100, (verbCount / 5) * 100);

  // Quantifiable results (numbers/percentages)
  const numbers = (resume.match(/\d+%|\$\d+|\d+\+|\d{4}/g) || []).length;
  const quantScore = Math.min(100, (numbers / 4) * 100);

  // Job description match
  let matchScore = 70;
  if (jobDesc) {
    const jobWords = new Set(jobDesc.toLowerCase().split(/\W+/).filter(w => w.length > 3));
    const resumeWords = new Set(resumeLower.split(/\W+/).filter(w => w.length > 3));
    let overlap = 0;
    jobWords.forEach(w => { if (resumeWords.has(w)) overlap++; });
    matchScore = Math.min(100, (overlap / Math.max(jobWords.size, 1)) * 200);
  }

  // Contact info check
  const hasEmail = /\S+@\S+\.\S+/.test(resume);
  const hasPhone = /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/.test(resume);
  const contactScore = (hasEmail ? 50 : 0) + (hasPhone ? 50 : 0);

  const overall = Math.round(
    keywordScore * 0.2 + lengthScore * 0.15 + verbScore * 0.2 +
    quantScore * 0.15 + matchScore * 0.2 + contactScore * 0.1
  );

  return {
    overall,
    breakdown: [
      { name: 'Keyword Optimization', score: Math.round(keywordScore) },
      { name: 'Length & Structure', score: Math.round(lengthScore) },
      { name: 'Action Verbs', score: Math.round(verbScore) },
      { name: 'Quantifiable Results', score: Math.round(quantScore) },
      { name: 'Job Description Match', score: Math.round(matchScore) },
      { name: 'Contact Information', score: Math.round(contactScore) },
    ],
    tips: generateTips({ keywordScore, lengthScore, verbScore, quantScore, matchScore, contactScore, wordCount }),
  };
}

function generateTips(scores) {
  const tips = [];
  if (scores.keywordScore < 70) tips.push({ text: 'Add more industry-relevant keywords from the job posting', warn: true });
  else tips.push({ text: 'Good keyword coverage detected', warn: false });

  if (scores.wordCount < 300) tips.push({ text: 'Resume is too short — aim for 300-800 words', warn: true });
  else if (scores.wordCount > 1000) tips.push({ text: 'Resume may be too long — consider trimming to under 800 words', warn: true });
  else tips.push({ text: 'Resume length is optimal', warn: false });

  if (scores.verbScore < 60) tips.push({ text: 'Use more action verbs (led, developed, achieved, optimized)', warn: true });
  else tips.push({ text: 'Strong action verb usage', warn: false });

  if (scores.quantScore < 50) tips.push({ text: 'Add quantifiable achievements (%, $, numbers)', warn: true });
  else tips.push({ text: 'Good use of quantifiable metrics', warn: false });

  if (scores.matchScore < 50) tips.push({ text: 'Tailor your resume to match more keywords from the job description', warn: true });
  else tips.push({ text: 'Strong alignment with job description', warn: false });

  return tips;
}

function renderResult(score) {
  const area = document.getElementById('ats-result');
  const color = score.overall >= 75 ? '#10b981' : score.overall >= 50 ? '#f59e0b' : '#ef4444';
  const circumference = 2 * Math.PI * 80;
  const offset = circumference - (score.overall / 100) * circumference;

  area.innerHTML = `
    <div class="score-ring">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle class="track" cx="100" cy="100" r="80" />
        <circle class="progress" cx="100" cy="100" r="80" stroke="${color}"
          stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}" />
      </svg>
      <div class="value">
        <span class="num" style="color:${color}">${score.overall}</span>
        <span class="lbl">ATS Score</span>
      </div>
    </div>
    <div class="score-breakdown">
      ${score.breakdown.map(item => `
        <div class="score-item">
          <span class="name">${item.name}</span>
          <div class="bar"><div class="bar-fill" style="width:0%"></div></div>
          <span class="pct">${item.score}%</span>
        </div>
      `).join('')}
    </div>
    <div class="ats-tips">
      <h4>📋 Recommendations</h4>
      <ul>
        ${score.tips.map(t => `<li class="${t.warn ? 'warn' : ''}">${t.text}</li>`).join('')}
      </ul>
    </div>
  `;

  // Animate progress ring
  requestAnimationFrame(() => {
    const progress = area.querySelector('.progress');
    if (progress) progress.style.strokeDashoffset = offset;
    area.querySelectorAll('.bar-fill').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = score.breakdown[i].score + '%'; }, 100 + i * 80);
    });
  });
}
