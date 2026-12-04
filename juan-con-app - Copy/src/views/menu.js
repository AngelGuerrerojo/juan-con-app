// src/views/menu.js
import { navegar } from '../main.js';
import { mostrarAlerta } from '../utils/alerts.js';
import { t, cambiarIdioma, obtenerIdiomaActual } from '../utils/i18n.js';
import imgExpansion from '../assets/expansion.jpeg';
import imgPersonaje from '../assets/exorcist.png';
import imgCategorias from '../assets/cat.png';
import imgTienda from '../assets/Tienda.png';
import imgCursed from '../assets/Curseditems.png';
import imgBounty from '../assets/bounty.png';
import imgBoundweapons from '../assets/boundweapons.png';

import { renderPersonaje } from './personaje.js';
import { renderCategorias } from './categorias.js';
import { renderExpansion } from './expansion.js';
import { renderTienda } from './tienda.js';
import { renderConfig } from './config.js';
import { renderModManager } from './modManager.js';
import { renderJuanAssistant} from '../utils/juanAssistant.js';


import { renderCursed } from '../expansiones/Leba/cursedweapons.js';
import { renderBounty } from '../expansiones/Ishmael/bounty.js';
import { renderBoundWeapons } from '../expansiones/Harpocrates/boundweapons.js';

