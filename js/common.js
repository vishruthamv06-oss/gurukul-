/* =========================================================
   GURUKULA Common UI: Navigation, Footer, Pronunciation & Floating Chatbot
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
  initFloatingChatbot();
});

function renderNavbar() {
  const mount = document.getElementById('navbarMount');
  if (!mount) return;

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const user = getCurrentUser();

  const navItems = [
    { href: 'index.html', label: 'Home' },
    { href: 'learning.html', label: 'Learning' },
    { href: 'sanskrit.html', label: 'Sanskrit & Shloka' },
    { href: 'routine.html', label: 'Routine & Skills' },
    { href: 'yoga.html', label: 'Yoga' },
    { href: 'library.html', label: 'Library' },
    { href: 'dashboard.html', label: 'Dashboard' },
    { href: 'guru.html', label: 'Guru Portal' },
    { href: 'chatbot.html', label: 'AI Chatbot' },
    { href: 'auth.html', label: user ? `👤 ${user.name.split(' ')[0]}` : 'Login / Register', pill: true }
  ];

  mount.innerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a href="index.html" class="brand">
          <span class="brand-icon" aria-hidden="true">🪷</span>
          <span>
            <span class="brand-name">GURUKULA</span>
            <span class="brand-tag">Digital Ancient Indian Education</span>
          </span>
        </a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links" id="navLinks">
          ${navItems
            .map((item) => {
              const isActive = currentPage === item.href ? 'active' : '';
              const pillCls = item.pill ? 'nav-pill' : '';
              return `<li><a href="${item.href}" class="${pillCls} ${isActive}">${item.label}</a></li>`;
            })
            .join('')}
        </ul>
      </div>
    </header>
  `;

  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function renderFooter() {
  const mount = document.getElementById('footerMount');
  if (!mount) return;
  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <strong style="color: var(--gold-bright); font-family: var(--font-display);">GURUKULA – Digital Ancient Indian Education System</strong>
          <p style="margin: 0.25rem 0 0; font-size: 0.86rem;">Preserving Vedas, Sanskrit, Ayurveda, Yoga &amp; Indian Knowledge Systems through modern digital learning.</p>
        </div>
        <div style="display:flex; gap:1rem; flex-wrap:wrap; font-size:0.86rem;">
          <a href="learning.html" style="color:var(--gold-bright);">Modules</a>
          <a href="sanskrit.html" style="color:var(--gold-bright);">Sanskrit</a>
          <a href="library.html" style="color:var(--gold-bright);">Library</a>
          <a href="chatbot.html" style="color:var(--gold-bright);">Ask Acharya AI</a>
        </div>
      </div>
    </footer>
  `;
}

function speakText(text, lang = 'hi-IN') {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  } else {
    alert(`Pronunciation: ${text}`);
  }
}

/* Shared Chatbot Answer Engine */
function getChatbotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('gurukul') || q.includes('ashram')) {
    return 'A Gurukula ("family of the Guru") was ancient India\'s residential learning system where students lived amidst nature with an Acharya, cultivating intellect, yoga, ethics (Dharma), and practical life skills.';
  }
  if (q.includes('veda') || q.includes('upanishad')) {
    return 'The four Vedas are Rigveda (hymns), Yajurveda (ritual actions), Samaveda (melodies), and Atharvaveda (everyday healing & science). The Upanishads explore philosophy, consciousness, and ethical ideals like "Satyam vada, Dharmam chara."';
  }
  if (q.includes('ayurveda') || q.includes('dosha') || q.includes('health')) {
    return 'Ayurveda ("Science of Life") balances Vata, Pitta, and Kapha through healthy daily routine (Dinacharya), seasonal nutrition, medicinal herbs, and mental calm. Key classics include Charaka Samhita and Sushruta Samhita.';
  }
  if (q.includes('sanskrit') || q.includes('panini') || q.includes('shloka')) {
    return 'Sanskrit means "refined language." Panini\'s Ashtadhyayi organized its grammar into ~4,000 rules. Try our Sanskrit & Shloka page to learn vowels, words with English & Kannada meanings, and audio pronunciation!';
  }
  if (q.includes('yoga') || q.includes('meditation') || q.includes('pranayama') || q.includes('surya')) {
    return 'Yoga unites body, breath, and mind. Surya Namaskar energizes the body, Pranayama (like Anulom Vilom) calms the nervous system, and Dhyana (meditation) sharpens focus. Visit the Yoga page to use our Meditation Timer!';
  }
  if (q.includes('math') || q.includes('astronomy') || q.includes('aryabhata') || q.includes('zero')) {
    return 'India contributed zero (Shunya), the decimal system, Sulba Sutra geometry, and Aryabhata\'s astronomy (Earth\'s rotation & geometric eclipse calculations in 499 CE).';
  }
  if (q.includes('iks') || q.includes('indian knowledge')) {
    return 'Indian Knowledge Systems (IKS) bring together traditional wisdom—Vedas, Sanskrit, Ayurveda, Mathematics, Astronomy, Yoga, Ecology, and Arts—to make modern education holistic and grounded.';
  }
  return 'Namaste! Ask me about Gurukula, Vedas, Ayurveda, Sanskrit, Yoga, Ancient Math/Astronomy, or Indian Knowledge Systems (IKS).';
}

function initFloatingChatbot() {
  if (window.location.pathname.endsWith('chatbot.html')) return;

  const btn = document.createElement('button');
  btn.className = 'floating-chat-btn';
  btn.type = 'button';
  btn.textContent = '💬 Ask Gurukula AI';

  const panel = document.createElement('div');
  panel.className = 'floating-chat-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="floating-chat-header">
      <span>🪔 Acharya AI Guide</span>
      <button type="button" id="closeFloatChat" style="background:none;border:none;color:#fff;font-size:1.1rem;cursor:pointer;">✕</button>
    </div>
    <div class="chat-messages" id="floatChatMessages" style="height:240px;">
      <div class="chat-msg bot">Namaste! Ask me anything about Gurukula, Vedas, Ayurveda, Sanskrit, Yoga, or IKS.</div>
    </div>
    <form class="chat-input-row" id="floatChatForm">
      <input type="text" class="form-control" id="floatChatInput" placeholder="Ask a question..." required />
      <button type="submit" class="btn btn-primary btn-sm">Send</button>
    </form>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  btn.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
  });

  document.getElementById('closeFloatChat').addEventListener('click', () => {
    panel.hidden = true;
  });

  document.getElementById('floatChatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('floatChatInput');
    const msgs = document.getElementById('floatChatMessages');
    const text = input.value.trim();
    if (!text) return;

    const uDiv = document.createElement('div');
    uDiv.className = 'chat-msg user';
    uDiv.textContent = text;
    msgs.appendChild(uDiv);

    const bDiv = document.createElement('div');
    bDiv.className = 'chat-msg bot';
    bDiv.textContent = getChatbotReply(text);
    msgs.appendChild(bDiv);

    input.value = '';
    msgs.scrollTop = msgs.scrollHeight;
  });
}
