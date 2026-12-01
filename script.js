function switchTab(tab, clickedButton) {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach((t) => {
    const isSelected = clickedButton
      ? t === clickedButton
      : t.dataset.tab === tab;
    t.classList.toggle('active', isSelected);
  });

  document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
  document.getElementById('signup-form').classList.toggle('hidden', tab !== 'signup');
}