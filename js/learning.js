let ALL_MODULES = [];
let ACTIVE_MODULE_ID = 'vedas';

document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadGurukulaData();
  ALL_MODULES = data.modules || [];
  renderModuleTabs();
  renderActiveModule();
  renderCustomGuruQuizzes();
});

function renderModuleTabs() {
  const tabsEl = document.getElementById('moduleTabs');
  const user = getCurrentUser();
  tabsEl.innerHTML = ALL_MODULES.map((m) => {
    const done = user && (user.completedModules || []).includes(m.id);
    return `
      <button type="button" class="tab-btn ${m.id === ACTIVE_MODULE_ID ? 'active' : ''}" data-mod="${m.id}">
        ${done ? '✓ ' : ''}${m.title}
      </button>
    `;
  }).join('');

  tabsEl.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ACTIVE_MODULE_ID = btn.dataset.mod;
      renderModuleTabs();
      renderActiveModule();
    });
  });
}

function renderActiveModule() {
  const mod = ALL_MODULES.find((m) => m.id === ACTIVE_MODULE_ID) || ALL_MODULES[0];
  const mount = document.getElementById('moduleDetailMount');
  const user = getCurrentUser();
  const isCompleted = user && (user.completedModules || []).includes(mod.id);

  mount.innerHTML = `
    <article class="card card-green">
      <span class="tag">${mod.badge} • <span style="font-family:var(--font-sanskrit);">${mod.sanskrit}</span></span>
      <h2 style="font-family:var(--font-display); margin:0 0 0.7rem;">${mod.title}</h2>
      <img src="${mod.image}" alt="${mod.title} illustration" style="border-radius:12px; margin-bottom:1rem; border:1px solid var(--border-soft);" />
      <p style="font-weight:600; color:var(--brown-dark);">${mod.summary}</p>
      <h3 style="margin-top:1.1rem;">Study Notes &amp; Explanation</h3>
      <ul style="padding-left:1.2rem; display:grid; gap:0.55rem; color:var(--brown-muted);">
        ${mod.notes.map((n) => `<li>${n}</li>`).join('')}
      </ul>
      <div style="margin-top:1.2rem; display:flex; align-items:center; gap:0.8rem; flex-wrap:wrap;">
        <button type="button" id="markCompleteBtn" class="btn ${isCompleted ? 'btn-gold' : 'btn-primary'}">
          ${isCompleted ? '✓ Module Completed' : 'Mark Lesson Complete (+20 pts)'}
        </button>
        ${!user ? '<span style="font-size:0.84rem; color:var(--brown-muted);">Tip: <a href="auth.html">Log in</a> to save progress!</span>' : ''}
      </div>
      <div id="moduleCompleteMsg"></div>
    </article>

    <aside class="card">
      <span class="tag tag-gold">Module Assessment</span>
      <h3>${mod.title} Quiz</h3>
      <p style="font-size:0.9rem; color:var(--brown-muted);">Answer all ${mod.quiz.length} questions and submit to see correct answers and save your score.</p>
      <form id="moduleQuizForm">
        ${mod.quiz
          .map(
            (q, qIdx) => `
            <div style="margin-bottom:1rem; padding:0.9rem; background:var(--cream); border-radius:10px; border:1px solid var(--border-soft);">
              <p style="margin:0 0 0.55rem; font-weight:700; font-size:0.94rem;">${qIdx + 1}. ${q.question}</p>
              <div style="display:grid; gap:0.4rem;">
                ${q.options
                  .map(
                    (opt, oIdx) => `
                    <label style="display:flex; gap:0.5rem; align-items:center; font-size:0.9rem; cursor:pointer;">
                      <input type="radio" name="mq_${qIdx}" value="${oIdx}" required />
                      <span>${opt}</span>
                    </label>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
          )
          .join('')}
        <button type="submit" class="btn btn-primary">Submit Quiz</button>
      </form>
      <div id="moduleQuizResult" style="margin-top:1rem;"></div>
    </aside>
  `;

  document.getElementById('markCompleteBtn').addEventListener('click', () => {
    if (!getCurrentUser()) {
      document.getElementById('moduleCompleteMsg').innerHTML =
        '<div class="alert alert-error">Please <a href="auth.html">log in or click Demo Login</a> first to save your completion!</div>';
      return;
    }
    const updated = updateCurrentUser((u) => {
      u.completedModules = u.completedModules || [];
      if (!u.completedModules.includes(mod.id)) {
        u.completedModules.push(mod.id);
        u.points = (u.points || 0) + 20;
      }
    });
    if (updated) {
      renderModuleTabs();
      renderActiveModule();
      document.getElementById('moduleCompleteMsg').innerHTML =
        '<div class="alert alert-success">Saved! +20 pts added to your Student Dashboard.</div>';
    }
  });

  document.getElementById('moduleQuizForm').addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    const reviewHtml = mod.quiz
      .map((q, idx) => {
        const chosen = Number(e.target.querySelector(`input[name="mq_${idx}"]:checked`).value);
        const ok = chosen === q.correct;
        if (ok) score += 1;
        return `
          <div style="padding:0.75rem; margin-top:0.6rem; border-radius:8px; background:${ok ? '#E2F2D9' : '#FCE5E2'}; font-size:0.88rem;">
            <strong>Q${idx + 1}: ${ok ? '✓ Correct' : '✗ Incorrect'}</strong><br/>
            Correct Answer: <strong>${q.options[q.correct]}</strong><br/>
            <span>${q.explanation}</span>
          </div>
        `;
      })
      .join('');

    if (getCurrentUser()) {
      updateCurrentUser((u) => {
        u.quizScores = u.quizScores || {};
        const prevBest = u.quizScores[mod.id]?.score || 0;
        u.quizScores[mod.id] = { score, total: mod.quiz.length, date: getTodayKey() };
        if (score > prevBest) {
          u.points = (u.points || 0) + (score - prevBest) * 10;
        }
      });
    }

    document.getElementById('moduleQuizResult').innerHTML = `
      <div class="alert alert-success">Score: ${score} / ${mod.quiz.length} (${Math.round((score / mod.quiz.length) * 100)}%)</div>
      ${reviewHtml}
    `;
  });
}

