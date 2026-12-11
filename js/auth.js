document.addEventListener('DOMContentLoaded', () => {
  renderAuthView();

  const loginForm = document.getElementById('loginForm');
  const demoBtn = document.getElementById('demoLoginBtn');
  const registerForm = document.getElementById('registerForm');
  const logoutBtn = document.getElementById('logoutBtn');
  const updateForm = document.getElementById('profileUpdateForm');

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;
    const res = loginStudent(email, pass);
    const msg = document.getElementById('loginMsg');
    if (!res.ok) {
      msg.innerHTML = `<div class="alert alert-error">${res.error}</div>`;
      return;
    }
    window.location.href = 'dashboard.html';
  });

  demoBtn?.addEventListener('click', () => {
    initStorageSeed();
    loginStudent('aarav@gurukula.edu', '123456');
    window.location.href = 'dashboard.html';
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = registerStudent({
      name: document.getElementById('regName').value,
      email: document.getElementById('regEmail').value,
      grade: document.getElementById('regGrade').value,
      password: document.getElementById('regPassword').value
    });
    const msg = document.getElementById('registerMsg');
    if (!res.ok) {
      msg.innerHTML = `<div class="alert alert-error">${res.error}</div>`;
      return;
    }
    window.location.href = 'dashboard.html';
  });

  logoutBtn?.addEventListener('click', () => {
    setCurrentUserEmail(null);
    window.location.reload();
  });

  updateForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('editName').value.trim();
    const grade = document.getElementById('editGrade').value.trim();
    updateCurrentUser((u) => {
      u.name = name;
      u.grade = grade;
    });
    renderNavbar();
    renderAuthView();
    document.getElementById('profileMsg').innerHTML = '<div class="alert alert-success">Profile updated in LocalStorage!</div>';
  });
});

function renderAuthView() {
  const user = getCurrentUser();
  const formsView = document.getElementById('authFormsView');
  const profileView = document.getElementById('profileView');

  if (!user) {
    formsView.hidden = false;
    profileView.hidden = true;
    return;
  }

  formsView.hidden = true;
  profileView.hidden = false;
  document.getElementById('profNameHeading').textContent = user.name;
  document.getElementById('profEmail').textContent = user.email;
  document.getElementById('profGrade').textContent = user.grade;
  document.getElementById('profPoints').textContent = user.points || 0;
  document.getElementById('profCourses').textContent = (user.enrolledCourses || []).join(', ');
  document.getElementById('editName').value = user.name;
  document.getElementById('editGrade').value = user.grade;
}
