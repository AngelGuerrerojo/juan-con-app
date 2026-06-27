import './style.css'
import { renderMenu } from './views/menu.js';
import { renderPersonaje } from './views/personaje.js';
import { renderKits } from './views/kits.js';
import { renderCategorias } from './views/categorias.js';
import { renderTienda } from './views/tienda.js';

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

    case 'kits':
      document.body.classList.add('kits-bg');
      app.appendChild(renderKits());
      break;

    case 'categorias':
      document.body.classList.add('categorias-bg');
      app.appendChild(renderCategorias());
      break;
    
     case 'tienda':
      document.body.style.backgroundColor = "#000"; // Fondo oscuro básico
      app.appendChild(renderTienda());
      break;
      
    default:
      navegar('menu');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  navegar('menu');
});