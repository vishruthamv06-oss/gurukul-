let BASE_LIBRARY = [];
let ACTIVE_CAT = 'All';

document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadGurukulaData();
  BASE_LIBRARY = data.libraryItems || [];
  renderLibrary();

  document.getElementById('librarySearch').addEventListener('input', renderLibrary);

  document.querySelectorAll('#libraryFilters .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ACTIVE_CAT = btn.dataset.cat;
      document.querySelectorAll('#libraryFilters .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderLibrary();
    });
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('readerModal').hidden = true;
  });

  document.getElementById('readerModal').addEventListener('click', (e) => {
    if (e.target.id === 'readerModal') e.target.hidden = true;
  });
});

function renderLibrary() {
  const query = document.getElementById('librarySearch').value.trim().toLowerCase();
  const combined = [...getCustomMaterials(), ...BASE_LIBRARY];

  const filtered = combined.filter((item) => {
    const matchCat = ACTIVE_CAT === 'All' || item.category === ACTIVE_CAT;
    const text = `${item.title} ${item.summary} ${item.author} ${item.category}`.toLowerCase();
    const matchQuery = !query || text.includes(query);
    return matchCat && matchQuery;
  });

  const grid = document.getElementById('libraryGrid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="card"><p>No matching books, stories, or notes found.</p></div>';
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card card-green">
        <span class="tag">${item.category}</span>
        <h3>${item.title}</h3>
        <p style="font-size:0.84rem; color:var(--green-deep); font-weight:600; margin:0 0 0.5rem;">By ${item.author}</p>
        <p style="font-size:0.92rem; color:var(--brown-muted);">${item.summary}</p>
        <button type="button" class="btn btn-primary btn-sm read-btn" data-id="${item.id}">Read Full Material →</button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = combined.find((x) => x.id === btn.dataset.id);
      if (!found) return;
      document.getElementById('modalCategory').textContent = found.category;
      document.getElementById('modalTitle').textContent = found.title;
      document.getElementById('modalAuthor').textContent = `Source / Author: ${found.author}`;
      document.getElementById('modalContent').textContent = found.content;
      document.getElementById('readerModal').hidden = false;
    });
  });
}
