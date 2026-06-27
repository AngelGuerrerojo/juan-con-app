// src/views/categorias.js
import { navegar } from '../main.js';

export function renderCategorias() {
  const container = document.createElement('div');
  container.className = 'categorias-view';

  container.innerHTML = `
    <button id="btn-volver" class="back-btn" style="margin: 15px;">⬅ Regresar al menú</button>

    <div class="container mt-5 p-4 mb-5" style="max-width: 1200px; background-color: rgba(20, 20, 20, 0.95); border-radius: 10px; border: 2px solid #c41e3a; box-shadow: 0 0 25px rgba(196, 30, 58, 0.4);">
      
      <header class="text-center mb-5 p-4" style="background: rgba(30, 30, 30, 0.9); border-radius: 8px; border: 2px solid #c41e3a; position: relative; overflow: hidden;">
        <h1 style="color: #c41e3a; font-family: 'Rock Salt', cursive; font-size: 2.8rem; letter-spacing: 2px; text-shadow: 0 0 10px rgba(196, 30, 58, 0.7), 2px 2px 0 #000;">SISTEMA DE CATEGORÍAS</h1>
        <p class="subtitle" style="color: #b0b0b0; font-family: 'Rubik Wet Paint', cursive; font-size: 1.2rem; text-shadow: 1px 1px 0 #000;">Todo sobre el sistema de categorías y cómo se aplica en el mundo de CAIN</p>
      </header>
      
      <!-- INTRODUCCIÓN -->
      <section class="mb-5 p-4" style="background: rgba(25, 25, 25, 0.9); border-radius: 8px; border: 1px solid #444; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);">
        <div style="background: linear-gradient(to right, #8b0000, #c41e3a); color: #fff; font-family: 'Rock Salt', cursive; font-size: 1.5rem; padding: 15px 20px; margin: -25px -25px 20px -25px; border-radius: 8px 8px 0 0; border-bottom: 2px solid #600; text-shadow: 2px 2px 0 #000;">
          INTRODUCCIÓN AL SISTEMA DE CATEGORÍAS
        </div>
        <p style="color: #c0c0c0; font-family: 'Permanent Marker', cursive; font-size: 1rem; margin-bottom: 10px;">
          Los Pecados son fuerzas sobrenaturales poderosas, y los Ejercicios son las armas utilizadas para combatirlos. 
          Los conjuntos pueden superar fácilmente los límites humanos.
        </p>
        <p style="color: #c0c0c0; font-family: 'Permanent Marker', cursive; font-size: 1rem; margin-bottom: 10px;">
          Al igual que los desastres naturales, tanto los pecados como los ejercicios se clasifican por Categoría, 
          generalmente indicando que los poderes suelen escribirse hasta ahora, con cada aumento en la categoría, 
          el aspecto, la escala y la fuerza de sus capacidades aumentan.
        </p>
      </section>

      <!-- TABLA DE EQUIVALENCIAS -->
      <section class="mb-5 p-4" style="background: rgba(25, 25, 25, 0.9); border-radius: 8px; border: 1px solid #444; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);">
        <div style="background: linear-gradient(to right, #8b0000, #c41e3a); color: #fff; font-family: 'Rock Salt', cursive; font-size: 1.5rem; padding: 15px 20px; margin: -25px -25px 20px -25px; border-radius: 8px 8px 0 0; border-bottom: 2px solid #600; text-shadow: 2px 2px 0 #000;">
          TABLA DE EQUIVALENCIAS DE CATEGORÍAS
        </div>
        
        <div class="table-responsive mt-3" style="font-family: 'Permanent Marker', cursive;">
          <table class="table table-dark table-bordered table-hover align-middle text-center" style="background: rgba(35, 35, 35, 0.8); border-color: #555; font-size: 0.85rem;">
            <thead style="background: linear-gradient(to bottom, #8b0000, #600); color: #fff; text-shadow: 1px 1px 0 #000;">
              <tr>
                <th>CAT</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th>
              </tr>
            </thead>
            <tbody style="color: #e0e0e0;">
              <tr>
                <td class="fw-bold" style="background: rgba(50, 50, 50, 0.8);">PERSONAS</td>
                <td>Uno</td><td>Unos pocos</td><td>Grupo pequeño</td><td>Grupo grande</td><td>Multitud</td><td>Multitud enorme</td><td>Miles</td><td>Muchos miles</td>
              </tr>
              <tr>
                <td class="fw-bold" style="background: rgba(50, 50, 50, 0.8);">TAMAÑO</td>
                <td>Humano</td><td>Objetos pesados</td><td>Animal grande</td><td>Vehículo</td><td>Animales grandes</td><td>Edificio</td><td>Edificios grandes</td><td>Rascacielos</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-3 p-3" style="background: rgba(139, 0, 0, 0.3); border-radius: 8px; border: 1px solid #c41e3a; font-style: italic; color: #e0e0e0;">
          ⚠ <strong>Usa CAT 0 cuando describas capacidades humanas o mundanas generales.</strong><br>
          Los humanos entrenados a veces pueden alcanzar CAT 1.
        </div>
      </section>
      
    </div>
  `;

  // Lógica del botón de regreso
  container.querySelector('#btn-volver').addEventListener('click', () => {
    navegar('menu');
  });

  return container;
}