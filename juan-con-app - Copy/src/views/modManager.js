// src/views/modManager.js
import { catalogoExpansiones } from '../utils/modLoader.js';
import { t, obtenerIdiomaActual } from '../utils/i18n.js';

export function renderModManager() {
  const container = document.createElement('div');
  container.className = 'xp-mod-manager-app';
  
  const l = obtenerIdiomaActual() || 'es';
  const guardadas = localStorage.getItem('juancon_expansiones');
  const expansionesActivas = guardadas ? JSON.parse(guardadas) : [];

  // --- ESTÉTICA WINDOWS XP (Panel de Seguridad) ---
  const style = document.createElement('style');
  style.innerHTML = `
    .xp-mod-manager-app {
      background-color: #ece9d8;
      padding: 15px;
      font-family: Tahoma, 'Segoe UI', sans-serif;
      height: 100%;
      display: flex;
      flex-direction: column;
      color: #000;
    }
    .xp-sys-notice {
      background-color: #fff;
      border: 1px solid #7a9ea9;
      padding: 10px;
      margin-bottom: 15px;
      font-size: 11px;
      color: #333;
    }
    .xp-mod-list {
      background: #fff;
      border: 2px inset #dcd9c6;
      flex-grow: 1;
      overflow-y: auto;
      padding: 5px;
      margin-bottom: 15px;
    }
    .xp-mod-item {
      display: flex;
      align-items: center;
      padding: 10px;
      border-bottom: 1px dotted #ccc;
    }
    .xp-mod-item:hover {
      background-color: #e5f1fb;
    }
    .xp-mod-icon {
      width: 48px; 
      height: 48px;
      border: 1px solid #999;
      margin-right: 15px;
      background: #eee;
      object-fit: cover;
    }
    .xp-mod-details { flex-grow: 1; }
    .xp-mod-title { font-weight: bold; font-size: 12px; margin-bottom: 2px; color: #0055e5; }
    .xp-mod-author { font-size: 11px; color: #666; margin-bottom: 2px; }
    .xp-mod-link { 
      font-size: 11px; color: #0055e5; text-decoration: underline; cursor: pointer; display: inline-block;
    }
    .xp-mod-action {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: bold;
      border: 1px solid #ccc;
      padding: 5px 10px;
      background: #f0f0ea;
    }
    .xp-mod-checkbox {
      width: 14px; height: 14px; cursor: pointer;
    }
    .xp-btn {
      background: linear-gradient(to bottom, #f2f2f2, #ebebeb);
      border: 1px solid #707070;
      border-radius: 3px;
      padding: 6px 15px;
      font-family: Tahoma;
      font-size: 12px;
      cursor: pointer;
      color: #000;
      font-weight: bold;
    }
    .xp-btn:hover { background: #e5f1fb; border-color: #0078d7; }
  `;
  container.appendChild(style);

  // --- HTML INTERNO ---
  let html = `
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 16px; color: #000; font-weight: bold;">${t('mods.titulo') || 'PERMISOS DE CONTENIDO'}</h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">SYS.SEC.MGR</span>
    </div>

    <div class="xp-sys-notice">
      <strong style="color: #c41e06;">⚠ ${t('mods.advertencia_titulo') || 'ADVERTENCIA DE SEGURIDAD:'}</strong>
      ${t('mods.advertencia_desc') || 'Conceder permisos a paquetes de expansión de terceros alterará la base de datos de CAIN. Revise las credenciales del autor antes de habilitar.'}
    </div>

    <div class="xp-mod-list" id="mod-lista-container">
  `;

  const llavesExpansiones = Object.keys(catalogoExpansiones);

  if (llavesExpansiones.length === 0) {
    html += `<div style="padding: 20px; text-align: center; color: #888; font-size: 11px;">${t('mods.vacio') || 'No se han detectado paquetes de expansión en el directorio local.'}</div>`;
  } else {
    llavesExpansiones.forEach(idMod => {
      const mod = catalogoExpansiones[idMod];
      const estaActivo = expansionesActivas.includes(idMod);
      
      // Manejo de valores por defecto si el mod no tiene imagen o url
      const imgSrc = mod.imagen || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="%23ccc" viewBox="0 0 16 16"><path d="M4 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4z"/><path d="M4.5 5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5z"/></svg>';
      const autorTexto = mod.autor || (l === 'es' ? 'Desconocido' : 'Unknown');
      
      html += `
        <div class="xp-mod-item">
          <img src="${imgSrc}" class="xp-mod-icon" alt="Mod Icon">
          <div class="xp-mod-details">
            <div class="xp-mod-title">${mod.nombre} <span style="color:#888; font-weight:normal;">v${mod.version || '1.0'}</span></div>
            <div class="xp-mod-author">${t('mods.autor') || 'Autor:'} ${autorTexto}</div>
            ${mod.url ? `<a class="xp-mod-link" href="${mod.url}" target="_blank">${t('mods.ver_pagina') || 'Ver documentación externa'}</a>` : ''}
          </div>
          <div class="xp-mod-action">
            <input type="checkbox" class="xp-mod-checkbox mod-checkbox" data-id="${idMod}" id="chk-${idMod}" ${estaActivo ? 'checked' : ''}>
            <label for="chk-${idMod}" style="cursor:pointer; margin:0;">${t('mods.permitir') || 'PERMITIR'}</label>
          </div>
        </div>
      `;
    });
  }

  html += `
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <span style="font-size: 10px; color: #888;">${t('mods.reinicio_req') || '* Requiere reiniciar el sistema'}</span>
      <button class="xp-btn" id="btn-aplicar-mods">
        ${t('mods.btn_aplicar') || 'Aplicar Permisos y Reiniciar'}
      </button>
    </div>
  `;

  container.innerHTML += html;

  // --- EVENTOS ---
  container.querySelector('#btn-aplicar-mods').addEventListener('click', () => {
    const checkboxes = container.querySelectorAll('.mod-checkbox:checked');
    const nuevosActivos = Array.from(checkboxes).map(cb => cb.dataset.id);
    
    localStorage.setItem('juancon_expansiones', JSON.stringify(nuevosActivos));
    window.location.reload();
  });

  return container;
}