export function renderMenu() {
  const container = document.createElement('div');
  container.className = 'xp-desktop-os';
  
  const l = obtenerIdiomaActual() || 'es';
  const guardadas = localStorage.getItem('juancon_expansiones');
  const expansionesActivas = guardadas ? JSON.parse(guardadas) : [];

  // --- VARIABLES GLOBALES DEL SISTEMA DE VENTANAS ---
  let zIndexCounter = 100;
  let ventanaActiva = null;
  let isDragging = false;
  let offsetX = 0, offsetY = 0;
  const windowStates = {}; 
  
  // NUEVO: Registro de funciones renderizadoras para poder refrescarlas
  const aplicacionesAbiertas = {}; 

  // --- ESTÉTICA WINDOWS XP Y GESTOR DE VENTANAS ---
  const style = document.createElement('style');
  style.innerHTML = `
    * { box-sizing: border-box; }
    
    .xp-desktop-os {
      background: linear-gradient(to bottom, #2989cc 0%, #4696d7 40%, #7db9e8 60%, #68a642 61%, #4e8c2a 100%);
      font-family: Tahoma, 'Segoe UI', sans-serif;
      height: 100vh;
      width: 100vw;
      position: relative;
      overflow: hidden;
      user-select: none;
    }

    .desktop-icons {
      position: absolute; top: 10px; left: 10px;
      display: flex; flex-direction: column; gap: 20px; z-index: 10;
    }

    .desktop-icons-right {
      position: absolute; top: 10px; right: 20px;
      display: flex; flex-direction: column; gap: 20px; z-index: 10;
    }

    .xp-icon {
      display: flex; flex-direction: column; align-items: center;
      width: 75px; cursor: pointer; text-align: center;
    }

    .xp-icon-img {
      width: 48px; height: 48px; object-fit: cover;
      border-radius: 4px; margin-bottom: 4px;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.3); transition: filter 0.1s;
      background-color: #000;
    }

    .xp-icon-text {
      color: white; font-size: 11px; padding: 2px 4px; border-radius: 2px;
      text-shadow: 1px 1px 2px black, -1px -1px 2px black, 1px -1px 2px black, -1px 1px 2px black;
    }

    .xp-icon:hover .xp-icon-img { filter: brightness(1.2); }
    .xp-icon:hover .xp-icon-text { background-color: rgba(11, 97, 255, 0.6); }

    .xp-taskbar {
      position: absolute; bottom: 0; left: 0; width: 100%; height: 30px;
      background: linear-gradient(to bottom, #245edb 0%, #3f8cf3 9%, #245edb 18%, #245edb 92%, #333 100%);
      display: flex; align-items: center; z-index: 90000;
    }

    .xp-start-btn {
      height: 100%; padding: 0 15px; border: none; border-radius: 0 10px 10px 0;
      background: linear-gradient(to bottom, #388a44 0%, #3ea942 9%, #2ba532 18%, #268c2a 92%, #000 100%);
      color: white; font-style: italic; font-weight: bold; font-size: 14px;
      box-shadow: 2px 0 5px rgba(0,0,0,0.5), inset 1px 1px 2px rgba(255,255,255,0.5); cursor: pointer;
    }
    .xp-start-btn:hover { background: linear-gradient(to bottom, #42a14f 0%, #4bc150 9%, #34c43b 18%, #2ea832 92%, #000 100%); }

    #taskbar-windows {
      display: flex; gap: 4px; flex-grow: 1; padding: 0 10px; height: 100%; align-items: center;
    }

    .taskbar-tab {
      background: linear-gradient(to bottom, #3f8cf3, #245edb);
      border: 1px solid #10419e; border-radius: 3px; color: white;
      font-size: 11px; padding: 4px 10px; width: 150px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer;
    }
    .taskbar-tab.active {
      background: linear-gradient(to bottom, #1e4eb8, #10419e);
      box-shadow: inset 2px 2px 4px rgba(0,0,0,0.4);
    }

    .taskbar-tray {
      color: white; font-size: 11px; padding: 0 15px; background: #0f82d2;
      height: 100%; display: flex; align-items: center;
      border-left: 1px solid #10419e; box-shadow: inset 1px 0 2px rgba(255,255,255,0.3);
    }

    .xp-start-menu {
      position: absolute; bottom: 30px; left: 0; width: 250px;
      background: #fff; border: 2px solid #245edb; border-radius: 5px 5px 0 0;
      box-shadow: 2px -2px 10px rgba(0,0,0,0.5); display: none; flex-direction: column; z-index: 89999;
    }
    .xp-start-menu.open { display: flex; }
    .xp-start-menu-header {
      background: linear-gradient(to right, #245edb, #3f8cf3); color: white;
      font-weight: bold; padding: 10px; font-size: 14px; border-bottom: 2px solid #f6b26b;
    }
    .xp-menu-item { padding: 8px 15px; font-size: 12px; color: #333; cursor: pointer; }
    .xp-menu-item:hover { background-color: #245edb; color: white; }

    .os-window {
      position: absolute;
      background: #ece9d8;
      border: 3px solid #0055e5;
      border-radius: 8px 8px 0 0;
      box-shadow: 2px 2px 15px rgba(0,0,0,0.5);
      display: flex; flex-direction: column;
      overflow: hidden; resize: both;
    }

    .os-titlebar {
      background: linear-gradient(to bottom, #0058e6 0%, #3a93ff 8%, #288eff 40%, #127dff 88%, #036bfe 100%);
      color: white; padding: 3px 5px; font-weight: bold; font-size: 13px;
      display: flex; justify-content: space-between; align-items: center;
      cursor: grab; user-select: none; flex-shrink: 0;
      text-shadow: 1px 1px 2px #0f1089;
    }
    .os-titlebar:active { cursor: grabbing; }
    
    .os-controls { display: flex; gap: 2px; }
    .os-btn {
      color: white; border: 1px solid #fff; border-radius: 3px;
      width: 21px; height: 21px; display: flex; justify-content: center; align-items: center;
      cursor: pointer; font-size: 12px; font-weight: bold; padding-bottom: 2px;
    }
    .btn-min, .btn-max { background: linear-gradient(to bottom, #3a93ff, #127dff); }
    .btn-min:hover, .btn-max:hover { background: linear-gradient(to bottom, #5cb0ff, #2a94ff); }
    .btn-close { background: linear-gradient(to bottom, #e06352, #c41e06); }
    .btn-close:hover { background: linear-gradient(to bottom, #f27c6d, #db3821); }

    .os-content {
      flex-grow: 1; position: relative; overflow: auto;
      background: #fff; border: 1px solid #000; margin: 0 2px 2px 2px;
    }
    .os-content > div { height: 100% !important; overflow-y: auto !important; }
    .os-content #btn-volver { display: none !important; }
  `;
  document.head.appendChild(style);

  // --- HTML DEL ESCRITORIO ---
  container.innerHTML = `
    <div class="desktop-icons">
      <div class="xp-icon" id="desktop-personaje">
        <img src="${imgPersonaje}" class="xp-icon-img">
        <span class="xp-icon-text">${t('os.icon_dossier') || 'Dossier'}</span>
      </div>
      <div class="xp-icon" id="desktop-categorias">
        <img src="${imgCategorias}" class="xp-icon-img">
        <span class="xp-icon-text">${t('os.icon_database') || 'Database'}</span>
      </div>
      <div class="xp-icon" id="desktop-expansion">
        <img src="${imgExpansion}" class="xp-icon-img">
        <span class="xp-icon-text">${t('os.icon_expansions') || 'Expansions'}</span>
      </div>
      <div class="xp-icon" id="desktop-tienda">
        <img src="${imgTienda}" class="xp-icon-img">
        <span class="xp-icon-text">${t('os.icon_supply') || 'Supply'}</span>
      </div>

      <!-- ÍCONO DINÁMICO DE LEBA -->
      ${expansionesActivas.includes("LEBA_MARKET") ? `
        <div class="xp-icon" id="desktop-cursed">
          <img src="${imgCursed}" class="xp-icon-img">
          <span class="xp-icon-text">Cursed.exe</span>
        </div>
      ` : ''}

      <!-- ÍCONO DINÁMICO DE ISHMAEL -->
      ${expansionesActivas.includes("ISHMAEL_PROTOCOL") ? `
        <div class="xp-icon" id="desktop-bounty">
          <img src="${imgBounty}" class="xp-icon-img">
          <span class="xp-icon-text" style="color: #ff4444; font-weight: bold; text-shadow: 1px 1px 2px #000, -1px -1px 2px #000;">Rogue Tracker</span>
        </div>
      ` : ''}

      <!-- ÍCONO DINÁMICO DE HARPOCRATES -->
       ${(expansionesActivas.includes("HARPOCRATES_PATH") || expansionesActivas.includes("HARPOCRATES_DOSSIER")) ? `
         <div class="xp-icon" id="desktop-bound">
           <img src="${imgBoundweapons}" class="xp-icon-img">
           <span class="xp-icon-text">BoundWpn.exe</span>
         </div>
       ` : ''}
    </div>

    <div class="desktop-icons-right">
      <div class="xp-icon" id="desktop-mods">
        <img src="https://cdn-icons-png.flaticon.com/512/3767/3767084.png" class="xp-icon-img" style="filter: hue-rotate(180deg) saturate(0.5);">
        <span class="xp-icon-text">${t('os.icon_mods') || 'Permisos'}</span>
      </div>
    </div>

    <div id="windows-container"></div>

    <div class="xp-start-menu" id="startMenu">
      <div class="xp-start-menu-header">${t('os.admin') || 'Administrator'}</div>
      <div class="xp-menu-item" id="menu-config">${t('os.menu_config') || '⚙️ Control Panel'}</div>
      <div class="xp-menu-item" id="menu-pantalla">${t('os.menu_fullscreen') || '🖥️ Full Screen'}</div>
      <div style="height:1px; background:#ccc; margin:5px 0;"></div>
      <div class="xp-menu-item" id="menu-apagar" style="color: #c41e06;">${t('os.menu_shutdown') || '🔴 Shutdown System'}</div>
    </div>

    <div class="xp-taskbar">
      <button class="xp-start-btn" id="startBtn">${t('os.start_btn') || 'start'}</button>
      <div id="taskbar-windows"></div>
      <div class="taskbar-tray">
        <span id="reloj-terminal">00:00 AM</span>
      </div>
    </div>
  `;

  setInterval(() => {
    const reloj = container.querySelector('#reloj-terminal');
    if (reloj) reloj.textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute:'2-digit' });
  }, 1000);

  const startBtn = container.querySelector('#startBtn');
  const startMenu = container.querySelector('#startMenu');
  startBtn.onclick = (e) => { e.stopPropagation(); startMenu.classList.toggle('open'); };
  container.onclick = (e) => { if (!startMenu.contains(e.target) && e.target !== startBtn) startMenu.classList.remove('open'); };

  container.querySelector('#menu-config').onclick = () => { 
    startMenu.classList.remove('open'); 
    abrirVentanaOS('config', t('os.win_config') || 'Panel de Control', renderConfig, 450, 420); 
  };
  container.querySelector('#menu-pantalla').onclick = () => {
    startMenu.classList.remove('open');
    if(window.pywebview) window.pywebview.api.alternar_pantalla_completa();
  };
  container.querySelector('#menu-apagar').onclick = () => {
    if(window.pywebview) window.pywebview.api.cerrar_aplicacion(); 
  };

  document.addEventListener('mousemove', (e) => {
    if (isDragging && ventanaActiva && !ventanaActiva.classList.contains('maximized')) {
      ventanaActiva.style.left = (e.clientX - offsetX) + 'px';
      ventanaActiva.style.top = (e.clientY - offsetY) + 'px';
    }
  });

  document.addEventListener('mouseup', () => { isDragging = false; ventanaActiva = null; });

  function enfocarVentana(id, win) {
    win.style.zIndex = ++zIndexCounter;
    container.querySelectorAll('.taskbar-tab').forEach(tab => tab.classList.remove('active'));
    const miTab = container.querySelector(`#tab-${id}`);
    if (miTab) miTab.classList.add('active');
  }

  function abrirVentanaOS(id, titulo, componenteRenderFunc, ancho = 900, alto = 600) {
    const winContainer = container.querySelector('#windows-container');
    const taskbarContainer = container.querySelector('#taskbar-windows');

    const existente = winContainer.querySelector(`#win-${id}`);
    if (existente) {
      existente.style.display = 'flex'; 
      enfocarVentana(id, existente);
      return;
    }
    
    aplicacionesAbiertas[id] = componenteRenderFunc;

    const win = document.createElement('div');
    win.id = `win-${id}`;
    win.className = 'os-window';
    win.style.width = `${ancho}px`;
    win.style.height = `${alto}px`;
    const offsetSpawn = Math.floor(Math.random() * 50);
    win.style.top = `${50 + offsetSpawn}px`;
    win.style.left = `${150 + offsetSpawn}px`;

    win.innerHTML = `
      <div class="os-titlebar" id="title-${id}">
        <span>${titulo}</span>
        <div class="os-controls">
          <button class="os-btn btn-min" id="min-${id}">_</button>
          <button class="os-btn btn-max" id="max-${id}">□</button>
          <button class="os-btn btn-close" id="close-${id}">X</button>
        </div>
      </div>
      <div class="os-content" id="content-${id}"></div>
    `;
    winContainer.appendChild(win);

    const content = win.querySelector(`#content-${id}`);
    content.appendChild(componenteRenderFunc());

    const tab = document.createElement('div');
    tab.id = `tab-${id}`;
    tab.className = 'taskbar-tab';
    tab.textContent = titulo;
    taskbarContainer.appendChild(tab);

    enfocarVentana(id, win);

    const titlebar = win.querySelector(`#title-${id}`);
    titlebar.addEventListener('mousedown', (e) => {
      if (win.classList.contains('maximized')) return;
      isDragging = true; ventanaActiva = win;
      offsetX = e.clientX - win.getBoundingClientRect().left;
      offsetY = e.clientY - win.getBoundingClientRect().top;
      enfocarVentana(id, win);
    });

    win.addEventListener('mousedown', () => enfocarVentana(id, win));

    tab.addEventListener('click', () => {
      if (win.style.display === 'none') {
        win.style.display = 'flex'; enfocarVentana(id, win);
      } else if (tab.classList.contains('active')) {
        win.style.display = 'none'; tab.classList.remove('active'); 
      } else {
        enfocarVentana(id, win);
      }
    });

    win.querySelector(`#min-${id}`).addEventListener('click', (e) => {
      e.stopPropagation();
      win.style.display = 'none';
      tab.classList.remove('active');
    });

    win.querySelector(`#max-${id}`).addEventListener('click', (e) => {
      e.stopPropagation();
      const isMax = win.classList.contains('maximized');
      if (isMax) {
        win.classList.remove('maximized');
        win.style.width = windowStates[id].width;
        win.style.height = windowStates[id].height;
        win.style.top = windowStates[id].top;
        win.style.left = windowStates[id].left;
      } else {
        windowStates[id] = { width: win.style.width, height: win.style.height, top: win.style.top, left: win.style.left };
        win.classList.add('maximized');
        win.style.top = '0px'; win.style.left = '0px';
        win.style.width = '100vw'; win.style.height = 'calc(100vh - 30px)'; 
      }
      enfocarVentana(id, win);
    });

    win.querySelector(`#close-${id}`).addEventListener('click', (e) => {
      e.stopPropagation();
      delete aplicacionesAbiertas[id];
      win.remove();
      tab.remove();
    });
  }

  container.querySelector('#desktop-personaje').onclick = () => abrirVentanaOS('personaje', t('os.win_dossier') || 'Dossier de Personaje', renderPersonaje, 1000, 700);
  container.querySelector('#desktop-categorias').onclick = () => abrirVentanaOS('categorias', t('os.win_database') || 'Base de Datos CAIN', renderCategorias, 900, 600);
  container.querySelector('#desktop-expansion').onclick = () => abrirVentanaOS('expansion', t('os.win_kits') || 'Gestor de KITS', renderExpansion, 1000, 650);
  container.querySelector('#desktop-tienda').onclick = () => abrirVentanaOS('tienda', t('os.win_supply') || 'Red de Suministros', renderTienda, 900, 600);
  container.querySelector('#desktop-mods').onclick = () => abrirVentanaOS('mod-manager', t('os.win_mods') || 'Permisos del Sistema', renderModManager, 600, 450);

  const btnCursed = container.querySelector('#desktop-cursed');
  if (btnCursed) {
    btnCursed.onclick = () => abrirVentanaOS('cursed', 'Archivos Cursed', renderCursed, 900, 600);
  }

  const btnBounty = container.querySelector('#desktop-bounty');
  if (btnBounty) {
    btnBounty.onclick = () => abrirVentanaOS('bounty', 'SYS.ROGUE.TRACKER', renderBounty, 950, 700);
  }

  const btnBound = container.querySelector('#desktop-bound');
