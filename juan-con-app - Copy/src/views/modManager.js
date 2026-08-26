// src/views/modManager.js
import { catalogoExpansiones } from '../utils/modLoader.js';
import { obtenerIdiomaActual } from '../utils/i18n.js';

let sidebarInstancia = null;

export function abrirModManager() {
  // Si ya existe, solo la mostramos
  if (sidebarInstancia) {
    sidebarInstancia.classList.add('abierta');
    return;
  }

  const l = obtenerIdiomaActual();
  
  // Leemos las expansiones activas guardadas en la memoria local
  const guardadas = localStorage.getItem('juancon_expansiones');
  const expansionesActivas = guardadas ? JSON.parse(guardadas) : [];

  // 1. Crear el contenedor principal
  const sidebar = document.createElement('div');
  sidebar.id = 'mod-manager-sidebar';
  sidebarInstancia = sidebar;

  // 2. Estilos CSS (Synthwave / Castle Network vibe)
  const style = document.createElement('style');
  style.innerHTML = `
    #mod-manager-sidebar {
      position: fixed;
      top: 0;
      right: -400px; /* Oculta por defecto */
      width: 380px;
      height: 100vh;
      background: rgba(12, 12, 12, 0.98);
      border-left: 2px solid #ec407a;
      box-shadow: -5px 0 25px rgba(0,0,0,0.8);
      z-index: 9999;
      transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      font-family: 'Space Mono', monospace;
      color: #fff;
    }
    #mod-manager-sidebar.abierta {
      right: 0;
    }
    .mod-header {
      padding: 20px;
      border-bottom: 1px dashed #ec407a;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(236, 64, 122, 0.05);
    }
    .mod-header h2 {
      margin: 0;
      font-family: 'Anton', sans-serif;
      color: #ec407a;
      letter-spacing: 2px;
      font-size: 1.5rem;
    }
    .btn-cerrar {
      background: transparent;
      border: none;
      color: #fff;
      font-size: 1.5rem;
      cursor: pointer;
      transition: color 0.2s;
    }
    .btn-cerrar:hover { color: #ec407a; }
    
    .mod-lista {
      flex-grow: 1;
      overflow-y: auto;
      padding: 20px;
    }
    .mod-lista::-webkit-scrollbar { width: 6px; }
    .mod-lista::-webkit-scrollbar-thumb { background: #ec407a; border-radius: 4px; }

    .mod-item {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid #333;
      border-radius: 6px;
      padding: 15px;
      margin-bottom: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: border-color 0.2s;
    }
    .mod-item:hover { border-color: #555; }
    .mod-info h4 { margin: 0 0 5px 0; font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; letter-spacing: 1px; }
    .mod-info p { margin: 0; font-size: 0.75rem; color: #aaa; line-height: 1.3; }
    .mod-version { font-size: 0.65rem; color: #4fc3f7; border: 1px solid #4fc3f7; padding: 2px 4px; border-radius: 3px; margin-left: 5px; }

    /* SWITCH CSS PURO */
    .switch { position: relative; display: inline-block; width: 46px; height: 24px; flex-shrink: 0; }
    .switch input { opacity: 0; width: 0; height: 0; }
    .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #333; transition: .3s; border-radius: 24px; }
    .slider:before { position: absolute; content: ""; height: 16px; width: 16px; left: 4px; bottom: 4px; background-color: #888; transition: .3s; border-radius: 50%; }
    input:checked + .slider { background-color: #ec407a; box-shadow: 0 0 10px rgba(236, 64, 122, 0.5); }
    input:checked + .slider:before { transform: translateX(22px); background-color: #fff; }

    .mod-footer {
      padding: 20px;
      border-top: 1px dashed #444;
      background: #0a0a0a;
    }
    .btn-aplicar {
      width: 100%;
      background: #ec407a;
      color: #000;
      border: none;
      padding: 12px;
      font-family: 'Anton', sans-serif;
      font-size: 1.2rem;
      letter-spacing: 1px;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.2s;
    }
    .btn-aplicar:hover { box-shadow: 0 0 15px rgba(236, 64, 122, 0.4); transform: translateY(-2px); }
  `;
  document.head.appendChild(style);

  // 3. Estructura HTML de la Sidebar
  sidebar.innerHTML = `
    <div class="mod-header">
      <h2>${l === 'es' ? 'GESTOR DE CONTENIDO' : 'CONTENT MANAGER'}</h2>
      <button class="btn-cerrar">×</button>
    </div>
    <div class="mod-lista" id="mod-lista-container">
      <!-- Los mods se inyectarán aquí -->
    </div>
    <div class="mod-footer">
      <p style="font-size: 0.7rem; color: #888; text-align: center; margin-bottom: 10px;">
        ${l === 'es' ? 'Requiere recargar el sistema para aplicar cambios.' : 'System reboot required to apply changes.'}
      </p>
      <button class="btn-aplicar" id="btn-aplicar-mods">
        ${l === 'es' ? 'APLICAR Y REINICIAR' : 'APPLY & REBOOT'}
      </button>
    </div>
  `;
  document.body.appendChild(sidebar);

  // 4. Inyectar dinámicamente las expansiones desde el catálogo
  const listaContainer = sidebar.querySelector('#mod-lista-container');
  const llavesExpansiones = Object.keys(catalogoExpansiones);

  if (llavesExpansiones.length === 0) {
    listaContainer.innerHTML = `<p style="color:#aaa; text-align:center; margin-top:20px; font-size:0.85rem;">${l === 'es' ? 'No hay paquetes de expansión instalados.' : 'No expansion packs installed.'}</p>`;
  } else {
    llavesExpansiones.forEach(idMod => {
      const mod = catalogoExpansiones[idMod];
      const estaActivo = expansionesActivas.includes(idMod);
      
      const itemHTML = `
        <div class="mod-item">
          <div class="mod-info">
            <h4>${mod.nombre} <span class="mod-version">v${mod.version}</span></h4>
            <p>${l === 'es' ? 'Autor:' : 'Author:'} <span style="color:#fff;">${mod.autor}</span></p>
          </div>
          <label class="switch">
            <input type="checkbox" class="mod-checkbox" data-id="${idMod}" ${estaActivo ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>
      `;
      listaContainer.innerHTML += itemHTML;
    });
  }

  // 5. Eventos de la Interfaz
  // Cerrar Sidebar
  sidebar.querySelector('.btn-cerrar').addEventListener('click', () => {
    sidebar.classList.remove('abierta');
  });

  // Guardar y Aplicar Cambios
  sidebar.querySelector('#btn-aplicar-mods').addEventListener('click', () => {
    // Recolectamos todos los checkboxes que estén encendidos
    const checkboxes = sidebar.querySelectorAll('.mod-checkbox:checked');
    const nuevosActivos = Array.from(checkboxes).map(cb => cb.dataset.id);
    
    // Guardamos la configuración en el navegador
    localStorage.setItem('juancon_expansiones', JSON.stringify(nuevosActivos));
    
    // Recargamos la aplicación para que el modLoader ensamble la nueva base de datos
    window.location.reload();
  });

  // Pequeño truco para que la animación CSS funcione la primera vez
  setTimeout(() => sidebar.classList.add('abierta'), 10);
}