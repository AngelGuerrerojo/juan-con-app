// src/views/tienda.js
import { navegar } from '../main.js';
import { state, setPersonajeActivo } from '../store.js';
import { tiendaItems } from '../utils/tiendaData.js';
import { mostrarAlerta } from '../utils/alerts.js';
import { t } from '../utils/i18n.js'; // <-- Importación del traductor

export function renderTienda() {
  const container = document.createElement('div');
  container.className = 'tienda-view px-3 pb-5';

  // 1. Verificación de Seguridad: ¿Hay un personaje cargado?
  if (!state.personajeActivoId || !state.personajeData) {
    container.innerHTML = `
      <div class="container text-center mt-5 pt-5">
        <h2 class="text-danger" style="font-family: 'Anton', sans-serif; font-size: 4rem;">${t('tienda.acceso_denegado')}</h2>
        <p class="text-white-50" style="font-family: 'Space Mono', monospace;">${t('tienda.acceso_msg')}</p>
        <button id="btn-volver" class="btn btn-outline-light mt-3" style="font-family: 'Space Mono', monospace;">${t('tienda.btn_volver')}</button>
      </div>
    `;
    container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));
    return container;
  }

  // Obtenemos los fondos actuales del personaje
  const d = state.personajeData;
  let currentScrip = parseInt(d.equipo?.scrip) || 0;
  let currentKP = parseInt(d.equipo?.kitPoints) || 0;
  const nombrePersonaje = d.basic?.nombre || t('tienda.desconocido');

  // CSS de la Tienda Multiestilo
  const style = document.createElement('style');
  style.innerHTML = `
    .tienda-section-header {
      border-bottom: 2px solid; padding-bottom: 10px; margin-top: 50px; margin-bottom: 25px;
      display: flex; justify-content: space-between; align-items: flex-end;
    }
    .tienda-card {
      background: rgba(20, 20, 25, 0.8); border: 1px solid #333; border-left: 5px solid #fff;
      border-radius: 2px; transition: all 0.2s ease; position: relative; overflow: hidden;
      display: flex; flex-direction: column; height: 100%;
    }
    .tienda-card:hover { transform: translateY(-3px); box-shadow: 4px 4px 0px rgba(255, 255, 255, 0.1); }
    .cost-badge {
      color: #000; font-family: 'Anton', sans-serif; font-size: 1.3rem;
      width: 35px; height: 35px; display: flex; align-items: center; justify-content: center;
      border-radius: 50%; background: #fff;
    }
    .watermark {
      position: absolute; right: -10px; bottom: -15px; font-family: 'Anton', sans-serif;
      font-size: 3.5rem; color: rgba(255,255,255,0.03); z-index: 0; pointer-events: none;
    }
    
    /* ESTILOS DINÁMICOS POR SECCIÓN */
    .comfort-style .tienda-card { border-left-color: #ffeb3b; }
    .comfort-style .cost-badge { background: #ffeb3b; }
    .comfort-style .btn-comprar { color: #ffeb3b; border-color: #ffeb3b; }
    .comfort-style .btn-comprar:hover { background: #ffeb3b !important; color: #000 !important; }

    .aesthetics-style .tienda-card { border-left-color: #e0e0e0; background: rgba(255,255,255,0.02); }
    .aesthetics-style .cost-badge { background: #e0e0e0; }
    .aesthetics-style .btn-comprar { color: #e0e0e0; border-color: #e0e0e0; }
    .aesthetics-style .btn-comprar:hover { background: #e0e0e0 !important; color: #000 !important; }
    
    .possessions-style .tienda-card { border-left-color: #4fc3f7; }
    .possessions-style .cost-badge { background: #4fc3f7; }
    .possessions-style .btn-comprar { color: #4fc3f7; border-color: #4fc3f7; }
    .possessions-style .btn-comprar:hover { background: #4fc3f7 !important; color: #000 !important; }

    .occult-style .tienda-card { border-left-color: #00e676; background: rgba(0, 30, 15, 0.6); }
    .occult-style .cost-badge { background: #00e676; }
    .occult-style .btn-comprar { color: #00e676; border-color: #00e676; }
    .occult-style .btn-comprar:hover { background: #00e676 !important; color: #000 !important; }

    .merchants-style .tienda-card { border-left-color: #ff1744; background: rgba(20, 0, 0, 0.8); }
    .merchants-style .cost-badge { background: #ff1744; color: #fff; }
    .merchants-style .btn-comprar { color: #ff1744; border-color: #ff1744; }
    .merchants-style .btn-comprar:hover { background: #ff1744 !important; color: #fff !important; }

    .mnemosyne-style .tienda-card { border-left-color: #5c7c99; background: rgba(15, 25, 40, 0.8); }
    .mnemosyne-style .cost-badge { background: #5c7c99; color: #fff; }
    .mnemosyne-style .btn-comprar { color: #5c7c99; border-color: #5c7c99; }
    .mnemosyne-style .btn-comprar:hover { background: #5c7c99 !important; color: #fff !important; }

    .blackmarket-style .tienda-card { border-left-color: #b71c1c; background: rgba(25, 0, 0, 0.9); border-style: dashed; }
    .blackmarket-style .cost-badge { background: #b71c1c; color: #fff; }
    .blackmarket-style .btn-comprar { color: #b71c1c; border-color: #b71c1c; }
    .blackmarket-style .btn-comprar:hover { background: #b71c1c !important; color: #fff !important; }

    .patience1-style .tienda-card { border-left-color: #00ff66; background: rgba(0, 20, 5, 0.8); }
    .patience1-style .cost-badge { background: #00ff66; color: #000; }
    .patience1-style .btn-comprar { color: #00ff66; border-color: #00ff66; }
    .patience1-style .btn-comprar:hover { background: #00ff66 !important; color: #000 !important; }

    .patience2-style .tienda-card { border-left-color: #ffea00; background: rgba(25, 25, 0, 0.8); }
    .patience2-style .cost-badge { background: #ffea00; color: #000; }
    .patience2-style .btn-comprar { color: #ffea00; border-color: #ffea00; }
    .patience2-style .btn-comprar:hover { background: #ffea00 !important; color: #000 !important; }

    .patience3-style .tienda-card { border-left-color: #ff3d00; background: rgba(25, 10, 0, 0.8); }
    .patience3-style .cost-badge { background: #ff3d00; color: #fff; }
    .patience3-style .btn-comprar { color: #ff3d00; border-color: #ff3d00; }
    .patience3-style .btn-comprar:hover { background: #ff3d00 !important; color: #fff !important; }

    .auction-style .tienda-card { border-left-color: #d500f9; background: rgba(20, 0, 30, 0.8); border-style: dotted; }
    .auction-style .cost-badge { background: #d500f9; color: #fff; }
    .auction-style .btn-comprar { color: #d500f9; border-color: #d500f9; }
    .auction-style .btn-comprar:hover { background: #d500f9 !important; color: #fff !important; }
  `;
  container.appendChild(style);

  let html = `
    <div class="container mt-4" style="max-width: 1100px;">
      <button id="btn-volver" class="btn btn-sm mb-4 text-white" style="font-family: 'Space Mono', monospace; border: 1px solid #555;">${t('tienda.btn_volver')}</button>
      
      <div class="d-flex justify-content-between align-items-end mb-3" style="border-bottom: 4px solid #ec407a; padding-bottom: 10px;">
        <h1 style="font-family: 'Bebas Neue', sans-serif; font-size: 5rem; letter-spacing: 3px; margin: 0; line-height: 0.9; color: #ec407a;">${t('tienda.titulo')}</h1>
        <div style="font-family: 'Space Mono', monospace; font-size: 0.8rem; text-align: right; max-width: 350px; color: #aaa;">
          ${t('tienda.subtitulo')}
        </div>
      </div>

      <div class="character-hud d-flex justify-content-between align-items-center mb-5 p-3" style="background: rgba(0,0,0,0.6); border: 1px solid #555; border-left: 4px solid #ec407a;">
        <div>
          <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('tienda.agente_activo')}</span>
          <strong style="font-family: 'Anton'; font-size: 1.3rem; color: #fff; margin-left: 10px; letter-spacing: 1px;">${nombrePersonaje}</strong>
        </div>
        <div class="d-flex gap-4">
          <div>
            <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('tienda.scrip')}</span> 
            <strong id="display-scrip" style="color: #00e676; font-size: 1.4rem; margin-left: 5px;">${currentScrip}</strong>
          </div>
          <div>
            <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('tienda.kp')}</span> 
            <strong id="display-kp" style="color: #4fc3f7; font-size: 1.4rem; margin-left: 5px;">${currentKP}</strong>
          </div>
        </div>
      </div>
  `;

  // Iterar sobre cada Sección de la Tienda
  for (const seccionKey in tiendaItems) {
    const seccion = tiendaItems[seccionKey];
    const sectionClass = `${seccion.estilo}-style`; 
    
    html += `
      <div class="tienda-section-header" style="border-color: ${seccion.color};">
        <h2 style="font-family: 'Bebas Neue', sans-serif; font-size: 2.5rem; letter-spacing: 2px; color: ${seccion.color}; margin: 0;">${seccion.nombre}</h2>
        <span style="font-family: 'Space Mono', monospace; font-size: 0.8rem; color: #888; max-width: 50%; text-align: right;">${seccion.descripcion}</span>
      </div>
      <div class="row g-4 position-relative z-1 ${sectionClass}">
    `;

    // Iterar sobre los Items dentro de la sección
    for (const itemKey in seccion.items) {
      const item = seccion.items[itemKey];
      const tagsHtml = item.tags && item.tags.length > 0 
        ? `<div style="font-style: italic; color: #888; font-family: 'Space Mono', monospace; font-size: 0.75rem; margin-bottom: 8px;">${item.tags.join(', ')}</div>` 
        : '<div style="margin-bottom: 8px;"></div>';
      
      html += `
        <div class="col-md-4 col-sm-6">
          <div class="tienda-card p-3">
            <div class="watermark">${seccion.marca}</div>
            <div class="position-relative z-1 d-flex flex-column h-100">
              <div class="d-flex justify-content-between align-items-start mb-1">
                <h4 style="font-family: 'Anton', sans-serif; font-size: 1.2rem; letter-spacing: 1px; color: #fff; margin:0;">
                  ${item.titulo}
                </h4>
                <div class="cost-badge shadow-sm" title="Costo en SCRIP">
                  ${item.costo}
                </div>
              </div>
              ${tagsHtml}
              <p style="font-family: 'Space Mono', monospace; font-size: 0.8rem; color: #ccc; line-height: 1.4; margin-bottom: 15px; flex-grow: 1;">
                ${item.desc}
              </p>
              <button class="btn btn-sm btn-comprar w-100 fw-bold mt-auto" data-seccion="${seccionKey}" data-id="${itemKey}" style="background: transparent; font-family: 'Space Mono', monospace;">
                ${t('tienda.btn_adquirir')}
              </button>
            </div>
          </div>
        </div>
      `;
    }
    html += `</div>`; // Cierra el row
  }

  html += `</div>`; // Cierra container principal
  container.innerHTML += html;

  // --- EVENTOS ---
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  // Lógica de compra
  const botonesComprar = container.querySelectorAll('.btn-comprar');
  botonesComprar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const seccionId = e.target.getAttribute('data-seccion');
      const itemId = e.target.getAttribute('data-id');
      const item = tiendaItems[seccionId].items[itemId];

      if (currentScrip < item.costo) {
        mostrarAlerta(
          t('tienda.alerta_fondos_titulo'), 
          `${t('tienda.alerta_fondos_msg1')}${item.costo}${t('tienda.alerta_fondos_msg2')}${currentScrip}.`, 
          "error"
        );
        return;
      }

      // 1. Restar fondos y actualizar UI
      currentScrip -= item.costo;
      d.equipo.scrip = currentScrip;
      container.querySelector('#display-scrip').textContent = currentScrip;
      
      // 2. Agregar al inventario de texto
      let inventarioActual = d.equipo.inventario || "";
      const tagsString = item.tags.length > 0 ? ` [${item.tags.join(', ')}]` : '';
      const nuevoItem = `- ${item.titulo}${tagsString}`;
      
      d.equipo.inventario = inventarioActual.trim() === "" 
        ? nuevoItem 
        : inventarioActual + "\n" + nuevoItem;

      // 3. Guardar en Store y Base de Datos (Python)
      setPersonajeActivo(state.personajeActivoId, d);

      if (window.pywebview) {
        window.pywebview.api.guardar_personaje(d).then(respuesta => {
          if (respuesta.status === 'success') {
            mostrarAlerta(
              t('tienda.alerta_compra_titulo'), 
              `[${item.titulo}${t('tienda.alerta_compra_msg1')}${item.costo} SCRIP.`
            );
          } else {
            mostrarAlerta(t('tienda.alerta_error_titulo'), t('tienda.alerta_error_msg'), "error");
          }
        });
      } else {
        mostrarAlerta(
          t('tienda.alerta_compra_web'), 
          `[${item.titulo}${t('tienda.alerta_compra_web_msg')}`
        );
      }
    });
  });

  return container;
}