if (btnBound) {
  btnBound.onclick = () => abrirVentanaOS('bound', l === 'es' ? 'Registro de Armas Vinculadas' : 'Bound Weapon Registry', renderBoundWeapons, 1000, 680);
}

  window.addEventListener('cain_personaje_cambiado', () => {
    if (!container.isConnected) return; 
    
    Object.keys(aplicacionesAbiertas).forEach(id => {
      const winContent = container.querySelector(`#content-${id}`);
      if (winContent) {
        winContent.innerHTML = ''; 
        winContent.appendChild(aplicacionesAbiertas[id]()); 
      }
    });
  });

  // Escuchar peticiones de apertura de ventanas desde el asistente Juan.exe
  window.addEventListener('juan_abrir_ventana', (e) => {
    if (!container.isConnected) return;
    const appId = e.detail?.id;
    if (appId === 'personaje') abrirVentanaOS('personaje', t('os.win_dossier') || 'Dossier de Personaje', renderPersonaje, 1000, 700);
    if (appId === 'categorias') abrirVentanaOS('categorias', t('os.win_database') || 'Base de Datos CAIN', renderCategorias, 900, 600);
    if (appId === 'expansion') abrirVentanaOS('expansion', t('os.win_kits') || 'Gestor de KITS', renderExpansion, 1000, 650);
    if (appId === 'tienda') abrirVentanaOS('tienda', t('os.win_supply') || 'Red de Suministros', renderTienda, 900, 600);
    if (appId === 'mod-manager') abrirVentanaOS('mod-manager', t('os.win_mods') || 'Permisos del Sistema', renderModManager, 600, 450);
    if (appId === 'config') abrirVentanaOS('config', t('os.win_config') || 'Panel de Control', renderConfig, 450, 420);
  });

  container.appendChild(renderJuanAssistant());
return container;
}