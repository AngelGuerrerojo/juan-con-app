// src/views/expansion.js
import { navegar } from '../main.js';
import { state, setPersonajeActivo } from '../store.js';
import { mostrarAlerta } from '../utils/alerts.js';
import imgExpansion from '../assets/expansion.jpeg';
import { expansionKits, queenbeeKits } from '../utils/cainData.js';
import { t } from '../utils/i18n.js'; // <-- Importación del traductor

export function renderExpansion() {
  const container = document.createElement('div');
  container.className = 'expansion-view px-3 pb-5';

  // Obtener datos del personaje activo (si existe)
  const pjActivo = state.personajeData;
  const nombrePersonaje = pjActivo?.basic?.nombre || t('expansion.ninguno');
  const scripActual = pjActivo?.equipo?.scrip !== undefined ? parseInt(pjActivo.equipo.scrip) : 0;
  const kpActual = pjActivo?.equipo?.kitPoints !== undefined ? parseInt(pjActivo.equipo.kitPoints) : 0;

  // CSS de la vista
  const style = document.createElement('style');
  style.innerHTML = `
  
    .expansion-view { 
      background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)), url('${imgExpansion}');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      min-height: 100vh;
      color: #fff;
    }
    .expansion-card {
      background: rgba(20, 20, 25, 0.8);
      border: 1px solid #333;
      border-left: 5px solid #fff;
      border-radius: 2px;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .expansion-card:hover {
      transform: translateY(-3px);
      box-shadow: 4px 4px 0px rgba(255, 255, 255, 0.1);
      border-left-color: #ec407a;
    }
    .expansion-card.red-market {
      border-left-color: #ff1744;
      background: rgba(35, 15, 15, 0.8);
    }
    .expansion-card.red-market:hover {
      box-shadow: 4px 4px 0px rgba(255, 23, 68, 0.2);
    }
    .queenbee-section {
      margin-top: 3rem;
      padding-top: 1.25rem;
      border-top: 4px solid #ffd54f;
    }
    .queenbee-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 3rem;
      letter-spacing: 2px;
      color: #ffd54f;
      margin: 0 0 1rem;
      line-height: 0.95;
      text-transform: uppercase;
    }
    .expansion-card.queenbee-exclusive {
      border: 1px solid rgba(255, 213, 79, 0.7);
      border-left: 5px solid #ffd54f;
      background: rgba(45, 35, 8, 0.86);
    }
    .expansion-card.queenbee-exclusive:hover {
      border-left-color: #ffeb3b;
      box-shadow: 4px 4px 0px rgba(255, 213, 79, 0.2);
    }
    .cost-badge {
      background: #fff;
      color: #000;
      font-family: 'Anton', sans-serif;
      font-size: 1.3rem;
      width: 35px;
      height: 35px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
    }
    .red-market .cost-badge {
      background: #ff1744;
      color: #fff;
    }
    .queenbee-exclusive .cost-badge {
      background: #ffd54f;
      color: #111;
    }
    .watermark {
      position: absolute;
      right: -10px;
      bottom: -15px;
      font-family: 'Anton', sans-serif;
      font-size: 4rem;
      color: rgba(255,255,255,0.03);
      z-index: 0;
      pointer-events: none;
    }
    .queenbee-exclusive .watermark {
      color: rgba(255, 213, 79, 0.07);
    }
    .btn-comprar:hover {
      background: #fff !important;
      color: #000 !important;
    }
    .red-market .btn-comprar:hover {
      background: #ff1744 !important;
      color: #fff !important;
    }
    .queenbee-exclusive .btn-comprar:hover {
      background: #ffd54f !important;
      color: #111 !important;
    }
  `;
  container.appendChild(style);

  const renderKitCards = (kits, variant = "default") => {
    return Object.entries(kits).map(([key, kit]) => {
      const isQueenbee = variant === "queenbee";
      const isRedMarket = !isQueenbee && key.startsWith("NA_");
      const cardClass = isQueenbee
        ? "expansion-card queenbee-exclusive"
        : isRedMarket
          ? "expansion-card red-market"
          : "expansion-card";
      const titleColor = isQueenbee ? "#ffd54f" : isRedMarket ? "#ff1744" : "#fff";
      const mutedColor = isQueenbee ? "rgba(255, 224, 130, 0.82)" : "#888";
      const watermarkText = isQueenbee ? "QUEENBEE" : isRedMarket ? "LEBA" : "CASTLE";
      const tagsHtml = kit.tags && kit.tags.length > 0
        ? `<div style="font-style: italic; color: ${mutedColor}; font-family: 'Space Mono', monospace; font-size: 0.75rem; margin-bottom: 8px;">${kit.tags.join(', ')}</div>`
        : '<div style="margin-bottom: 8px;"></div>';
      const codeHtml = kit.codigo !== "N/A" ? `<span style="color:${mutedColor};">${kit.codigo},</span> ` : "";
      const isDisabled = !pjActivo ? "disabled" : "";

      return `
        <div class="col-md-6">
          <div class="${cardClass} p-3 h-100">
            <div class="watermark">${watermarkText}</div>
            <div class="position-relative z-1 d-flex flex-column h-100">
              <div class="d-flex justify-content-between align-items-start mb-1">
                <h4 style="font-family: 'Bebas Neue', sans-serif; font-size: 1.6rem; letter-spacing: 1px; color: ${titleColor}; margin:0;">
                  ${codeHtml}${kit.titulo}
                </h4>
                <div class="cost-badge shadow-sm" title="Costo en SCRIP">
                  ${kit.costo}
                </div>
              </div>
              ${tagsHtml}
              <p style="font-family: 'Space Mono', monospace; font-size: 0.85rem; color: #ccc; line-height: 1.5; margin-bottom: 15px; flex-grow: 1;">
                ${kit.descripcion}
              </p>
              <button class="btn btn-sm btn-comprar w-100 fw-bold mt-auto" data-id="${key}" ${isDisabled} style="background: transparent; color: ${titleColor}; border: 1px solid ${titleColor}; font-family: 'Space Mono', monospace;">
                ${t('expansion.btn_adquirir')}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  let html = `
    <div class="container mt-4" style="max-width: 1100px;">
      <button id="btn-volver" class="btn btn-sm mb-4 text-white" style="font-family: 'Space Mono', monospace; border: 1px solid #555;">${t('expansion.btn_volver')}</button>
      
      <!-- HEADER ESTILO MANUAL -->
      <div class="d-flex justify-content-between align-items-end mb-3" style="border-bottom: 4px solid #fff; padding-bottom: 10px;">
        <h1 style="font-family: 'Bebas Neue', sans-serif; font-size: 5rem; letter-spacing: 3px; margin: 0; line-height: 0.9;">${t('expansion.titulo')}</h1>
        <div style="font-family: 'Space Mono', monospace; font-size: 0.8rem; text-align: right; max-width: 350px; color: #aaa;">
          ${t('expansion.desc')}
        </div>
      </div>

      <!-- HUD DEL PERSONAJE ACTIVO -->
      <div class="character-hud d-flex justify-content-between align-items-center mb-4 p-3" style="background: rgba(0,0,0,0.6); border: 1px solid #555; border-left: 4px solid #ec407a;">
        <div>
          <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('expansion.agente_activo')}</span>
          <strong style="font-family: 'Anton'; font-size: 1.3rem; color: #fff; margin-left: 10px; letter-spacing: 1px;">${nombrePersonaje}</strong>
        </div>
        <div class="d-flex gap-4">
          <div>
            <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('expansion.scrip')}</span> 
            <strong id="display-scrip" style="color: #00e676; font-size: 1.4rem; margin-left: 5px;">${scripActual}</strong>
          </div>
          <div>
            <span style="font-family: 'Space Mono'; color: #aaa; font-size: 0.85rem;">${t('expansion.kp')}</span> 
            <strong style="color: #4fc3f7; font-size: 1.4rem; margin-left: 5px;">${kpActual}</strong>
          </div>
        </div>
      </div>
      
      <div class="row g-4 position-relative z-1">
  `;

  // Renderizado dinámico de los Kits
  for (const key in expansionKits) {
    const kit = expansionKits[key];
    const isRedMarket = key.startsWith("NA_");
    const cardClass = isRedMarket ? "expansion-card red-market" : "expansion-card";
    const titleColor = isRedMarket ? "#ff1744" : "#fff";
    const watermarkText = isRedMarket ? "LEBA" : "CASTLE";
    
    const tagsHtml = kit.tags && kit.tags.length > 0 
      ? `<div style="font-style: italic; color: #888; font-family: 'Space Mono', monospace; font-size: 0.75rem; margin-bottom: 8px;">${kit.tags.join(', ')}</div>` 
      : '<div style="margin-bottom: 8px;"></div>';
      
    const codeHtml = kit.codigo !== "N/A" ? `<span style="color:#888;">${kit.codigo},</span> ` : "";
    const isDisabled = !pjActivo ? "disabled" : ""; 

    html += `
      <div class="col-md-6">
        <div class="${cardClass} p-3 h-100">
          <div class="watermark">${watermarkText}</div>
          <div class="position-relative z-1 d-flex flex-column h-100">
            <div class="d-flex justify-content-between align-items-start mb-1">
              <h4 style="font-family: 'Bebas Neue', sans-serif; font-size: 1.6rem; letter-spacing: 1px; color: ${titleColor}; margin:0;">
                ${codeHtml}${kit.titulo}
              </h4>
              <div class="cost-badge shadow-sm" title="Costo en SCRIP">
                ${kit.costo}
              </div>
            </div>
            ${tagsHtml}
            <p style="font-family: 'Space Mono', monospace; font-size: 0.85rem; color: #ccc; line-height: 1.5; margin-bottom: 15px; flex-grow: 1;">
              ${kit.descripcion}
            </p>
            <button class="btn btn-sm btn-comprar w-100 fw-bold mt-auto" data-id="${key}" ${isDisabled} style="background: transparent; color: ${titleColor}; border: 1px solid ${titleColor}; font-family: 'Space Mono', monospace;">
              ${t('expansion.btn_adquirir')}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  html += `
      </div>
  `;

  if (Object.keys(queenbeeKits).length > 0) {
    html += `
      <section class="queenbee-section position-relative z-1">
        <h2 class="queenbee-title">${t('expansion.queenbee_titulo')}</h2>
        <div class="row g-4">
          ${renderKitCards(queenbeeKits, "queenbee")}
        </div>
      </section>
    `;
  }

  html += `
    </div>
  `;

  container.innerHTML += html;

  // --- EVENTOS ---

  // Botón volver
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  // Lógica de compra e inserción al inventario
  const botonesComprar = container.querySelectorAll('.btn-comprar');
  
  botonesComprar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (!state.personajeData) {
        mostrarAlerta(t('expansion.alerta_error_titulo'), t('expansion.alerta_error_pj'), "error");
        return;
      }

      const itemId = e.currentTarget.getAttribute('data-id');
      const item = expansionKits[itemId] || queenbeeKits[itemId];
      if (!item) {
        mostrarAlerta(t('expansion.alerta_error_titulo'), t('expansion.alerta_error_item'), "error");
        return;
      }
      let currentScrip = parseInt(state.personajeData.equipo.scrip) || 0;

      if (currentScrip < item.costo) {
        mostrarAlerta(
          t('expansion.alerta_fondos_titulo'), 
          `${t('expansion.alerta_fondos_msg1')}${item.costo}${t('expansion.alerta_fondos_msg2')}${currentScrip}.`, 
          "error"
        );
        return;
      }

      // 1. Restar fondos
      state.personajeData.equipo.scrip = currentScrip - item.costo;
      
      // 2. Agregar al inventario de texto (Añade salto de línea si ya hay texto)
      let inventarioActual = state.personajeData.equipo.inventario || "";
      const prefijo = item.codigo !== "N/A" ? `[${item.codigo}] ` : "";
      const nuevoItem = `- ${prefijo}${item.titulo}`;
      
      state.personajeData.equipo.inventario = inventarioActual.trim() === "" 
        ? nuevoItem 
        : inventarioActual + "\n" + nuevoItem;

      // 3. Guardar en Base de Datos vía Python
      if (window.pywebview) {
        window.pywebview.api.guardar_personaje(state.personajeData).then(respuesta => {
          if (respuesta.status === 'success') {
            // Actualizar memoria interna
            setPersonajeActivo(state.personajeActivoId, state.personajeData);
            
            // Actualizar Interfaz (HUD)
            container.querySelector('#display-scrip').textContent = state.personajeData.equipo.scrip;
            
            mostrarAlerta(
              t('expansion.alerta_compra_titulo'), 
              `${item.titulo}${t('expansion.alerta_compra_msg1')}${item.costo} SCRIP.`
            );
          } else {
            mostrarAlerta(t('expansion.alerta_error_sync'), t('expansion.alerta_error_db'), "error");
          }
        });
      } else {
        // Fallback si estás probando en navegador normal
        setPersonajeActivo(state.personajeActivoId, state.personajeData);
        container.querySelector('#display-scrip').textContent = state.personajeData.equipo.scrip;
        mostrarAlerta(
          t('expansion.alerta_compra_web'), 
          `${item.titulo}${t('expansion.alerta_compra_web_msg')}`
        );
      }
    });
  });

  return container;
}