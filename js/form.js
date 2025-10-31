// form.js
import { showToast } from "./ui.js";

export function initForm() {
  // selector flexível: aceita id 'cadForm' ou 'cadastroForm'
  const form = document.getElementById('cadForm') || document.getElementById('cadastroForm');
  if (!form) return;

  const msgEl = document.getElementById('formMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // validação nativa
    if (!form.checkValidity()) {
      form.reportValidity();
      if (msgEl) msgEl.textContent = "Corrija os campos antes de enviar.";
      showToast("Campos obrigatórios não preenchidos ⚠️", 'error');
      return;
    }

    // validação CPF se existir
    const cpfInput = form.querySelector('#cpf');
    if (cpfInput) {
      const cpf = cpfInput.value.trim();
      if (cpf && !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) {
        if (msgEl) msgEl.textContent = "Formato de CPF inválido.";
        showToast("CPF inválido ❌", 'error');
        return;
      }
    }

    // se chegou aqui: simula envio e salva no localStorage
    if (msgEl) msgEl.textContent = "Enviando... (simulado)";
    const data = {};
    new FormData(form).forEach((v, k) => data[k] = v);
    localStorage.setItem('cadastroData', JSON.stringify(data));

    setTimeout(() => {
      if (msgEl) msgEl.textContent = "Cadastro enviado com sucesso! ✅";
      showToast("Cadastro realizado com sucesso!", 'success');
      form.reset();
    }, 800);
  });
}
