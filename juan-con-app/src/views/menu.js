import { navegar } from '../main.js';
// 1. Importamos las imágenes locales
import imgPersonaje from '../assets/exorcist.png';
import imgExpansion from '../assets/expansion.jpeg';
import imgCategorias from '../assets/cat.png';
import imgTienda from '../assets/Tienda.png';
import imgBound from '../assets/Boundweapons.png';
import imgCursed from '../assets/Curseditems.png';

export function renderMenu() {
  const container = document.createElement('div');
  container.className = 'menu-view';

  // 2. Usamos las variables en los 'src'
  container.innerHTML = `
    <div class="container text-center mt-5 pt-4">
      <h1 class="mb-4 text-white fw-bold" style="font-family: 'Bebas Neue', sans-serif; font-size: 3.5rem;">Menú JUAN-CON</h1>
      <p class="text-light mb-5">¿Qué quieres ver?</p>

      <div class="d-flex flex-wrap justify-content-center" style="gap: 25px; max-width: 1000px; margin: 0 auto;">
        
        <!-- Personaje -->
        <div class="card p-0 text-white cain-menu-card" id="btn-personaje" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgPersonaje}" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Personaje">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">Personaje</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">Abrir Personaje</button>
          </div>
        </div>

        <!-- Kit Expansión -->
        <div class="card p-0 text-white cain-menu-card" id="btn-expansion" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgExpansion}" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Expansión">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">Kit Expansión</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">Abrir Expansión</button>
          </div>
        </div>

        <!-- Categorías -->
        <div class="card p-0 text-white cain-menu-card" id="btn-categorias" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgCategorias}" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Categorías">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">Categorías</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">Abrir Categorías</button>
          </div>
        </div>

        <!-- Red de Suministros -->
        <div class="card p-0 text-white cain-menu-card" id="btn-tienda" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgTienda}" class="w-100 h-100" style="object-fit: cover;" alt="Tienda">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">Red de Suministros</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">Abrir Tienda</button>
          </div>
        </div>

        <!-- Bound Weapons -->
        <div class="card p-0 text-white cain-menu-card" id="btn-bound" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgBound}" class="w-100 h-100" style="object-fit: cover;" alt="Bound Weapons">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #bc82ff;">Bound Weapons</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#5c27b0,#bc82ff); color: white; border-radius: 20px;">Abrir Arsenal</button>
          </div>
        </div>

        <!-- Cursed Items -->
        <div class="card p-0 text-white cain-menu-card" id="btn-cursed" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgCursed}" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Cursed Items">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ff4444;">Cursed Items</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#aa0000,#ff4444); color: white; border-radius: 20px;">Abrir Cursed</button>
          </div>
        </div>

      </div>
    </div>
  `;

  container.querySelector('#btn-personaje').addEventListener('click', () => navegar('personaje'));
  container.querySelector('#btn-expansion').addEventListener('click', () => navegar('expansion'));
  container.querySelector('#btn-categorias').addEventListener('click', () => navegar('categorias'));
  container.querySelector('#btn-tienda').addEventListener('click', () => navegar('tienda'));
  container.querySelector('#btn-bound').addEventListener('click', () => navegar('boundWeapons'));
  container.querySelector('#btn-cursed').addEventListener('click', () => navegar('cursedItems'));

  return container;
}