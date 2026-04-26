
const state = {
  data: [],
  filtered: []
};

const els = {
  search: document.getElementById('search'),
  volume: document.getElementById('volume'),
  section: document.getElementById('section'),
  type: document.getElementById('type'),
  theme: document.getElementById('theme'),
  grade: document.getElementById('grade'),
  technology: document.getElementById('technology'),
  grid: document.getElementById('libraryGrid'),
  resultCount: document.getElementById('resultCount'),
  resetFilters: document.getElementById('resetFilters')
};

function uniq(arr) {
  return [...new Set(arr)].filter(Boolean).sort((a,b) => a.localeCompare(b, 'da'));
}

function populateSelect(select, values) {
  if (!select) return;
  values.forEach(value => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function matches(project) {
  const q = els.search?.value?.trim().toLowerCase() || '';
  const volume = els.volume?.value || '';
  const section = els.section?.value || '';
  const type = els.type?.value || '';
  const theme = els.theme?.value || '';
  const grade = els.grade?.value || '';
  const technology = els.technology?.value || '';

  const haystack = [
    project.title,
    project.volume,
    project.section,
    project.type,
    project.theme,
    project.summary,
    ...(project.technology || []),
    ...(project.subjects || [])
  ].join(' ').toLowerCase();

  return (!q || haystack.includes(q))
    && (!volume || project.volume === volume)
    && (!section || project.section === section)
    && (!type || project.type === type)
    && (!theme || project.theme === theme)
    && (!grade || project.grade === grade)
    && (!technology || (project.technology || []).includes(technology));
}

function cardTemplate(project) {
  const tech = (project.technology || []).map(t => `<span class="tag">${t}</span>`).join('');
  const subjects = (project.subjects || []).map(s => `<span class="tag">${s}</span>`).join('');
  return `
    <article class="library-card">
      <div class="card-top">
        <div>
          <div class="pill-row">
            <span class="pill">${project.volume}</span>
            <span class="pill">${project.type}</span>
          </div>
          <h3>${project.title}</h3>
        </div>
      </div>
      <p>${project.summary}</p>
      <div class="meta">
        <span><strong>Sektion:</strong> ${project.section}</span>
        <span><strong>Tema:</strong> ${project.theme}</span>
        <span><strong>Klassetrin:</strong> ${project.grade}</span>
      </div>
      <div class="tag-row">${tech}${subjects}</div>
      <details>
        <summary>Vis flere detaljer</summary>
        <div class="details-body">
          <span><strong>Kilde:</strong> ${project.source}</span>
          <span><strong>Teknologier:</strong> ${(project.technology || []).join(', ')}</span>
          <span><strong>Faglige indgange:</strong> ${(project.subjects || []).join(', ')}</span>
        </div>
      </details>
    </article>
  `;
}

function render() {
  if (!els.grid) return;
  state.filtered = state.data.filter(matches);
  els.resultCount.textContent = `${state.filtered.length} post(er) matcher dine filtre`;
  if (!state.filtered.length) {
    els.grid.innerHTML = `<div class="empty-state">Ingen poster matcher dine filtre endnu. Prøv en bredere søgning eller nulstil filtrene.</div>`;
    return;
  }
  els.grid.innerHTML = state.filtered.map(cardTemplate).join('');
}

async function initLibrary() {
  if (!els.grid) return;
  const res = await fetch('data/library.json');
  state.data = await res.json();
  populateSelect(els.volume, uniq(state.data.map(x => x.volume)));
  populateSelect(els.section, uniq(state.data.map(x => x.section)));
  populateSelect(els.type, uniq(state.data.map(x => x.type)));
  populateSelect(els.theme, uniq(state.data.map(x => x.theme)));
  populateSelect(els.grade, uniq(state.data.map(x => x.grade)));
  populateSelect(els.technology, uniq(state.data.flatMap(x => x.technology || [])));
  [els.search, els.volume, els.section, els.type, els.theme, els.grade, els.technology].forEach(el => el && el.addEventListener('input', render));
  els.resetFilters?.addEventListener('click', () => {
    [els.search, els.volume, els.section, els.type, els.theme, els.grade, els.technology].forEach(el => { if (el) el.value = ''; });
    render();
  });
  render();
}

document.addEventListener('DOMContentLoaded', initLibrary);
