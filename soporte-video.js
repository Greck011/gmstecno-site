// =========================================================
// GmsTecno — soporte-video.js
// Le agrega soporte de VIDEO (.mp4 / .webm / .mov) al visor de
// tickets. Cargalo DESPUÉS de soporte.js. No hay que tocar nada
// más: en el arreglo "images" se usa igual que una foto:
//   { src: "images/soporte/MB/MB_2.MP4", caption: "Prueba final" }
// =========================================================
(function () {
  'use strict';

  const viewer = document.getElementById('sv');
  if (!viewer) return; // soporte.js tiene que cargar primero

  const isVideo = s => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(s || '');
  const stage = viewer.querySelector('#svStage');
  const img = viewer.querySelector('#svImg');
  const thumbs = viewer.querySelector('#svThumbs');

  // estilos
  const css = document.createElement('style');
  css.textContent = `
    .sv-stage video{ max-width:100%; max-height:100%; border-radius:4px; background:#000; }
    .sv-stage.is-empty video{ display:none !important; }
    .sv-vthumb{ display:flex; align-items:center; justify-content:center; width:100%; height:100%;
      background:var(--surface-2); color:var(--cyan); font-size:1rem; }`;
  document.head.appendChild(css);

  // reproductor
  const vid = document.createElement('video');
  vid.id = 'svVid';
  vid.controls = true;
  vid.playsInline = true;
  vid.preload = 'metadata';
  vid.style.display = 'none';
  img.insertAdjacentElement('afterend', vid);
  // que deslizar la barra del video no cambie de foto
  ['touchstart', 'touchend'].forEach(t => vid.addEventListener(t, e => e.stopPropagation(), { passive: true }));

  function showVideo(src) {
    if (vid.getAttribute('src') !== src) vid.src = src;
    vid.style.display = 'block';
    img.style.display = 'none';
    stage.classList.remove('is-empty');
  }
  function hideVideo() {
    if (vid.hasAttribute('src')) {
      vid.pause();
      vid.removeAttribute('src');
      vid.load();
    }
    vid.style.display = 'none';
    img.style.display = '';
  }

  // Interceptamos img.src: si es video lo mandamos al reproductor
  // (así el navegador no intenta descargarlo como si fuera imagen).
  const srcDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  Object.defineProperty(img, 'src', {
    configurable: true,
    get() { return srcDesc.get.call(img); },
    set(v) {
      if (isVideo(v)) { showVideo(v); }
      else { hideVideo(); srcDesc.set.call(img, v); }
    }
  });

  // Miniaturas: los videos muestran ▶ en vez de una imagen rota
  const htmlDesc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  Object.defineProperty(thumbs, 'innerHTML', {
    configurable: true,
    get() { return htmlDesc.get.call(thumbs); },
    set(v) {
      htmlDesc.set.call(thumbs, String(v).replace(/<img src="([^"]+)" alt="">/g,
        (m, s) => isVideo(s) ? '<span class="sv-vthumb">▶</span>' : m));
    }
  });

  // Tarjetas: si la primera "foto" es un video, mostramos 🎬
  document.querySelectorAll('.sp-thumb img').forEach(im => {
    if (isVideo(im.getAttribute('src'))) im.replaceWith(document.createTextNode('🎬'));
  });

  // Pausar al cerrar el visor o al pasar a un ticket sin fotos
  new MutationObserver(() => { if (!viewer.classList.contains('open')) vid.pause(); })
    .observe(viewer, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(() => { if (stage.classList.contains('is-empty')) vid.pause(); })
    .observe(stage, { attributes: true, attributeFilter: ['class'] });
})();
