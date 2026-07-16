// src/utils/alerts.js
import { obtenerIdiomaActual } from './i18n.js';

// Variable global para controlar los tiempos y evitar que se pisen entre sí
let modalClearTimeoutId = null; 

// Función interna para crear la capa oscura de fondo
function createModalOverlay() {
  let overlay = document.getElementById('cain-custom-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'cain-custom-modal';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(2px);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; opacity: 0; pointer-events: none; transition: opacity 0.2s ease;
    `;
    document.body.appendChild(overlay);
  }
  return overlay;
}

// Genera los colores dependiendo de si es un mensaje normal o un error
function getTheme(tipo) {
  const l = obtenerIdiomaActual();
  if (tipo === 'error') {
    return { bg: '#ff3333', prefix: l === 'es' ? 'ADVERTENCIA' : 'WARNING' }; // Rojo intenso para errores/borrar
  }
  return { bg: '#4fc3f7', prefix: l === 'es' ? 'DATO' : 'FACT' };    // Azul claro para info/guardado
}

// 1. ALERTA SIMPLE (Solo botón "Entendido")
export function mostrarAlerta(titulo, mensaje, tipo = 'info') {
  return new Promise((resolve) => {
    const l = obtenerIdiomaActual();
    // Si había un temporizador de borrado pendiente, lo cancelamos
    if (modalClearTimeoutId) clearTimeout(modalClearTimeoutId);

    const overlay = createModalOverlay();
    const theme = getTheme(tipo);
    const rotacion = Math.random() > 0.5 ? '-2deg' : '2deg';
    const txtEntendido = l === 'es' ? '[ ENTENDIDO ]' : '[ UNDERSTOOD ]';

    overlay.innerHTML = `
      <div style="position: relative; background-color: ${theme.bg}; background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px); border: 2px solid #000; box-shadow: 10px 10px 0px rgba(0,0,0,0.9); width: 450px; max-width: 90%; padding: 35px 25px 25px 25px; transform: rotate(${rotacion}) scale(0.9); transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);" id="cain-modal-box">
        
        <!-- CINTA ADHESIVA -->
        <div style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 110px; height: 35px; background: rgba(255, 255, 255, 0.55); box-shadow: 0 2px 4px rgba(0,0,0,0.2); backdrop-filter: blur(3px); z-index: 10;"></div>
        
        <!-- HEADER -->
        <div style="font-family: 'Space Mono', monospace; font-size: 0.85rem; font-weight: 900; color: #111; border-bottom: 2px solid #111; padding-bottom: 5px; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 1px;">
          ${theme.prefix} // ${titulo}
        </div>
        
        <!-- BODY -->
        <div style="font-family: 'Space Mono', monospace; font-size: 1.15rem; font-weight: 900; color: #000; text-transform: uppercase; line-height: 1.4; text-shadow: 1px 1px 0px rgba(255,255,255,0.3);">
          ${mensaje}
        </div>
        
        <!-- FOOTER / BOTÓN -->
        <div style="margin-top: 25px; display: flex; justify-content: flex-end;">
          <button id="cain-modal-ok" style="background: #111; color: ${theme.bg}; border: 2px solid #111; padding: 6px 20px; font-family: 'Space Mono', monospace; font-weight: bold; font-size: 0.9rem; cursor: pointer; text-transform: uppercase; box-shadow: 4px 4px 0px rgba(0,0,0,0.6); transition: 0.1s;">
            ${txtEntendido}
          </button>
        </div>
      </div>
    `;

    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    setTimeout(() => { 
      const box = document.getElementById('cain-modal-box');
      if (box) box.style.transform = `rotate(${rotacion}) scale(1)`; 
    }, 10);

    // Efecto Hover para el botón
    const btnOk = document.getElementById('cain-modal-ok');
    if (btnOk) {
      btnOk.addEventListener('mouseenter', () => { btnOk.style.background = '#fff'; btnOk.style.color = '#000'; });
      btnOk.addEventListener('mouseleave', () => { btnOk.style.background = '#111'; btnOk.style.color = theme.bg; });
      btnOk.addEventListener('mousedown', () => { btnOk.style.transform = 'translate(2px, 2px)'; btnOk.style.boxShadow = '2px 2px 0px rgba(0,0,0,0.6)'; });
      btnOk.addEventListener('mouseup', () => { btnOk.style.transform = 'translate(0px, 0px)'; btnOk.style.boxShadow = '4px 4px 0px rgba(0,0,0,0.6)'; });

      btnOk.addEventListener('click', () => {
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        modalClearTimeoutId = setTimeout(() => overlay.innerHTML = '', 200);
        resolve();
      });
    }
  });
}

// 2. CONFIRMACIÓN (Botones "Confirmar" y "Cancelar")
export function mostrarConfirmacion(titulo, mensaje, tipo = 'info') {
  return new Promise((resolve) => {
    const l = obtenerIdiomaActual();
    // Si había un temporizador de borrado pendiente, lo cancelamos
    if (modalClearTimeoutId) clearTimeout(modalClearTimeoutId);

    const overlay = createModalOverlay();
    const theme = getTheme(tipo);
    const rotacion = Math.random() > 0.5 ? '-2deg' : '2deg';

    const txtCancelar = l === 'es' ? '[ CANCELAR ]' : '[ CANCEL ]';
    const txtProceder = l === 'es' ? '[ PROCEDER ]' : '[ PROCEED ]';

    overlay.innerHTML = `
      <div style="position: relative; background-color: ${theme.bg}; background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px); border: 2px solid #000; box-shadow: 10px 10px 0px rgba(0,0,0,0.9); width: 450px; max-width: 90%; padding: 35px 25px 25px 25px; transform: rotate(${rotacion}) scale(0.9); transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);" id="cain-modal-box">
        
        <!-- CINTA ADHESIVA -->
        <div style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 110px; height: 35px; background: rgba(255, 255, 255, 0.55); box-shadow: 0 2px 4px rgba(0,0,0,0.2); backdrop-filter: blur(3px); z-index: 10;"></div>
        
        <!-- HEADER -->
        <div style="font-family: 'Space Mono', monospace; font-size: 0.85rem; font-weight: 900; color: #111; border-bottom: 2px solid #111; padding-bottom: 5px; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 1px;">
          ${theme.prefix} // ${titulo}
        </div>
        
        <!-- BODY -->
        <div style="font-family: 'Space Mono', monospace; font-size: 1.15rem; font-weight: 900; color: #000; text-transform: uppercase; line-height: 1.4; text-shadow: 1px 1px 0px rgba(255,255,255,0.3);">
          ${mensaje}
        </div>
        
        <!-- FOOTER / BOTONES -->
        <div style="margin-top: 25px; display: flex; justify-content: flex-end; gap: 15px;">
          <button id="cain-modal-cancel" style="background: transparent; color: #111; border: 2px solid #111; padding: 6px 15px; font-family: 'Space Mono', monospace; font-weight: bold; font-size: 0.9rem; cursor: pointer; text-transform: uppercase; transition: 0.1s;">
            ${txtCancelar}
          </button>
          <button id="cain-modal-ok" style="background: #111; color: ${theme.bg}; border: 2px solid #111; padding: 6px 20px; font-family: 'Space Mono', monospace; font-weight: bold; font-size: 0.9rem; cursor: pointer; text-transform: uppercase; box-shadow: 4px 4px 0px rgba(0,0,0,0.6); transition: 0.1s;">
            ${txtProceder}
          </button>
        </div>
      </div>
    `;

    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    setTimeout(() => { 
      const box = document.getElementById('cain-modal-box');
      if (box) box.style.transform = `rotate(${rotacion}) scale(1)`; 
    }, 10);

    // Comportamientos de los botones
    const btnOk = document.getElementById('cain-modal-ok');
    const btnCancel = document.getElementById('cain-modal-cancel');

    if (btnOk && btnCancel) {
      btnOk.addEventListener('mouseenter', () => { btnOk.style.background = '#fff'; btnOk.style.color = '#000'; });
      btnOk.addEventListener('mouseleave', () => { btnOk.style.background = '#111'; btnOk.style.color = theme.bg; });
      btnOk.addEventListener('mousedown', () => { btnOk.style.transform = 'translate(2px, 2px)'; btnOk.style.boxShadow = '2px 2px 0px rgba(0,0,0,0.6)'; });
      btnOk.addEventListener('mouseup', () => { btnOk.style.transform = 'translate(0px, 0px)'; btnOk.style.boxShadow = '4px 4px 0px rgba(0,0,0,0.6)'; });

      btnCancel.addEventListener('mouseenter', () => { btnCancel.style.background = 'rgba(0,0,0,0.1)'; });
      btnCancel.addEventListener('mouseleave', () => { btnCancel.style.background = 'transparent'; });

      btnOk.addEventListener('click', () => {
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        modalClearTimeoutId = setTimeout(() => overlay.innerHTML = '', 200);
        resolve(true); 
      });

      btnCancel.addEventListener('click', () => {
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        modalClearTimeoutId = setTimeout(() => overlay.innerHTML = '', 200);
        resolve(false); 
      });
    }
  });
}