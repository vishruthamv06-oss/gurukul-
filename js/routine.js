let ROUTINE_ITEMS = [];
let LIFE_SKILLS = [];

document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadGurukulaData();
  ROUTINE_ITEMS = data.routineItems || [];
  LIFE_SKILLS = data.lifeSkills || [];
  renderRoutine();
  renderLifeSkills();
});

function renderRoutine() {
  const user = getCurrentUser();
  const today = getTodayKey();
  const checkedIds = user ? user.routineHistory?.[today] || [] : [];

  const hint = document.getElementById('routineLoginHint');
  if (!user) {
    hint.innerHTML = '<div class="alert alert-error" style="margin-bottom:1rem;">Please <a href="auth.html">log in (or click Demo Login)</a> so your daily routine points and Discipline Star badge save!</div>';
  } else {
    hint.innerHTML = '';
  }

  const pct = Math.round((checkedIds.length / ROUTINE_ITEMS.length) * 100);
  document.getElementById('routineSummary').textContent = `${checkedIds.length} / ${ROUTINE_ITEMS.length} Completed (${pct}%)`;
  document.getElementById('routineProgressBar').style.width = `${pct}%`;

  const listEl = document.getElementById('routineList');
  listEl.innerHTML = ROUTINE_ITEMS.map((item) => {
    const done = checkedIds.includes(item.id);
    return `
      <label class="routine-item ${done ? 'done' : ''}">
        <div class="routine-left">
          <input type="checkbox" data-rid="${item.id}" data-pts="${item.points}" ${done ? 'checked' : ''} />
          <div>
            <strong>${item.title}</strong> <span style="font-size:0.82rem; color:var(--green-deep);">(${item.time})</span>
            <p style="margin:0.2rem 0 0; font-size:0.88rem; color:var(--brown-muted);">${item.desc}</p>
          </div>
        </div>
        <span class="tag tag-gold" style="margin:0;">+${item.points} pts</span>
      </label>
    `;
  }).join('');

  listEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (!getCurrentUser()) {
        cb.checked = false;
        alert('Please log in on the Login / Register page first to earn points.');
        return;
      }
      const rid = cb.dataset.rid;
      const pts = Number(cb.dataset.pts);
      updateCurrentUser((u) => {
        u.routineHistory = u.routineHistory || {};
        u.routineHistory[today] = u.routineHistory[today] || [];
        const exists = u.routineHistory[today].includes(rid);
        if (cb.checked && !exists) {
          u.routineHistory[today].push(rid);
          u.points = (u.points || 0) + pts;
        } else if (!cb.checked && exists) {
          u.routineHistory[today] = u.routineHistory[today].filter((x) => x !== rid);
          u.points = Math.max(0, (u.points || 0) - pts);
        }
      });
      renderRoutine();
    });
  });
}

function renderLifeSkills() {
  const user = getCurrentUser();
  const doneList = user ? user.lifeSkillsDone || [] : [];
  const grid = document.getElementById('lifeSkillsGrid');

  grid.innerHTML = LIFE_SKILLS.map((sk) => {
    const done = doneList.includes(sk.id);
    return `
      <article class="card ${done ? 'card-green' : ''}">
        <span class="tag">${sk.sanskrit}</span>
        <h3>${sk.title}</h3>
        <p style="font-size:0.92rem; color:var(--brown-muted);">${sk.desc}</p>
        <p style="font-size:0.85rem; background:var(--cream); padding:0.6rem; border-radius:8px;"><strong>Try Today:</strong> ${sk.tip}</p>
        <button type="button" class="btn ${done ? 'btn-gold' : 'btn-primary'} btn-sm skill-btn" data-sk="${sk.id}">
          ${done ? '✓ Practised (+10 pts)' : 'Mark Skill Practised (+10 pts)'}
        </button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.skill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!getCurrentUser()) {
        alert('Please log in first to save your Life Skills progress.');
        return;
      }
      const id = btn.dataset.sk;
      updateCurrentUser((u) => {
        u.lifeSkillsDone = u.lifeSkillsDone || [];
        if (!u.lifeSkillsDone.includes(id)) {
          u.lifeSkillsDone.push(id);
          u.points = (u.points || 0) + 10;
        }
      });
      renderLifeSkills();
    });
  });
}
