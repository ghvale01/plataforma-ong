// ui.js
export function initUI() {
  // menu hambúrguer
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('active');
    });
  }

  // close mobile menu ao clicar em link
  document.querySelectorAll('#menu a[data-link]').forEach(a => {
    a.addEventListener('click', () => {
      if (menu && menu.classList.contains('active')) {
        menu.classList.remove('active');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // modal buttons (se existirem na página carregada)
  const openModalBtn = document.querySelector('.open-modal');
  const closeModalBtn = document.querySelector('.close-modal');
  const modal = document.querySelector('.modal');
  if (openModalBtn && closeModalBtn && modal) {
    openModalBtn.addEventListener('click', () => modal.classList.add('active'));
    closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
  }
}

export function showToast(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : 'success'}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // forçar repaint then add show
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}
