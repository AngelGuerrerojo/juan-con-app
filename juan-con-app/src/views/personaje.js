// src/views/personaje.js
import { navegar } from '../main.js';
import { 
  blasfemiasData, 
  agendas, 
  sinMarks,
  virtudesData,
  quirksData // <-- Quirks importados correctamente
} from '../utils/cainData.js';
import { state, setPersonajeActivo } from '../store.js';
import imgDefaultAvatar from '../assets/exorcist.png';
import { mostrarAlerta, mostrarConfirmacion } from '../utils/alerts.js';

export function renderPersonaje() {
  const container = document.createElement('div');
  container.className = 'personaje-view d-flex p-4';
  
  // SOLUCIÓN AL DOBLE SCROLL: Forzamos la altura máxima y ocultamos el desborde general
  container.style.height = "100vh";
  container.style.overflow = "hidden"; 
  container.style.gap = "20px";

  const style = document.createElement('style');
  style.innerHTML = `
    .sidebar-pjs {
      width: 320px;
      min-width: 320px;
      background: rgba(10, 10, 10, 0.85);
      border: 1px solid #333;
      border-top: 4px solid #ec407a;
      border-radius: 8px;
      padding: 15px;
      display: flex;
      flex-direction: column;
      height: 100%; /* Ajustado para el scroll */
    }
    .lista-scroll {
      flex-grow: 1;
      overflow-y: auto;
      margin-bottom: 15px;
      padding-right: 5px;
    }
    .lista-scroll::-webkit-scrollbar { width: 6px; }
    .lista-scroll::-webkit-scrollbar-thumb { background: #ec407a; border-radius: 4px; }

    .pj-item {
      display: flex;
      align-items: center;
      padding: 10px;
      background: #1a1a1a;
      border: 1px solid #444;
      border-radius: 6px;
      margin-bottom: 10px;
      cursor: pointer;
      transition: 0.2s;
    }
    .pj-item:hover, .pj-item.activo {
      background: #2a111a;
      border-color: #ec407a;
    }
    .pj-foto {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #555;
      margin-right: 12px;
      background: #000;
    }
    .pj-item.activo .pj-foto { border-color: #ec407a; }
    .foto-preview {
      width: 180px;
      height: 180px;
      border-radius: 12px;
      object-fit: cover;
      border: 3px solid #ec407a;
      background: #000;
      box-shadow: 0 0 0 3px rgba(236, 64, 122, 0.2);
    }
    .pj-info { display: flex; flex-direction: column; overflow: hidden; }
    .pj-nombre { 
      font-family: 'Bebas Neue', sans-serif; 
      font-size: 1.4rem; margin: 0; line-height: 1; 
      color: #fff; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;
    }
    .pj-faccion { font-size: 0.75rem; color: #aaa; }

    .btn-nuevo {
      background: transparent;
      border: 1px dashed #ec407a;
      color: #ec407a;
      padding: 12px;
      text-align: center;
      font-weight: bold;
      border-radius: 6px;
      cursor: pointer;
      transition: 0.2s;
      font-family: 'Space Mono';
    }
    .btn-nuevo:hover { background: #ec407a; color: #fff; }
    .btn-transfer {
      background: rgba(79, 195, 247, 0.08);
      border: 1px dashed #4fc3f7;
      color: #4fc3f7;
      padding: 10px;
      text-align: center;
      font-weight: bold;
      border-radius: 6px;
      cursor: pointer;
      transition: 0.2s;
      font-family: 'Space Mono';
      font-size: 0.85rem;
      margin-top: 10px;
    }
    .btn-transfer:hover { background: #4fc3f7; color: #000; }

    .hoja-central-wrapper {
      flex-grow: 1;
      overflow-y: auto;
      height: 100%; /* Ajustado para el scroll */
      padding-right: 10px;
    }
  `;
  container.appendChild(style);

  // --- 1. ESTRUCTURA HTML ---
  container.innerHTML += `
    <div class="sidebar-pjs shadow-lg">
      <button id="btn-volver" class="btn btn-sm btn-outline-light mb-4 w-100 fw-bold" style="font-family: 'Space Mono';">[ REGRESAR AL MENÚ ]</button>
      
      <h5 style="color: #ec407a; font-family: 'Bebas Neue'; letter-spacing: 1px; border-bottom: 1px solid #ec407a; padding-bottom: 8px; margin-bottom: 15px;">
        PERSONAJES GUARDADOS
      </h5>
      
      <div id="lista-pjs" class="lista-scroll">
        <div class="text-center text-muted small mt-3">Cargando base de datos...</div>
      </div>

      <div id="btn-nuevo-pj" class="btn-nuevo">
        + NUEVO PERSONAJE
      </div>

      <div id="btn-importar-pj" class="btn-transfer">
        IMPORTAR PERSONAJE
      </div>
    </div>

    <div class="hoja-central-wrapper">
      
      <div id="hoja-vacia" class="h-100 d-flex flex-column align-items-center justify-content-center" style="background: rgba(15,15,15,0.9); border: 1px solid #444; border-radius: 8px;">
        <h3 style="font-family: 'Bebas Neue'; color: #555; font-size: 3rem;">SIN ARCHIVO ACTIVO</h3>
        <p class="text-muted font-monospace">Selecciona un agente de la lista lateral o inicializa uno nuevo.</p>
      </div>

      <div id="hoja-contenido" class="container d-none" style="max-width: 1100px;">
        <h1 class="cain-header-raw" style="font-size: 3rem;">EXPEDIENTE CAIN // ACTIVO</h1>
        
        <div class="expediente-box mb-5 mt-3">
          <div class="row g-4">
            <div class="col-md-4">
              <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">DESIGNACIÓN (NOMBRE):</label>
              <input id="nombre" class="w-100 cain-input-raw" type="text" placeholder="Ingresar nombre...">
            </div>
            <div class="col-md-2">
              <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">EDAD:</label>
              <input id="edad" class="w-100 cain-input-raw text-center" type="number" min="0" placeholder="00">
            </div>
            <div class="col-md-4">
              <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">FACCIÓN / CARGO:</label>
              <input id="faccion" class="w-100 cain-input-raw" type="text" placeholder="Cargo operativo...">
            </div>
            <div class="col-md-2">
              <label style="color: #ec407a; font-family:'Space Mono', monospace; font-size:0.8rem; font-weight:bold;">CATEGORY (CAT):</label>
              <input id="categoria" class="w-100 cain-input-raw text-center fw-bold fs-4" type="number" min="1" max="5" value="1" style="color: #ec407a !important; border-bottom-color: #ec407a !important;">
            </div>
          </div>
          <div class="expediente-box mb-4 mt-4">
            <div class="row g-4 align-items-center">
              <div class="col-md-8">
                <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">FOTO DEL EXORCISTA:</label>
                <p class="text-white-50 small mb-3" style="font-family:'Space Mono', monospace;">Sube una imagen para identificar al agente en la lista y en los archivos exportados.</p>
                <div class="d-flex flex-wrap gap-2">
                  <button id="btnSubirFoto" type="button" class="btn btn-sm fw-bold" style="background:#ec407a; color:#000; border-radius:0; font-family:'Space Mono';">[ SELECCIONAR FOTO ]</button>
                  <button id="btnQuitarFoto" type="button" class="btn btn-sm fw-bold" style="background:#444; color:#fff; border-radius:0; font-family:'Space Mono';">[ QUITAR FOTO ]</button>
                  <input id="fotoInput" type="file" accept="image/*" class="d-none">
                </div>
              </div>
              <div class="col-md-4 text-center">
                <img id="fotoPreview" src="${imgDefaultAvatar}" alt="Foto del exorcista" class="foto-preview">
              </div>
            </div>
          </div>
          <div class="mt-4">
            <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">NOTAS FÍSICAS / DESCRIPCIÓN:</label>
            <textarea id="descripcion" class="w-100 cain-input-raw" rows="2" placeholder="Describir apariencia, cicatrices..."></textarea>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4">EVALUACIÓN DE HABILIDADES</h3>
        <div class="expediente-box mb-5">
          <div class="row text-center g-3">
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">FORCE</label>
              <input id="fuerza" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">CONDITIONING</label>
              <input id="agilidad" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">COORDINATION</label>
              <input id="percepcion" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">COVERT</label>
              <input id="voluntad" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">INTERFACING</label>
              <input id="interfacing" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">INVESTIGATION</label>
              <input id="investigation" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">SURVEILLANCE</label>
              <input id="surveillance" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">NEGOTIATION</label>
              <input id="negotiation" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">AUTHORITY</label>
              <input id="authority" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">CONNECTION</label>
              <input id="connection" class="w-100 cain-input-raw text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4">MANIFESTACIONES (BLASPHEMIES)</h3>
        <div class="row mb-5">
          <div class="col-md-6 mb-4">
            <div class="expediente-box h-100">
              <label style="color: #ec407a; font-family:'Space Mono'; font-weight:bold;">BLASPHEMY 1 (PRIMARIA):</label>
              <div class="d-flex align-items-center gap-3 mt-2 mb-3">
                <select id="blasfemia1" class="w-100 cain-input-raw" style="border-bottom-color: #ec407a !important; color:#ec407a !important;">
                  <option selected disabled value="">[ NO ASIGNADA ]</option>
                </select>
                <div id="logoBlasfemia1" class="border rounded" style="width: 50px; height: 50px; border-color: #ec407a !important; background: #111; display: flex; align-items: center; justify-content: center; font-family:'Anton';">?</div>
              </div>
              <div id="infoBlasfemia1" class="castle-note mt-4" style="display: none;">
                <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">TEMERITY REF // DATABASE</div>
                <p class="desc-b mb-2" style="font-size: 0.8rem; line-height: 1.2;"></p>
                <p class="pasiva-b mb-0 mt-2" style="font-size: 0.85rem; line-height: 1.2; font-weight:900;"></p>
              </div>
            </div>
          </div>

          <div class="col-md-6 mb-4">
            <div class="expediente-box h-100">
              <label style="color: #4fc3f7; font-family:'Space Mono'; font-weight:bold;">BLASPHEMY 2 (SECUNDARIA - OPCIONAL):</label>
              <div class="d-flex align-items-center gap-3 mt-2 mb-3">
                <select id="blasfemia2" class="w-100 cain-input-raw" style="border-bottom-color: #4fc3f7 !important; color:#4fc3f7 !important;">
                  <option selected disabled value="">[ NO ASIGNADA ]</option>
                </select>
                <div id="logoBlasfemia2" class="border rounded" style="width: 50px; height: 50px; border-color: #4fc3f7 !important; background: #111; display: flex; align-items: center; justify-content: center; font-family:'Anton';">?</div>
              </div>
              <div id="infoBlasfemia2" class="castle-note blue mt-4" style="display: none;">
                <div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">TEMERITY REF // SECUNDARIA</div>
                <p class="desc-b mb-2" style="font-size: 0.8rem; line-height: 1.2;"></p>
                <p class="pasiva-b mb-0 mt-2" style="font-size: 0.85rem; line-height: 1.2; font-weight:900;"></p>
              </div>
            </div>
          </div>
        </div>

        <div class="expediente-box mb-5">
          <div class="row">
            <div class="col-md-5 border-end border-secondary pe-4">
              <label class="text-white-50 mb-2" style="font-family:'Space Mono';">1. ORIGEN DE PODER:</label>
              <select id="selectBlasfemiaHabilidad" class="w-100 cain-input-raw mb-4">
                <option selected disabled value="">[ SELECCIONAR FUENTE ]</option>
              </select>
              <label class="text-white-50 mb-2" style="font-family:'Space Mono';">2. HABILIDAD A EXTRAER:</label>
              <select id="selectHabilidad" class="w-100 cain-input-raw mb-4">
                <option selected disabled value="">[ SELECCIONAR HABILIDAD ]</option>
              </select>

              <div id="previewHabilidad" class="p-3 mb-4" style="background: rgba(255, 255, 255, 0.05); border-left: 4px solid #ec407a; display: none;">
                <h6 id="previewHabTitulo" class="fw-bold mb-1" style="color: #fff; font-family: 'Anton', sans-serif; letter-spacing: 1px; font-size:1.2rem;"></h6>
                <div id="previewHabTags" class="mb-2" style="font-family:'Space Mono'; font-size:0.7rem;"></div>
                <p id="previewHabDesc" class="mb-0 text-light" style="font-size: 0.85rem; line-height: 1.4;"></p>
              </div>

              <button id="btnAgregarHabilidad" class="btn w-100 fw-bold" style="background:#ec407a; color:#000; border-radius:0; font-family:'Space Mono';">INCORPORAR AL EXPEDIENTE ➡</button>
            </div>

            <div class="col-md-7 ps-4 mt-4 mt-md-0">
              <label class="text-white-50 mb-3" style="font-family:'Space Mono';">PODERES AUTORIZADOS ACTIVOS:</label>
              <div id="inventarioHabilidades" class="pe-2" style="min-height:250px; max-height:400px; overflow-y:auto;">
                </div>
            </div>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4">DIRECTIVA OPERATIVA (AGENDA)</h3>
        <div class="expediente-box mb-5">
          <div class="row">
            <div class="col-md-5 border-end border-secondary pe-4">
              <label class="text-white-50 mb-2" style="font-family:'Space Mono';">AGENDA ASIGNADA:</label>
              <select id="agenda" class="w-100 cain-input-raw mb-4">
                <option selected disabled value="">[ ASIGNAR AGENDA ]</option>
              </select>
              
              <div id="agendaDetails" class="castle-note mb-4" style="display: none; transform: rotate(1deg) !important; background-color: #ffeb3b;">
                 </div>

              <label class="text-white-50 mb-2" style="font-family:'Space Mono';">HABILIDADES DESBLOQUEADAS:</label>
              <select id="selectHabilidadAgenda" class="w-100 cain-input-raw mb-4">
                <option selected disabled value="">[ SELECCIONAR HABILIDAD ]</option>
              </select>
              
              <button id="btnAgregarHabilidadAgenda" class="btn w-100 fw-bold" style="background:#ffeb3b; color:#000; border-radius:0; font-family:'Space Mono';">INCORPORAR HABILIDAD ➡</button>
            </div>

            <div class="col-md-7 ps-4 mt-4 mt-md-0">
              <label class="text-white-50 mb-3" style="font-family:'Space Mono';">INVENTARIO DE HABILIDADES (AGENDA):</label>
              <div id="inventarioHabilidadesAgenda" class="pe-2" style="min-height:250px; max-height:400px; overflow-y:auto;">
                </div>
            </div>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4">RECURSOS OPERATIVOS Y KIT</h3>
        <div class="expediente-box mb-5">
          <div class="row text-center mb-4">
            <div class="col-4">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#888;">KIT POINTS</label>
              <input id="kitPoints" type="number" class="w-100 cain-input-raw text-center fs-3" min="0" value="5">
            </div>
            <div class="col-4">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#00e676;">SCRIP</label>
              <input id="scrip" type="number" class="w-100 cain-input-raw text-center fs-3" min="0" value="0" style="color:#00e676 !important; border-bottom-color:#00e676 !important;">
            </div>
            <div class="col-4">
              <label style="font-family:'Space Mono'; font-size:0.75rem; color:#4fc3f7;">PSYCHE B.</label>
              <input id="psycheBursts" type="number" class="w-100 cain-input-raw text-center fs-3" min="0" value="3" style="color:#4fc3f7 !important; border-bottom-color:#4fc3f7 !important;">
              <small id="psycheMaxLabel" style="font-size:0.6rem; color:#4fc3f7;">MAX: 3</small>
            </div>
          </div>
          <div>
            <label class="text-white-50" style="font-family:'Space Mono'; font-size:0.8rem;">INVENTARIO FÍSICO Y NOTAS:</label>
            <textarea id="inventario" class="w-100 cain-input-raw" rows="3" placeholder="- Arma de servicio...\n- Identificación..."></textarea>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4">CORRUPCIÓN Y SIN MARKS</h3>
        <div class="row mb-5">
          <div class="col-md-4 mb-4 mb-md-0">
            <div class="expediente-box h-100 text-center d-flex flex-column justify-content-center align-items-center">
              <h5 id="sinContador" style="font-family:'Space Mono'; font-weight:bold; color:#ec407a;">LÍMITE DE SIN: 10</h5>
              <p style="font-size:0.7rem; color:#777;">[ SLASH PARA MARCAR ESTADO DE CORRUPCIÓN ]</p>
              <div id="sinContainer" class="d-flex flex-wrap justify-content-center mt-3" style="gap: 15px;">
                </div>
            </div>
          </div>

          <div class="col-md-8">
            <div class="expediente-box h-100">
              <div class="row">
                <div class="col-md-5 border-end border-secondary">
                  <label style="font-family:'Space Mono'; font-size:0.8rem;">ANOMALÍA (MARCA):</label>
                  <select id="selectMarcaPrincipal" class="w-100 cain-input-raw mb-3">
                    <option selected disabled value="">[ SELECCIONAR ]</option>
                  </select>
                  <label style="font-family:'Space Mono'; font-size:0.8rem;">MANIFESTACIÓN:</label>
                  <select id="selectSubMarca" class="w-100 cain-input-raw mb-4">
                    <option selected disabled value="">[ SELECCIONAR ]</option>
                  </select>
                  <button id="btnAgregarMarca" class="btn w-100" style="background:#555; color:#fff; font-family:'Space Mono'; border-radius:0;">REGISTRAR MARCA</button>
                </div>
                <div class="col-md-7 ps-md-4 mt-4 mt-md-0">
                  <label style="font-family:'Space Mono'; font-size:0.8rem; color:#ff1744;">HISTORIAL DE MUTACIÓN:</label>
                  <div id="inventarioMarcas" class="mt-2" style="min-height:120px; max-height:200px; overflow-y:auto;"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 class="cain-header-raw fs-4 mt-5" id="header-virtudes">VÍNCULO CON VIRTUDES (OPTATIVO)</h3>
        <div class="expediente-box mb-5" id="box-virtudes">
          <div class="row">
            <div class="col-md-4">
              <label class="text-white-50" style="font-family:'Space Mono'; font-size:0.8rem;">VIRTUD CON LA QUE SINTONIZA:</label>
              <select id="selectVirtud" class="w-100 cain-input-raw mb-3">
                <option value="">[ SIN VÍNCULO ACORDADO ]</option>
                ${Object.keys(virtudesData).map(k => `<option value="${k}">${k} — ${virtudesData[k].titulo}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-8">
              <label class="text-white-50" style="font-family:'Space Mono'; font-size:0.8rem;">PROGRESIÓN DE VÍNCULO Y DIRECTIVAS SECRETA:</label>
              <div id="inventarioBond" class="p-3 rounded" style="background: rgba(0,0,0,0.4); min-height:120px;">
                <small class="text-white-50 font-monospace">[ ESPERANDO SELECCIÓN DE ENLACE DE VIRTUD ]</small>
              </div>
            </div>
          </div>
        </div>
        
        <div class="d-flex justify-content-center align-items-center flex-wrap gap-3 mt-5 mb-5 pb-5">
          <button id="guardarBtn" class="btn btn-lg px-5 py-3 fw-bold" style="background-color: #ec407a; color: #000; border-radius: 0; font-family: 'Anton', sans-serif; font-size: 1.5rem; letter-spacing: 2px; box-shadow: 5px 5px 0px #fff;">[ GRABAR EXPEDIENTE ]</button>

          <button id="exportarBtn" class="btn btn-lg px-4 py-3 fw-bold" style="background-color: #4fc3f7; color: #000; border-radius: 0; font-family: 'Anton', sans-serif; font-size: 1.5rem; letter-spacing: 2px; box-shadow: 5px 5px 0px #000; border: 1px solid #4fc3f7;">[ EXPORTAR ]</button>

          <button id="eliminarBtn" class="btn btn-lg px-4 py-3 fw-bold" style="background-color: #ff1744; color: #fff; border-radius: 0; font-family: 'Anton', sans-serif; font-size: 1.5rem; letter-spacing: 2px; box-shadow: 5px 5px 0px #000; border: 1px solid #ff1744;">[ ELIMINAR ]</button>
        </div>

      </div>
    </div>
  `;

  // --- 2. LÓGICA DE LA BARRA LATERAL ---
  const listaPjsDiv = container.querySelector('#lista-pjs');
  
  const cargarLista = async () => {
    if (window.pywebview) {
      try {
        const response = await window.pywebview.api.obtener_personajes();
        if (response.status === 'success') {
          renderLista(response.data);
        } else {
          listaPjsDiv.innerHTML = `<div class="text-danger small">${response.mensaje}</div>`;
        }
      } catch (e) {
        listaPjsDiv.innerHTML = `<div class="text-danger small">Error de conexión con la DB.</div>`;
      }
    } else {
       listaPjsDiv.innerHTML = `<div class="text-warning small text-center mt-3">Modo Navegador<br>(Base de datos inactiva)</div>`;
    }
  };

  const clonarJson = (obj) => JSON.parse(JSON.stringify(obj || {}));
  let fotoActualDataUrl = '';

  const actualizarPreviewFoto = (dataUrl = '') => {
    fotoActualDataUrl = dataUrl || '';
    const preview = container.querySelector('#fotoPreview');
    if (preview) {
      preview.src = dataUrl || imgDefaultAvatar;
      preview.alt = dataUrl ? 'Foto del exorcista' : 'Foto por defecto';
    }
  };

  const leerArchivoComoDataUrl = (file) => new Promise((resolve, reject) => {
    if (!file) {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result || '');
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.readAsDataURL(file);
  });

  const fotoInput = container.querySelector('#fotoInput');
  container.querySelector('#btnSubirFoto').addEventListener('click', () => fotoInput.click());
  container.querySelector('#btnQuitarFoto').addEventListener('click', () => {
    actualizarPreviewFoto('');
    fotoInput.value = '';
  });

  fotoInput.addEventListener('change', async () => {
    const file = fotoInput.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await leerArchivoComoDataUrl(file);
      actualizarPreviewFoto(dataUrl);
      mostrarAlerta('FOTO CARGADA', 'La imagen quedó vinculada al expediente y se exportará con él.');
    } catch (error) {
      mostrarAlerta('ERROR', error.message, 'error');
    }
  });

  const renderLista = (personajes) => {
    if (personajes.length === 0) {
      listaPjsDiv.innerHTML = `<div class="text-muted small text-center mt-3">Base de datos vacía.</div>`;
      return;
    }
    listaPjsDiv.innerHTML = '';
    personajes.forEach(pj => {
      const item = document.createElement('div');
      const isActivo = state.personajeActivoId === pj.id ? 'activo' : '';
      item.className = `pj-item ${isActivo}`;
      item.innerHTML = `
        <img src="${pj.foto || imgDefaultAvatar}" class="pj-foto" alt="Foto">
        <div class="pj-info">
          <h4 class="pj-nombre">${pj.nombre || 'Desconocido'}</h4>
          <span class="pj-faccion">${pj.faccion || 'Clasificado'}</span>
        </div>
      `;
      item.addEventListener('click', () => cargarPersonaje(pj.id));
      listaPjsDiv.appendChild(item);
    });
  };

  const cargarPersonaje = async (id) => {
    if (window.pywebview) {
      const res = await window.pywebview.api.cargar_personaje(id);
      if (res.status === 'success') {
        setPersonajeActivo(id, res.data);
        cargarDatosEnHoja(); 
        cargarLista(); 
      }
    }
  };

  const normalizarDatosImportados = (payload) => {
    const datos = payload?.formato === 'JUAN-CON_CHARACTER_EXPORT'
      ? payload.personaje
      : payload?.personaje || payload;

    if (!datos || typeof datos !== 'object' || !datos.basic) {
      throw new Error('El archivo no contiene un personaje valido.');
    }

    const importado = clonarJson(datos);
    delete importado.id;
    importado.basic.nombre = importado.basic.nombre || 'Agente Importado';
    importado.basic.faccion = importado.basic.faccion || 'CASTLE';
    importado.equipo = importado.equipo || { scrip: 0, kitPoints: 0, inventario: '' };
    return importado;
  };

  const nombreArchivoSeguro = (nombre) => {
    return (nombre || 'personaje')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[<>:"/\\|?*]+/g, '_')
      .replace(/\s+/g, '_')
      .replace(/[._\s]+$/g, '')
      .slice(0, 80) || 'personaje';
  };

  const descargarPersonajeEnNavegador = (datosPersonaje) => {
    const paquete = {
      formato: 'JUAN-CON_CHARACTER_EXPORT',
      version: 1,
      exportadoEn: new Date().toISOString(),
      personaje: datosPersonaje
    };
    const blob = new Blob([JSON.stringify(paquete, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${nombreArchivoSeguro(datosPersonaje.basic?.nombre)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importarPersonajeEnNavegador = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const datos = normalizarDatosImportados(JSON.parse(reader.result));
          const idTemporal = `importado-${Date.now()}`;
          setPersonajeActivo(idTemporal, datos);
          cargarDatosEnHoja();
          mostrarAlerta('PERSONAJE IMPORTADO', 'Importado en modo navegador. Abre la app de escritorio para guardarlo en SQLite.');
        } catch (error) {
          mostrarAlerta('ERROR AL IMPORTAR', error.message, 'error');
        }
      };
      reader.readAsText(file);
    });
    input.click();
  };

  container.querySelector('#btn-nuevo-pj').addEventListener('click', async () => {
    const nuevoData = {
      basic: { nombre: "Agente Nuevo", faccion: "CASTLE" },
      equipo: { scrip: 0, kitPoints: 0, inventario: "" }
    };
    if (window.pywebview) {
      const res = await window.pywebview.api.guardar_personaje(nuevoData);
      if (res.status === 'success') {
        setPersonajeActivo(res.id, nuevoData);
        cargarDatosEnHoja();
        cargarLista();
      }
    }
  });


  // --- 3. LÓGICA E INTERACTIVIDAD DE LA HOJA ---
  
  container.querySelector('#btn-importar-pj').addEventListener('click', async () => {
    if (window.pywebview) {
      const res = await window.pywebview.api.importar_personaje();
      if (res.status === 'success') {
        setPersonajeActivo(res.id, res.data);
        cargarDatosEnHoja();
        cargarLista();
        mostrarAlerta('PERSONAJE IMPORTADO', res.mensaje);
      } else if (res.status !== 'cancelled') {
        mostrarAlerta('ERROR AL IMPORTAR', res.mensaje, 'error');
      }
      return;
    }

    importarPersonajeEnNavegador();
  });

  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  const selectVirtud = container.querySelector('#selectVirtud');
  const inventarioBond = container.querySelector('#inventarioBond');

  const aplicarTemaVirtud = (virtud) => {
    const boxes = container.querySelectorAll('.expediente-box');
    const headers = container.querySelectorAll('.cain-header-raw');
    const saveBtn = container.querySelector('#guardarBtn');
    if (!virtud || !virtudesData[virtud]) {
      boxes.forEach(el => el.style.borderColor = '#333');
      headers.forEach(el => el.style.color = '#fff');
      if (saveBtn) saveBtn.style.backgroundColor = '#ec407a';
      return;
    }
    const info = virtudesData[virtud];
    boxes.forEach(el => el.style.borderColor = info.color);
    headers.forEach(el => el.style.color = info.color);
    if (saveBtn) saveBtn.style.backgroundColor = info.color;
  };

  selectVirtud.addEventListener('change', (e) => {
    const v = e.target.value;
    aplicarTemaVirtud(v);
    if (!v || !virtudesData[v]) {
      inventarioBond.innerHTML = `<small class="text-white-50 font-monospace">[ ESPERANDO SELECCIÓN DE ENLACE DE VIRTUD ]</small>`;
      return;
    }
    const data = virtudesData[v];
    let html = `
      <div class="mb-3" style="font-family:'Space Mono'; color:${data.color}; font-weight:bold; border-bottom:1px solid #444; padding-bottom:5px;">
        CÓDIGO DE RESTRICCIÓN (STRICTURES):
      </div>
      <ul style="padding-left:15px; color:#fff; font-family:'Space Mono'; font-size:0.85rem; margin-bottom:20px;">
        ${data.strictures.map(s => `<li>${s} <span style="color:#ff1744;">[Incumplir: +2 Estrés]</span></li>`).join('')}
      </ul>
      <div class="mb-2" style="font-family:'Space Mono'; color:${data.color}; font-weight:bold; border-bottom:1px solid #444; padding-bottom:5px;">
        AVANCES DE VÍNCULO AUTORIZADOS:
      </div>
    `;
    data.bondAbilities.forEach((ab) => {
      html += `<div class="mb-2 font-monospace" style="font-size:0.85rem; color:#ddd; padding-left:5px; border-left:2px solid ${data.color};">${ab}</div>`;
    });
    html += `
      <div class="mt-3 pt-2 font-monospace" style="border-top:1px dashed #444; font-size:0.8rem; color:#aaa;">
        <strong style="color:#ffeb3b;">HIGH BLASPHEMY DESBLOQUEABLE:</strong> ${data.highBlasphemy}
      </div>
    `;
    inventarioBond.innerHTML = html;
  });

  const calcularLimites = () => {
    let maxSin = 10;
    let maxPsyche = 3;
    const b1 = container.querySelector('#blasfemia1').value;
    const b2 = container.querySelector('#blasfemia2').value;

    if (b1 && blasfemiasData[b1]) {
      maxSin += (blasfemiasData[b1].modificadores.maxSin || 0);
      maxPsyche += (blasfemiasData[b1].modificadores.maxPsycheBurst || 0);
    }
    if (b2 && blasfemiasData[b2]) {
      maxSin += (blasfemiasData[b2].modificadores.maxSin || 0);
      maxPsyche += (blasfemiasData[b2].modificadores.maxPsycheBurst || 0);
      maxSin -= 1; 
    }

    const marcados = container.querySelectorAll('.talisman-slash[data-marcado="true"]').length;
    container.querySelector('#sinContador').textContent = `LÍMITE DE SIN: ${maxSin} (ACTUAL: ${marcados})`;
    container.querySelector('#psycheMaxLabel').textContent = `MAX: ${maxPsyche}`;
    container.querySelector('#psycheBursts').max = maxPsyche;
  };

  const keysBlasfemias = Object.keys(blasfemiasData);
  const selB1 = container.querySelector('#blasfemia1');
  const selB2 = container.querySelector('#blasfemia2');
  const selHabilidadOrigen = container.querySelector('#selectBlasfemiaHabilidad');
  
  keysBlasfemias.forEach(k => {
    selB1.add(new Option(k, k));
    selB2.add(new Option(k, k));
    selHabilidadOrigen.add(new Option(k, k));
  });

  const updateLogoYTextos = (selectElement, logoId, infoDivId) => {
    const v = selectElement.value;
    const logoDiv = container.querySelector(logoId);
    const infoDiv = container.querySelector(infoDivId);
    
    if (blasfemiasData[v]) {
      logoDiv.innerHTML = `<img src="${blasfemiasData[v].logo}" style="width:100%; height:100%; object-fit:cover;">`;
      infoDiv.style.display = 'block';
      infoDiv.querySelector('.desc-b').textContent = blasfemiasData[v].descripcionBase;
      const pasivaRaw = blasfemiasData[v].pasiva;
      const splitIdx = pasivaRaw.indexOf(':');
      if (splitIdx > -1) {
        infoDiv.querySelector('.pasiva-b').innerHTML = `<u>${pasivaRaw.substring(0, splitIdx)}:</u>${pasivaRaw.substring(splitIdx + 1)}`;
      } else {
        infoDiv.querySelector('.pasiva-b').textContent = pasivaRaw;
      }
    } else {
      logoDiv.textContent = '?';
      infoDiv.style.display = 'none';
    }
    calcularLimites();
  };

  selB1.addEventListener('change', (e) => updateLogoYTextos(e.target, '#logoBlasfemia1', '#infoBlasfemia1'));
  selB2.addEventListener('change', (e) => updateLogoYTextos(e.target, '#logoBlasfemia2', '#infoBlasfemia2'));

  const selectHabilidad = container.querySelector('#selectHabilidad');
  
  // 1. LÓGICA DE QUIRKS: Cuando eliges la Blasfemia (Origen de Poder)
  selHabilidadOrigen.addEventListener('change', (e) => {
    const blas = e.target.value;
    selectHabilidad.innerHTML = '<option selected disabled value="">[ SELECCIONAR HABILIDAD ]</option>';
    container.querySelector('#previewHabilidad').style.display = 'none';
    
    if (blasfemiasData[blas]) {
      // Cargar habilidades normales
      blasfemiasData[blas].habilidades.forEach((hab, index) => {
        const nombreCorto = hab.split('(')[0].trim() || hab.split(':')[0].trim();
        selectHabilidad.add(new Option(nombreCorto, index));
      });
      
      // Cargar Quirks (si tiene)
      if (quirksData[blas]) {
        quirksData[blas].forEach((quirk, index) => {
          // Usamos 'quirk_X' como value para diferenciarlo de las habilidades normales
          selectHabilidad.add(new Option(`[QUIRK] ${quirk.titulo}`, `quirk_${index}`));
        });
      }
    }
  });

  // 2. LÓGICA DE QUIRKS: Cuando seleccionas una Habilidad o un Quirk de la lista
  selectHabilidad.addEventListener('change', (e) => {
    const blas = selHabilidadOrigen.value;
    const val = e.target.value;
    const previewDiv = container.querySelector('#previewHabilidad');

    if (val.startsWith('quirk_')) {
      // Es un Quirk
      const index = parseInt(val.split('_')[1]);
      const quirk = quirksData[blas][index];
      
      previewDiv.querySelector('#previewHabTitulo').textContent = quirk.titulo;
      previewDiv.querySelector('#previewHabTags').innerHTML = `
        <span style="border:1px solid #ffeb3b; padding:2px 5px; margin-right:5px; color:#ffeb3b;">QUIRK</span>
        <span style="border:1px solid #ccc; padding:2px 5px; margin-right:5px; color:#ccc;">Reemplaza: ${quirk.reemplaza}</span>
      `;
      previewDiv.querySelector('#previewHabDesc').textContent = quirk.descripcion;
    } else {
      // Es una habilidad normal
      const index = val;
      const habRaw = blasfemiasData[blas].habilidades[index];
      const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);

      if (match) {
        previewDiv.querySelector('#previewHabTitulo').textContent = match[1].trim();
        const tags = match[2] ? match[2].trim().split(',').map(t => `<span style="border:1px solid #fff; padding:2px 5px; margin-right:5px; color:#ccc;">${t.trim()}</span>`).join('') : '';
        previewDiv.querySelector('#previewHabTags').innerHTML = tags;
        previewDiv.querySelector('#previewHabDesc').textContent = match[3].trim();
      } else {
        previewDiv.querySelector('#previewHabTitulo').textContent = habRaw.split('(')[0] || 'Habilidad';
        previewDiv.querySelector('#previewHabTags').innerHTML = '';
        previewDiv.querySelector('#previewHabDesc').textContent = habRaw;
      }
    }
    
    previewDiv.style.display = 'block';
  });

  const agregarTarjetaHabilidad = (habRaw) => {
    const div = document.createElement('div');
    div.className = 'mb-3 p-3';
    div.style.background = 'rgba(255, 255, 255, 0.05)';
    div.style.borderLeft = '3px solid #ec407a';
    const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);
    let titulo = "Habilidad"; let tags = ""; let desc = habRaw;
    if(match) { titulo = match[1].trim(); tags = match[2] ? match[2].trim() : ''; desc = match[3].trim(); }
    else { titulo = habRaw.split('(')[0] || "Habilidad"; }

    const badgeHTML = tags ? `<span style="font-family:'Space Mono'; font-size:0.6rem; color:#ec407a;">[${tags}]</span>` : '';
    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <strong style="color: #fff; font-family: 'Anton', sans-serif; font-size:1.1rem; letter-spacing: 1px;">${titulo}</strong>
          <br>${badgeHTML}
        </div>
        <button type="button" class="btn text-danger fw-bold fs-5 p-0" style="border: none; background:none;">×</button>
      </div>
      <div contenteditable="true" class="habilidad-edit text-light" style="font-size: 0.85rem; line-height: 1.4; outline: none; border-bottom: 1px dashed #555; padding-bottom:5px;">${desc}</div>
      <span class="habilidad-texto d-none">${habRaw}</span>
    `;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector('#inventarioHabilidades').appendChild(div);
  };

  // 3. LÓGICA DE QUIRKS: Cuando le das al botón de "INCORPORAR AL EXPEDIENTE"
  container.querySelector('#btnAgregarHabilidad').addEventListener('click', () => {
    const blas = selHabilidadOrigen.value;
    const val = selectHabilidad.value;
    
    if (!blas || !val) { 
      mostrarAlerta('ERROR', 'Selecciona una habilidad o quirk para incorporar.', 'error'); 
      return; 
    }

    if (val.startsWith('quirk_')) {
      // Formateamos el Quirk para que el regex de la tarjeta lo lea perfectamente
      const index = parseInt(val.split('_')[1]);
      const quirk = quirksData[blas][index];
      const habRaw = `${quirk.titulo} (QUIRK - Reemplaza: ${quirk.reemplaza}): ${quirk.descripcion}`;
      agregarTarjetaHabilidad(habRaw);
    } else {
      // Habilidad normal
      const index = val;
      const habRaw = blasfemiasData[blas].habilidades[index];
      agregarTarjetaHabilidad(habRaw);
    }
  });

  const selectAgenda = container.querySelector('#agenda');
  const selectHabilidadAgenda = container.querySelector('#selectHabilidadAgenda');
  Object.keys(agendas).forEach(k => selectAgenda.add(new Option(agendas[k].name, k)));

  const renderAgendaDetails = () => {
    const val = selectAgenda.value;
    const det = container.querySelector('#agendaDetails');
    selectHabilidadAgenda.innerHTML = '<option selected disabled value="">[ SELECCIONAR HABILIDAD ]</option>';
    det.innerHTML = '';
    if (!val) { det.style.display = 'none'; return; }
    
    const data = agendas[val];
    let html = `<div style="font-size:0.7rem; border-bottom:1px solid #000; margin-bottom:5px; padding-bottom:2px;">DIRECTIVAS DE RECOMPENSA</div>`;
    html += `<div style="font-weight:900; font-size:1.1rem; margin-bottom:5px;">${data.name}</div><ul style="padding-left:15px; margin-bottom:5px;">`;
    data.items.forEach(it => html += `<li style="font-size:0.85rem; font-weight:bold;">${it}</li>`);
    html += `</ul>`;
    if(data.subitems && data.subitems.length > 0) {
      html += `<ul style="padding-left:15px;"><li style="font-size: 0.85rem; font-weight:bold; color:#d32f2f;">(Difícil) ${data.subitems[0]}</li></ul>`;
    }
    det.innerHTML = html;
    det.style.display = 'block';
    if(data.habilidades) {
      data.habilidades.forEach((hab, index) => {
        const nombreCorto = hab.split(':')[0].trim();
        selectHabilidadAgenda.add(new Option(nombreCorto, index));
      });
    }
  };
  
  selectAgenda.addEventListener('change', renderAgendaDetails);

  const agregarTarjetaHabilidadAgenda = (habRaw) => {
    const div = document.createElement('div');
    div.className = 'mb-3 p-3';
    div.style.background = 'rgba(255, 255, 255, 0.05)';
    div.style.borderLeft = '3px solid #ffeb3b';
    const match = habRaw.match(/^([^:]+):\s*([\s\S]*)$/);
    let titulo = "Habilidad"; let desc = habRaw;
    if(match) { titulo = match[1].trim(); desc = match[2].trim(); }
    else { titulo = habRaw.split(':')[0] || "Habilidad"; }

    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div><strong style="color: #fff; font-family: 'Anton', sans-serif; font-size:1.1rem; letter-spacing: 1px;">${titulo}</strong></div>
        <button type="button" class="btn text-danger fw-bold fs-5 p-0" style="border: none; background:none;">×</button>
      </div>
      <div contenteditable="true" class="habilidad-edit text-light" style="font-size: 0.85rem; line-height: 1.4; outline: none; border-bottom: 1px dashed #555; padding-bottom:5px;">${desc}</div>
      <span class="habilidad-texto d-none">${habRaw}</span>
    `;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector('#inventarioHabilidadesAgenda').appendChild(div);
  };

  container.querySelector('#btnAgregarHabilidadAgenda').addEventListener('click', () => {
    const valAgenda = selectAgenda.value;
    const index = selectHabilidadAgenda.value;
    if (!valAgenda || !index) { mostrarAlerta('ERROR', 'Selecciona una habilidad de la agenda para incorporar.', 'error'); return; }
    const habRaw = agendas[valAgenda].habilidades[index];
    agregarTarjetaHabilidadAgenda(habRaw);
  });

  const sinContainer = container.querySelector('#sinContainer');
  const setSinPunto = (slash, estado) => { slash.dataset.marcado = estado; };

  for(let i = 0; i < 10; i++) {
    const slash = document.createElement('div');
    slash.className = 'talisman-slash';
    slash.dataset.index = i;
    setSinPunto(slash, "false"); 
    slash.addEventListener('click', () => {
      setSinPunto(slash, slash.dataset.marcado === "false" ? "true" : "false");
      calcularLimites(); 
    });
    sinContainer.appendChild(slash);
  }

  const agregarItemInventarioBasico = (texto, contenedorId, className) => {
    const div = document.createElement('div');
    div.className = 'd-flex justify-content-between align-items-center mb-2 pb-1';
    div.style.borderBottom = '1px solid #555';
    div.style.color = '#fff';
    div.contentEditable = true;
    div.innerHTML = `<span class="${className} font-monospace" style="font-size:0.85rem;">${texto}</span><button contenteditable="false" class="btn text-danger p-0 fw-bold">×</button>`;
    div.querySelector('button').addEventListener('click', () => div.remove());
    container.querySelector(contenedorId).appendChild(div);
  };

 // --- ACTUALIZACIÓN SIN MARKS ---
  const selectMarcaPrincipal = container.querySelector('#selectMarcaPrincipal');
  const selectSubMarca = container.querySelector('#selectSubMarca');
  
  // Llenar el primer menú con las llaves de sinMarks ("EYES", "JAW", etc.)
  Object.keys(sinMarks).forEach(key => selectMarcaPrincipal.add(new Option(sinMarks[key].titulo, key)));

  // Al cambiar la marca principal (Ej: EYES)
  selectMarcaPrincipal.addEventListener('change', (e) => {
    const chosen = e.target.value;
    selectSubMarca.innerHTML = '<option selected disabled value="">[ SELECCIONAR MANIFESTACIÓN ]</option>';
    
    // Si la marca existe, llenamos el segundo menú con los niveles del 1 al 6
    if (sinMarks[chosen] && sinMarks[chosen].habilidades) {
      const habilidades = sinMarks[chosen].habilidades;
      for (const nivel in habilidades) {
        // En el menú desplegable solo mostramos "Manifestación Nivel X"
        selectSubMarca.add(new Option(`Manifestación Nivel ${nivel}`, nivel));
      }
    }
  });

  // Al hacer clic en "REGISTRAR MARCA"
  container.querySelector('#btnAgregarMarca').addEventListener('click', () => {
    const marcaKey = selectMarcaPrincipal.value;
    const nivelElegido = selectSubMarca.value;
    
    if(!marcaKey || !nivelElegido) { 
      mostrarAlerta('ERROR', 'Selecciona anomalía y nivel de manifestación.', 'error'); 
      return; 
    }
    
    // Obtenemos los textos de cainData.js
    const marcaData = sinMarks[marcaKey];
    const tituloMarca = marcaData.titulo;
    const apariencia = marcaData.apariencia;
    const habilidadTexto = marcaData.habilidades[nivelElegido];

    // Formateamos cómo se verá en el Historial de Mutación
    const htmlMarca = `
      <div style="margin-bottom: 5px;">
        <span style="color:#ff1744; font-weight: bold;">[${tituloMarca} - NVL ${nivelElegido}]</span>
      </div>
      <div style="font-size: 0.75rem; color: #aaa; margin-bottom: 5px; font-style: italic;">
        Apariencia: ${apariencia}
      </div>
      <div style="font-size: 0.85rem; color: #fff;">
        ${habilidadTexto}
      </div>
    `;

    agregarItemInventarioBasico(htmlMarca, '#inventarioMarcas', 'marca-texto');
  });

  // --- 4. RELLENAR DATOS EN LA HOJA (Manejador de vistas corregido) ---
  const cargarDatosEnHoja = () => {
    const d = state.personajeData;
    if (!d) return;

    // --- CORRECCIÓN DE VISTAS (Usando clases de Bootstrap nativas) ---
    container.querySelector('#hoja-vacia').classList.remove('d-flex');
    container.querySelector('#hoja-vacia').classList.add('d-none');
    
    container.querySelector('#hoja-contenido').classList.remove('d-none');
    container.querySelector('#hoja-contenido').classList.add('d-block');
    // -------------------------------------------------------------

    // Limpiar listas dinámicas primero (para que no se mezclen personajes)
    container.querySelector('#inventarioHabilidades').innerHTML = '';
    container.querySelector('#inventarioHabilidadesAgenda').innerHTML = '';
    container.querySelector('#inventarioMarcas').innerHTML = '';
    container.querySelectorAll('.talisman-slash').forEach(s => setSinPunto(s, "false"));
    
    // Limpiar inputs por defecto
    container.querySelector('#nombre').value = '';
    container.querySelector('#edad').value = '';
    container.querySelector('#faccion').value = '';
    container.querySelector('#categoria').value = 1;
    container.querySelector('#descripcion').value = '';
    actualizarPreviewFoto('');
    selB1.value = ""; updateLogoYTextos(selB1, '#logoBlasfemia1', '#infoBlasfemia1');
    selB2.value = ""; updateLogoYTextos(selB2, '#logoBlasfemia2', '#infoBlasfemia2');
    selectAgenda.value = ""; renderAgendaDetails();
    selectVirtud.value = ""; aplicarTemaVirtud(""); inventarioBond.innerHTML = `<small class="text-white-50 font-monospace">[ ESPERANDO SELECCIÓN DE ENLACE DE VIRTUD ]</small>`;

    // Ahora sí, rellenar
    if(d.basic) {
      container.querySelector('#nombre').value = d.basic.nombre || '';
      container.querySelector('#edad').value = d.basic.edad || '';
      container.querySelector('#faccion').value = d.basic.faccion || '';
      container.querySelector('#categoria').value = d.basic.categoria || 1;
      container.querySelector('#descripcion').value = d.basic.descripcion || '';
      actualizarPreviewFoto(d.basic.foto || '');
    }
    
    if(d.atributos) {
      const inputs = ['fuerza', 'agilidad', 'percepcion', 'voluntad', 'interfacing', 'investigation', 'surveillance', 'negotiation', 'authority', 'connection'];
      const dbKeys = ['Force', 'Conditioning', 'Coordination', 'Covert', 'Interfacing', 'Investigation', 'Surveillance', 'Negotiation', 'Authority', 'Connection'];
      inputs.forEach((id, idx) => container.querySelector(`#${id}`).value = d.atributos[dbKeys[idx]] || 0);
    }

    if(d.blasfemias) {
      if(d.blasfemias.blasfemia1) {
        selB1.value = d.blasfemias.blasfemia1;
        updateLogoYTextos(selB1, '#logoBlasfemia1', '#infoBlasfemia1');
      }
      if(d.blasfemias.blasfemia2) {
        selB2.value = d.blasfemias.blasfemia2;
        updateLogoYTextos(selB2, '#logoBlasfemia2', '#infoBlasfemia2');
      }
      if(d.blasfemias.habilidades && Array.isArray(d.blasfemias.habilidades)) {
        d.blasfemias.habilidades.forEach(hab => agregarTarjetaHabilidad(hab));
      }
    }

    if(d.agenda) {
      if (typeof d.agenda === 'string') {
        selectAgenda.value = d.agenda;
        renderAgendaDetails();
      } else {
        selectAgenda.value = d.agenda.seleccionada || '';
        renderAgendaDetails();
        if(d.agenda.habilidades && Array.isArray(d.agenda.habilidades)) {
          d.agenda.habilidades.forEach(hab => agregarTarjetaHabilidadAgenda(hab));
        }
      }
    }

    if (d.virtudEnlazada) {
      selectVirtud.value = d.virtudEnlazada;
      selectVirtud.dispatchEvent(new Event('change'));
    }
    
    if(d.equipo) {
      container.querySelector('#kitPoints').value = d.equipo.kitPoints || 5;
      container.querySelector('#scrip').value = d.equipo.scrip || 0;
      container.querySelector('#psycheBursts').value = d.equipo.psycheBursts || 3;
      container.querySelector('#inventario').value = d.equipo.inventario || '';
    }

    if(d.sinSystem) {
      if(Array.isArray(d.sinSystem.puntosSin)) {
        d.sinSystem.puntosSin.forEach(idx => {
          const slash = container.querySelector(`.talisman-slash[data-index="${idx}"]`);
          if(slash) setSinPunto(slash, "true");
        });
        calcularLimites();
      }
      if(Array.isArray(d.sinSystem.marcas)) {
        d.sinSystem.marcas.forEach(marca => agregarItemInventarioBasico(marca, '#inventarioMarcas', 'marca-texto'));
      }
    }
  };

  // --- 5. RECOLECCIÓN Y BOTONES FINALES ---
  const recolectarDatosPersonaje = () => {
    const habilidadesArr = Array.from(container.querySelectorAll('#inventarioHabilidades > div')).map(card => {
      const textoBase = card.querySelector('.habilidad-texto').textContent;
      const descEditada = card.querySelector('.habilidad-edit').textContent.trim();
      const match = textoBase.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);
      if(match) { return `${match[1]} (${match[2] || ''}): ${descEditada}`; }
      return descEditada; 
    });

    const habilidadesAgendaArr = Array.from(container.querySelectorAll('#inventarioHabilidadesAgenda > div')).map(card => {
      const textoBase = card.querySelector('.habilidad-texto').textContent;
      const descEditada = card.querySelector('.habilidad-edit').textContent.trim();
      const match = textoBase.match(/^([^:]+):\s*([\s\S]*)$/);
      if(match) { return `${match[1]}: ${descEditada}`; }
      return descEditada; 
    });

    const marcasArr = Array.from(container.querySelectorAll('.marca-texto')).map(n => n.innerHTML);
    const sinArr = Array.from(container.querySelectorAll('.talisman-slash[data-marcado="true"]')).map(n => n.dataset.index);

    const datosPersonaje = {
      ...clonarJson(state.personajeData),
      id: state.personajeActivoId, 
      basic: {
        ...(state.personajeData?.basic || {}),
        nombre: container.querySelector('#nombre').value,
        edad: container.querySelector('#edad').value,
        faccion: container.querySelector('#faccion').value,
        categoria: container.querySelector('#categoria').value,
        descripcion: container.querySelector('#descripcion').value,
        foto: fotoActualDataUrl
      },
      atributos: {
        ...(state.personajeData?.atributos || {}),
        Force: container.querySelector('#fuerza').value,
        Conditioning: container.querySelector('#agilidad').value,
        Coordination: container.querySelector('#percepcion').value,
        Covert: container.querySelector('#voluntad').value,
        Interfacing: container.querySelector('#interfacing').value,
        Investigation: container.querySelector('#investigation').value,
        Surveillance: container.querySelector('#surveillance').value,
        Negotiation: container.querySelector('#negotiation').value,
        Authority: container.querySelector('#authority').value,
        Connection: container.querySelector('#connection').value
      },
      blasfemias: {
        ...(state.personajeData?.blasfemias || {}),
        blasfemia1: container.querySelector('#blasfemia1').value,
        blasfemia2: container.querySelector('#blasfemia2').value,
        habilidades: habilidadesArr
      },
      agenda: {
        ...(typeof state.personajeData?.agenda === 'object' ? state.personajeData.agenda : {}),
        seleccionada: container.querySelector('#agenda').value,
        habilidades: habilidadesAgendaArr
      },
      virtudEnlazada: selectVirtud.value,
      equipo: {
        ...(state.personajeData?.equipo || {}),
        kitPoints: container.querySelector('#kitPoints').value,
        scrip: container.querySelector('#scrip').value,
        psycheBursts: container.querySelector('#psycheBursts').value,
        inventario: container.querySelector('#inventario').value
      },
      sinSystem: {
        ...(state.personajeData?.sinSystem || {}),
        puntosSin: sinArr,
        marcas: marcasArr
      }
    };

    return datosPersonaje;
  };

  container.querySelector('#guardarBtn').addEventListener('click', () => {
    const datosPersonaje = recolectarDatosPersonaje();

    if (window.pywebview) {
      window.pywebview.api.guardar_personaje(datosPersonaje).then(respuesta => {
        if (respuesta.status === 'success') {
          setPersonajeActivo(respuesta.id, datosPersonaje); 
          mostrarAlerta('EXPEDIENTE GUARDADO', respuesta.mensaje);
          cargarLista(); 
        } else {
          mostrarAlerta('ERROR AL GUARDAR', respuesta.mensaje, 'error');
        }
      });
    } else {
      setPersonajeActivo(state.personajeActivoId, datosPersonaje);
      mostrarAlerta('MODO WEB', 'Expediente procesado en consola.');
    }
  });

  // Lógica del botón Eliminar (Con la nueva alerta Synthwave)
  container.querySelector('#exportarBtn').addEventListener('click', async () => {
    if (!state.personajeData) {
      mostrarAlerta('ERROR', 'No hay un personaje activo para exportar.', 'error');
      return;
    }

    const datosPersonaje = recolectarDatosPersonaje();
    setPersonajeActivo(state.personajeActivoId, datosPersonaje);

    if (window.pywebview) {
      const res = await window.pywebview.api.exportar_personaje(datosPersonaje);
      if (res.status === 'success') {
        mostrarAlerta('PERSONAJE EXPORTADO', res.mensaje);
      } else if (res.status !== 'cancelled') {
        mostrarAlerta('ERROR AL EXPORTAR', res.mensaje, 'error');
      }
      return;
    }

    descargarPersonajeEnNavegador(datosPersonaje);
    mostrarAlerta('PERSONAJE EXPORTADO', 'Archivo JSON descargado desde el navegador.');
  });

