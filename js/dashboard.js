document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();
  const guestNotice = document.getElementById('guestNotice');
  const dashContent = document.getElementById('dashboardContent');

  if (!user) {
    guestNotice.hidden = false;
    dashContent.hidden = true;
    document.getElementById('dashDemoBtn')?.addEventListener('click', () => {
      initStorageSeed();
      loginStudent('aarav@gurukula.edu', '123456');
      window.location.reload();
    });
    return;
  }

  guestNotice.hidden = true;
  dashContent.hidden = false;

  const totalModules = 6;
  const completedCount = (user.completedModules || []).length;
  const pct = Math.min(100, Math.round((completedCount / totalModules) * 100));

  document.getElementById('dashStudentName').textContent = user.name;
  document.getElementById('dashStudentGrade').textContent = `${user.grade} • ${user.email}`;
  document.getElementById('dashProgressText').textContent = `${pct}% (${completedCount}/${totalModules} Modules)`;
  document.getElementById('dashProgressBar').style.width = `${pct}%`;
  document.getElementById('dashPoints').textContent = `${user.points || 0} pts`;

  const routineChecks = Object.values(user.routineHistory || {}).reduce((acc, arr) => acc + arr.length, 0);
  const lifeSkillsCount = (user.lifeSkillsDone || []).length;
  const yogaCount = user.yogaSessions || 0;
  document.getElementById('dashActivitiesCount').textContent = `${routineChecks + lifeSkillsCount + yogaCount} Logged`;
  document.getElementById('dashYogaText').textContent = `Routine: ${routineChecks} • Life Skills: ${lifeSkillsCount} • Yoga: ${yogaCount}`;

  // Badges
  const badges = computeBadges(user);
  document.getElementById('badgesGrid').innerHTML = badges
    .map(
      (b) => `
      <div class="badge-card ${b.unlocked ? 'unlocked' : ''}">
        <div class="badge-emoji">${b.emoji}</div>
        <h4 style="margin:0 0 0.3rem; font-family:var(--font-display);">${b.title}</h4>
        <p style="margin:0 0 0.5rem; font-size:0.84rem; color:var(--brown-muted);">${b.rule}</p>
        <span class="tag ${b.unlocked ? '' : 'tag-gold'}">${b.unlocked ? '✓ Unlocked' : 'Locked'}</span>
      </div>
    `
    )
    .join('');

  // Enrolled Courses
  const moduleMap = {
    'Vedas and Upanishads': 'vedas',
    Sanskrit: 'sanskrit',
    Ayurveda: 'ayurveda',
    'Ancient Indian Mathematics': 'mathematics',
    Astronomy: 'astronomy',
    'Indian History and Culture': 'history'
  };
  document.getElementById('enrolledCoursesList').innerHTML = (user.enrolledCourses || [])
    .map((course) => {
      const done = (user.completedModules || []).includes(moduleMap[course]);
      return `<li><strong>${course}</strong> — <span style="color:${done ? 'var(--green-deep)' : 'var(--brown-muted)'}; font-weight:600;">${done ? '✓ Completed' : 'In Progress'}</span></li>`;
    })
    .join('');

  // Quiz Scores
  const scores = user.quizScores || {};
  const entries = Object.entries(scores);
  const scoresEl = document.getElementById('quizScoresList');
  if (entries.length === 0) {
    scoresEl.innerHTML = '<p style="color:var(--brown-muted);">No quizzes submitted yet. Visit Traditional Learning to take a quiz!</p>';
  } else {
    scoresEl.innerHTML = `
      <ul style="padding-left:1.2rem; display:grid; gap:0.5rem;">
        ${entries
          .map(
            ([key, val]) =>
              `<li><strong style="text-transform:capitalize;">${key}</strong>: ${val.score} / ${val.total} (${Math.round((val.score / val.total) * 100)}%) <span style="font-size:0.82rem; color:var(--brown-muted);">on ${val.date}</span></li>`
          )
          .join('')}
      </ul>
    `;
  }

  // Feedback
  const fbList = user.feedback || [];
  document.getElementById('guruFeedbackList').innerHTML = fbList.length
    ? fbList
        .map(
          (f) => `
          <div style="padding:0.9rem 1rem; background:var(--cream); border-left:4px solid var(--green-mid); border-radius:8px;">
            <div style="font-size:0.84rem; font-weight:700; color:var(--green-deep);">${f.from} • ${f.date}</div>
            <p style="margin:0.25rem 0 0;">${f.message}</p>
          </div>
        `
        )
        .join('')
    : '<p>No feedback received yet.</p>';
});
