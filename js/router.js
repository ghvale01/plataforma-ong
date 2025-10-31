// router.js
export async function loadPage(page) {
  const main = document.getElementById("main");
  if (!main) return;

  const path = page.includes('#') ? page.split('#')[0] : page;
  try {
    const res = await fetch(`pages/${path}.html`, { cache: "no-store" });
    if (!res.ok) throw new Error("Página não encontrada");
    const html = await res.text();
    main.innerHTML = html;

    // se foi solicitado um fragment (ex: projetos#educacao), faz scroll
    if (page.includes('#')) {
      const frag = page.split('#')[1];
      const el = document.getElementById(frag);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }

    // notifica navegação SPA
    document.dispatchEvent(new CustomEvent("spa:navigate", { detail: { page } }));
    return true;
  } catch (err) {
    main.innerHTML = `<section class="card"><h2>Página não encontrada</h2><p>${err.message}</p></section>`;
    console.error(err);
    return false;
  }
}
