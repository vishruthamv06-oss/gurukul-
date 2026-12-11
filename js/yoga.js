let TIMER_SECONDS = 180;
let TIMER_INTERVAL = null;
let BREATH_INTERVAL = null;
let BREATH_RUNNING = false;

document.addEventListener('DOMContentLoaded', () => {
  renderSuryaNamaskar();
  updateTimerDisplay();

  document.querySelectorAll('.preset-min').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTimer();
      TIMER_SECONDS = Number(btn.dataset.min) * 60;
      updateTimerDisplay();
    });
  });

  document.getElementById('startTimerBtn').addEventListener('click', () => {
    if (TIMER_INTERVAL) return;
    TIMER_INTERVAL = setInterval(() => {
      if (TIMER_SECONDS <= 0) {
        stopTimer();
        playGentleChime();
        logYogaSession('Meditation timer finished! +15 pts awarded.');
        return;
      }
      TIMER_SECONDS -= 1;
      updateTimerDisplay();
    }, 1000);
  });

  document.getElementById('pauseTimerBtn').addEventListener('click', stopTimer);
  document.getElementById('resetTimerBtn').addEventListener('click', () => {
    stopTimer();
    TIMER_SECONDS = 180;
    updateTimerDisplay();
  });

  document.getElementById('logYogaBtn').addEventListener('click', () => {
    logYogaSession('Yoga/Meditation session logged! +15 pts added.');
  });

  document.getElementById('toggleBreathBtn').addEventListener('click', toggleBreathing);
});

function stopTimer() {
  if (TIMER_INTERVAL) {
    clearInterval(TIMER_INTERVAL);
    TIMER_INTERVAL = null;
  }
}

function updateTimerDisplay() {
  const m = String(Math.floor(TIMER_SECONDS / 60)).padStart(2, '0');
  const s = String(TIMER_SECONDS % 60).padStart(2, '0');
  document.getElementById('medTimerDisplay').textContent = `${m}:${s}`;
}

function logYogaSession(successText) {
  const msgEl = document.getElementById('yogaSessionMsg');
  if (!getCurrentUser()) {
    msgEl.innerHTML = '<div class="alert alert-error">Please <a href="auth.html">log in</a> first to save your Yoga Champion badge progress!</div>';
    return;
  }
  updateCurrentUser((u) => {
    u.yogaSessions = (u.yogaSessions || 0) + 1;
    u.points = (u.points || 0) + 15;
  });
  msgEl.innerHTML = `<div class="alert alert-success">${successText}</div>`;
}

function toggleBreathing() {
  const circle = document.getElementById('breathingCircle');
  const btn = document.getElementById('toggleBreathBtn');
  if (BREATH_RUNNING) {
    clearInterval(BREATH_INTERVAL);
    BREATH_RUNNING = false;
    circle.className = 'breathing-circle';
    circle.textContent = 'Ready';
    btn.textContent = 'Start Breathing Cycle';
    return;
  }

  BREATH_RUNNING = true;
  btn.textContent = 'Stop Breathing Cycle';
  const phases = [
    { text: 'Inhale (4s)', cls: 'breathing-circle inhale' },
    { text: 'Hold (4s)', cls: 'breathing-circle inhale' },
    { text: 'Exhale (4s)', cls: 'breathing-circle exhale' }
  ];
  let idx = 0;
  const step = () => {
    circle.className = phases[idx].cls;
    circle.textContent = phases[idx].text;
    idx = (idx + 1) % phases.length;
  };
  step();
  BREATH_INTERVAL = setInterval(step, 4000);
}

function playGentleChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 528;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.6);
  } catch (_) {}
}

function renderSuryaNamaskar() {
  const steps = [
    '1. Pranamasana (Prayer Pose)',
    '2. Hasta Uttanasana (Raised Arms)',
    '3. Padahastasana (Forward Bend)',
    '4. Ashwa Sanchalanasana (Equestrian)',
    '5. Dandasana (Plank Pose)',
    '6. Ashtanga Namaskara (Eight-Limb)',
    '7. Bhujangasana (Cobra Pose)',
    '8. Adho Mukha Svanasana (Downward Dog)',
    '9. Ashwa Sanchalanasana (Equestrian)',
    '10. Padahastasana (Forward Bend)',
    '11. Hasta Uttanasana (Raised Arms)',
    '12. Pranamasana (Calm Standing)'
  ];
  document.getElementById('suryaGrid').innerHTML = steps
    .map((st) => `<div style="padding:0.75rem; background:var(--cream); border-radius:10px; border:1px solid var(--border-soft); font-size:0.88rem; font-weight:600;">${st}</div>`)
    .join('');
}
