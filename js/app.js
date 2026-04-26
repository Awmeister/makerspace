
async function loadProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const res = await fetch('data/projects.json');
  const projects = await res.json();

  const filters = {
    grade: document.getElementById('filter-grade'),
    subject: document.getElementById('filter-subject'),
    technology: document.getElementById('filter-technology'),
    category: document.getElementById('filter-category'),
    search: document.getElementById('filter-search')
  };

  const resultCount = document.getElementById('result-count');
  const clearButton = document.getElementById('clear-filters');

  function includesValue(value, selected) {
    if (!selected) return true;
    if (Array.isArray(value)) {
      return value.some((item) => String(item).toLowerCase() === selected.toLowerCase());
    }
    return String(value).toLowerCase().includes(selected.toLowerCase());
  }

  function matchesSearch(project, term) {
    if (!term) return true;
    const haystack = [
      project.title,
      project.grade,
      project.category,
      project.summary,
      ...(project.subject || []),
      ...(project.technology || []),
      ...(project.materials || []),
      ...(project.tags || []),
      ...(project.goals || [])
    ].join(' ').toLowerCase();

    return haystack.includes(term.toLowerCase());
  }

  function cardTemplate(project) {
    const badges = [project.category, project.duration, project.budget]
      .filter(Boolean)
      .map((item) => `<span class="badge">${item}</span>`)
      .join('');

    const subjectLine = (project.subject || []).join(', ');
    const techLine = (project.technology || []).join(', ');
    const materialsLine = (project.materials || []).slice(0, 4).join(', ');
    const goals = (project.goals || []).map((goal) => `<li>${goal}</li>`).join('');

    return `
      <article class="card">
        <div>
          <h3>${project.title}</h3>
          <div class="meta">${badges}</div>
        </div>
        <p>${project.summary}</p>
        <div class="meta-list">
          <div><strong>Klassetrin:</strong> ${project.grade}</div>
          <div><strong>Fag:</strong> ${subjectLine}</div>
          <div><strong>Teknologi:</strong> ${techLine}</div>
          <div><strong>Materialer:</strong> ${materialsLine}</div>
          <div><strong>Makerspace:</strong> ${project.makerspace}</div>
        </div>
        <div>
          <strong>Læringsmål</strong>
          <ul class="project-goals">${goals}</ul>
        </div>
      </article>
    `;
  }

  function render() {
    const selectedGrade = filters.grade.value;
    const selectedSubject = filters.subject.value;
    const selectedTechnology = filters.technology.value;
    const selectedCategory = filters.category.value;
    const searchTerm = filters.search.value.trim();

    const filtered = projects.filter((project) => {
      return (
        includesValue(project.grade, selectedGrade) &&
        includesValue(project.subject, selectedSubject) &&
        includesValue(project.technology, selectedTechnology) &&
        includesValue(project.category, selectedCategory) &&
        matchesSearch(project, searchTerm)
      );
    });

    resultCount.textContent = `${filtered.length} projekt(er) fundet`;

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state panel">Ingen projekter matcher dine filtre endnu. Prøv at nulstille eller søg bredere.</div>';
      return;
    }

    grid.innerHTML = filtered.map(cardTemplate).join('');
  }

  Object.values(filters).forEach((el) => el.addEventListener('input', render));
  clearButton.addEventListener('click', () => {
    Object.values(filters).forEach((el) => { el.value = ''; });
    render();
  });

  render();
}

document.addEventListener('DOMContentLoaded', loadProjects);
