// src/views/categorias.js
import { navegar } from '../main.js';

export function renderCategorias() {
  const container = document.createElement('div');
  container.className = 'categorias-view px-3 pb-5';

  container.innerHTML = `
    <div class="container mt-4" style="max-width: 1100px;">
      <button id="btn-volver" class="btn btn-sm mb-4 text-white" style="font-family: 'Space Mono', monospace; border: 1px solid #555;">[ REGRESAR AL MENÚ ]</button>
      <br>
      <h1 class="cain-header-raw" style="font-size: 3rem;">SISTEMA DE CATEGORÍAS // REF: C-9800</h1>
      
      <div class="row mt-3">
        <!-- INTRODUCCIÓN -->
        <div class="col-md-8 mb-4">
          <div class="expediente-box h-100">
            <h4 style="color:#ec407a; font-family:'Space Mono', monospace; font-weight:bold; margin-bottom:15px; border-bottom: 1px solid #333; padding-bottom: 10px;">01. DEFINICIÓN OPERATIVA</h4>
            <p style="font-family:'Space Mono', monospace; font-size:0.95rem; color:#ccc; line-height:1.6;">
              Los <strong>Sins</strong> (Pecados) son fuerzas sobrenaturales poderosas, y los <strong>Exorcistas</strong> son las armas utilizadas para combatirlos. Los Sins pueden superar fácilmente los límites humanos.
            </p>
            <p style="font-family:'Space Mono', monospace; font-size:0.95rem; color:#ccc; line-height:1.6;">
              Desafortunadamente, los exorcistas están limitados por las capacidades generales humanas. Sin embargo, sus poderes (<em>Blasphemies</em>), no lo están. Al igual que los desastres naturales, tanto los Sins como los Exorcistas se clasifican por Categoría (CAT). Con cada aumento en categoría, la velocidad, la escala y la fuerza de sus capacidades aumentan drásticamente.
            </p>
            <div class="mt-4 p-3" style="border-left: 4px solid #ec407a; background: rgba(236, 64, 122, 0.1);">
              <strong style="color:#ec407a; font-family:'Space Mono', monospace;">DIRECTIVA CAIN:</strong> 
              <span style="font-family:'Space Mono', monospace; font-size: 0.85rem; color: #ddd;">Usa CAT 0 cuando describas capacidades humanas o mundanas generales. Humanos muy bien entrenados a veces pueden alcanzar CAT 1.</span>
            </div>
          </div>
        </div>

        <!-- NOTAS CASTLE (LORE) -->
        <div class="col-md-4 mb-4">
          <div class="castle-note mb-4">
            <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">FACT // MORTALIDAD DE ACTIVOS</div>
            <p style="margin: 0; line-height: 1.3;">El 40% de los exorcistas no sobrevive lo suficiente para ser clasificado como Categoría 3.</p>
          </div>
          
          <div class="castle-note blue">
            <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">FACT // AMENAZA MUNDIAL</div>
            <p style="margin: 0; line-height: 1.3;">Sins de Categoría 7, si existieran, serían considerados eventos a escala global. Según los archivos de SEER, no hay registro histórico de que un Sin alcance CAT 7.</p>
          </div>
        </div>
      </div>

      <!-- TABLA DE EQUIVALENCIAS -->
      <h3 class="cain-header-raw fs-4 mt-4">ESCALA DE EQUIVALENCIAS (CAT 0 - 7)</h3>
      <div class="expediente-box mb-5 overflow-auto">
        <table class="table text-white mb-0 align-middle text-center" style="font-family:'Space Mono', monospace; font-size:0.85rem; border-color:#444;">
          <thead style="background: rgba(236, 64, 122, 0.15); color: #ec407a; border-bottom: 2px solid #ec407a;">
            <tr>
              <th class="text-start" style="width: 15%;">PARÁMETRO</th>
              <th>CAT 0</th>
              <th>CAT 1</th>
              <th>CAT 2</th>
              <th>CAT 3</th>
              <th>CAT 4</th>
              <th>CAT 5</th>
              <th>CAT 6</th>
              <th>CAT 7</th>
            </tr>
          </thead>
          <tbody style="color: #bbb; border-top: none;">
            <tr style="border-bottom: 1px solid #333;">
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">PERSONAS</td>
              <td>Uno</td>
              <td>Unos pocos</td>
              <td>Grupo pequeño</td>
              <td>Grupo grande</td>
              <td>Multitud</td>
              <td>Multitud enorme</td>
              <td>Miles de personas</td>
              <td>Muchos miles</td>
            </tr>
            <tr style="border-bottom: 1px solid #333;">
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">TAMAÑO</td>
              <td>Tamaño humano</td>
              <td>Muebles pesados</td>
              <td>Animal grande</td>
              <td>Vehículo</td>
              <td>Vehículo grande</td>
              <td>Edificio</td>
              <td>Edificio grande</td>
              <td>Rascacielos</td>
            </tr>
            <tr style="border-bottom: 1px solid #333;">
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">ALCANCE</td>
              <td>Contacto personal</td>
              <td>Misma habitación</td>
              <td>Habitación entera</td>
              <td>Cruzando la calle</td>
              <td>A una cuadra</td>
              <td>A varias cuadras</td>
              <td>Cruzando la ciudad</td>
              <td>Rango visual</td>
            </tr>
            <tr>
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">VELOCIDAD</td>
              <td>Humano promedio</td>
              <td>Humano rápido</td>
              <td>Animal rápido</td>
              <td>Auto</td>
              <td>Tren</td>
              <td>Tren Maglev</td>
              <td>Avión comercial</td>
              <td>Caza de combate</td>
            </tr>
          </tbody>
        </table>
      </div>
      
    </div>
  `;

  // Lógica del botón de regreso
  container.querySelector('#btn-volver').addEventListener('click', () => {
    navegar('menu');
  });

  return container;
}