// src/views/cursedItems.js
import { navegar } from '../main.js';
import { cursedItemsData } from '../utils/cursedData.js';
import { state, setPersonajeActivo } from '../store.js';
import { reproducirMahoraga } from '../assets/mahoraga-audio.js';
import { t } from '../utils/i18n.js'; // <-- Importación del traductor

export function renderCursedItems() {
  const container = document.createElement('div');
  container.className = 'cursed-items-view p-4';
  
  // Objeto base simplificado
  const d = state.personajeData || { 
    cursedItem: { mejoras: {} } 
  };
  if (!d.cursedItem) d.cursedItem = { mejoras: {} };

  const style = document.createElement('style');
  style.innerHTML = `
    .cursed-items-view { color: #fff; font-family: 'Space Mono', monospace; }
    .group-block { background: #0a0a0a; border: 2px solid; padding: 15px; margin-bottom: 20px; border-radius: 6px; }
    .card-item { background: #1a1a1a; border: 1px solid #444; padding: 12px; margin-bottom: 10px; border-radius: 4px; }
    .center-panel { background: #111; padding: 25px; border: 2px solid #ff4444; border-radius: 8px; }
    .selected-list { color: #ff4444; list-style: none; padding: 0; margin-top: 15px; font-size: 1.1rem; }
    .selected-list li { margin-bottom: 12px; border-bottom: 1px dashed #ff4444; padding-bottom: 8px; line-height: 1.4; }
    .easter-btn {
      position: fixed;
      right: 12px;
      bottom: 12px;
      width: 18px;
      height: 18px;
      border: none;
      border-radius: 50%;
      background: transparent;
      opacity: 0.08;
      cursor: pointer;
      transition: opacity 0.2s ease;
      z-index: 10;
      padding: 0;
    }
    .easter-btn:hover {
      opacity: 0.35;
      background: rgba(255, 255, 255, 0.15);
    }
  `;
  container.appendChild(style);

  const mid = Math.ceil(cursedItemsData.length / 2);
  const leftGroups = cursedItemsData.slice(0, mid);
  const rightGroups = cursedItemsData.slice(mid);

  container.innerHTML += `
    <div class="container-fluid">
      <button id="btn-volver" class="btn btn-sm btn-outline-light mb-4">${t('cursed.btn_volver')}</button>
      
      <button id="btn-mahoraga" class="easter-btn" type="button" aria-label="Easter egg"></button>

      <div class="row">
        <!-- COLUMNA IZQUIERDA -->
        <div class="col-lg-3 col-md-4">
           ${leftGroups.map(group => renderGroup(group, d)).join('')}
        </div>

        <!-- COLUMNA CENTRAL (Solo Inventario de Efectos) -->
        <div class="col-lg-6 col-md-4">
          <div class="center-panel">
            <h4 style="font-family: 'Bebas Neue'; color: #ff4444; text-align: center; margin-bottom: 20px; font-size: 2.5rem;">${t('cursed.titulo')}</h4>
            
            <!-- LISTA DE EFECTOS -->
            <h5 class="mt-3" style="font-family: 'Bebas Neue'; color: #fff; font-size: 1.5rem;">${t('cursed.lista_seleccionados')}</h5>
            <ul id="selected-list" class="selected-list"></ul>
          </div>
        </div>

        <!-- COLUMNA DERECHA -->
        <div class="col-lg-3 col-md-4">
           ${rightGroups.map(group => renderGroup(group, d)).join('')}
        </div>
      </div>
    </div>
  `;

  // Helper para generar los cuadros de los pecados
  function renderGroup(group, d) {
    return `
      <div class="group-block" style="border-color: ${group.color}; box-shadow: 0 0 10px ${group.color}33;">
        <h5 style="color: ${group.color}; font-family: 'Bebas Neue'; margin-bottom: 5px; font-size: 1.5rem;">
          ${group.titulo}
        </h5>
        <p style="font-size: 0.7rem; color: #888; font-style: italic; line-height: 1.2; margin-bottom: 5px;">
          <strong>${t('cursed.apariencia')}</strong> ${group.appearance}
        </p>
        <p style="font-size: 0.7rem; color: #888; font-style: italic; line-height: 1.2; margin-bottom: 12px; border-bottom: 1px solid ${group.color}; padding-bottom: 8px;">
          <strong>${t('cursed.maldicion')}</strong> ${group.curse}
        </p>
        
        ${group.items.map(item => `
          <div class="card-item">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <strong style="color: #fff; font-size: 1rem;">${item.nombre}</strong>
              <input type="checkbox" class="cursed-checkbox" data-id="${item.id}" data-nombre="${item.nombre}" data-efecto="${item.efecto}" data-origen="${group.titulo}" ${d.cursedItem?.mejoras?.[item.id] ? 'checked' : ''} style="width: 18px; height: 18px; cursor: pointer;">
            </div>
            <div style="font-size: 0.85rem; color: #ddd; font-style: italic; line-height: 1.3;">
              ${item.efecto}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  const listContainer = container.querySelector('#selected-list');

  const updateList = () => {
    listContainer.innerHTML = '';
    container.querySelectorAll('.cursed-checkbox:checked').forEach(cb => {
      const li = document.createElement('li');
      const nombre = cb.getAttribute('data-nombre');
      const efecto = cb.getAttribute('data-efecto');
      const origen = cb.getAttribute('data-origen');
      
      li.innerHTML = `
        <strong style="color: #fff;">* ${nombre}</strong> <span style="font-size: 0.75rem; color: #888;">[ ${origen} ]</span><br>
        <span style="font-size: 0.85rem; color: #ccc; font-style: italic;">${efecto}</span>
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

  // Asignar eventos de guardado solo a los checkboxes
  container.querySelectorAll('.cursed-checkbox').forEach(el => el.addEventListener('change', guardar));
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));
  container.querySelector('#btn-mahoraga').addEventListener('click', () => {
    reproducirMahoraga();
  });
  
  updateList();

  return container;
}