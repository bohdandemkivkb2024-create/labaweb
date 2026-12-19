const systemInfo = {
  userAgent: navigator.userAgent,
  platform: navigator.platform,
  vendor: navigator.vendor,
  language: navigator.language,
  languages: navigator.languages ? navigator.languages.join(', ') : '',
  cookieEnabled: navigator.cookieEnabled,
  onLine: navigator.onLine,
  hardwareConcurrency: navigator.hardwareConcurrency || 'невідомо'
};

for (const key in systemInfo) {
  localStorage.setItem(key, String(systemInfo[key]));
}

const browserInfoEl = document.getElementById('browser-info');

if (browserInfoEl) {
  const title = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = 'Інформація про браузер та ОС (localStorage):';
  title.appendChild(strong);
  browserInfoEl.appendChild(title);

  const list = document.createElement('ul');
  list.style.listStyle = 'none';
  list.style.paddingLeft = '0';
  list.style.marginTop = '8px';
  list.style.fontSize = '0.85rem';
  list.style.wordBreak = 'break-word';

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    const item = document.createElement('li');
    item.textContent = `${key}: ${value}`;
    list.appendChild(item);
  }

  browserInfoEl.appendChild(list);
}

async function loadComments() {
  const container = document.getElementById('comments-container');
  if (!container) return;

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/8/comments');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const comments = await response.json();
    container.innerHTML = '';

    for (const comment of comments) {
      const card = document.createElement('div');
      card.className = 'comment-card';

      const author = document.createElement('p');
      author.className = 'comment-author';
      author.textContent = comment.name;

      const email = document.createElement('p');
      email.className = 'comment-email';
      email.textContent = comment.email;

      const body = document.createElement('p');
      body.textContent = comment.body;

      card.appendChild(author);
      card.appendChild(email);
      card.appendChild(body);
      container.appendChild(card);
    }
  } catch (error) {
    container.textContent = 'Не вдалося завантажити відгуки. Перевірте підключення до інтернету.';
    console.error('Помилка завантаження коментарів:', error);
  }
}

loadComments();

const contactModal = document.getElementById('contact-modal');
const closeModalBtn = document.getElementById('close-modal');

function openModal() {
  if (!contactModal) return;
  contactModal.classList.add('is-open');
  contactModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!contactModal) return;
  contactModal.classList.remove('is-open');
  contactModal.setAttribute('aria-hidden', 'true');
}

setTimeout(openModal, 60000);

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', closeModal);
}

if (contactModal) {
  contactModal.addEventListener('click', (event) => {
    if (event.target === contactModal) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

const themeToggleBtn = document.getElementById('theme-toggle');
let isManualTheme = false;

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️ Денна тема' : '🌙 Нічна тема';
  }
}

function getAutoThemeByTime() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

setTheme(getAutoThemeByTime());

setInterval(() => {
  if (!isManualTheme) {
    setTheme(getAutoThemeByTime());
  }
}, 60000);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    isManualTheme = true;
    const isCurrentlyDark = document.body.classList.contains('dark-theme');
    setTheme(isCurrentlyDark ? 'light' : 'dark');
  });
}