container.querySelector('#eliminarBtn').addEventListener('click', async () => {
  if (!state.personajeActivoId) return;

  // Llamamos a nuestra nueva confirmación (usando await)
  const seguro = await mostrarConfirmacion('¿ESTÁS SEGURO?', 'Esta acción borrará el expediente de la base de datos permanentemente.', 'error');

  if (seguro) {
    if (window.pywebview) {
      window.pywebview.api.eliminar_personaje(state.personajeActivoId).then(res => {
        if (res.status === 'success') {
          setPersonajeActivo(null, null); // Quitar de memoria
          mostrarAlerta('EXPEDIENTE BORRADO', res.mensaje); // Usa la alerta normal
          cargarLista(); // Refrescar lista izquierda

          // Forzar a la pantalla vacía
          container.querySelector('#hoja-contenido').classList.remove('d-block');
          container.querySelector('#hoja-contenido').classList.add('d-none');
          container.querySelector('#hoja-vacia').classList.remove('d-none');
          container.querySelector('#hoja-vacia').classList.add('d-flex');
        } else {
          mostrarAlerta('ERROR', res.mensaje, 'error');
        }
      });
    }
  }
});
  // --- ARRANQUE DE LA PANTALLA ---
  cargarLista();
  if (state.personajeData) {
     cargarDatosEnHoja();
  }

  return container;
}