// src/views/menu.js
import { navegar } from '../main.js';
import { setPersonajeActivo, limpiarPersonajeActivo } from '../store.js';

export function renderMenu() {
  const container = document.createElement('div');
  container.className = 'container text-center mt-5 pt-4';
  container.style.maxWidth = '1200px';

  container.innerHTML = `
    <header style="margin-bottom: 40px;">
      <h1 class="display-4 fw-bold" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8);">Menú JUAN-CON</h1>
      <p class="subtitle" style="font-size: 1.3rem; opacity: 0.9;">Elige para dónde quieres ir</p>
    </header>

    <div class="row justify-content-center gap-4 px-3">
      
      <!-- Tarjeta Personaje -->
      <div class="col-md-3 card p-0 text-white cain-menu-card" id="btn-personaje" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; border-radius: 12px; overflow: hidden;">
        <div style="height: 160px; background: rgba(0,0,0,0.2);">
          <img src="https://preview.redd.it/tgcf4hvohrtf1.png?width=640&crop=smart&auto=webp&s=d82e27d2fe6f65a7dae4cc95b50338f5d9486a1a" class="w-100 h-100" style="object-fit: cover;" alt="Personaje">
        </div>
        <div class="card-body p-4">
          <h5 class="card-title fw-bold" style="color: #ffd1f0; font-size: 1.2rem;">Personaje</h5>
          <p class="card-text text-light" style="font-size: 0.95rem; opacity: 0.8;">Editar hoja de personaje, habilidades y equipo.</p>
          <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#9c27b0,#ec407a); color: white; border-radius: 20px;">Abrir Personaje</button>
        </div>
      </div>

      <!-- Tarjeta Kits -->
      <div class="col-md-3 card p-0 text-white cain-menu-card" id="btn-kits" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; border-radius: 12px; overflow: hidden;">
        <div style="height: 160px; background: rgba(0,0,0,0.2);">
          <img src="https://preview.redd.it/x6pepvhajqtf1.jpeg?width=640&crop=smart&auto=webp&s=9bc6d29b2197a7651a9e6959bef8cfbe57b7a04e" class="w-100 h-100" style="object-fit: cover;" alt="Kits">
        </div>
        <div class="card-body p-4">
          <h5 class="card-title fw-bold" style="color: #ffd1f0; font-size: 1.2rem;">Kits de Expansión</h5>
          <p class="card-text text-light" style="font-size: 0.95rem; opacity: 0.8;">Ver kits, posesiones y tablas.</p>
          <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#9c27b0,#ec407a); color: white; border-radius: 20px;">Abrir Kits</button>
        </div>
      </div>

      <!-- Tarjeta Categorías -->
      <div class="col-md-3 card p-0 text-white cain-menu-card" id="btn-categorias" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; border-radius: 12px; overflow: hidden;">
        <div style="height: 160px; background: rgba(0,0,0,0.2);">
          <img src="https://preview.redd.it/to3ps5guhrtf1.png?width=320&crop=smart&auto=webp&s=eea9f297ec41b2bc8a70a5aeb1627d5717867b94" class="w-100 h-100" style="object-fit: cover;" alt="Categorías">
        </div>
        <div class="card-body p-4">
          <h5 class="card-title fw-bold" style="color: #ffd1f0; font-size: 1.2rem;">Categorías</h5>
          <p class="card-text text-light" style="font-size: 0.95rem; opacity: 0.8;">Información sobre categorías del sistema.</p>
          <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#9c27b0,#ec407a); color: white; border-radius: 20px;">Abrir Categorías</button>
        </div>
      </div>

    </div>
  `;

  // --- LÓGICA DEL MENÚ ---
  container.querySelector('#btn-personaje').addEventListener('click', () => navegar('personaje'));
  container.querySelector('#btn-kits').addEventListener('click', () => navegar('kits'));
  container.querySelector('#btn-categorias').addEventListener('click', () => navegar('categorias'));

  // Efecto visual al pasar el ratón
  const cards = container.querySelectorAll('.cain-menu-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-6px)';
      card.style.boxShadow = '0 8px 24px rgba(236, 64, 122, 0.3)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    });
  });

  return container;
}