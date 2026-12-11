document.addEventListener('DOMContentLoaded', () => {
  renderGuruState();

  document.getElementById('guruLoginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('guruEmail').value.trim().toLowerCase();
    const pass = document.getElementById('guruPass').value;
    if (email === 'acharya@gurukula.edu' && pass === 'guru123') {
      localStorage.setItem(STORAGE_KEYS.GURU_LOGGED_IN, 'true');
      renderGuruState();
    } else {
      document.getElementById('guruLoginMsg').innerHTML =
        '<div class="alert alert-error">Invalid teacher credentials. Use acharya@gurukula.edu / guru123.</div>';
    }
  });

  document.getElementById('demoGuruBtn')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEYS.GURU_LOGGED_IN, 'true');
    renderGuruState();
  });

  document.getElementById('guruLogoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.GURU_LOGGED_IN);
    renderGuruState();
  });

  document.getElementById('uploadMaterialForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    addCustomMaterial({
      title: document.getElementById('matTitle').value.trim(),
      category: document.getElementById('matCategory').value,
      author: 'Acharya (Guru Portal)',
      summary: document.getElementById('matSummary').value.trim(),
      content: document.getElementById('matContent').value.trim()
    });
    e.target.reset();
    document.getElementById('uploadMsg').innerHTML =
      '<div class="alert alert-success">Material published! It is now visible in the Digital Library.</div>';
  });

  document.getElementById('createQuizForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    addCustomQuiz({
      topic: document.getElementById('qzTopic').value.trim(),
      question: document.getElementById('qzQuestion').value.trim(),
      options: [
        document.getElementById('qzOpt0').value.trim(),
        document.getElementById('qzOpt1').value.trim(),
        document.getElementById('qzOpt2').value.trim(),
        document.getElementById('qzOpt3').value.trim()
      ],
      correct: Number(document.getElementById('qzCorrect').value)
    });
    e.target.reset();
    document.getElementById('quizCreateMsg').innerHTML =
      '<div class="alert alert-success">Custom quiz question saved! Students can attempt it on the Learning page.</div>';
  });

  document.getElementById('feedbackForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('fbStudentSelect').value;
    const msg = document.getElementById('fbMessage').value.trim();
    if (addFeedbackToStudent(email, msg)) {
      document.getElementById('fbMessage').value = '';
      document.getElementById('feedbackMsg').innerHTML =
        '<div class="alert alert-success">Feedback delivered to the student\'s Dashboard!</div>';
    }
  });
});

function renderGuruState() {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.GURU_LOGGED_IN) === 'true';
  document.getElementById('guruLoginCard').hidden = isLoggedIn;
  document.getElementById('guruWorkspace').hidden = !isLoggedIn;
  if (!isLoggedIn) return;

  const users = getAllUsers();
  const tbody = document.getElementById('studentProgressBody');
  const select = document.getElementById('fbStudentSelect');

  tbody.innerHTML = users
    .map((u) => {
      const unlocked = computeBadges(u)
        .filter((b) => b.unlocked)
        .map((b) => `${b.emoji} ${b.title}`)
        .join(', ');
      return `
        <tr>
          <td><strong>${u.name}</strong></td>
          <td>${u.email}</td>
          <td>${u.grade}</td>
          <td>${(u.completedModules || []).length} / 6</td>
          <td>${Object.keys(u.quizScores || {}).length}</td>
          <td><strong>${u.points || 0}</strong></td>
          <td>${unlocked || 'None yet'}</td>
        </tr>
      `;
    })
    .join('');

  select.innerHTML = users.map((u) => `<option value="${u.email}">${u.name} (${u.email})</option>`).join('');
}
