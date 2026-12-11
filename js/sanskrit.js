let SHLOKAS = [];
let SHLOKA_IDX = 0;

document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadGurukulaData();
  SHLOKAS = data.shlokas || [];
  SHLOKA_IDX = new Date().getDate() % SHLOKAS.length;

  renderShloka();
  renderAlphabet(data.sanskritVowels || [], data.sanskritConsonants || []);
  renderWords(data.sanskritWords || []);
  renderSentences(data.sanskritSentences || []);

  document.getElementById('prevShlokaBtn').addEventListener('click', () => {
    SHLOKA_IDX = (SHLOKA_IDX - 1 + SHLOKAS.length) % SHLOKAS.length;
    renderShloka();
  });

  document.getElementById('nextShlokaBtn').addEventListener('click', () => {
    SHLOKA_IDX = (SHLOKA_IDX + 1) % SHLOKAS.length;
    renderShloka();
  });

  document.getElementById('listenShlokaBtn').addEventListener('click', () => {
    const s = SHLOKAS[SHLOKA_IDX];
    if (!s) return;
    speakText(s.sanskrit, 'hi-IN');
    recordSanskritPractice();
  });
});

function recordSanskritPractice() {
  if (!getCurrentUser()) return;
  updateCurrentUser((u) => {
    u.sanskritPracticed = (u.sanskritPracticed || 0) + 1;
    u.points = (u.points || 0) + 5;
  });
}

function renderShloka() {
  const s = SHLOKAS[SHLOKA_IDX];
  if (!s) return;
  document.getElementById('shlokaTitle').textContent = s.title;
  document.getElementById('shlokaSanskrit').textContent = s.sanskrit;
  document.getElementById('shlokaTranslit').textContent = s.translit;
  document.getElementById('shlokaEnglish').textContent = s.english;
  document.getElementById('shlokaKannada').textContent = s.kannada;
  document.getElementById('shlokaLesson').textContent = s.lesson;
}

function renderAlphabet(vowels, consonants) {
  const vGrid = document.getElementById('vowelsGrid');
  const cGrid = document.getElementById('consonantsGrid');

  vGrid.innerHTML = vowels
    .map(
      (v) => `
      <button type="button" class="card" style="padding:0.7rem; text-align:center; cursor:pointer; border-top-width:3px;" data-say="${v.char}">
        <div style="font-family:var(--font-sanskrit); font-size:1.5rem; font-weight:700;">${v.char}</div>
        <div style="font-weight:700; color:var(--green-deep);">${v.translit}</div>
        <div style="font-size:0.72rem; color:var(--brown-muted);">${v.sound}</div>
      </button>
    `
    )
    .join('');

  cGrid.innerHTML = consonants
    .map(
      (c) => `
      <button type="button" class="card card-green" style="padding:0.7rem; text-align:center; cursor:pointer; border-top-width:3px;" data-say="${c.char}">
        <div style="font-family:var(--font-sanskrit); font-size:1.5rem; font-weight:700;">${c.char}</div>
        <div style="font-weight:700; color:var(--green-deep);">${c.translit}</div>
        <div style="font-size:0.7rem; color:var(--brown-muted);">${c.group}</div>
      </button>
    `
    )
    .join('');

  [vGrid, cGrid].forEach((grid) => {
    grid.querySelectorAll('button[data-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speakText(btn.dataset.say, 'hi-IN');
        recordSanskritPractice();
      });
    });
  });
}

function renderWords(words) {
  const tbody = document.getElementById('wordsTableBody');
  tbody.innerHTML = words
    .map(
      (w) => `
      <tr>
        <td style="font-family:var(--font-sanskrit); font-size:1.15rem; font-weight:700;">${w.sanskrit}</td>
        <td><em>${w.translit}</em></td>
        <td>${w.english}</td>
        <td style="font-family:'Noto Sans Kannada', sans-serif;">${w.kannada}</td>
        <td><button type="button" class="btn btn-primary btn-sm say-word-btn" data-say="${w.sanskrit}">🔊 Hear</button></td>
      </tr>
    `
    )
    .join('');

  tbody.querySelectorAll('.say-word-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakText(btn.dataset.say, 'hi-IN');
      recordSanskritPractice();
    });
  });
}

function renderSentences(sentences) {
  const grid = document.getElementById('sentencesGrid');
  grid.innerHTML = sentences
    .map(
      (s) => `
      <div class="card card-green">
        <p style="font-family:var(--font-sanskrit); font-size:1.25rem; font-weight:700; margin:0 0 0.3rem;">${s.sanskrit}</p>
        <p style="font-style:italic; color:var(--green-deep); margin:0 0 0.6rem;">${s.translit}</p>
        <p style="margin:0 0 0.25rem;"><strong>English:</strong> ${s.english}</p>
        <p style="margin:0 0 0.85rem; font-family:'Noto Sans Kannada', sans-serif;"><strong>Kannada:</strong> ${s.kannada}</p>
        <button type="button" class="btn btn-gold btn-sm say-sent-btn" data-say="${s.sanskrit}">🔊 Pronounce Sentence</button>
      </div>
    `
    )
    .join('');

  grid.querySelectorAll('.say-sent-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakText(btn.dataset.say, 'hi-IN');
      recordSanskritPractice();
    });
  });
}
