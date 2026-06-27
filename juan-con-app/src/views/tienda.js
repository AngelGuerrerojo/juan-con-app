// src/views/tienda.js
import { navegar } from '../main.js';
import { state, setPersonajeActivo } from '../store.js';
import { catalogoTienda } from '../utils/tiendaData.js';
import { mostrarAlerta } from '../utils/alerts.js';

export function renderTienda() {
  const container = document.createElement('div');
  container.className = 'tienda-view';

  // 1. Verificación de Seguridad: ¿Hay un personaje cargado?
  if (!state.personajeActivoId || !state.personajeData) {
    container.innerHTML = `
      <div class="container text-center mt-5 pt-5">
        <h2 class="text-danger" style="font-family: 'Anton', sans-serif;">ACCESO DENEGADO</h2>
        <p class="text-white-50">Debes seleccionar o crear un personaje en el menú principal para poder comprar en la tienda.</p>
        <button id="btn-volver" class="btn btn-outline-light mt-3">Volver al Menú</button>
      </div>
    `;
    container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));
    return container;
  }

  // Obtenemos los fondos actuales del personaje
  const d = state.personajeData;
  let currentScrip = parseInt(d.equipo.scrip) || 0;
  let currentKP = parseInt(d.equipo.kitPoints) || 0;
  const nombrePersonaje = d.basic.nombre || "Desconocido";

  // 2. Estructura de la Tienda
  container.innerHTML = `
    <button id="btn-volver" class="back-btn" style="margin: 15px;">⬅ Regresar al menú</button>

    <div class="container mt-5 p-4 mb-5" style="max-width: 1200px; background-color: rgba(20, 20, 20, 0.95); border-radius: 10px; border: 2px solid #9c27b0; box-shadow: 0 0 25px rgba(156, 39, 176, 0.4);">
      
      <header class="d-flex justify-content-between align-items-center mb-4 p-3" style="background: rgba(30, 30, 30, 0.9); border-radius: 8px; border: 1px solid #ec407a;">
        <div>
          <h2 style="color: #fff; font-family: 'Anton', sans-serif; margin:0;">RED DE SUMINISTROS CAIN</h2>
          <small class="text-white-50">Operador activo: ${nombrePersonaje}</small>
        </div>
        <div class="text-end" style="font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; color: #f8bbd0;">
          <div>SALDO SCRIP: <span id="display-scrip" class="text-success">${currentScrip}</span></div>
          <div>KIT POINTS: <span id="display-kp" class="text-info">${currentKP}</span></div>
        </div>
      </header>

      <div class="row g-3" id="catalogo-container">
        </div>

    </div>
  `;

  // Lógica de retorno
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  // 3. Renderizar Catálogo y Lógica de Compra
  const catalogoDiv = container.querySelector('#catalogo-container');

  catalogoTienda.forEach(item => {
    const card = document.createElement('div');
    card.className = 'col-md-6 col-lg-4';
    
    // Color según moneda
    const isScrip = item.moneda === 'scrip';
    const badgeColor = isScrip ? 'bg-success' : 'bg-info text-dark';
    const monedaLabel = isScrip ? 'SCRIP' : 'KP';

    card.innerHTML = `
      <div class="card h-100" style="background: rgba(40,40,40,0.8); border: 1px solid #555;">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h5 class="card-title fw-bold" style="color: #ec407a;">${item.nombre}</h5>
            <span class="badge ${badgeColor} fs-6">${item.costo} ${monedaLabel}</span>
          </div>
          <div class="mb-2">
            ${item.etiquetas.map(t => `<span class="badge bg-secondary me-1">${t}</span>`).join('')}
          </div>
          <p class="card-text text-light" style="font-size: 0.9rem;">${item.descripcion}</p>
        </div>
        <div class="card-footer" style="background: transparent; border-top: 1px solid #555;">
          <button class="btn btn-compra w-100 fw-bold" style="background: linear-gradient(90deg, #9c27b0, #ec407a); color: white;">ADQUIRIR</button>
        </div>
      </div>
    `;

    // Evento de Compra
    // Evento de Compra
    card.querySelector('.btn-compra').addEventListener('click', () => {
      // Validar saldo
      if (isScrip) {
        if (currentScrip < item.costo) {
          mostrarAlerta('FONDOS INSUFICIENTES', `Necesitas ${item.costo} SCRIP para adquirir este objeto.`, 'error');
          return;
        }
        currentScrip -= item.costo;
        d.equipo.scrip = currentScrip; 
        container.querySelector('#display-scrip').textContent = currentScrip;
      } else {
        if (currentKP < item.costo) {
          mostrarAlerta('PUNTOS INSUFICIENTES', `Necesitas ${item.costo} KIT POINTS para adquirir este objeto.`, 'error');
          return;
        }
        currentKP -= item.costo;
        d.equipo.kitPoints = currentKP; 
        container.querySelector('#display-kp').textContent = currentKP;
      }

      // Añadir al inventario
      const invActual = d.equipo.inventario || "";
      const separador = invActual.trim() === "" ? "" : "\n";
      d.equipo.inventario = invActual + separador + `- ${item.nombre} [${item.etiquetas.join(', ')}]`;

      setPersonajeActivo(state.personajeActivoId, d);

      // Guardado Automático 
      if (window.pywebview) {
        window.pywebview.api.guardar_personaje(d).then(res => {
          if (res.status === 'success') {
            mostrarAlerta('COMPRA EXITOSA', `¡Has adquirido: ${item.nombre}! Se ha guardado en tu inventario y el saldo ha sido descontado.`);
          } else {
            mostrarAlerta('ERROR DE GUARDADO', 'Compra realizada en memoria, pero falló el guardado en base de datos: ' + res.mensaje, 'error');
          }
        });
      } else {
        mostrarAlerta('MODO WEB', `¡${item.nombre} adquirido! (Compra guardada en RAM, no en base de datos).`);
      }
    });
    catalogoDiv.appendChild(card);
  });

  return container;
}