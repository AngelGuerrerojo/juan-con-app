// src/views/categorias.js
import { t } from '../utils/i18n.js';

export function renderCategorias() {
  const container = document.createElement('div');
  container.className = 'xp-categorias-app';

  // --- ESTÉTICA BASE DE DATOS XP ---
  const style = document.createElement('style');
  style.innerHTML = `
    .xp-categorias-app {
      background-color: #ece9d8;
      font-family: Tahoma, 'Segoe UI', sans-serif;
      color: #000;
      height: 100%;
      overflow-y: auto;
      padding: 20px;
    }
    
    .xp-fieldset {
      border: 1px solid #dcd9c6;
      border-radius: 3px;
      padding: 15px;
      margin-bottom: 20px;
      background: #f5f4ea;
    }
    
    .xp-legend {
      color: #0055e5;
      font-weight: bold;
      font-size: 12px;
      padding: 0 5px;
    }

    .xp-sys-notice {
      background-color: #ffffe0;
      border: 1px solid #e6c200;
      padding: 10px;
      font-size: 11px;
      margin-bottom: 15px;
      color: #333;
    }

    .xp-sys-notice.critical {
      background-color: #fff5f5;
      border-color: #c41e06;
      color: #8a1504;
    }

    .xp-table-wrapper {
      border: 2px inset #dcd9c6;
      background: #fff;
      overflow-x: auto;
      margin-top: 10px;
    }

    .xp-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      white-space: nowrap;
    }

    .xp-table th {
      background: linear-gradient(to bottom, #f9f9f9, #e0dfe3);
      border: 1px solid #dcd9c6;
      border-bottom: 2px solid #a3a3a3;
      padding: 6px 10px;
      font-weight: normal;
      text-align: center;
      color: #000;
    }

    .xp-table td {
      border: 1px solid #efefef;
      padding: 6px 10px;
      text-align: center;
      color: #333;
    }

    .xp-table tr:hover { background-color: #e5f1fb; }

    .xp-table td:first-child, .xp-table th:first-child {
      text-align: left;
      background: #f0f0ea;
      font-weight: bold;
      border-right: 2px solid #dcd9c6;
    }
  `;
  container.appendChild(style);

  // --- HTML INTERNO ---
  const contentDiv = document.createElement('div');
  contentDiv.innerHTML = `
    <!-- ENCABEZADO OFICIAL -->
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 20px; color: #000; font-weight: bold;">${t('categorias.titulo') || 'DATABASE // CATEGORÍAS'}</h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">SYS.ARCHIVE.CAT</span>
    </div>
    
    <div class="row g-3">
      <!-- INTRODUCCIÓN -->
      <div class="col-md-8">
        <fieldset class="xp-fieldset h-100 mb-0">
          <legend class="xp-legend">${t('categorias.def_titulo')}</legend>
          <p style="font-size: 12px; margin-bottom: 10px;">${t('categorias.def_p1')}</p>
          <p style="font-size: 12px; margin-bottom: 15px;">${t('categorias.def_p2')}</p>
          
          <div class="xp-sys-notice critical mt-3 mb-0">
            <strong>${t('categorias.directiva_titulo')}</strong> 
            <span>${t('categorias.directiva_texto')}</span>
          </div>
        </fieldset>
      </div>

      <!-- NOTAS DEL SISTEMA (LORE) -->
      <div class="col-md-4">
        <div class="xp-sys-notice">
          <div style="font-weight:bold; border-bottom:1px solid #e6c200; margin-bottom:5px; padding-bottom:2px;">${t('categorias.fact1_titulo')}</div>
          <p style="margin: 0; line-height: 1.4;">${t('categorias.fact1_texto')}</p>
        </div>
        
        <div class="xp-sys-notice" style="background:#f0f8ff; border-color:#87ceeb;">
          <div style="font-weight:bold; border-bottom:1px solid #87ceeb; margin-bottom:5px; padding-bottom:2px; color:#0055e5;">${t('categorias.fact2_titulo')}</div>
          <p style="margin: 0; line-height: 1.4;">${t('categorias.fact2_texto')}</p>
        </div>
      </div>
    </div>

    <!-- TABLA DE EQUIVALENCIAS -->
    <fieldset class="xp-fieldset mt-3">
      <legend class="xp-legend">${t('categorias.escala_titulo')}</legend>
      <div class="xp-table-wrapper">
        <table class="xp-table">
          <thead>
            <tr>
              <th>${t('categorias.th_parametro')}</th>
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
          <tbody>
            <tr>
              <td>${t('categorias.r1_h')}</td>
              <td>${t('categorias.r1_0')}</td>
              <td>${t('categorias.r1_1')}</td>
              <td>${t('categorias.r1_2')}</td>
              <td>${t('categorias.r1_3')}</td>
              <td>${t('categorias.r1_4')}</td>
              <td>${t('categorias.r1_5')}</td>
              <td>${t('categorias.r1_6')}</td>
              <td>${t('categorias.r1_7')}</td>
            </tr>
            <tr>
              <td>${t('categorias.r2_h')}</td>
              <td>${t('categorias.r2_0')}</td>
              <td>${t('categorias.r2_1')}</td>
              <td>${t('categorias.r2_2')}</td>
              <td>${t('categorias.r2_3')}</td>
              <td>${t('categorias.r2_4')}</td>
              <td>${t('categorias.r2_5')}</td>
              <td>${t('categorias.r2_6')}</td>
              <td>${t('categorias.r2_7')}</td>
            </tr>
            <tr>
              <td>${t('categorias.r3_h')}</td>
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
              <td>${t('categorias.r4_h')}</td>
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
    </fieldset>
  `;

  container.appendChild(contentDiv);
  return container;
}