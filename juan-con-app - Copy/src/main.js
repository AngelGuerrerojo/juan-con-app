// src/main.js
import './style.css'
import { renderBoot } from './views/boot.js';
import { renderMenu } from './views/menu.js';
import { renderPersonaje } from './views/personaje.js';
import { renderCategorias } from './views/categorias.js';
import { renderTienda } from './views/tienda.js';
import { renderExpansion } from './views/expansion.js';
import { initRandomEasterEgg, cleanupRandomEasterEgg } from './easterEgg.js';

// --- 1. IMPORTAR EL TRADUCTOR ---
import { t } from './utils/i18n.js';

const app = document.getElementById('app');

export function navegar(vista) {
  app.innerHTML = ''; 
  document.body.className = ''; 

  switch(vista) {
    case 'boot': // <--- CASO AÑADIDO PARA EL HACKEO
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
      navegar('boot'); // Si hay error, vuelve a arrancar
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Traducir botón de quejas
  const spanQuejas = document.querySelector('.quejas-widget span'); 
  if (spanQuejas) {
    spanQuejas.textContent = t('global.btn_quejas');
  }

  // 2. Traducir texto del intro (Usando el ID real)
  const txtIntro = document.getElementById('click-mensaje');
  if (txtIntro) {
    txtIntro.textContent = t('global.texto_intro');
  }

  // --- ARRANCA LA MAGIA ---
  navegar('boot'); 
  initRandomEasterEgg();
});

window.addEventListener('beforeunload', () => {
  cleanupRandomEasterEgg();
});