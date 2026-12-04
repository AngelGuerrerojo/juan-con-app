// src/views/personaje.js
import { navegar } from '../main.js';
import { 
  blasfemiasData, 
  agendas, 
  sinMarks,
  virtudesData,
  quirksData
} from '../utils/cainData.js';
import { state, setPersonajeActivo } from '../store.js';
import imgDefaultAvatar from '../assets/exorcist.png';
import { reproducirMahoraga } from '../assets/mahoraga-audio.js';
import { mostrarAlerta, mostrarConfirmacion } from '../utils/alerts.js';
import { t, cambiarIdioma, obtenerIdiomaActual } from '../utils/i18n.js';

export function renderPersonaje() {
  const container = document.createElement('div');
  container.className = 'xp-dossier-app d-flex';
  const l = obtenerIdiomaActual();

  container.style.height = "100%";
  container.style.overflow = "hidden"; 

  // Variables de Estado Dinámicas
  let blasphemiesState = [{ blasfemia: '', quirk: '' }]; 
  const keysBlasfemias = Object.keys(blasfemiasData);

  const style = document.createElement('style');
  style.innerHTML = `
    .xp-dossier-app { background-color: #ece9d8; font-family: Tahoma, 'Segoe UI', sans-serif; color: #000; width: 100%; }
    .sidebar-pjs { width: 250px; min-width: 250px; background: #ece9d8; border-right: 1px solid #716f64; display: flex; flex-direction: column; height: 100%; }
    .sidebar-header { background: linear-gradient(to right, #0058e6, #3a93ff); color: white; font-weight: bold; padding: 5px 10px; font-size: 12px; display: flex; align-items: center; justify-content: space-between; }
    .lista-scroll { flex-grow: 1; overflow-y: auto; background: #fff; border: 2px inset #dcd9c6; margin: 10px; }
    .pj-item { display: flex; align-items: center; padding: 5px; border-bottom: 1px solid #eee; cursor: pointer; }
    .pj-item:hover { background: #316ac5; color: #fff; }
    .pj-item.activo { background: #0a246a; color: #fff; }
    .pj-foto { width: 35px; height: 35px; object-fit: cover; border: 1px solid #ccc; margin-right: 10px; background: #fff; }
    .pj-info { display: flex; flex-direction: column; overflow: hidden; }
    .pj-nombre { font-size: 12px; font-weight: bold; margin: 0; white-space: nowrap; text-overflow: ellipsis; overflow: hidden; }
    .pj-faccion { font-size: 10px; opacity: 0.8; }
    .sidebar-actions { padding: 10px; display: flex; flex-direction: column; gap: 5px; }

    .hoja-central-wrapper { flex-grow: 1; overflow-y: auto; padding: 20px; background: #fff; position: relative; }
    .xp-fieldset { border: 1px solid #dcd9c6; border-radius: 3px; padding: 15px; margin-bottom: 20px; background: #f5f4ea; }
    .xp-legend { color: #0055e5; font-weight: bold; font-size: 12px; padding: 0 5px; }
    .xp-label { font-size: 11px; font-weight: bold; color: #333; margin-bottom: 3px; display: block; }
    .xp-input { width: 100%; padding: 3px 5px; border: 1px solid #7a9ea9; font-family: Tahoma; font-size: 12px; }
    .xp-input[type="number"] { text-align: right; }
    .xp-btn { background: linear-gradient(to bottom, #f2f2f2, #ebebeb); border: 1px solid #707070; border-radius: 3px; padding: 4px 12px; font-family: Tahoma; font-size: 12px; cursor: pointer; color: #000; }
    .xp-btn:hover { background: #e5f1fb; border-color: #0078d7; }
    
    .foto-preview { width: 140px; height: 140px; object-fit: cover; border: 2px inset #dcd9c6; background: #fff; }

    .talisman-slash { display: inline-block; width: 12px; height: 25px; margin: 0 2px; border-right: 3px solid #ccc; transform: skewX(-20deg); cursor: pointer; }
    .talisman-slash[data-marcado="true"] { border-color: #e06352; }
    .habilidad-card { background: #fff; border: 1px solid #7a9ea9; padding: 10px; margin-bottom: 10px; }
  `;
  container.appendChild(style);

  container.innerHTML += `
    <div class="sidebar-pjs">
      <div class="sidebar-header">
        <span>${t('sidebar.titulo') || 'CAIN SYSTEM'}</span>
        <button id="btn-volver" class="xp-btn" style="padding: 1px 5px;">X</button>
      </div>
      <div id="lista-pjs" class="lista-scroll"><div class="text-center small mt-3 text-muted">${t('sidebar.cargando')}</div></div>
      <div class="sidebar-actions">
        <button id="btn-nuevo-pj" class="xp-btn">${t('sidebar.btn_nuevo')}</button>
        <button id="btn-importar-pj" class="xp-btn">${t('sidebar.btn_importar')}</button>
        <button id="btn-cambiar-idioma" class="xp-btn">🌐 IDIOMA / LANG</button>
      </div>
    </div>

    <div class="hoja-central-wrapper">
      <div id="hoja-vacia" class="h-100 d-flex flex-column align-items-center justify-content-center">
        <h3 style="color: #ccc; font-size: 24px; font-weight: bold;">${t('hoja.vacia_titulo')}</h3>
        <p style="color: #999; font-size: 12px;">${t('hoja.vacia_desc')}</p>
      </div>

      <div id="hoja-contenido" class="container-fluid d-none" style="max-width: 1000px; padding: 0;">
        <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end;">
          <h2 style="margin: 0; font-size: 20px; color: #000; font-weight: bold;">${t('hoja.titulo_activo') || 'FORMULARIO DE OPERATIVO'}</h2>
          <span style="font-size: 10px; color: #666; font-weight: bold;">REF: CAIN-77B</span>
        </div>
        
        <!-- DATOS PERSONALES -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend">${l === 'es' ? 'Datos Personales' : 'Personal Data'}</legend>
          <div class="row g-3">
            <div class="col-md-4"><label class="xp-label">${l === 'es' ? 'DESIGNACIÓN (NOMBRE):' : 'DESIGNATION (NAME):'}</label><input id="nombre" class="xp-input" type="text"></div>
            <div class="col-md-2"><label class="xp-label">${l === 'es' ? 'EDAD:' : 'AGE:'}</label><input id="edad" class="xp-input" type="number" min="0"></div>
            <div class="col-md-4"><label class="xp-label">${l === 'es' ? 'FACCIÓN / CARGO:' : 'FACTION / ROLE:'}</label><input id="faccion" class="xp-input" type="text"></div>
            <div class="col-md-2"><label class="xp-label" style="color: #c41e06;">CAT:</label><input id="categoria" class="xp-input fw-bold" type="number" min="1" max="5" value="1" style="color: #c41e06;"></div>
          </div>
          <div class="row g-3 mt-1">
            <div class="col-md-3"><label class="xp-label">${l === 'es' ? 'SEXO / GÉNERO:' : 'SEX / GENDER:'}</label><input id="sexo" class="xp-input" type="text"></div>
            <div class="col-md-2"><label class="xp-label">${l === 'es' ? 'ALTURA:' : 'HEIGHT:'}</label><input id="altura" class="xp-input" type="text"></div>
            <div class="col-md-2"><label class="xp-label">${l === 'es' ? 'PESO:' : 'WEIGHT:'}</label><input id="peso" class="xp-input" type="text"></div>
            <div class="col-md-3"><label class="xp-label">${l === 'es' ? 'CABELLO:' : 'HAIR:'}</label><input id="cabello" class="xp-input" type="text"></div>
            <div class="col-md-2"><label class="xp-label">${l === 'es' ? 'OJOS:' : 'EYES:'}</label><input id="ojos" class="xp-input" type="text"></div>
          </div>
          <div class="row g-3 mt-3 align-items-center">
            <div class="col-md-8">
              <label class="xp-label">${l === 'es' ? 'FOTO DEL OPERATIVO:' : 'OPERATIVE PHOTO:'}</label>
              <div class="d-flex gap-2 mt-1">
                <button id="btnSubirFoto" type="button" class="xp-btn">${l === 'es' ? 'Examinar...' : 'Browse...'}</button>
                <button id="btnQuitarFoto" type="button" class="xp-btn">${l === 'es' ? 'Quitar' : 'Remove'}</button>
                <input id="fotoInput" type="file" accept="image/*" class="d-none">
              </div>
              <div class="mt-3"><label class="xp-label">${l === 'es' ? 'NOTAS FÍSICAS / DESCRIPCIÓN:' : 'PHYSICAL NOTES / DESCRIPTION:'}</label><textarea id="descripcion" class="xp-input" rows="3"></textarea></div>
            </div>
            <div class="col-md-4 text-center"><img id="fotoPreview" src="${imgDefaultAvatar}" alt="Foto" class="foto-preview"></div>
          </div>
        </fieldset>

        <!-- EVALUACIÓN DE HABILIDADES -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend">${l === 'es' ? 'Evaluación de Habilidades' : 'Skill Evaluation'}</legend>
          <div class="row text-center g-2">
            <div class="col-6 col-md-2"><label class="xp-label">FORCE</label><input id="fuerza" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">CONDITIONING</label><input id="agilidad" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">COORDINATION</label><input id="percepcion" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">COVERT</label><input id="voluntad" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">INTERFACING</label><input id="interfacing" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">INVESTIGATION</label><input id="investigation" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">SURVEILLANCE</label><input id="surveillance" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">NEGOTIATION</label><input id="negotiation" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">AUTHORITY</label><input id="authority" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
            <div class="col-6 col-md-2"><label class="xp-label">CONNECTION</label><input id="connection" class="xp-input text-center fw-bold" type="number" min="0" value="0"></div>
          </div>
        </fieldset>

        <!-- MANIFESTACIONES (DINÁMICAS) -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend">${l === 'es' ? 'Manifestaciones (Blasphemies)' : 'Manifestations (Blasphemies)'}</legend>
          <div id="blasphemies-list-container"></div>
          <button id="btn-add-blasphemy" class="xp-btn mt-2" style="color:#0055e5;">+ ${l === 'es' ? 'Añadir Manifestación' : 'Add Manifestation'}</button>
          
          <hr style="border-color: #ccc; margin: 15px 0;">
          
          <div class="row mt-3">
            <div class="col-md-5 border-end">
              <label class="xp-label">${l === 'es' ? '1. ORIGEN DE PODER:' : '1. POWER ORIGIN:'}</label>
              <select id="selectBlasfemiaHabilidad" class="xp-input mb-2">
                <option selected disabled value="">${l === 'es' ? '[ SELECCIONAR FUENTE ]' : '[ SELECT SOURCE ]'}</option>
              </select>
              <label class="xp-label">${l === 'es' ? '2. HABILIDAD A EXTRAER:' : '2. ABILITY TO EXTRACT:'}</label>
              <select id="selectHabilidad" class="xp-input mb-2">
                <option selected disabled value="">${l === 'es' ? '[ SELECCIONAR HABILIDAD ]' : '[ SELECT ABILITY ]'}</option>
              </select>

              <div id="previewHabilidad" class="p-2 mb-2" style="background: #fff; border: 1px solid #7a9ea9; display: none;">
                <h6 id="previewHabTitulo" class="fw-bold mb-1" style="font-size:12px;"></h6>
                <div id="previewHabTags" class="mb-1" style="font-size:10px;"></div>
                <p id="previewHabDesc" class="mb-0" style="font-size: 11px;"></p>
              </div>
              <button id="btnAgregarHabilidad" class="xp-btn w-100 fw-bold">${l === 'es' ? 'Agregar al Expediente' : 'Add to Dossier'}</button>
            </div>
            <div class="col-md-7 ps-md-3">
              <label class="xp-label">${l === 'es' ? 'PODERES AUTORIZADOS ACTIVOS:' : 'ACTIVE AUTHORIZED POWERS:'}</label>
              <div id="inventarioHabilidades" style="min-height:150px; max-height:250px; overflow-y:auto; border: 1px inset #dcd9c6; background: #fff; padding: 5px;"></div>
            </div>
          </div>
        </fieldset>

        <!-- AGENDA -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend">${l === 'es' ? 'Directiva Operativa (Agenda)' : 'Operative Directive (Agenda)'}</legend>
          <div class="row">
            <div class="col-md-5 border-end">
              <label class="xp-label">${l === 'es' ? 'AGENDA ASIGNADA:' : 'ASSIGNED AGENDA:'}</label>
              <select id="agenda" class="xp-input mb-2"><option selected disabled value="">${l === 'es' ? '[ ASIGNAR AGENDA ]' : '[ ASSIGN AGENDA ]'}</option></select>
              <div id="agendaDetails" class="mb-2 p-2" style="display: none; background-color: #ffffe0; border: 1px solid #e6c200;"></div>
              <label class="xp-label">${l === 'es' ? 'HABILIDADES DESBLOQUEADAS:' : 'UNLOCKED ABILITIES:'}</label>
              <select id="selectHabilidadAgenda" class="xp-input mb-2"><option selected disabled value="">${l === 'es' ? '[ SELECCIONAR HABILIDAD ]' : '[ SELECT ABILITY ]'}</option></select>
              <button id="btnAgregarHabilidadAgenda" class="xp-btn w-100 fw-bold">${l === 'es' ? 'Incorporar Habilidad' : 'Add Ability'}</button>
            </div>
            <div class="col-md-7 ps-md-3">
              <label class="xp-label">${l === 'es' ? 'INVENTARIO DE HABILIDADES (AGENDA):' : 'ABILITY INVENTORY (AGENDA):'}</label>
              <div id="inventarioHabilidadesAgenda" style="min-height:150px; max-height:250px; overflow-y:auto; border: 1px inset #dcd9c6; background: #fff; padding: 5px;"></div>
            </div>
          </div>
        </fieldset>

        <!-- RECURSOS (SIN LÍMITE DE PSYCHE) -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend">${l === 'es' ? 'Recursos Operativos y Equipo' : 'Operational Resources & Kit'}</legend>
          <div class="row text-center mb-3">
            <div class="col-4">
              <label class="xp-label">KIT POINTS</label>
              <input id="kitPoints" type="number" class="xp-input text-center" min="0" value="5">
            </div>
            <div class="col-4">
              <label class="xp-label" style="color: #008000;">SCRIP</label>
              <input id="scrip" type="number" class="xp-input text-center fw-bold" min="0" value="0" style="color: #008000;">
            </div>
            <div class="col-4">
              <label class="xp-label" style="color: #0055e5;">PSYCHE B.</label>
              <input id="psycheBursts" type="number" class="xp-input text-center fw-bold" min="0" value="3" style="color: #0055e5;">
            </div>
          </div>
          <div>
            <label class="xp-label">${l === 'es' ? 'INVENTARIO FÍSICO Y NOTAS:' : 'PHYSICAL INVENTORY & NOTES:'}</label>
            <textarea id="inventario" class="xp-input" rows="3"></textarea>
          </div>
        </fieldset>

        <!-- CORRUPCIÓN (SIN CAP DINÁMICO) -->
        <fieldset class="xp-fieldset">
          <legend class="xp-legend" style="color: #c41e06;">${l === 'es' ? 'Corrupción y Sin Marks' : 'Corruption & Sin Marks'}</legend>
          <div class="row">
            <div class="col-md-4 text-center d-flex flex-column justify-content-center align-items-center border-end">
              <h5 style="font-weight:bold; font-size: 14px; color:#c41e06; display:flex; align-items:center; gap:5px;">
                ${l === 'es' ? 'LÍMITE DE SIN:' : 'SIN CAP:'}
                <input id="sinCapInput" type="number" class="xp-input text-center fw-bold" value="10" min="1" style="width: 50px; color: #c41e06;">
              </h5>
              <div id="sinContainer" class="d-flex flex-wrap justify-content-center mt-2" style="gap: 5px;"></div>
            </div>
            <div class="col-md-8 ps-md-3">
              <div class="row">
                <div class="col-md-6 border-end">
                  <label class="xp-label">${l === 'es' ? 'ANOMALÍA (MARCA):' : 'ANOMALY (MARK):'}</label>
                  <select id="selectMarcaPrincipal" class="xp-input mb-2"><option selected disabled value="">${l === 'es' ? '[ SELECCIONAR ]' : '[ SELECT ]'}</option></select>
                  <label class="xp-label">${l === 'es' ? 'MANIFESTACIÓN:' : 'MANIFESTATION:'}</label>
                  <select id="selectSubMarca" class="xp-input mb-2"><option selected disabled value="">${l === 'es' ? '[ SELECCIONAR ]' : '[ SELECT ]'}</option></select>
                  <button id="btnAgregarMarca" class="xp-btn w-100">${l === 'es' ? 'Registrar Marca' : 'Register Mark'}</button>
                </div>
                <div class="col-md-6 ps-md-3">
                  <label class="xp-label" style="color: #c41e06;">${l === 'es' ? 'HISTORIAL DE MUTACIÓN:' : 'MUTATION HISTORY:'}</label>
                  <div id="inventarioMarcas" style="min-height:100px; max-height:150px; overflow-y:auto; border: 1px inset #ccc; background: #fff; padding: 5px;"></div>
                </div>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset class="xp-fieldset" id="box-virtudes">
          <legend class="xp-legend" id="header-virtudes">${l === 'es' ? 'Vínculo con Virtudes' : 'Virtue Bond'}</legend>
          <div class="row">
            <div class="col-md-4 border-end">
              <label class="xp-label">${l === 'es' ? 'VIRTUD ASIGNADA:' : 'ATTUNED VIRTUE:'}</label>
              <select id="selectVirtud" class="xp-input mb-2">
                <option value="">${l === 'es' ? '[ SIN VÍNCULO ACORDADO ]' : '[ NO BOND AGREED ]'}</option>
                ${Object.keys(virtudesData).map(k => `<option value="${k}">${k} — ${virtudesData[k].titulo}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-8 ps-md-3">
              <label class="xp-label">${l === 'es' ? 'PROGRESIÓN DE VÍNCULO Y DIRECTIVAS:' : 'BOND PROGRESSION & DIRECTIVES:'}</label>
              <div id="inventarioBond" class="p-2" style="background: #fff; border: 1px inset #ccc; min-height:80px; font-size: 11px;">
                <small style="color: #999;">${l === 'es' ? '[ ESPERANDO SELECCIÓN ]' : '[ AWAITING SELECTION ]'}</small>
              </div>
            </div>
          </div>
        </fieldset>
        
        <div class="d-flex justify-content-end gap-2 mt-4 mb-5">
          <button id="eliminarBtn" class="xp-btn" style="color: #c41e06; font-weight: bold;">${t('hoja.btn_eliminar') || 'Eliminar'}</button>
          <button id="exportarBtn" class="xp-btn fw-bold">${t('hoja.btn_exportar') || 'Exportar'}</button>
          <button id="guardarBtn" class="xp-btn fw-bold" style="border-color: #0055e5;">${t('hoja.btn_guardar') || 'Guardar Registro'}</button>
        </div>
      </div>
    </div>
  `;

// --- LÓGICA DE BLASFEMIAS DINÁMICAS Y QUIRKS ---
  const renderPasiva = (blasfemiaKey, quirkIdx, infoDiv, colorText) => {
    if (!blasfemiasData[blasfemiaKey]) return;

    const pasivaRaw = blasfemiasData[blasfemiaKey].pasiva;
    const splitIdx = pasivaRaw.indexOf(':');
    const pasivaOriginalHtml = splitIdx > -1 
      ? `<u style="font-weight:bold;">${pasivaRaw.substring(0, splitIdx)}:</u> <span>${pasivaRaw.substring(splitIdx + 1)}</span>`
      : `<span>${pasivaRaw}</span>`;

    if (quirkIdx !== "" && quirksData[blasfemiaKey] && quirksData[blasfemiaKey][quirkIdx]) {
      const q = quirksData[blasfemiaKey][quirkIdx];
      
      const textoReemplazo = q.reemplaza.toLowerCase();
      const esAdicion = textoReemplazo.includes('add') || textoReemplazo.includes('complement') || textoReemplazo.includes('suma');

      if (esAdicion) {
        infoDiv.querySelector('.pasiva-b').innerHTML = `
          ${pasivaOriginalHtml}
          <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #ccc;">
            <span style="color:${colorText}; font-size:10px; display:block; font-weight:bold;">[${l === 'es' ? 'SE AÑADE A LA PASIVA' : 'ADDS TO EXISTING PASSIVE'}]</span>
            <u style="font-weight:bold;">${q.titulo}:</u> <span>${q.descripcion}</span>
          </div>`;
      } else {
        infoDiv.querySelector('.pasiva-b').innerHTML = `
          <span style="color:${colorText}; font-size:10px; display:block; font-weight:bold;">[${l === 'es' ? 'REEMPLAZA' : 'REPLACES'}: ${q.reemplaza.toUpperCase()}]</span>
          <u style="font-weight:bold;">${q.titulo}:</u> <span>${q.descripcion}</span>`;
      }
    } else {
      infoDiv.querySelector('.pasiva-b').innerHTML = pasivaOriginalHtml;
    }
  };

  const getHabilidadesPermitidas = (blasfemiaKey, quirkIdx) => {
    const bData = blasfemiasData[blasfemiaKey];
    if (!bData) return [];
    if (quirkIdx !== "" && quirksData[blasfemiaKey] && quirksData[blasfemiaKey][quirkIdx]) {
      const q = quirksData[blasfemiaKey][quirkIdx];
      if (q.habilidadesPermitidas) return q.habilidadesPermitidas;
      if (q.habilidades) return q.habilidades;
    }
    return bData.habilidades || [];
  };

  const actualizarDropdownOrigenes = () => {
    const selOrigen = container.querySelector('#selectBlasfemiaHabilidad');
    selOrigen.innerHTML = `<option selected disabled value="">${l === 'es' ? '[ SELECCIONAR FUENTE ]' : '[ SELECT SOURCE ]'}</option>`;
    blasphemiesState.forEach((b, i) => {
      if (b.blasfemia) {
        selOrigen.add(new Option(`Manifestation ${i + 1}: ${b.blasfemia}`, i));
      }
    });
    container.querySelector('#selectHabilidad').innerHTML = `<option selected disabled value="">${l === 'es' ? '[ SELECCIONAR HABILIDAD ]' : '[ SELECT ABILITY ]'}</option>`;
    container.querySelector('#previewHabilidad').style.display = 'none';
  };

  const renderBlasphemiesList = () => {
    const listContainer = container.querySelector('#blasphemies-list-container');
    listContainer.innerHTML = '';

    blasphemiesState.forEach((data, idx) => {
      const colorText = idx % 2 === 0 ? '#c41e06' : '#0055e5'; 
      
      let optionsB = `<option selected disabled value="">${l === 'es' ? '[ NO ASIGNADA ]' : '[ UNASSIGNED ]'}</option>`;
      keysBlasfemias.forEach(k => { optionsB += `<option value="${k}" ${data.blasfemia === k ? 'selected' : ''}>${k}</option>`; });

      let optionsQ = `<option value="" ${data.quirk === '' ? 'selected' : ''}>${l === 'es' ? '[ PASIVA ORIGINAL ]' : '[ ORIGINAL PASSIVE ]'}</option>`;
      if (data.blasfemia && quirksData[data.blasfemia]) {
        quirksData[data.blasfemia].forEach((q, qIdx) => { 
          optionsQ += `<option value="${qIdx}" ${String(data.quirk) === String(qIdx) ? 'selected' : ''}>${q.titulo}</option>`; 
        });
      }

      const rowHtml = `
        <div class="row mb-3 pb-2 border-bottom position-relative">
          ${idx > 0 ? `<button class="text-danger btn-remove-blasfemia" style="position: absolute; top:0; right:0; background:none; border:none; width:auto; font-weight:bold; cursor:pointer;" title="Remover">X</button>` : ''}
          <div class="col-md-6 border-end">
            <label class="xp-label" style="color: ${colorText};">MANIFESTATION ${idx + 1}:</label>
            <div class="d-flex align-items-center gap-2 mt-1 mb-2">
              <select class="xp-input sel-blasfemia" style="color:${colorText}; font-weight:bold;">${optionsB}</select>
              <div class="logo-blasfemia" style="width: 35px; height: 35px; border: 1px solid #7a9ea9; background: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; overflow:hidden;">?</div>
            </div>
            <div class="quirk-container mb-2" style="display: ${data.blasfemia && quirksData[data.blasfemia]?.length > 0 ? 'block' : 'none'};">
              <label class="xp-label">${l === 'es' ? 'QUIRK / MODIFICADOR:' : 'QUIRK / MODIFIER:'}</label>
              <select class="xp-input sel-quirk">${optionsQ}</select>
            </div>
          </div>
          <div class="col-md-6 ps-md-3">
            <div class="info-blasfemia" style="display: ${data.blasfemia ? 'block' : 'none'}; background: #fff; border: 1px solid #ccc; padding: 5px; height:100%;">
              <p class="desc-b mb-1" style="font-size: 11px; color:#555;"></p>
              <div class="pasiva-b" style="font-size: 11px; color:#000;"></div>
            </div>
          </div>
        </div>
      `;
      
      const div = document.createElement('div');
      div.innerHTML = rowHtml;
      const rowNode = div.firstElementChild;
      listContainer.appendChild(rowNode);

      // Event Listeners por fila
      const selB = rowNode.querySelector('.sel-blasfemia');
      const selQ = rowNode.querySelector('.sel-quirk');
      const btnRm = rowNode.querySelector('.btn-remove-blasfemia');
      const logo = rowNode.querySelector('.logo-blasfemia');
      const infoDiv = rowNode.querySelector('.info-blasfemia');

      if (data.blasfemia && blasfemiasData[data.blasfemia]) {
        logo.innerHTML = `<img src="${blasfemiasData[data.blasfemia].logo}" style="width:100%; height:100%; object-fit:cover;">`;
        infoDiv.querySelector('.desc-b').textContent = blasfemiasData[data.blasfemia].descripcionBase;
        renderPasiva(data.blasfemia, data.quirk, infoDiv, colorText);
        if (data.blasfemia === 'BIND') {
          logo.style.cursor = 'pointer';
          logo.onclick = () => reproducirMahoraga();
        }
      }

      selB.addEventListener('change', (e) => {
        blasphemiesState[idx].blasfemia = e.target.value;
        blasphemiesState[idx].quirk = ''; 
        renderBlasphemiesList();
      });

      selQ.addEventListener('change', (e) => {
        blasphemiesState[idx].quirk = e.target.value;
        renderBlasphemiesList();
      });

      if (btnRm) {
        btnRm.addEventListener('click', () => {
          blasphemiesState.splice(idx, 1);
          renderBlasphemiesList();
        });
      }
    });

    actualizarDropdownOrigenes();
  };

  container.querySelector('#btn-add-blasphemy').addEventListener('click', () => {
    blasphemiesState.push({ blasfemia: '', quirk: '' });
    renderBlasphemiesList();
  });

  // Evento de Filtro de Habilidades
  const selHabilidadOrigen = container.querySelector('#selectBlasfemiaHabilidad');
  const selectHabilidad = container.querySelector('#selectHabilidad');
  const previewDiv = container.querySelector('#previewHabilidad');

  selHabilidadOrigen.addEventListener('change', (e) => {
    const idx = e.target.value;
    const bState = blasphemiesState[idx];
    const permitidas = getHabilidadesPermitidas(bState.blasfemia, bState.quirk);
    
    selectHabilidad.innerHTML = `<option selected disabled value="">${l === 'es' ? '[ SELECCIONAR HABILIDAD ]' : '[ SELECT ABILITY ]'}</option>`;
    previewDiv.style.display = 'none';
    
    permitidas.forEach((hab, habIdx) => {
      const nombreCorto = hab.split('(')[0].trim() || hab.split(':')[0].trim();
      selectHabilidad.add(new Option(nombreCorto, habIdx));
    });
  });

  selectHabilidad.addEventListener('change', (e) => {
    const idx = selHabilidadOrigen.value;
    const habIdx = e.target.value;
    const habRaw = getHabilidadesPermitidas(blasphemiesState[idx].blasfemia, blasphemiesState[idx].quirk)[habIdx];
    const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);

    if (match) {
      previewDiv.querySelector('#previewHabTitulo').textContent = match[1].trim();
      const tags = match[2] ? match[2].trim().split(',').map(t => `<span style="border:1px solid #ccc; padding:2px; margin-right:3px; background:#f0f0f0;">${t.trim()}</span>`).join('') : '';
      previewDiv.querySelector('#previewHabTags').innerHTML = tags;
      previewDiv.querySelector('#previewHabDesc').textContent = match[3].trim();
    } else {
      previewDiv.querySelector('#previewHabTitulo').textContent = habRaw.split('(')[0] || (l === 'es' ? 'Habilidad' : 'Ability');
      previewDiv.querySelector('#previewHabTags').innerHTML = '';
      previewDiv.querySelector('#previewHabDesc').textContent = habRaw;
    }
    previewDiv.style.display = 'block';
  });

  const agregarTarjetaHabilidad = (habRaw) => {
    const div = document.createElement('div');
    div.className = 'habilidad-card';
    div.style.borderLeft = '4px solid #0055e5';
    const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);
    let titulo = l === 'es' ? "Habilidad" : "Ability"; let tags = ""; let desc = habRaw;
    if(match) { titulo = match[1].trim(); tags = match[2] ? match[2].trim() : ''; desc = match[3].trim(); }
    else { titulo = habRaw.split('(')[0] || (l === 'es' ? "Habilidad" : "Ability"); }

    const badgeHTML = tags ? `<span style="font-size:10px; color:#666;">[${tags}]</span>` : '';
    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-1">
        <div><strong style="font-size:12px;">${titulo}</strong> <br>${badgeHTML}</div>
        <button type="button" class="btn text-danger fw-bold p-0" style="border: none; background:none;">X</button>
      </div>
      <div contenteditable="true" class="habilidad-edit" style="font-size: 11px; outline: none; border-bottom: 1px dotted #ccc; padding-bottom:5px;">${desc}</div>
      <span class="habilidad-texto d-none">${habRaw}</span>
    `;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector('#inventarioHabilidades').appendChild(div);
  };

  container.querySelector('#btnAgregarHabilidad').addEventListener('click', () => {
    const origIdx = selHabilidadOrigen.value;
    const habIdx = selectHabilidad.value;
    if (!origIdx || !habIdx) return;
    const habRaw = getHabilidadesPermitidas(blasphemiesState[origIdx].blasfemia, blasphemiesState[origIdx].quirk)[habIdx];
    agregarTarjetaHabilidad(habRaw);
  });

  // --- LÓGICA DEL LÍMITE DE SIN DINÁMICO ---
  const sinContainer = container.querySelector('#sinContainer');
  const sinCapInput = container.querySelector('#sinCapInput');
  
  const renderSinSlashes = (cap) => {
    const currentMarcados = Array.from(sinContainer.querySelectorAll('.talisman-slash[data-marcado="true"]')).map(el => el.dataset.index);
    sinContainer.innerHTML = '';
    for(let i = 0; i < cap; i++) {
      const slash = document.createElement('div');
      slash.className = 'talisman-slash';
      slash.dataset.index = i;
      slash.dataset.marcado = currentMarcados.includes(i.toString()) ? "true" : "false"; 
      slash.addEventListener('click', () => {
        slash.dataset.marcado = slash.dataset.marcado === "false" ? "true" : "false";
      });
      sinContainer.appendChild(slash);
    }
  };
  sinCapInput.addEventListener('change', (e) => {
    let newCap = parseInt(e.target.value) || 10;
    if (newCap < 1) { newCap = 1; e.target.value = 1; }
    renderSinSlashes(newCap);
  });


  // --- OTRAS FUNCIONALIDADES BASE (Barra Lateral, Agenda, Guardado) ---
  const listaPjsDiv = container.querySelector('#lista-pjs');
  container.querySelector('#btn-cambiar-idioma').addEventListener('click', () => { cambiarIdioma(l === 'es' ? 'en' : 'es'); });
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  let fotoActualDataUrl = '';
  const actualizarPreviewFoto = (dataUrl = '') => {
    fotoActualDataUrl = dataUrl || '';
    const preview = container.querySelector('#fotoPreview');
    if (preview) preview.src = dataUrl || imgDefaultAvatar;
  };
  const fotoInput = container.querySelector('#fotoInput');
  container.querySelector('#btnSubirFoto').addEventListener('click', () => fotoInput.click());
  container.querySelector('#btnQuitarFoto').addEventListener('click', () => { actualizarPreviewFoto(''); fotoInput.value = ''; });
  fotoInput.addEventListener('change', async () => {
    const file = fotoInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => actualizarPreviewFoto(reader.result || '');
    reader.readAsDataURL(file);
  });

  const cargarLista = async () => {
    if (window.pywebview) {
      const response = await window.pywebview.api.obtener_personajes();
      if (response.status === 'success') {
        listaPjsDiv.innerHTML = '';
        response.data.forEach(pj => {
          const item = document.createElement('div');
          item.className = `pj-item ${state.personajeActivoId === pj.id ? 'activo' : ''}`;
          item.innerHTML = `<img src="${pj.foto || imgDefaultAvatar}" class="pj-foto"><div class="pj-info"><p class="pj-nombre">${pj.nombre || 'Desconocido'}</p><span class="pj-faccion">${pj.faccion || 'Clasificado'}</span></div>`;
          item.addEventListener('click', async () => {
            const res = await window.pywebview.api.cargar_personaje(pj.id);
            if (res.status === 'success') { 
              setPersonajeActivo(pj.id, res.data); 
              cargarDatosEnHoja(); 
              cargarLista(); 
              // DISPARADOR: Refresca el resto del OS
              window.dispatchEvent(new CustomEvent('cain_personaje_cambiado'));
            }
          });
          listaPjsDiv.appendChild(item);
        });
      }
    }
  };

  const selectAgenda = container.querySelector('#agenda');
  const selectHabilidadAgenda = container.querySelector('#selectHabilidadAgenda');
  Object.keys(agendas).forEach(k => selectAgenda.add(new Option(agendas[k].name, k)));
  selectAgenda.addEventListener('change', () => {
    const val = selectAgenda.value;
    const det = container.querySelector('#agendaDetails');
    selectHabilidadAgenda.innerHTML = '<option selected disabled value="">...</option>';
    det.innerHTML = '';
    if (!val) { det.style.display = 'none'; return; }
    const data = agendas[val];
    let html = `<div style="font-size:10px; border-bottom:1px solid #ccc; font-weight:bold;">${l === 'es' ? 'DIRECTIVAS DE RECOMPENSA' : 'REWARD DIRECTIVES'}</div>`;
    html += `<div style="font-weight:bold; font-size:12px;">${data.name}</div><ul style="padding-left:15px; font-size:11px; margin-bottom:0;">`;
    data.items.forEach(it => html += `<li>${it}</li>`);
    det.innerHTML = html + `</ul>`;
    det.style.display = 'block';
    if(data.habilidades) data.habilidades.forEach((hab, index) => selectHabilidadAgenda.add(new Option(hab.split(':')[0].trim(), index)));
  });

  container.querySelector('#btnAgregarHabilidadAgenda').addEventListener('click', () => {
    const valAgenda = selectAgenda.value;
    const index = selectHabilidadAgenda.value;
    if (!valAgenda || !index) return;
    const habRaw = agendas[valAgenda].habilidades[index];
    const div = document.createElement('div');
    div.className = 'habilidad-card'; div.style.borderLeft = '4px solid #e6c200';
    const match = habRaw.match(/^([^:]+):\s*([\s\S]*)$/);
    let titulo = l === 'es' ? "Habilidad" : "Ability"; let desc = habRaw;
    if(match) { titulo = match[1].trim(); desc = match[2].trim(); } else { titulo = habRaw.split(':')[0] || "Habilidad"; }
    div.innerHTML = `<div class="d-flex justify-content-between align-items-start mb-1"><div><strong style="font-size:12px;">${titulo}</strong></div><button type="button" class="btn text-danger fw-bold p-0" style="border: none; background:none;">X</button></div><div contenteditable="true" class="habilidad-edit" style="font-size: 11px; outline: none; border-bottom: 1px dotted #ccc; padding-bottom:5px;">${desc}</div><span class="habilidad-texto d-none">${habRaw}</span>`;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector('#inventarioHabilidadesAgenda').appendChild(div);
  });

  const agregarItemInventarioBasico = (texto, contenedorId, className) => {
    const div = document.createElement('div');
    div.className = 'd-flex justify-content-between align-items-center mb-1 pb-1'; div.style.borderBottom = '1px solid #eee'; div.contentEditable = true;
    div.innerHTML = `<span class="${className}" style="font-size:11px;">${texto}</span><button contenteditable="false" class="btn text-danger p-0 fw-bold">X</button>`;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector(contenedorId).appendChild(div);
  };

  const selectMarcaPrincipal = container.querySelector('#selectMarcaPrincipal');
  const selectSubMarca = container.querySelector('#selectSubMarca');
  Object.keys(sinMarks).forEach(key => selectMarcaPrincipal.add(new Option(sinMarks[key].titulo, key)));
  selectMarcaPrincipal.addEventListener('change', (e) => {
    selectSubMarca.innerHTML = '<option selected disabled value="">...</option>';
    const chosen = e.target.value;
    if (sinMarks[chosen] && sinMarks[chosen].habilidades) {
      for (const nivel in sinMarks[chosen].habilidades) selectSubMarca.add(new Option(`${l === 'es' ? 'Manifestación Nivel' : 'Manifestation Level'} ${nivel}`, nivel));
    }
  });
  container.querySelector('#btnAgregarMarca').addEventListener('click', () => {
    const marcaKey = selectMarcaPrincipal.value; const nivelElegido = selectSubMarca.value;
    if(!marcaKey || !nivelElegido) return; 
    const marcaData = sinMarks[marcaKey];
    agregarItemInventarioBasico(`<div style="margin-bottom: 2px;"><span style="color:#c41e06; font-weight: bold;">[${marcaData.titulo} - NVL ${nivelElegido}]</span></div><div style="font-size: 10px; color: #666; margin-bottom: 2px; font-style: italic;">${l === 'es' ? 'Apariencia:' : 'Appearance:'} ${marcaData.apariencia}</div><div style="font-size: 11px;">${marcaData.habilidades[nivelElegido]}</div>`, '#inventarioMarcas', 'marca-texto');
  });

  const selectVirtud = container.querySelector('#selectVirtud');
  selectVirtud.addEventListener('change', (e) => {
    const v = e.target.value;
    const inv = container.querySelector('#inventarioBond');
    const boxes = container.querySelectorAll('.xp-fieldset');
    if (!v || !virtudesData[v]) { boxes.forEach(el => el.style.borderColor = '#dcd9c6'); inv.innerHTML = `<small style="color: #999;">...</small>`; return; }
    const data = virtudesData[v];
    boxes.forEach(el => el.style.borderColor = data.color);
    let html = `<div class="mb-1" style="color:${data.color}; font-weight:bold; border-bottom:1px solid #ccc;">STRICTURES:</div><ul style="padding-left:15px; margin-bottom:10px; font-size:11px;">${data.strictures.map(s => `<li>${s}</li>`).join('')}</ul><div class="mb-1" style="color:${data.color}; font-weight:bold; border-bottom:1px solid #ccc;">AVANCES:</div>`;
    data.bondAbilities.forEach((ab) => html += `<div style="font-size:11px; padding-left:5px; border-left:2px solid ${data.color}; margin-bottom: 5px;">${ab}</div>`);
    inv.innerHTML = html + `<div class="mt-2 pt-1" style="border-top:1px dashed #ccc; font-size:11px;"><strong>HIGH BLASPHEMY:</strong> ${data.highBlasphemy}</div>`;
  });

  const cargarDatosEnHoja = () => {
    const d = state.personajeData;
    if (!d) return;

    container.querySelector('#hoja-vacia').classList.replace('d-flex', 'd-none');
    container.querySelector('#hoja-contenido').classList.replace('d-none', 'd-block');

    container.querySelector('#inventarioHabilidades').innerHTML = '';
    container.querySelector('#inventarioHabilidadesAgenda').innerHTML = '';
    container.querySelector('#inventarioMarcas').innerHTML = '';
    
    // Carga Básica
    ['nombre', 'edad', 'faccion', 'sexo', 'altura', 'peso', 'cabello', 'ojos', 'descripcion'].forEach(id => { container.querySelector(`#${id}`).value = d.basic?.[id] || ''; });
    container.querySelector('#categoria').value = d.basic?.categoria || 1;
    actualizarPreviewFoto(d.basic?.foto || '');
    
    // Carga de Atributos
    const dbKeys = ['force', 'conditioning', 'coordination', 'covert', 'interfacing', 'investigation', 'surveillance', 'negotiation', 'authority', 'connection'];
    ['fuerza', 'agilidad', 'percepcion', 'voluntad', 'interfacing', 'investigation', 'surveillance', 'negotiation', 'authority', 'connection'].forEach((id, idx) => {
        container.querySelector(`#${id}`).value = d.atributos?.[dbKeys[idx]] || 0;
    });

    // Carga de Blasfemias Múltiples (Compatibilidad Hacia Atrás Incluida)
    if (d.blasfemias?.lista) {
      blasphemiesState = JSON.parse(JSON.stringify(d.blasfemias.lista));
    } else if (d.blasfemias) {
      blasphemiesState = [];
      if (d.blasfemias.blasfemia1) blasphemiesState.push({ blasfemia: d.blasfemias.blasfemia1, quirk: d.blasfemias.quirk1 || '' });
      if (d.blasfemias.blasfemia2) blasphemiesState.push({ blasfemia: d.blasfemias.blasfemia2, quirk: d.blasfemias.quirk2 || '' });
    }
    if (blasphemiesState.length === 0) blasphemiesState.push({ blasfemia: '', quirk: '' });
    renderBlasphemiesList();

    if(d.blasfemias?.habilidades) d.blasfemias.habilidades.forEach(hab => agregarTarjetaHabilidad(hab));

    if(d.agenda) {
      selectAgenda.value = typeof d.agenda === 'string' ? d.agenda : (d.agenda.seleccionada || '');
      selectAgenda.dispatchEvent(new Event('change'));
      if(d.agenda.habilidades) d.agenda.habilidades.forEach(hab => agregarTarjetaHabilidadAgenda(hab));
    }

    if (d.virtudEnlazada) { selectVirtud.value = d.virtudEnlazada; selectVirtud.dispatchEvent(new Event('change')); }
    
    // Carga Equipo y Recursos (Psyche Libre)
    if(d.equipo) {
      container.querySelector('#kitPoints').value = d.equipo.kitPoints || 5;
      container.querySelector('#scrip').value = d.equipo.scrip || 0;
      container.querySelector('#psycheBursts').value = d.equipo.psycheBursts || 3;
      container.querySelector('#inventario').value = d.equipo.inventario || '';
    }

    // Carga Límite Sin Modificable
    const savedCap = d.sinSystem?.cap || 10;
    sinCapInput.value = savedCap;
    renderSinSlashes(savedCap);
    
    if(d.sinSystem?.puntosSin) d.sinSystem.puntosSin.forEach(idx => { const slash = container.querySelector(`.talisman-slash[data-index="${idx}"]`); if(slash) slash.dataset.marcado = "true"; });
    if(d.sinSystem?.marcas) d.sinSystem.marcas.forEach(marca => agregarItemInventarioBasico(marca, '#inventarioMarcas', 'marca-texto'));
  };

  container.querySelector('#guardarBtn').addEventListener('click', () => {
    const d = state.personajeData;
    const datosPersonaje = {
      ...JSON.parse(JSON.stringify(d)), id: state.personajeActivoId,
      basic: { ...d?.basic, nombre: container.querySelector('#nombre').value, edad: container.querySelector('#edad').value, faccion: container.querySelector('#faccion').value, categoria: container.querySelector('#categoria').value, sexo: container.querySelector('#sexo').value, altura: container.querySelector('#altura').value, peso: container.querySelector('#peso').value, cabello: container.querySelector('#cabello').value, ojos: container.querySelector('#ojos').value, descripcion: container.querySelector('#descripcion').value, foto: fotoActualDataUrl },
      atributos: { force: container.querySelector('#fuerza').value, conditioning: container.querySelector('#agilidad').value, coordination: container.querySelector('#percepcion').value, covert: container.querySelector('#voluntad').value, interfacing: container.querySelector('#interfacing').value, investigation: container.querySelector('#investigation').value, surveillance: container.querySelector('#surveillance').value, negotiation: container.querySelector('#negotiation').value, authority: container.querySelector('#authority').value, connection: container.querySelector('#connection').value },
      blasfemias: {
        lista: blasphemiesState,
        habilidades: Array.from(container.querySelectorAll('#inventarioHabilidades > div')).map(card => card.querySelector('.habilidad-texto').textContent.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/) ? `${card.querySelector('.habilidad-texto').textContent.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/)[1]} (${card.querySelector('.habilidad-texto').textContent.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/)[2] || ''}): ${card.querySelector('.habilidad-edit').textContent.trim()}` : card.querySelector('.habilidad-edit').textContent.trim())
      },
      agenda: { seleccionada: selectAgenda.value, habilidades: Array.from(container.querySelectorAll('#inventarioHabilidadesAgenda > div')).map(card => card.querySelector('.habilidad-texto').textContent.match(/^([^:]+):\s*([\s\S]*)$/) ? `${card.querySelector('.habilidad-texto').textContent.match(/^([^:]+):\s*([\s\S]*)$/)[1]}: ${card.querySelector('.habilidad-edit').textContent.trim()}` : card.querySelector('.habilidad-edit').textContent.trim()) },
      virtudEnlazada: selectVirtud.value,
      equipo: { kitPoints: container.querySelector('#kitPoints').value, scrip: container.querySelector('#scrip').value, psycheBursts: container.querySelector('#psycheBursts').value, inventario: container.querySelector('#inventario').value },
      sinSystem: { cap: parseInt(sinCapInput.value) || 10, puntosSin: Array.from(container.querySelectorAll('.talisman-slash[data-marcado="true"]')).map(n => n.dataset.index), marcas: Array.from(container.querySelectorAll('.marca-texto')).map(n => n.innerHTML) }
    };
    if (window.pywebview) { window.pywebview.api.guardar_personaje(datosPersonaje).then(res => { if (res.status === 'success') { setPersonajeActivo(res.id, datosPersonaje); cargarLista(); } }); } 
    else { setPersonajeActivo(state.personajeActivoId, datosPersonaje); }
  });

  container.querySelector('#btn-nuevo-pj').addEventListener('click', async () => {
    const nuevoData = { basic: { nombre: l === 'es' ? "Agente Nuevo" : "New Agent", faccion: "CASTLE" }, equipo: { scrip: 0, kitPoints: 0, inventario: "" } };
    if (window.pywebview) { 
      const res = await window.pywebview.api.guardar_personaje(nuevoData); 
      if (res.status === 'success') { 
        setPersonajeActivo(res.id, nuevoData); 
        cargarDatosEnHoja(); 
        cargarLista(); 
        // DISPARADOR: Refresca el resto del OS
        window.dispatchEvent(new CustomEvent('cain_personaje_cambiado'));
      } 
    }
  });

  container.querySelector('#eliminarBtn').addEventListener('click', async () => {
    if (!state.personajeActivoId) return;
    const seguro = await mostrarConfirmacion(l === 'es' ? '¿ESTÁS SEGURO?' : 'ARE YOU SURE?', l === 'es' ? 'Esta acción borrará el expediente.' : 'This action will delete the dossier.', 'error');
    if (seguro && window.pywebview) { window.pywebview.api.eliminar_personaje(state.personajeActivoId).then(res => { if (res.status === 'success') { setPersonajeActivo(null, null); cargarLista(); container.querySelector('#hoja-contenido').classList.replace('d-block', 'd-none'); container.querySelector('#hoja-vacia').classList.replace('d-none', 'd-flex'); } }); }
  });

  cargarLista();
  if (state.personajeData) cargarDatosEnHoja();

  return container;
}