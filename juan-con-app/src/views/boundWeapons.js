import { navegar } from '../main.js';
import { boundWeaponsData } from '../utils/weaponData.js';
import { state, setPersonajeActivo } from '../store.js';
import { t } from '../utils/i18n.js'; // <-- Importación del traductor

export function renderBoundWeapons() {
  const container = document.createElement('div');
  container.className = 'bound-weapons-view p-4';
  
  // Aseguramos que exista el campo "imagen" y "mejoras"
  const d = state.personajeData || { boundWeapon: { nombre: "", mejoras: {}, imagen: "" } };

  // ESTILOS
  const style = document.createElement('style');
  style.innerHTML = `
    .bound-weapons-view { color: #fff; font-family: 'Space Mono', monospace; }
    .group-block { background: #0a0a0a; border: 2px solid; padding: 15px; margin-bottom: 20px; border-radius: 6px; }
    .card-item { background: #1a1a1a; border: 1px solid #444; padding: 12px; margin-bottom: 10px; border-radius: 4px; }
    .center-panel { background: #111; padding: 25px; border: 2px solid #ec407a; border-radius: 8px; }
    #image-preview { 
      width: 100%; height: 250px; background-color: #222; 
      border: 2px dashed #555; display: flex; align-items: center; 
      justify-content: center; margin: 15px 0; color: #888; 
      border-radius: 4px; overflow: hidden;
    }
    .selected-list { color: #ec407a; list-style: none; padding: 0; margin-top: 15px; font-size: 1.1rem; }
    .selected-list li { margin-bottom: 12px; border-bottom: 1px dashed #ec407a; padding-bottom: 8px; line-height: 1.4; }
  `;
  container.appendChild(style);

  // Dividimos la data a la mitad (Izquierda y Derecha)
  const mid = Math.ceil(boundWeaponsData.length / 2);
  const leftGroups = boundWeaponsData.slice(0, mid);
  const rightGroups = boundWeaponsData.slice(mid);

  // ESTRUCTURA DE 3 COLUMNAS
  container.innerHTML += `
    <div class="container-fluid">
      <button id="btn-volver" class="btn btn-sm btn-outline-light mb-4">${t('bound.btn_volver')}</button>
      
      <div class="row">
        <div class="col-lg-3 col-md-4">
           ${leftGroups.map(group => renderGroup(group, d)).join('')}
        </div>

        <div class="col-lg-6 col-md-4">
          <div class="center-panel">
            <h4 style="font-family: 'Bebas Neue'; color: #ec407a; text-align: center; margin-bottom: 20px; font-size: 2rem;">${t('bound.titulo')}</h4>
            
            <input type="text" id="arma-nombre" class="form-control bg-dark text-white mb-3" placeholder="${t('bound.placeholder_nombre')}" value="${d.boundWeapon?.nombre || ''}" style="border-color: #555;">
            
            <div id="image-preview">
               <span>${t('bound.subir_foto')}</span>
            </div>
            <input type="file" id="file-upload" class="form-control bg-dark text-white" accept="image/*" style="border-color: #555;">
            
            <h5 class="mt-5" style="font-family: 'Bebas Neue'; color: #fff; font-size: 1.5rem;">${t('bound.lista_seleccionados')}</h5>
            <ul id="selected-list" class="selected-list"></ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-4">
           ${rightGroups.map(group => renderGroup(group, d)).join('')}
        </div>
      </div>
    </div>
  `;

  // Helper para generar los cuadros, agregamos data-efecto al checkbox
  function renderGroup(group, d) {
    return `
      <div class="group-block" style="border-color: ${group.color}; box-shadow: 0 0 10px ${group.color}33;">
        <h5 style="color: ${group.color}; font-family: 'Bebas Neue'; margin-bottom: 12px; border-bottom: 1px solid ${group.color}; padding-bottom: 5px;">
          ${t('bound.enhancement_set')}
        </h5>
        ${group.items.map(item => `
          <div class="card-item">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <strong style="color: #fff; font-size: 1rem;">${item.nombre}</strong>
              <input type="checkbox" class="bound-checkbox" data-id="${item.id}" data-nombre="${item.nombre}" data-efecto="${item.efecto}" ${d.boundWeapon?.mejoras?.[item.id] ? 'checked' : ''} style="width: 18px; height: 18px; cursor: pointer;">
            </div>
            <div style="font-size: 0.75rem; color: #aaa; margin-bottom: 6px;">
              ${t('bound.costo')} ${item.costo} ${item.req ? '| ' + t('bound.req') + ' ' + item.req : ''}
            </div>
            <div style="font-size: 0.85rem; color: #ddd; font-style: italic; line-height: 1.3;">
              ${item.efecto}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // --- REFERENCIAS A ELEMENTOS ---
  const fileInput = container.querySelector('#file-upload');
  const imgPreview = container.querySelector('#image-preview');
  const listContainer = container.querySelector('#selected-list');

  // --- CARGAR IMAGEN AL ENTRAR A LA PANTALLA ---
  if (d.boundWeapon?.imagen) {
    imgPreview.style.backgroundImage = `url(${d.boundWeapon.imagen})`;
    imgPreview.style.backgroundSize = 'contain';
    imgPreview.style.backgroundPosition = 'center';
    imgPreview.style.backgroundRepeat = 'no-repeat';
    imgPreview.innerHTML = ''; 
  }

  // --- ACTUALIZAR LA LISTA DE SELECCIONADOS (AHORA CON DESCRIPCIÓN) ---
  const updateList = () => {
    listContainer.innerHTML = '';
    container.querySelectorAll('.bound-checkbox:checked').forEach(cb => {
      const li = document.createElement('li');
      const nombre = cb.getAttribute('data-nombre');
      const efecto = cb.getAttribute('data-efecto');
      
      // Agregamos el nombre en negrita y el efecto abajo en cursiva
      li.innerHTML = `<strong>* ${nombre}</strong><br><span style="font-size: 0.85rem; color: #ccc; font-style: italic;">${efecto}</span>`;
      listContainer.appendChild(li);
    });
  };

  // --- GUARDAR TODOS LOS CAMBIOS ---
  const guardar = () => {
    const n = container.querySelector('#arma-nombre');
    if(!n) return;

    d.boundWeapon = d.boundWeapon || {};
    d.boundWeapon.nombre = n.value;
    d.boundWeapon.mejoras = d.boundWeapon.mejoras || {};
    
    container.querySelectorAll('.bound-checkbox').forEach(cb => {
      d.boundWeapon.mejoras[cb.getAttribute('data-id')] = cb.checked;
    });
    
    updateList();
    setPersonajeActivo(state.personajeActivoId, d);
    if (window.pywebview) window.pywebview.api.guardar_personaje(d);
  };

  // --- LÓGICA PARA SUBIR Y PREVISUALIZAR LA FOTO ---
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(event) {
        const base64Img = event.target.result;
        imgPreview.style.backgroundImage = `url(${base64Img})`;
        imgPreview.style.backgroundSize = 'contain';
        imgPreview.style.backgroundPosition = 'center';
        imgPreview.style.backgroundRepeat = 'no-repeat';
        imgPreview.innerHTML = ''; 
        
        d.boundWeapon = d.boundWeapon || {};
        d.boundWeapon.imagen = base64Img;
        guardar();
      };
      reader.readAsDataURL(file);
    }
  });

  // Asignar eventos
  container.querySelectorAll('input[type="text"], .bound-checkbox').forEach(el => el.addEventListener('change', guardar));
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));
  
  // Refrescar lista al abrir la vista
  updateList();

  return container;
}