function renderCustomGuruQuizzes() {
  const custom = getCustomQuizzes();
  const sec = document.getElementById('customGuruQuizSection');
  const container = document.getElementById('customGuruQuizContainer');
  if (!custom.length) {
    sec.hidden = true;
    return;
  }
  sec.hidden = false;
  container.innerHTML = `
    <form id="customQuizForm">
      ${custom
        .map(
          (q, idx) => `
          <div style="margin-bottom:1rem; padding:0.9rem; background:var(--cream); border-radius:10px;">
            <span class="tag tag-gold">${q.topic}</span>
            <p style="margin:0.3rem 0 0.6rem; font-weight:700;">${idx + 1}. ${q.question}</p>
            <div style="display:grid; gap:0.35rem;">
              ${q.options
                .map(
                  (opt, oIdx) => `
                  <label style="display:flex; gap:0.5rem; align-items:center;">
                    <input type="radio" name="cq_${idx}" value="${oIdx}" required />
                    <span>${opt}</span>
                  </label>
                `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('')}
      <button type="submit" class="btn btn-primary">Check Guru Quiz Answers</button>
    </form>
    <div id="customQuizResult" style="margin-top:0.8rem;"></div>
  `;

  document.getElementById('customQuizForm').addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    const details = custom
      .map((q, idx) => {
        const val = Number(e.target.querySelector(`input[name="cq_${idx}"]:checked`).value);
        const ok = val === q.correct;
        if (ok) score += 1;
        return `<p style="margin:0.25rem 0;">Q${idx + 1}: ${ok ? '✓ Correct' : `✗ Correct answer: <strong>${q.options[q.correct]}</strong>`}</p>`;
      })
      .join('');
    document.getElementById('customQuizResult').innerHTML = `
      <div class="alert alert-success">Guru Quiz Score: ${score} / ${custom.length}</div>
      ${details}
    `;
  });
}
