// src/views/tienda.js
import { navegar } from '../main.js';
import { state, setPersonajeActivo } from '../store.js';
import { tiendaItems } from '../utils/tiendaData.js';
import { mostrarAlerta } from '../utils/alerts.js';
import { t } from '../utils/i18n.js';

export function renderTienda() {
  const container = document.createElement('div');
  container.className = 'xp-tienda-app';

  const style = document.createElement('style');
  style.innerHTML = `
    .xp-tienda-app {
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
      margin-bottom: 25px;
      background: #f5f4ea;
    }
    .xp-legend {
      font-weight: bold;
      font-size: 13px;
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
    .xp-item-card {
      background: #fff;
      border: 2px inset #dcd9c6;
      padding: 10px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .xp-item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 5px;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 5px;
      margin-bottom: 5px;
    }
    .cost-badge {
      font-weight: bold;
      background: #eee;
      border: 1px solid #ccc;
      padding: 2px 6px;
      font-size: 10px;
      white-space: nowrap;
    }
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
    .xp-btn:hover:not(:disabled) { background: #e5f1fb; border-color: #0078d7; }
    .xp-btn:disabled { color: #888; cursor: not-allowed; opacity: 0.7; }
  `;
  container.appendChild(style);

  const d = state.personajeData;
  const currentScrip = d ? (parseInt(d.equipo?.scrip) || 0) : 0;
  const currentKP = d ? (parseInt(d.equipo?.kitPoints) || 0) : 0;
  const nombrePersonaje = d ? (d.basic?.nombre || t('tienda.desconocido') || 'Desconocido') : (t('expansion.ninguno') || '[ NINGUNO ]');
  const btnDisabled = !d ? "disabled" : "";

  let html = `
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 20px; color: #000; font-weight: bold;">${t('tienda.titulo') || 'RED DE SUMINISTROS'}</h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">SYS.MARKET.NET</span>
    </div>

    <div class="xp-sys-notice">
      <div>
        <span style="font-size: 11px; color: #666;">${t('tienda.agente_activo') || 'Agente:'}</span>
        <strong style="font-size: 13px; color: #0055e5; margin-left: 5px;">${nombrePersonaje}</strong>
      </div>
      <div style="display: flex; gap: 20px; font-size: 12px; font-weight: bold;">
        <div>
          <span style="color: #666;">SCRIP:</span> 
          <span id="display-scrip" style="color: #008000; margin-left: 5px;">${currentScrip}</span>
        </div>
        <div>
          <span style="color: #666;">KP:</span> 
          <span id="display-kp" style="color: #0055e5; margin-left: 5px;">${currentKP}</span>
        </div>
      </div>
    </div>
  `;

  for (const seccionKey in tiendaItems) {
    const seccion = tiendaItems[seccionKey];
    
    html += `
      <fieldset class="xp-fieldset">
        <legend class="xp-legend" style="color: ${seccion.color}; border-bottom: 2px solid ${seccion.color};">${seccion.nombre}</legend>
        <p style="font-size: 11px; color: #666; margin-bottom: 15px; font-style: italic;">${seccion.descripcion}</p>
        <div class="row g-3">
    `;

    for (const itemKey in seccion.items) {
      const item = seccion.items[itemKey];
      const tagsHtml = item.tags && item.tags.length > 0 
        ? `<div style="font-style: italic; color: #888; font-size: 9px; margin-bottom: 5px;">[${item.tags.join(', ')}]</div>` 
        : '<div style="margin-bottom: 5px;"></div>';
      
      const modBadgeHtml = item.modOrigen ? `<span class="mod-badge">${item.modOrigen}</span>` : '';

      html += `
        <div class="col-md-4 col-sm-6">
          <div class="xp-item-card" style="border-top: 3px solid ${seccion.color};">
            <div class="xp-item-header">
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 5px;">
                <strong style="font-size: 12px; color: #333; margin:0;">${item.titulo}</strong>
                ${modBadgeHtml}
              </div>
              <div class="cost-badge" title="Costo en SCRIP">${item.costo} SCRIP</div>
            </div>
            ${tagsHtml}
            <p style="font-size: 11px; color: #444; line-height: 1.3; margin-bottom: 10px; flex-grow: 1;">
              ${item.desc || item.descripcion}
            </p>
            <button class="xp-btn btn-comprar w-100 mt-auto" data-seccion="${seccionKey}" data-id="${itemKey}" ${btnDisabled}>
              ${t('tienda.btn_adquirir') || 'Comprar'}
            </button>
          </div>
        </div>
      `;
    }
    html += `</div></fieldset>`; 
  }

  container.innerHTML += html;

  const botonesComprar = container.querySelectorAll('.btn-comprar');
  botonesComprar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (!state.personajeData) return;

      const seccionId = e.target.getAttribute('data-seccion');
      const itemId = e.target.getAttribute('data-id');
      const item = tiendaItems[seccionId].items[itemId];
      let fondosActuales = parseInt(state.personajeData.equipo.scrip) || 0;

      if (fondosActuales < item.costo) {
        mostrarAlerta(t('tienda.alerta_fondos_titulo'), `${t('tienda.alerta_fondos_msg1')}${item.costo}${t('tienda.alerta_fondos_msg2')}${fondosActuales}.`, "error");
        return;
      }

      fondosActuales -= item.costo;
      state.personajeData.equipo.scrip = fondosActuales;
      container.querySelector('#display-scrip').textContent = fondosActuales;
      
      let inventarioActual = state.personajeData.equipo.inventario || "";
      const tagsString = item.tags.length > 0 ? ` [${item.tags.join(', ')}]` : '';
      const nuevoItem = `- ${item.titulo}${tagsString}`;
      
      state.personajeData.equipo.inventario = inventarioActual.trim() === "" ? nuevoItem : inventarioActual + "\n" + nuevoItem;
      setPersonajeActivo(state.personajeActivoId, state.personajeData);

      if (window.pywebview) {
        window.pywebview.api.guardar_personaje(state.personajeData).then(respuesta => {
          if (respuesta.status === 'success') {
            mostrarAlerta(t('tienda.alerta_compra_titulo'), `[${item.titulo}] ${t('tienda.alerta_compra_msg1') || 'añadido por'} ${item.costo} SCRIP.`);
          } else {
            mostrarAlerta(t('tienda.alerta_error_titulo'), t('tienda.alerta_error_msg'), "error");
          }
        });
      } else {
        mostrarAlerta(t('tienda.alerta_compra_web'), `[${item.titulo}] ${t('tienda.alerta_compra_web_msg') || 'añadido al inventario temporal.'}`);
      }
    });
  });

  return container;
}