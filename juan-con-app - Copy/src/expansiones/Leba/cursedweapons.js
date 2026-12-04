// src/expansiones/Leba/cursedweapons.js
import { state, setPersonajeActivo } from '../../store.js';
import { cursedItemsData } from '../../utils/cursedData.js';
import { reproducirMahoraga } from '../../assets/mahoraga-audio.js';
import { t } from '../../utils/i18n.js';

export function renderCursed() {
  const container = document.createElement('div');
  container.className = 'xp-cursed-app';
  
  const d = state.personajeData || { 
    cursedItem: { mejoras: {} } 
  };
  if (!d.cursedItem) d.cursedItem = { mejoras: {} };

  const style = document.createElement('style');
  style.innerHTML = `
    .xp-cursed-app {
      background-color: #ece9d8;
      font-family: Tahoma, 'Segoe UI', sans-serif;
      color: #000;
      height: 100%;
      overflow-y: auto;
      padding: 15px;
    }
    .xp-card-item {
      background: #fff;
      border: 1px solid #dcd9c6;
      padding: 8px;
      margin-bottom: 8px;
      border-radius: 2px;
      transition: background-color 0.1s;
    }
    .xp-card-item:hover {
      background-color: #e5f1fb;
    }
    .xp-summary-panel {
      background: #fff;
      border: 2px inset #dcd9c6;
      padding: 15px;
      margin-bottom: 20px;
    }
    .selected-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .selected-list li {
      margin-bottom: 10px;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 6px;
      font-size: 11px;
    }
    .easter-btn {
      position: fixed;
      right: 12px;
      bottom: 12px;
      width: 18px;
      height: 18px;
      border: none;
      border-radius: 50%;
      background: transparent;
      opacity: 0.05;
      cursor: pointer;
      z-index: 10;
    }
    .easter-btn:hover { opacity: 0.3; background: #000; }
  `;
  container.appendChild(style);

  const mid = Math.ceil(cursedItemsData.length / 2);
  const leftGroups = cursedItemsData.slice(0, mid);
  const rightGroups = cursedItemsData.slice(mid);

  container.innerHTML = `
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 16px; color: #000; font-weight: bold;">${t('cursed.titulo') || 'CAIN CURSED ITEM REGISTRY // ACTIVE'}</h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">AUTHORIZED CONFIGURATION</span>
    </div>

    <button id="btn-mahoraga" class="easter-btn" type="button" aria-label="Easter egg"></button>

    <div class="xp-summary-panel">
      <div style="font-weight: bold; font-size: 12px; color: #0055e5; margin-bottom: 10px;">${t('cursed.lista_seleccionados') || 'SELECTED ITEMS'}</div>
      <ul id="selected-list" class="selected-list"></ul>
    </div>

    <div class="row">
      <div class="col-md-6">
         ${leftGroups.map(group => renderGroup(group, d)).join('')}
      </div>
      <div class="col-md-6">
         ${rightGroups.map(group => renderGroup(group, d)).join('')}
      </div>
    </div>
  `;

  function renderGroup(group, d) {
    // Mapa de colores basado en los documentos oficiales
    const colorMap = {
      'OGRE': '#0066cc', 'IDOL': '#c100c1', 'HOUND': '#d32f2f',
      'CENTIPEDE': '#7b1fa2', 'TOAD': '#e68a00', 'LORD': '#00838f',
      'MASS PRODUCED': '#616161', 'DRIFTER': '#757575', 'IMAGO': '#8e24aa',
      "MOTHER'S FAVORITE": '#512da8', 'HUSK': '#e64a19', 'GARDEN': '#388e3c',
      'HERON': '#2e7d32', 'PYRE': '#ef6c00'
    };
    
    const titleKey = group.titulo.toUpperCase().trim();
    const color = colorMap[titleKey] || group.color || '#444444';

    return `
      <div style="border: 1px solid #7a9ea9; background: #fff; margin-bottom: 15px; border-radius: 3px; overflow: hidden; box-shadow: 2px 2px 5px rgba(0,0,0,0.1);">
        <!-- Encabezado de Color Sólido -->
        <div style="background: ${color}; color: #fff; padding: 4px 8px; font-weight: bold; font-size: 12px; display: flex; justify-content: space-between; align-items: center;">
          <span style="text-shadow: 1px 1px 1px rgba(0,0,0,0.4); font-size: 14px; font-family: 'Arial Black', Impact, sans-serif;">${group.titulo}</span>
          <span style="font-weight: normal; font-size: 9px; opacity: 0.8; font-family: Tahoma;">[ SYS.REC ]</span>
        </div>
        
        <div style="padding: 10px; background: #f5f4ea;">
          <p style="font-size: 10px; color: #333; margin-bottom: 4px; line-height: 1.3;">
            <strong style="color: ${color};">${t('cursed.apariencia') || 'Appearance:'}</strong> ${group.appearance}
          </p>
          <p style="font-size: 10px; color: #333; margin-bottom: 10px; border-bottom: 1px solid ${color}66; padding-bottom: 6px; line-height: 1.3;">
            <strong style="color: ${color};">${t('cursed.maldicion') || 'Curse:'}</strong> ${group.curse}
          </p>
          
          <div style="font-weight: bold; font-size: 9px; color: #888; margin-bottom: 5px;">AVAILABLE VARIANTS</div>
          
          ${group.items.map((item, index) => {
            const num = String(index + 1).padStart(2, '0');
            return `
            <div class="xp-card-item" style="border-left: 3px solid ${color};">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <div>
                  <span style="color: #888; font-size: 10px; margin-right: 5px; font-weight: bold;">${num}</span>
                  <strong style="color: ${color}; font-size: 11px;">${item.nombre}</strong>
                </div>
                <input type="checkbox" class="cursed-checkbox" data-id="${item.id}" data-nombre="${item.nombre}" data-efecto="${item.efecto}" data-origen="${group.titulo}" data-color="${color}" ${d.cursedItem?.mejoras?.[item.id] ? 'checked' : ''} style="width: 14px; height: 14px; cursor: pointer; accent-color: ${color};">
              </div>
              <div style="font-size: 10px; color: #444; line-height: 1.2; padding-left: 20px;">
                ${item.efecto}
              </div>
            </div>
          `}).join('')}
        </div>
      </div>
    `;
  }

  const listContainer = container.querySelector('#selected-list');

  const updateList = () => {
    listContainer.innerHTML = '';
    const checks = container.querySelectorAll('.cursed-checkbox:checked');
    
    if (checks.length === 0) {
      listContainer.innerHTML = `<li style="color: #888; font-style: italic; border: none;">${t('cursed.vacia') || '[ Ningún efecto maldito seleccionado ]'}</li>`;
      return;
    }

    checks.forEach(cb => {
      const li = document.createElement('li');
      const nombre = cb.getAttribute('data-nombre');
      const efecto = cb.getAttribute('data-efecto');
      const origen = cb.getAttribute('data-origen');
      const colorItem = cb.getAttribute('data-color');
      
      li.innerHTML = `
        <strong style="color: ${colorItem};">* ${nombre}</strong> <span style="font-size: 9px; color: #666;">[ ${origen} ]</span><br>
        <span style="font-size: 10px; color: #444;">${efecto}</span>
      `;
      listContainer.appendChild(li);
    });
  };

  const guardar = () => {
    d.cursedItem = d.cursedItem || {};
    d.cursedItem.mejoras = d.cursedItem.mejoras || {};
    
    container.querySelectorAll('.cursed-checkbox').forEach(cb => {
      d.cursedItem.mejoras[cb.getAttribute('data-id')] = cb.checked;
    });
    
    updateList();
    setPersonajeActivo(state.personajeActivoId, d);
    if (window.pywebview) window.pywebview.api.guardar_personaje(d);
  };

  container.querySelectorAll('.cursed-checkbox').forEach(el => el.addEventListener('change', guardar));
  container.querySelector('#btn-mahoraga').addEventListener('click', () => {
    reproducirMahoraga();
  });
  
  updateList();

  return container;
}