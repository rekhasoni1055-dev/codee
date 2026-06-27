import { skillsDatabase, allSkills } from './data.js';
import { toast } from './theme.js';

let selectedSkills = new Set();

export function initSkillsEngine() {
  const search = document.getElementById('skills-search');
  const suggestions = document.getElementById('skills-suggestions');
  const selectedArea = document.getElementById('selected-skills');

  if (!search) return;

  // Initial suggestions — show popular categories
  renderSuggestions('');

  search.addEventListener('input', () => renderSuggestions(search.value));

  // Category quick filters
  document.querySelectorAll('.skill-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      search.value = '';
      renderByCategory(btn.dataset.cat);
      document.querySelectorAll('.skill-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  function renderSuggestions(query) {
    if (!query) {
      // Show top skills from popular categories
      const popular = allSkills.filter(s =>
        ['Programming', 'Frontend', 'Backend', 'Cloud & DevOps'].includes(s.category)
      ).slice(0, 18);
      suggestions.innerHTML = popular.map(s => skillChip(s)).join('');
    } else {
      const q = query.toLowerCase();
      const matches = allSkills.filter(s => s.name.toLowerCase().includes(q)).slice(0, 24);
      suggestions.innerHTML = matches.length
        ? matches.map(s => skillChip(s)).join('')
        : '<p style="color:var(--text-dim);font-size:14px;">No skills found. Try a different search.</p>';
    }
    attachChipHandlers();
  }

  function renderByCategory(cat) {
    const skills = (skillsDatabase[cat] || []).map(name => ({ name, category: cat }));
    suggestions.innerHTML = skills.map(s => skillChip(s)).join('');
    attachChipHandlers();
  }

  function skillChip(skill) {
    const added = selectedSkills.has(skill.name);
    return `<span class="skill-chip ${added ? 'added' : ''}" data-skill="${skill.name}">
      ${skill.name} <span class="cat">${skill.category}</span>
    </span>`;
  }

  function attachChipHandlers() {
    suggestions.querySelectorAll('.skill-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const name = chip.dataset.skill;
        if (selectedSkills.has(name)) {
          selectedSkills.delete(name);
        } else {
          selectedSkills.add(name);
        }
        renderSelected();
        renderSuggestions(search.value);
      });
    });
  }

  function renderSelected() {
    if (selectedSkills.size === 0) {
      selectedArea.classList.add('empty');
      selectedArea.innerHTML = '';
    } else {
      selectedArea.classList.remove('empty');
      selectedArea.innerHTML = [...selectedSkills].map(name =>
        `<span class="selected-skill">${name} <span class="remove" data-skill="${name}">×</span></span>`
      ).join('');
      selectedArea.querySelectorAll('.remove').forEach(rm => {
        rm.addEventListener('click', () => {
          selectedSkills.delete(rm.dataset.skill);
          renderSelected();
          renderSuggestions(search.value);
        });
      });
    }
    // Sync to resume builder
    const rbSkills = document.getElementById('rb-skills-hidden');
    if (rbSkills) {
      rbSkills.value = [...selectedSkills].join(', ');
      rbSkills.dispatchEvent(new Event('input'));
    }
  }

  // Expose for resume builder to read
  window.__getSelectedSkills = () => [...selectedSkills];
}
