// src/views/personaje.js
import { navegar } from '../main.js';
import { 
  blasfemiasData, 
  agendas, 
  sinMarks,
  virtudesData 
} from '../utils/cainData.js';
import { state, setPersonajeActivo } from '../store.js';
import { mostrarAlerta } from '../utils/alerts.js';

export function renderPersonaje() {
  const container = document.createElement('div');
  container.className = 'personaje-view px-3 pb-5';

  // --- 1. ESTRUCTURA HTML ---
  container.innerHTML = `
    <div class="container mt-4" style="max-width: 1100px;">
      <button id="btn-volver" class="btn btn-sm mb-4 text-white" style="font-family: 'Space Mono', monospace; border: 1px solid #555;">[ REGRESAR AL MENÚ ]</button>
      <br>
      <h1 class="cain-header-raw" style="font-size: 3rem;">EXPEDIENTE CAIN // ACTIVO</h1>
      
      <!-- Información básica -->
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
        <div class="mt-4">
          <label class="text-white-50" style="font-family:'Space Mono', monospace; font-size:0.8rem;">NOTAS FÍSICAS / DESCRIPCIÓN:</label>
          <textarea id="descripcion" class="w-100 cain-input-raw" rows="2" placeholder="Describir apariencia, cicatrices..."></textarea>
        </div>
      </div>

      <!-- Atributos -->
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

      <!-- BLASPHEMIES -->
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

      <!-- Habilidades de Blasfemias Activas -->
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
              <!-- Se inyectan las tarjetas aquí -->
            </div>
          </div>
        </div>
      </div>

      <!-- DIRECTIVA AGENDA REESTRUCTURADA -->
      <h3 class="cain-header-raw fs-4">DIRECTIVA OPERATIVA (AGENDA)</h3>
      <div class="expediente-box mb-5">
        <div class="row">
          <div class="col-md-5 border-end border-secondary pe-4">
            <label class="text-white-50 mb-2" style="font-family:'Space Mono';">AGENDA ASIGNADA:</label>
            <select id="agenda" class="w-100 cain-input-raw mb-4">
              <option selected disabled value="">[ ASIGNAR AGENDA ]</option>
            </select>
            
            <div id="agendaDetails" class="castle-note mb-4" style="display: none; transform: rotate(1deg) !important; background-color: #ffeb3b;">
               <!-- Directivas se rellenan aquí -->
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
              <!-- Se inyectan las habilidades de agenda aquí -->
            </div>
          </div>
        </div>
      </div>

      <!-- Recursos Operativos -->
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

      <!-- SIN y Marcas -->
      <h3 class="cain-header-raw fs-4">CORRUPCIÓN Y SIN MARKS</h3>
      <div class="row mb-5">
        <!-- SIN Tracker -->
        <div class="col-md-4 mb-4 mb-md-0">
          <div class="expediente-box h-100 text-center d-flex flex-column justify-content-center align-items-center">
            <h5 id="sinContador" style="font-family:'Space Mono'; font-weight:bold; color:#ec407a;">LÍMITE DE SIN: 10</h5>
            <p style="font-size:0.7rem; color:#777;">[ SLASH PARA MARCAR ESTADO DE CORRUPCIÓN ]</p>
            <div id="sinContainer" class="d-flex flex-wrap justify-content-center mt-3" style="gap: 15px;">
              <!-- Los slashes se generan aquí -->
            </div>
          </div>
        </div>

        <!-- SIN Marks -->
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

      <!-- VÍNCULO CON VIRTUDES -->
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
      
      <!-- Botones Finales -->
      <div class="text-center mt-5 mb-5 pb-5">
        <button id="guardarBtn" class="btn btn-lg px-5 py-3 fw-bold" style="background-color: #ec407a; color: #000; border-radius: 0; font-family: 'Anton', sans-serif; font-size: 1.5rem; letter-spacing: 2px; box-shadow: 5px 5px 0px #fff;">[ GRABAR EXPEDIENTE ]</button>
      </div>

    </div>
  `;

  // --- 2. LÓGICA E INTERACTIVIDAD (AHORA SÍ DESPUÉS DEL INNERHTML) ---
  
  container.querySelector('#btn-volver').addEventListener('click', () => navegar('menu'));

  const selectVirtud = container.querySelector('#selectVirtud');
  const inventarioBond = container.querySelector('#inventarioBond');

  // Sistema Dinámico de Adaptación de Interfaz por Virtud
  const aplicarTemaVirtud = (virtud) => {
    const boxes = container.querySelectorAll('.expediente-box');
    const headers = container.querySelectorAll('.cain-header-raw');
    const saveBtn = container.querySelector('#guardarBtn');

    if (!virtud || !virtudesData[virtud]) {
      // Volver a la estética base magenta si no hay vínculo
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

  // Lógica de cálculos para SIN y Psyche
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

  // Poblar selectores de Blasfemias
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

  // Previsualizador de Habilidades de Blasfemia
  const selectHabilidad = container.querySelector('#selectHabilidad');
  
  selHabilidadOrigen.addEventListener('change', (e) => {
    const blas = e.target.value;
    selectHabilidad.innerHTML = '<option selected disabled value="">[ SELECCIONAR HABILIDAD ]</option>';
    container.querySelector('#previewHabilidad').style.display = 'none';

    if (blasfemiasData[blas]) {
      blasfemiasData[blas].habilidades.forEach((hab, index) => {
        const nombreCorto = hab.split('(')[0].trim() || hab.split(':')[0].trim();
        selectHabilidad.add(new Option(nombreCorto, index));
      });
    }
  });

  selectHabilidad.addEventListener('change', (e) => {
    const blas = selHabilidadOrigen.value;
    const index = e.target.value;
    const habRaw = blasfemiasData[blas].habilidades[index];
    
    const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);
    const previewDiv = container.querySelector('#previewHabilidad');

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
    previewDiv.style.display = 'block';
  });

  // Tarjetas de Habilidades de Blasfemia
  const agregarTarjetaHabilidad = (habRaw) => {
    const div = document.createElement('div');
    div.className = 'mb-3 p-3';
    div.style.background = 'rgba(255, 255, 255, 0.05)';
    div.style.borderLeft = '3px solid #ec407a';
    
    const match = habRaw.match(/^([^()]+?)(?:\s*\(([^)]+)\))?:\s*([\s\S]*)$/);
    let titulo = "Habilidad";
    let tags = "";
    let desc = habRaw;

    if(match) {
      titulo = match[1].trim();
      tags = match[2] ? match[2].trim() : '';
      desc = match[3].trim();
    } else {
      titulo = habRaw.split('(')[0] || "Habilidad";
    }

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

  container.querySelector('#btnAgregarHabilidad').addEventListener('click', () => {
    const blas = selHabilidadOrigen.value;
    const index = selectHabilidad.value;
    if (!blas || !index) { 
      mostrarAlerta('ERROR', 'Selecciona una habilidad para incorporar.', 'error'); 
      return; 
    }
    const habRaw = blasfemiasData[blas].habilidades[index];
    agregarTarjetaHabilidad(habRaw);
  });

  // Lógica de Agendas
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
        selectHabilidadAgenda.add(new Option(nombreShort || nombreCorto, index));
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
    let titulo = "Habilidad";
    let desc = habRaw;

    if(match) {
      titulo = match[1].trim();
      desc = match[2].trim();
    } else {
      titulo = habRaw.split(':')[0] || "Habilidad";
    }

    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <strong style="color: #fff; font-family: 'Anton', sans-serif; font-size:1.1rem; letter-spacing: 1px;">${titulo}</strong>
        </div>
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
    if (!valAgenda || !index) { 
      mostrarAlerta('ERROR', 'Selecciona una habilidad de la agenda para incorporar.', 'error'); 
      return; 
    }
    const habRaw = agendas[valAgenda].habilidades[index];
    agregarTarjetaHabilidadAgenda(habRaw);
  });

  // Generador visual Puntos SIN (Slashes)
  const sinContainer = container.querySelector('#sinContainer');
  const setSinPunto = (slash, estado) => {
    slash.dataset.marcado = estado;
  };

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

  // Marcas SIN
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

  const selectMarcaPrincipal = container.querySelector('#selectMarcaPrincipal');
  const selectSubMarca = container.querySelector('#selectSubMarca');
  Object.keys(sinMarks).forEach(key => selectMarcaPrincipal.add(new Option(key, key)));

  selectMarcaPrincipal.addEventListener('change', (e) => {
    const chosen = e.target.value;
    selectSubMarca.innerHTML = '<option selected disabled value="">[ SELECCIONAR ]</option>';
    (sinMarks[chosen].subMarcas || []).forEach(s => selectSubMarca.add(new Option(s, s)));
  });

  container.querySelector('#btnAgregarMarca').addEventListener('click', () => {
    if(!selectMarcaPrincipal.value || !selectSubMarca.value) { 
      mostrarAlerta('ERROR', 'Selecciona marca y sub-marca.', 'error'); return; 
    }
    agregarItemInventarioBasico(`<span style="color:#ff1744;">[${selectMarcaPrincipal.value}]</span> ${selectSubMarca.value}`, '#inventarioMarcas', 'marca-texto');
  });

  // --- 3. RELLENAR DATOS AL ABRIR LA HOJA ---
  if (state.personajeActivoId && state.personajeData) {
    const d = state.personajeData;
    
    if(d.basic) {
      container.querySelector('#nombre').value = d.basic.nombre || '';
      container.querySelector('#edad').value = d.basic.edad || '';
      container.querySelector('#faccion').value = d.basic.faccion || '';
      container.querySelector('#categoria').value = d.basic.categoria || 1;
      container.querySelector('#descripcion').value = d.basic.descripcion || '';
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

    // Cargar Virtud si estaba guardada
    if (d.virtudEnlazada) {
      selectVirtud.value = d.virtudEnlazada;
      // Disparar evento para pintar la interfaz al cargar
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
  }

  // --- 4. RECOLECCIÓN DE DATOS AL GUARDAR ---
  container.querySelector('#guardarBtn').addEventListener('click', () => {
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
      id: state.personajeActivoId, 
      basic: {
        nombre: container.querySelector('#nombre').value,
        edad: container.querySelector('#edad').value,
        faccion: container.querySelector('#faccion').value,
        categoria: container.querySelector('#categoria').value,
        descripcion: container.querySelector('#descripcion').value
      },
      atributos: {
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
        blasfemia1: container.querySelector('#blasfemia1').value,
        blasfemia2: container.querySelector('#blasfemia2').value,
        habilidades: habilidadesArr
      },
      agenda: {
        seleccionada: container.querySelector('#agenda').value,
        habilidades: habilidadesAgendaArr
      },
      virtudEnlazada: selectVirtud.value, // Guardar el enlace de Virtud
      equipo: {
        kitPoints: container.querySelector('#kitPoints').value,
        scrip: container.querySelector('#scrip').value,
        psycheBursts: container.querySelector('#psycheBursts').value,
        inventario: container.querySelector('#inventario').value
      },
      sinSystem: { puntosSin: sinArr, marcas: marcasArr }
    };

    if (window.pywebview) {
      window.pywebview.api.guardar_personaje(datosPersonaje).then(respuesta => {
        if (respuesta.status === 'success') {
          setPersonajeActivo(respuesta.id, datosPersonaje); 
          mostrarAlerta('EXPEDIENTE GUARDADO', respuesta.mensaje);
        } else {
          mostrarAlerta('ERROR AL GUARDAR', respuesta.mensaje, 'error');
        }
      });
    } else {
      console.log("JSON listo (Modo Web):", JSON.stringify(datosPersonaje, null, 2));
      mostrarAlerta('MODO WEB', 'Expediente procesado en consola.');
    }
  });

  return container;
}