document.addEventListener('DOMContentLoaded', () => {
  const msgs = document.getElementById('pageChatMessages');
  const form = document.getElementById('pageChatForm');
  const input = document.getElementById('pageChatInput');

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;

    const u = document.createElement('div');
    u.className = 'chat-msg user';
    u.textContent = clean;
    msgs.appendChild(u);

    const b = document.createElement('div');
    b.className = 'chat-msg bot';
    b.textContent = getChatbotReply(clean);
    msgs.appendChild(b);

    msgs.scrollTop = msgs.scrollHeight;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(input.value);
    input.value = '';
  });

  document.querySelectorAll('#quickPrompts .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => sendMessage(btn.dataset.q));
  });
});
