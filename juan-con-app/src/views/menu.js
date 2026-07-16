import { navegar } from '../main.js';
import { mostrarAlerta } from '../utils/alerts.js';
import { t, cambiarIdioma, obtenerIdiomaActual } from '../utils/i18n.js';

import imgPersonaje from '../assets/exorcist.png';
import imgExpansion from '../assets/expansion.jpeg';
import imgCategorias from '../assets/cat.png';
import imgTienda from '../assets/Tienda.png';
import imgBound from '../assets/Boundweapons.png';
import imgCursed from '../assets/Curseditems.png';

export function renderMenu() {
  const container = document.createElement('div');
  container.className = 'menu-view position-relative';
  container.style.minHeight = '100vh';

  container.innerHTML = `
    <!-- BOTÓN DE CONFIGURACIÓN -->
    <button id="btnAbrirConfig" class="btn" style="position: absolute; top: 20px; right: 20px; background: rgba(0,0,0,0.5); border: 1px solid #4fc3f7; color: #4fc3f7; font-family: 'Space Mono', monospace; font-weight: bold; z-index: 10;">
      ${t('menu.config')}
    </button>

    <div class="container text-center mt-5 pt-4">
      <h1 class="mb-4 text-white fw-bold" style="font-family: 'Bebas Neue', sans-serif; font-size: 3.5rem;">${t('menu.titulo')}</h1>
      <p class="text-light mb-5">${t('menu.subtitulo')}</p>

      <div class="d-flex flex-wrap justify-content-center" style="gap: 25px; max-width: 1000px; margin: 0 auto;">
        
        <!-- Personaje -->
        <div class="card p-0 text-white cain-menu-card" id="btn-personaje" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgPersonaje}" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Personaje">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">${t('menu.personaje_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">${t('menu.personaje_btn')}</button>
          </div>
        </div>

        <!-- Kit Expansión -->
        <div class="card p-0 text-white cain-menu-card" id="btn-expansion" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgExpansion}" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Expansión">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">${t('menu.expansion_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">${t('menu.expansion_btn')}</button>
          </div>
        </div>

        <!-- Categorías -->
        <div class="card p-0 text-white cain-menu-card" id="btn-categorias" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgCategorias}" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Categorías">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">${t('menu.categorias_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">${t('menu.categorias_btn')}</button>
          </div>
        </div>

        <!-- Red de Suministros -->
        <div class="card p-0 text-white cain-menu-card" id="btn-tienda" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgTienda}" class="w-100 h-100" style="object-fit: cover;" alt="Tienda">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a;">${t('menu.tienda_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px;">${t('menu.tienda_btn')}</button>
          </div>
        </div>

        <!-- Bound Weapons -->
        <div class="card p-0 text-white cain-menu-card" id="btn-bound" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgBound}" class="w-100 h-100" style="object-fit: cover;" alt="Bound Weapons">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #bc82ff;">${t('menu.bound_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#5c27b0,#bc82ff); color: white; border-radius: 20px;">${t('menu.bound_btn')}</button>
          </div>
        </div>

        <!-- Cursed Items -->
        <div class="card p-0 text-white cain-menu-card" id="btn-cursed" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="${imgCursed}" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Cursed Items">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ff4444;">${t('menu.cursed_titulo')}</h5>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#aa0000,#ff4444); color: white; border-radius: 20px;">${t('menu.cursed_btn')}</button>
          </div>
        </div>

      </div>
    </div>

    <!-- MODAL DE CONFIGURACIÓN DEL SISTEMA -->
    <div id="modalConfig" class="d-none" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.85); z-index: 9999; display: flex; justify-content: center; align-items: center; backdrop-filter: blur(5px);">
      <div style="background: #111; border: 2px solid #ec407a; padding: 35px; border-radius: 8px; width: 450px; text-align: center; box-shadow: 0 0 25px rgba(236, 64, 122, 0.2);">
        
        <h3 style="font-family: 'Bebas Neue', sans-serif; color: #ec407a; letter-spacing: 2px; margin-bottom: 0; font-size: 2.5rem;">JUAN-CON OS</h3>
        <p style="font-family: 'Space Mono', monospace; color: #888; font-size: 0.85rem; margin-bottom: 30px;">
          VERSION 2.1.1 // PRIVATE CASTLE NETWORK
        </p>
        
        <!-- Select de Idioma -->
        <div class="mb-4 text-start">
          <label style="color: #aaa; font-family: 'Space Mono'; font-size: 0.75rem; margin-bottom: 5px;">${t('menu.modal_idioma')}</label>
          <select id="selectIdioma" class="w-100 p-2 fw-bold" style="background: rgba(0,0,0,0.5); color: #fff; border: 1px dashed #555; font-family: 'Space Mono'; outline: none; cursor: pointer;">
            <option value="es">🇪🇸 Español</option>
            <option value="en">🇺🇸 English</option>
          </select>
        </div>

        <!-- Botón de Actualización -->
        <div class="mb-4 text-start">
          <label style="color: #aaa; font-family: 'Space Mono'; font-size: 0.75rem; margin-bottom: 5px;">${t('menu.modal_parche')}</label>
          <button id="btnInstalarParche" class="btn w-100 fw-bold" style="background-color: #ff5722; color: #000; border-radius: 0; font-family: 'Space Mono', monospace; letter-spacing: 1px; border: 2px dashed #000;">
            ${t('menu.modal_btn_parche')}
          </button>
        </div>

        <!-- Botón Cerrar -->
        <button id="btnCerrarConfig" class="btn btn-outline-danger w-100 fw-bold mt-3" style="font-family: 'Space Mono'; border-radius: 0; letter-spacing: 1px;">
          ${t('menu.modal_btn_cerrar')}
        </button>

      </div>
    </div>
  `;

  // ... (El resto de la lógica de botones y el selector que hicimos en el paso anterior se mantiene igual)

  container.querySelector('#btn-personaje').addEventListener('click', () => navegar('personaje'));
  container.querySelector('#btn-expansion').addEventListener('click', () => navegar('expansion'));
  container.querySelector('#btn-categorias').addEventListener('click', () => navegar('categorias'));
  container.querySelector('#btn-tienda').addEventListener('click', () => navegar('tienda'));
  container.querySelector('#btn-bound').addEventListener('click', () => navegar('boundWeapons'));
  container.querySelector('#btn-cursed').addEventListener('click', () => navegar('cursedItems'));

  const modalConfig = container.querySelector('#modalConfig');
  container.querySelector('#btnAbrirConfig').addEventListener('click', () => modalConfig.classList.remove('d-none'));
  container.querySelector('#btnCerrarConfig').addEventListener('click', () => modalConfig.classList.add('d-none'));

  const selectIdioma = container.querySelector('#selectIdioma');
  const idiomaActual = obtenerIdiomaActual() || 'es';
  selectIdioma.value = idiomaActual;
  
  selectIdioma.addEventListener('change', (e) => {
    cambiarIdioma(e.target.value);
    
    // IMPORTANTE: Asegúrate de que tu función 'cambiarIdioma'
    // tenga un location.reload() o vuelva a llamar a renderMenu() 
    // para que los cambios se vean reflejados en la pantalla de inmediato.
    if (!window.location.reload && typeof navegar === 'function') {
        navegar('menu'); // Fuerza a re-renderizar la vista actual
    }
  });

  const btnParche = container.querySelector('#btnInstalarParche');
  if (btnParche) {
    btnParche.addEventListener('click', async () => {
      if (window.pywebview) {
        const respuesta = await window.pywebview.api.instalar_parche();
        if (respuesta.status === 'success') {
          await mostrarAlerta('ACTUALIZACIÓN COMPLETADA', respuesta.mensaje, 'success');
          window.pywebview.api.reiniciar_sistema();
        } else if (respuesta.status === 'error') {
          mostrarAlerta('ERROR CRÍTICO', respuesta.mensaje, 'error');
        }
      } else {
        mostrarAlerta('MODO NAVEGADOR', 'La instalación de parches requiere el Cliente de Escritorio de CAIN.', 'warning');
      }
    });
  }

  return container;
}