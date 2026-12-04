// src/views/expansion.js
import { navegar } from '../main.js';
import { state, setPersonajeActivo } from '../store.js';
import { mostrarAlerta } from '../utils/alerts.js';
import { t } from '../utils/i18n.js'; 
import { expansionKits } from '../utils/cainData.js'; 

export function renderExpansion() {
  const container = document.createElement('div');
  container.className = 'xp-expansion-app';

  const pjActivo = state.personajeData;
  const nombrePersonaje = pjActivo?.basic?.nombre || t('expansion.ninguno');
  const scripActual = pjActivo?.equipo?.scrip !== undefined ? parseInt(pjActivo.equipo.scrip) : 0;
  const kpActual = pjActivo?.equipo?.kitPoints !== undefined ? parseInt(pjActivo.equipo.kitPoints) : 0;

  const style = document.createElement('style');
  style.innerHTML = `
    .xp-expansion-app {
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
      background-color: #fff;
      border: 1px solid #7a9ea9;
      padding: 10px;
      margin-bottom: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .xp-module-card {
      background: #fff;
      border: 2px inset #dcd9c6;
      padding: 12px;
      display: flex;
      flex-direction: column;
      height: 100%;
      position: relative;
    }
    .xp-module-card.red-market {
      border-color: #c41e06;
      background: #fff5f5;
    }
    .xp-module-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 5px;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 5px;
      margin-bottom: 8px;
    }
    .cost-badge {
      font-weight: bold;
      background: #eee;
      border: 1px solid #ccc;
      padding: 2px 8px;
      font-size: 11px;
      white-space: nowrap;
    }
    .red-market .cost-badge { background: #c41e06; color: #fff; border-color: #8a1504; }
    .mod-badge {
      font-size: 9px;
      color: #c41e06;
      border: 1px solid #c41e06;
      padding: 1px 4px;
      border-radius: 2px;
      font-weight: bold;
      background: #fff;
      white-space: nowrap;
    }
    .xp-btn {
      background: linear-gradient(to bottom, #f2f2f2, #ebebeb);
      border: 1px solid #707070;
      border-radius: 3px;
      padding: 4px 12px;
      font-family: Tahoma;
      font-size: 11px;
      cursor: pointer;
      color: #000;
      font-weight: bold;
    }
    .xp-btn:hover { background: #e5f1fb; border-color: #0078d7; }
    .xp-btn:disabled { color: #888; cursor: not-allowed; }
  `;
  container.appendChild(style);

  let html = `
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 20px; color: #000; font-weight: bold;">${t('expansion.titulo') || 'GESTOR DE KITS'}</h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">SYS.KITS.MGR</span>
    </div>

    <div class="xp-sys-notice">
      <div>
        <span style="font-size: 11px; color: #666;">${t('expansion.agente_activo') || 'Agente:'}</span>
        <strong style="font-size: 13px; color: #0055e5; margin-left: 5px;">${nombrePersonaje}</strong>
      </div>
      <div style="display: flex; gap: 20px; font-size: 12px; font-weight: bold;">
        <div>
          <span style="color: #666;">SCRIP:</span> 
          <span id="display-scrip" style="color: #008000; margin-left: 5px;">${scripActual}</span>
        </div>
        <div>
          <span style="color: #666;">KP:</span> 
          <span style="color: #0055e5; margin-left: 5px;">${kpActual}</span>
        </div>
      </div>
    </div>
    
    <div class="row g-3">
  `;

  for (const key in expansionKits) {
    const kit = expansionKits[key];
    const isRedMarket = key.startsWith("NA_");
    const cardClass = isRedMarket ? "xp-module-card red-market" : "xp-module-card";
    const titleColor = isRedMarket ? "#c41e06" : "#0055e5";
    
    const tagsHtml = kit.tags && kit.tags.length > 0 
      ? `<div style="font-style: italic; color: #666; font-size: 9px; margin-bottom: 5px;">[${kit.tags.join(', ')}]</div>` 
      : '<div style="margin-bottom: 5px;"></div>';
      
    const codeHtml = kit.codigo !== "N/A" ? `<span style="color:#888; font-size:10px;">${kit.codigo}</span> ` : "";
    const isDisabled = !pjActivo ? "disabled" : ""; 
    const modBadgeHtml = kit.modOrigen ? `<span class="mod-badge">${kit.modOrigen}</span>` : '';

    html += `
      <div class="col-md-6">
        <div class="${cardClass}">
          <div class="xp-module-header">
            <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 5px;">
              <h4 style="font-size: 13px; font-weight: bold; color: ${titleColor}; margin:0;">
                ${codeHtml}${kit.titulo}
              </h4>
              ${modBadgeHtml}
            </div>
            <div class="cost-badge" title="Costo en SCRIP">
              ${kit.costo} SCRIP
            </div>
          </div>
          ${tagsHtml}
          <p style="font-size: 11px; color: #333; line-height: 1.4; margin-bottom: 10px; flex-grow: 1;">
            ${kit.descripcion}
          </p>
          <button class="xp-btn btn-comprar mt-auto w-100" data-id="${key}" ${isDisabled}>
            ${t('expansion.btn_adquirir') || 'Adquirir Kit'}
          </button>
        </div>
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML += html;

  const botonesComprar = container.querySelectorAll('.btn-comprar');
  botonesComprar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (!state.personajeData) {
        mostrarAlerta(t('expansion.alerta_error_titulo'), t('expansion.alerta_error_pj'), "error");
        return;
      }
      const itemId = e.currentTarget.getAttribute('data-id');
      const item = expansionKits[itemId]; 
      if (!item) return;
      
      let currentScrip = parseInt(state.personajeData.equipo.scrip) || 0;
      if (currentScrip < item.costo) {
        mostrarAlerta(t('expansion.alerta_fondos_titulo'), `${t('expansion.alerta_fondos_msg1')}${item.costo}${t('expansion.alerta_fondos_msg2')}${currentScrip}.`, "error");
        return;
      }

      state.personajeData.equipo.scrip = currentScrip - item.costo;
      let inventarioActual = state.personajeData.equipo.inventario || "";
      const prefijo = item.codigo !== "N/A" ? `[${item.codigo}] ` : "";
      const nuevoItem = `- ${prefijo}${item.titulo}`;
      
      state.personajeData.equipo.inventario = inventarioActual.trim() === "" ? nuevoItem : inventarioActual + "\n" + nuevoItem;

      if (window.pywebview) {
        window.pywebview.api.guardar_personaje(state.personajeData).then(respuesta => {
          if (respuesta.status === 'success') {
            setPersonajeActivo(state.personajeActivoId, state.personajeData);
            container.querySelector('#display-scrip').textContent = state.personajeData.equipo.scrip;
            mostrarAlerta(t('expansion.alerta_compra_titulo'), `${item.titulo}${t('expansion.alerta_compra_msg1')}${item.costo} SCRIP.`);
          } else {
            mostrarAlerta(t('expansion.alerta_error_sync'), t('expansion.alerta_error_db'), "error");
          }
        });
      } else {
        setPersonajeActivo(state.personajeActivoId, state.personajeData);
        container.querySelector('#display-scrip').textContent = state.personajeData.equipo.scrip;
        mostrarAlerta(t('expansion.alerta_compra_web'), `${item.titulo}${t('expansion.alerta_compra_web_msg')}`);
      }
    });
  });

  return container;
}