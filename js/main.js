// main.js
import { loadPage } from "./router.js";
import { initUI, showToast } from "./ui.js";
import { initMasks } from "./masks.js";
import { initForm } from "./form.js";

async function navigateTo(page) {
  const ok = await loadPage(page);
  // inicializa componentes que dependem do DOM carregado
  initUI();
  initMasks();
  initForm();
  if (ok) {
    showToast(`Página "${page}" carregada.`, 'success', 1500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // configurar links SPA (delegation para pegar links estáticos do header)
  document.querySelectorAll('a[data-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-link') || 'home';
      navigateTo(page);
      // atualiza URL sem recarregar
      const url = page === 'home' ? '/' : `/${page}`;
      window.history.pushState({ page }, '', url);
    });
  });

  // inicializa UI global (hamburger funciona antes do carregamento de páginas)
  initUI();

  // popstate para voltar/avançar histórico
  window.addEventListener('popstate', () => {
    const path = window.location.pathname.replace('/', '') || 'home';
    navigateTo(path);
  });

  // carrega página inicial
  const initial = window.location.pathname.replace('/', '') || 'home';
  navigateTo(initial);
});
