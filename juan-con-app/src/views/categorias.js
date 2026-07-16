// src/views/categorias.js
import { navegar } from '../main.js';
import { t } from '../utils/i18n.js'; // <-- Importación del motor de idiomas

export function renderCategorias() {
  const container = document.createElement('div');
  container.className = 'categorias-view px-3 pb-5';

  container.innerHTML = `
    <div class="container mt-4" style="max-width: 1100px;">
      <button id="btn-volver" class="btn btn-sm mb-4 text-white" style="font-family: 'Space Mono', monospace; border: 1px solid #555;">${t('categorias.btn_volver')}</button>
      <br>
      <h1 class="cain-header-raw" style="font-size: 3rem;">${t('categorias.titulo')}</h1>
      
      <div class="row mt-3">
        <!-- INTRODUCCIÓN -->
        <div class="col-md-8 mb-4">
          <div class="expediente-box h-100">
            <h4 style="color:#ec407a; font-family:'Space Mono', monospace; font-weight:bold; margin-bottom:15px; border-bottom: 1px solid #333; padding-bottom: 10px;">${t('categorias.def_titulo')}</h4>
            <p style="font-family:'Space Mono', monospace; font-size:0.95rem; color:#ccc; line-height:1.6;">
              ${t('categorias.def_p1')}
            </p>
            <p style="font-family:'Space Mono', monospace; font-size:0.95rem; color:#ccc; line-height:1.6;">
              ${t('categorias.def_p2')}
            </p>
            <div class="mt-4 p-3" style="border-left: 4px solid #ec407a; background: rgba(236, 64, 122, 0.1);">
              <strong style="color:#ec407a; font-family:'Space Mono', monospace;">${t('categorias.directiva_titulo')}</strong> 
              <span style="font-family:'Space Mono', monospace; font-size: 0.85rem; color: #ddd;">${t('categorias.directiva_texto')}</span>
            </div>
          </div>
        </div>

        <!-- NOTAS CASTLE (LORE) -->
        <div class="col-md-4 mb-4">
          <div class="castle-note mb-4">
            <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">${t('categorias.fact1_titulo')}</div>
            <p style="margin: 0; line-height: 1.3;">${t('categorias.fact1_texto')}</p>
          </div>
          
          <div class="castle-note blue">
            <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">${t('categorias.fact2_titulo')}</div>
            <p style="margin: 0; line-height: 1.3;">${t('categorias.fact2_texto')}</p>
          </div>
        </div>
      </div>

      <!-- TABLA DE EQUIVALENCIAS -->
      <h3 class="cain-header-raw fs-4 mt-4">${t('categorias.escala_titulo')}</h3>
      <div class="expediente-box mb-5 overflow-auto">
        <table class="table text-white mb-0 align-middle text-center" style="font-family:'Space Mono', monospace; font-size:0.85rem; border-color:#444;">
          <thead style="background: rgba(236, 64, 122, 0.15); color: #ec407a; border-bottom: 2px solid #ec407a;">
            <tr>
              <th class="text-start" style="width: 15%;">${t('categorias.th_parametro')}</th>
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
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">${t('categorias.r1_h')}</td>
              <td>${t('categorias.r1_0')}</td>
              <td>${t('categorias.r1_1')}</td>
              <td>${t('categorias.r1_2')}</td>
              <td>${t('categorias.r1_3')}</td>
              <td>${t('categorias.r1_4')}</td>
              <td>${t('categorias.r1_5')}</td>
              <td>${t('categorias.r1_6')}</td>
              <td>${t('categorias.r1_7')}</td>
            </tr>
            <tr style="border-bottom: 1px solid #333;">
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">${t('categorias.r2_h')}</td>
              <td>${t('categorias.r2_0')}</td>
              <td>${t('categorias.r2_1')}</td>
              <td>${t('categorias.r2_2')}</td>
              <td>${t('categorias.r2_3')}</td>
              <td>${t('categorias.r2_4')}</td>
              <td>${t('categorias.r2_5')}</td>
              <td>${t('categorias.r2_6')}</td>
              <td>${t('categorias.r2_7')}</td>
            </tr>
            <tr style="border-bottom: 1px solid #333;">
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">${t('categorias.r3_h')}</td>
              <td>${t('categorias.r3_0')}</td>
              <td>${t('categorias.r3_1')}</td>
              <td>${t('categorias.r3_2')}</td>
              <td>${t('categorias.r3_3')}</td>
              <td>${t('categorias.r3_4')}</td>
              <td>${t('categorias.r3_5')}</td>
              <td>${t('categorias.r3_6')}</td>
              <td>${t('categorias.r3_7')}</td>
            </tr>
            <tr>
              <td class="text-start fw-bold text-light" style="background: rgba(255,255,255,0.02);">${t('categorias.r4_h')}</td>
              <td>${t('categorias.r4_0')}</td>
              <td>${t('categorias.r4_1')}</td>
              <td>${t('categorias.r4_2')}</td>
              <td>${t('categorias.r4_3')}</td>
              <td>${t('categorias.r4_4')}</td>
              <td>${t('categorias.r4_5')}</td>
              <td>${t('categorias.r4_6')}</td>
              <td>${t('categorias.r4_7')}</td>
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