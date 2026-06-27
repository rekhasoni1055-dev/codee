import { summaryTemplates } from './data.js';
import { toast } from './theme.js';

let currentTone = 'professional';

export function initSummaryGenerator() {
  const form = document.getElementById('summary-form');
  const output = document.getElementById('summary-output');
  const copyBtn = document.getElementById('summary-copy');
  const useBtn = document.getElementById('summary-use');

  if (!form) return;

  // Tone selection
  document.querySelectorAll('.tone-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.tone-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentTone = pill.dataset.tone;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('sum-role').value.trim();
    const years = document.getElementById('sum-years').value.trim() || '5';
    const skillsRaw = document.getElementById('sum-skills').value.trim();
    const generateBtn = document.getElementById('summary-generate');

    if (!role) {
      toast('Enter your job title to generate a summary');
      return;
    }

    const skills = skillsRaw ? skillsRaw.split(',').map(s => s.trim()).filter(Boolean) : ['communication', 'problem solving', 'teamwork'];

    // Simulate AI generation
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<span class="spinner"></span> Generating...';

    setTimeout(() => {
      const template = summaryTemplates[currentTone] || summaryTemplates.professional;
      const summary = template(role, years, skills);
      output.textContent = summary;
      output.classList.remove('empty');
      generateBtn.disabled = false;
      generateBtn.textContent = '✨ Generate Summary';
      toast('Summary generated successfully');
    }, 900);
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (output.classList.contains('empty')) {
        toast('Generate a summary first');
        return;
      }
      navigator.clipboard.writeText(output.textContent).then(() => toast('Copied to clipboard'));
    });
  }

  if (useBtn) {
    useBtn.addEventListener('click', () => {
      if (output.classList.contains('empty')) {
        toast('Generate a summary first');
        return;
      }
      const builderSummary = document.getElementById('rb-summary');
      if (builderSummary) {
        builderSummary.value = output.textContent;
        builderSummary.dispatchEvent(new Event('input'));
        toast('Added to your resume');
      }
    });
  }
}
