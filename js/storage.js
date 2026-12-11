/* =========================================================
   GURUKULA LocalStorage Manager
   Handles Demo Auth, Progress, Quizzes, Badges, Library & Feedback
   ========================================================= */

const STORAGE_KEYS = {
  USERS: 'gurukula_users_v1',
  CURRENT_USER: 'gurukula_current_user_v1',
  GURU_LOGGED_IN: 'gurukula_guru_auth_v1',
  CUSTOM_MATERIALS: 'gurukula_custom_materials_v1',
  CUSTOM_QUIZZES: 'gurukula_custom_quizzes_v1'
};

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function createDefaultUser(name, email, password, grade = 'Beginner Scholar') {
  return {
    id: 'stu_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
    name,
    email: email.toLowerCase(),
    password,
    grade,
    enrolledCourses: [
      'Vedas and Upanishads',
      'Sanskrit',
      'Ayurveda',
      'Ancient Indian Mathematics',
      'Astronomy',
      'Indian History and Culture'
    ],
    completedModules: [],
    quizScores: {},
    routineHistory: {},
    lifeSkillsDone: [],
    yogaSessions: 0,
    sanskritPracticed: 0,
    points: 0,
    feedback: [
      {
        from: 'Acharya Vashishtha',
        date: getTodayKey(),
        message: 'Welcome to Gurukula! Begin with one Traditional Learning module and complete today\'s morning routine.'
      }
    ]
  };
}

function initStorageSeed() {
  let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || 'null');
  if (!users || !Array.isArray(users) || users.length === 0) {
    const demo = createDefaultUser('Aarav Sharma', 'aarav@gurukula.edu', '123456', 'IKS Undergraduate');
    demo.completedModules = ['vedas'];
    demo.quizScores = { vedas: { score: 3, total: 3, date: getTodayKey() } };
    demo.points = 55;
    demo.yogaSessions = 1;
    demo.sanskritPracticed = 3;
    users = [demo];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
}

function getAllUsers() {
  initStorageSeed();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

function saveAllUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
  const email = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  if (!email) return null;
  const users = getAllUsers();
  return users.find((u) => u.email === email) || null;
}

function setCurrentUserEmail(email) {
  if (email) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, email.toLowerCase());
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

function registerStudent({ name, email, password, grade }) {
  const users = getAllUsers();
  const cleanEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, error: 'An account with this email already exists. Please log in.' };
  }
  const newUser = createDefaultUser(name.trim(), cleanEmail, password, grade || 'Student');
  users.push(newUser);
  saveAllUsers(users);
  setCurrentUserEmail(cleanEmail);
  return { ok: true, user: newUser };
}

function loginStudent(email, password) {
  const users = getAllUsers();
  const cleanEmail = email.trim().toLowerCase();
  const found = users.find((u) => u.email === cleanEmail && u.password === password);
  if (!found) {
    return { ok: false, error: 'Invalid email or password. Try the Demo Login button or register a new account.' };
  }
  setCurrentUserEmail(cleanEmail);
  return { ok: true, user: found };
}

function updateCurrentUser(mutatorFn) {
  const current = getCurrentUser();
  if (!current) return null;
  const users = getAllUsers();
  const idx = users.findIndex((u) => u.email === current.email);
  if (idx === -1) return null;
  mutatorFn(users[idx]);
  saveAllUsers(users);
  return users[idx];
}

function computeBadges(user) {
  if (!user) return [];
  const quizCount = Object.keys(user.quizScores || {}).length;
  const todayRoutineCount = (user.routineHistory?.[getTodayKey()] || []).length;
  const totalRoutineChecks = Object.values(user.routineHistory || {}).reduce((acc, arr) => acc + arr.length, 0);

  return [
    {
      id: 'knowledge',
      title: 'Knowledge Master',
      emoji: '📜',
      rule: 'Complete at least 2 modules or pass 2 quizzes',
      unlocked: (user.completedModules?.length || 0) >= 2 || quizCount >= 2
    },
    {
      id: 'sanskrit',
      title: 'Sanskrit Scholar',
      emoji: '🪷',
      rule: 'Practise 5+ Sanskrit words/shlokas or finish Sanskrit module',
      unlocked: (user.sanskritPracticed || 0) >= 5 || (user.completedModules || []).includes('sanskrit')
    },
    {
      id: 'yoga',
      title: 'Yoga Champion',
      emoji: '🧘',
      rule: 'Complete 2+ Yoga/Meditation sessions',
      unlocked: (user.yogaSessions || 0) >= 2
    },
    {
      id: 'discipline',
      title: 'Discipline Star',
      emoji: '⭐',
      rule: 'Check off 4+ Daily Routine tasks',
      unlocked: todayRoutineCount >= 4 || totalRoutineChecks >= 4
    }
  ];
}

function getCustomMaterials() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_MATERIALS) || '[]');
}

function addCustomMaterial(material) {
  const list = getCustomMaterials();
  list.unshift({ id: 'custom_' + Date.now(), ...material });
  localStorage.setItem(STORAGE_KEYS.CUSTOM_MATERIALS, JSON.stringify(list));
  return list;
}

function getCustomQuizzes() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUIZZES) || '[]');
}

function addCustomQuiz(quizItem) {
  const list = getCustomQuizzes();
  list.unshift({ id: 'gquiz_' + Date.now(), ...quizItem });
  localStorage.setItem(STORAGE_KEYS.CUSTOM_QUIZZES, JSON.stringify(list));
  return list;
}

function addFeedbackToStudent(email, message, from = 'Acharya (Guru)') {
  const users = getAllUsers();
  const idx = users.findIndex((u) => u.email === email.toLowerCase());
  if (idx === -1) return false;
  users[idx].feedback = users[idx].feedback || [];
  users[idx].feedback.unshift({ from, date: getTodayKey(), message });
  saveAllUsers(users);
  return true;
}
