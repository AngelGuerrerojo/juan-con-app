// src/views/config.js
import { t, cambiarIdioma, obtenerIdiomaActual } from '../utils/i18n.js';
import { mostrarAlerta } from '../utils/alerts.js';

export function renderConfig() {
  const container = document.createElement('div');
  container.className = 'xp-config-panel';
  
  container.style.backgroundColor = '#ece9d8';
  container.style.padding = '15px';
  container.style.fontFamily = 'Tahoma, "Segoe UI", sans-serif';
  container.style.height = '100%';
  container.style.color = '#000';

  const l = obtenerIdiomaActual() || 'es';
  const filtroDesactivado = localStorage.getItem('juancon_disable_crt') === 'true';

  container.innerHTML = `
    <fieldset style="border: 1px solid #dcd9c6; border-radius: 3px; padding: 10px 15px; margin-bottom: 15px;">
      <legend style="color: #0055e5; font-weight: bold; font-size: 12px; padding: 0 5px;">${t('config.lang_title')}</legend>
      <label style="font-size: 11px; display: block; margin-bottom: 5px; font-weight: bold;">${t('config.lang_desc')}</label>
      <select id="selectIdioma" style="width: 100%; padding: 4px; border: 1px solid #7a9ea9; font-family: Tahoma; font-size: 12px;">
        <option value="es">Español</option>
        <option value="en">English</option>
      </select>
    </fieldset>

    <fieldset style="border: 1px solid #dcd9c6; border-radius: 3px; padding: 10px 15px; margin-bottom: 15px;">
      <legend style="color: #0055e5; font-weight: bold; font-size: 12px; padding: 0 5px;">${t('config.access_title')}</legend>
      <p style="font-size: 10px; color: #555; margin-top: 0; margin-bottom: 8px;">${t('config.access_desc')}</p>
      <label style="font-size: 11px; display: flex; align-items: center; gap: 8px; cursor: pointer;">
        <input type="checkbox" id="checkCrt" ${filtroDesactivado ? 'checked' : ''}>
        ${t('config.access_crt')}
      </label>
    </fieldset>

    <fieldset style="border: 1px solid #dcd9c6; border-radius: 3px; padding: 10px 15px; margin-bottom: 15px;">
      <legend style="color: #0055e5; font-weight: bold; font-size: 12px; padding: 0 5px;">${t('config.update_title')}</legend>
      <p style="font-size: 11px; margin-top: 0; margin-bottom: 10px;">${t('config.update_desc')}</p>
      <div style="text-align: right;">
        <button id="btnInstalarParche" style="background: linear-gradient(to bottom, #f2f2f2, #ebebeb); border: 1px solid #707070; border-radius: 3px; padding: 4px 15px; font-family: Tahoma; font-size: 12px; cursor: pointer;">
          ${t('config.btn_patch')}
        </button>
      </div>
    </fieldset>
    
    <div style="text-align: right; margin-top: 20px;">
        <span style="font-size: 10px; color: #888; float: left; margin-top: 5px;">Juan-CON OS v2.1.2</span>
    </div>
  `;

  // --- EVENTOS ---
  const selectIdioma = container.querySelector('#selectIdioma');
  selectIdioma.value = l;
  
  // Guardado permanente del idioma
  selectIdioma.addEventListener('change', (e) => {
    const nuevoIdioma = e.target.value;
    localStorage.setItem('juancon_idioma', nuevoIdioma);
    cambiarIdioma(nuevoIdioma);
    window.location.reload();
  });

  // Guardado permanente del filtro CRT
  container.querySelector('#checkCrt').addEventListener('change', (e) => {
    const desactivar = e.target.checked;
    localStorage.setItem('juancon_disable_crt', desactivar);
    if (desactivar) {
      document.body.classList.add('no-crt');
    } else {
      document.body.classList.remove('no-crt');
    }
  });

  const btnParche = container.querySelector('#btnInstalarParche');
  btnParche.addEventListener('click', async () => {
    if (window.pywebview) {
      const respuesta = await window.pywebview.api.instalar_parche();
      if (respuesta.status === 'success') {
        await mostrarAlerta('ACTUALIZACIÓN', respuesta.mensaje, 'success');
        window.pywebview.api.reiniciar_sistema();
      } else if (respuesta.status === 'error') {
        mostrarAlerta('ERROR', respuesta.mensaje, 'error');
      }
    } else {
      mostrarAlerta('AVISO', 'Requiere Cliente de Escritorio de CAIN.', 'warning');
    }
  });

  return container;
}