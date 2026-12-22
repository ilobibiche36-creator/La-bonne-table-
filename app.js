/* LA BONNE TABLE — interactions communes */
(() => {
  'use strict';
  const cfg = window.RESTAURANT_CONFIG || {};
  const money = n => `${Number(n).toFixed(2).replace('.', ',')} USD`;
  const waUrl = message => {
    const number = String(cfg.whatsapp || '').replace(/\D/g, '');
    if (!number) { alert('Le numéro WhatsApp du restaurant doit être renseigné dans js/config.js.'); return; }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };
  const header = document.getElementById('site-header');
  if (header) header.innerHTML = `<header class="site-header"><a class="brand" href="index.html">${cfg.name || 'La Bonne Table'}<small>Restaurant & convivialité</small></a><button class="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false">☰</button><nav class="main-nav"><a href="index.html">Accueil</a><a href="apropos.html">À propos</a><a href="menu.html">Menu</a><a href="services.html">Services</a><a href="evenements.html">Événements</a><a href="galerie.html">Galerie</a><a href="avis-faq.html">Avis & FAQ</a><a href="contact.html">Contact</a><a class="nav-cta" href="reservation.html">Réserver</a></nav></header>`;
  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container"><strong>${cfg.name || 'La Bonne Table'}</strong><p>${cfg.address || '[Adresse à renseigner]'}</p><p>${cfg.phone || 'Téléphone à renseigner'} · ${cfg.email || 'E-mail à renseigner'}</p><div class="footer-links"><a href="menu.html">Menu</a><a href="commande.html">Commander</a><a href="reservation.html">Réserver</a><a href="contact.html">Contact</a></div><small>© ${new Date().getFullYear()} ${cfg.name || 'La Bonne Table'} — Tous droits réservés.</small></div></footer>`;
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) toggle.addEventListener('click', () => { const nav = document.querySelector('.main-nav'); const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); });
  document.querySelectorAll('[data-whatsapp-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault(); const data = new FormData(form); const lines = [...data.entries()].map(([k,v]) => `${k}: ${v}`).join('\n');
    waUrl(`Bonjour ${cfg.name || 'La Bonne Table'},\n${form.dataset.message || 'Voici ma demande :'}\n${lines}`);
  }));
  const grid = document.getElementById('featured-grid');
  const menu = Array.isArray(cfg.menu) ? cfg.menu : [];
  const card = item => `<article class="dish-card"><img src="${item.image}" alt="${item.name}" loading="lazy"><div class="dish-info"><span class="eyebrow">${item.tag || 'Notre carte'}</span><h3>${item.name}</h3><p>${item.description || ''}</p><strong>${money(item.price)}</strong></div></article>`;
  if (grid) { const ids = (grid.dataset.featuredIds || '').split(','); grid.innerHTML = ids.map(id => menu.find(x => x.id === id)).filter(Boolean).map(card).join(''); }
  const menuGrid = document.getElementById('menu-grid');
  if (menuGrid) menuGrid.innerHTML = menu.map(card).join('');
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    const select = orderForm.querySelector('[name="plat"]');
    if (select) select.innerHTML = menu.map(x => `<option value="${x.name}" data-price="${x.price}">${x.name} — ${money(x.price)}</option>`).join('');
    orderForm.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(orderForm); const item = menu.find(x => x.name === d.get('plat')); const qty = Math.max(1, Number(d.get('quantite') || 1)); waUrl(`Bonjour, je souhaite commander :\n${item?.name || d.get('plat')} x ${qty}\nTotal estimé : ${money((item?.price || 0) * qty)}\nNom : ${d.get('nom') || ''}\nAdresse : ${d.get('adresse') || ''}\nPrécisions : ${d.get('details') || ''}`); });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const float = document.createElement('a'); float.className = 'whatsapp-float'; float.href = cfg.whatsapp ? `https://wa.me/${String(cfg.whatsapp).replace(/\D/g,'')}` : '#'; float.textContent = 'WhatsApp'; float.setAttribute('aria-label','Contacter le restaurant sur WhatsApp'); if (cfg.whatsapp) float.target = '_blank'; document.body.appendChild(float);
})();
