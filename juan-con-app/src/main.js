import './style.css'
import { renderMenu } from './views/menu.js';
import { renderPersonaje } from './views/personaje.js';
import { renderCategorias } from './views/categorias.js';
import { renderTienda } from './views/tienda.js';
import { renderExpansion } from './views/expansion.js';
import { renderBoundWeapons } from './views/boundWeapons.js';
import { renderCursedItems } from './views/cursedItems.js';
import { initRandomEasterEgg, cleanupRandomEasterEgg } from './easterEgg.js';

// --- 1. IMPORTAR EL TRADUCTOR ---
import { t } from './utils/i18n.js';

const app = document.getElementById('app');

export function navegar(vista) {
  app.innerHTML = ''; 
  document.body.className = ''; 

  switch(vista) {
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
    
     case 'tienda':
      document.body.style.backgroundColor = "#000"; 
      app.appendChild(renderTienda());
      break;
      
    case 'expansion':
      document.body.style.backgroundColor = "#000"; 
      app.appendChild(renderExpansion());
      break;
     
    case 'boundWeapons':
     app.appendChild(renderBoundWeapons());
     break;

     case 'cursedItems':
     app.appendChild(renderCursedItems());
     break;

    default:
      navegar('menu');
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

  navegar('menu');
  initRandomEasterEgg();
});

window.addEventListener('beforeunload', () => {
  cleanupRandomEasterEgg();
});