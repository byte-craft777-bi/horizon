function switchTab(tab, clickedButton) {
  const tabs = document.querySelectorAll('.tab');
  if (!tabs.length) return;

  tabs.forEach((t) => {
    const isSelected = clickedButton
      ? t === clickedButton
      : t.dataset.tab === tab;
    t.classList.toggle('active', isSelected);
  });

  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  if (loginForm) loginForm.classList.toggle('hidden', tab !== 'login');
  if (signupForm) signupForm.classList.toggle('hidden', tab !== 'signup');

  const notice = document.getElementById('auth-notice');
  if (notice) {
    notice.classList.add('hidden');
  }
}

function showAuthNotice(message) {
  const notice = document.getElementById('auth-notice');
  if (!notice) return;
  notice.textContent = message;
  notice.classList.remove('hidden');
}

// Automatically open Log In or Sign Up tab when arriving via ?mode=login or ?mode=signup
const params = new URLSearchParams(window.location.search);
const initialMode = params.get('mode');
if (initialMode === 'login' || initialMode === 'signup') {
  switchTab(initialMode);
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}