// src/main.js
import './style.css'
import { renderPersonaje } from './views/personaje.js';

const app = document.getElementById('app');

export function navegar(vista) {
  app.innerHTML = ''; 
  document.body.className = ''; // Limpia las clases del body

  switch(vista) {
    case 'menu':
      document.body.classList.add('menu-bg');
      app.innerHTML = `
        <div class="container text-center mt-5 pt-5">
          <h1 class="display-3" style="font-family: 'Rock Salt', cursive; color: #c41e3a;">JUAN-CON</h1>
          <p class="lead">Elige para dónde quieres ir</p>
          <button id="btnPersonaje" class="btn btn-danger btn-lg mt-4">Abrir Personaje</button>
        </div>
      `;
      document.getElementById('btnPersonaje').addEventListener('click', () => navegar('personaje'));
      break;
      
    case 'personaje':
      document.body.classList.add('personaje-bg');
      app.appendChild(renderPersonaje());
      break;
      
    default:
      navegar('menu');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  navegar('menu');
});