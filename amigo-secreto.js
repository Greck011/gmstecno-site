// =========================================================
// GmsTecno — amigo-secreto.js
// Agrega el proyecto "Amigo Secreto" al portafolio sin tocar
// tu script.js. Cargalo DESPUÉS de script.js en el index.html.
// =========================================================
(function () {
  'use strict';

  // Si script.js no cargó antes, no hacemos nada (evita errores).
  if (typeof projects === 'undefined' || typeof openLightbox !== 'function') return;

  const grid = document.getElementById('portfolioGrid');
  if (!grid || grid.querySelector('[data-project="amigosecreto"]')) return;

  // 1) Datos para el visor de imágenes
  projects.amigosecreto = {
    title: 'Amigo Secreto',
    icon: '🎁',
    thumbClass: 'thumb-cyan',
    description: 'Página web para organizar un sorteo de amigo secreto: se hace el sorteo y se comparte por enlace, sin necesidad de servidor ni base de datos. Todo en un solo archivo con HTML, CSS y JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Sin servidor'],
    images: [
      'images/projects/AS/AS_1.png',
      'images/projects/AS/AS_2.png',
      'images/projects/AS/AS_3.png',
      'images/projects/AS/AS_4.png',
      'images/projects/AS/AS_5.png',
      'images/projects/AS/AS_6.png'
    ]
  };

  // 2) Tarjeta en la cuadrícula del portafolio
  const card = document.createElement('article');
  card.className = 'proj-card';
  card.dataset.project = 'amigosecreto';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.innerHTML = `
    <div class="proj-thumb thumb-cyan">
      <div class="thumb-window">
        <div class="thumb-titlebar"><span></span><span></span><span></span></div>
        <div class="thumb-icon">🎁</div>
      </div>
    </div>
    <div class="proj-info">
      <h3>Amigo Secreto</h3>
      <p>Web para hacer el sorteo y compartirlo por enlace, sin servidor.</p>
      <div class="tag-row">
        <span class="tag">HTML</span><span class="tag">CSS</span><span class="tag">JavaScript</span>
      </div>
    </div>`;
  card.addEventListener('click', () => openLightbox('amigosecreto'));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('amigosecreto'); }
  });
  grid.appendChild(card);
})();
