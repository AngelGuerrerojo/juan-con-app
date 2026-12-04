// src/main.js

// --- 0. PREFERENCIAS DE ARRANQUE INSTANTÁNEO ---
// Se ejecuta síncronamente antes de pintar la pantalla para evitar "parpadeos"
if (localStorage.getItem('juancon_disable_crt') === 'true') {
  document.body.classList.add('no-crt');
}

import './style.css'
import { renderBoot } from './views/boot.js';
import { renderMenu } from './views/menu.js';
import { renderPersonaje } from './views/personaje.js';
import { renderCategorias } from './views/categorias.js';
import { renderTienda } from './views/tienda.js';
import { renderExpansion } from './views/expansion.js';
import { initRandomEasterEgg, cleanupRandomEasterEgg } from './easterEgg.js';

// --- 1. IMPORTAR EL TRADUCTOR ---
import { t, cambiarIdioma } from './utils/i18n.js';

const app = document.getElementById('app');

export function navegar(vista) {
  app.innerHTML = ''; 
  
  // PRESERVAR EL FILTRO CRT AL LIMPIAR LAS CLASES DEL BODY
  const crtApagado = document.body.classList.contains('no-crt');
  document.body.className = ''; 
  if (crtApagado) {
    document.body.classList.add('no-crt');
  }

  switch(vista) {
    case 'boot':
      document.body.style.backgroundColor = "#050505";
      app.appendChild(renderBoot());
      break;

    case 'menu':
      document.body.classList.add('menu-bg');
      app.appendChild(renderMenu());
      break;
      
    case 'personaje':
      document.body.classList.add('personaje-bg');
      app.appendChild(renderPersonaje());
      break;

    case 'categorias':
      document.body.classList.add('categorias-bg');
      app.appendChild(renderCategorias());
      break;

     case 'expansion':
      document.body.classList.add('expansion-bg');
      app.appendChild(renderExpansion());
      break;
    
     case 'tienda':
      document.body.style.backgroundColor = "#000"; 
      app.appendChild(renderTienda());
      break;

    default:
      navegar('boot'); 
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // NOTA: NO llames a cambiarIdioma() aquí porque contiene window.location.reload()
  // y causa un bucle infinito de recargas. i18n.js ya lee 'juancon_idioma' al iniciar.
  const idiomaGuardado = localStorage.getItem('juancon_idioma') || 'es';

  // Si aún conservas #click-mensaje en index.html:
  const txtIntro = document.getElementById('click-mensaje');
  if (txtIntro) {
    txtIntro.textContent = idiomaGuardado === 'en'
      ? '[ CLICK TO ESTABLISH CONNECTION ]'
      : '[ HAZ CLIC PARA ESTABLECER CONEXIÓN ]';
  }

  // --- ARRANCA LA MAGIA ---
  navegar('boot');
  initRandomEasterEgg();
});

window.addEventListener('beforeunload', () => {
  cleanupRandomEasterEgg();
});