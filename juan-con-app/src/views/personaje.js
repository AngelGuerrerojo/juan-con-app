import { navegar } from '../main.js';
import { 
  logosBlasfemias, 
  habilidadesBlasfemias, 
  agendas, 
  sinMarks 
} from '../utils/cainData.js';

export function renderPersonaje() {
  const container = document.createElement('div');
  container.className = 'personaje-view';

  // --- 1. ESTRUCTURA HTML (Plantilla) ---
  container.innerHTML = `
    <button id="btn-volver" class="back-btn" style="margin: 15px;">⬅ Regresar al menú</button>
    
    <div class="container mt-5 cain-hoja" style="max-width: 1100px; margin: 40px auto; padding-bottom: 40px;">
      <h1 class="cain-title">Hoja de Personaje - CAIN</h1>
      
      <!-- Información básica -->
      <div class="card cain-card mb-4">
        <div class="card-header cain-header">Información básica</div>
        <div class="card-body">
          <div class="row mb-2">
            <div class="col-md-4">
              <label for="nombre">Nombre:</label>
              <input id="nombre" class="form-control cain-input" type="text" placeholder="Nombre del personaje">
            </div>
            <div class="col-md-4">
              <label for="edad">Edad:</label>
              <input id="edad" class="form-control cain-input" type="number" min="0" placeholder="Edad">
            </div>
            <div class="col-md-4">
              <label for="faccion">Facción:</label>
              <input id="faccion" class="form-control cain-input" type="text" placeholder="Facción">
            </div>
          </div>
          <div class="mb-2">
            <label for="descripcion">Descripción:</label>
            <textarea id="descripcion" class="form-control cain-input" rows="3" placeholder="Descripción breve del personaje"></textarea>
          </div>
        </div>
      </div>

      <!-- Atributos -->
      <div class="card cain-card mb-4">
        <div class="card-header cain-header">Atributos</div>
        <div class="card-body">
          <div class="row text-center">
            <div class="col-6 col-md-2 mb-2">
              <label>FORCE</label>
              <input id="fuerza" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>CONDITIONING</label>
              <input id="agilidad" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>COORDINATION</label>
              <input id="percepcion" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>COVERT</label>
              <input id="voluntad" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>INTERFACING</label>
              <input id="interfacing" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>INVESTIGATION</label>
              <input id="investigation" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>SURVEILLANCE</label>
              <input id="surveillance" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>NEGOTIATION</label>
              <input id="negotiation" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>AUTHORITY</label>
              <input id="authority" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
            <div class="col-6 col-md-2 mb-2">
              <label>CONNECTION</label>
              <input id="connection" class="form-control cain-input text-center fs-4 fw-bold" type="number" min="0" value="0">
            </div>
          </div>
        </div>
      </div>

      <!-- Blasphemies -->
      <div class="card cain-card mb-4">
        <div class="card-header cain-header">BLASPHEMIES</div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-4 mb-3">
              <label for="blasfemia1">BLASPHEMY 1:</label>
              <div class="d-flex align-items-center gap-2">
                <select id="blasfemia1" class="form-select cain-input">
                  <option selected disabled>Seleccionar</option>
                </select>
                <div id="logoBlasfemia1" class="blasfemia-logo-preview p-1 border rounded" style="width: 48px; height: 48px; border-color: #ec407a !important; background: rgb(90, 90, 90); display: flex; align-items: center; justify-content: center; font-weight: bold;">?</div>
              </div>
            </div>
            <div class="col-md-4 mb-3">
              <label for="blasfemia2">BLASPHEMY 2:</label>
              <div class="d-flex align-items-center gap-2">
                <select id="blasfemia2" class="form-select cain-input">
                  <option selected disabled>Seleccionar</option>
                </select>
                <div id="logoBlasfemia2" class="blasfemia-logo-preview p-1 border rounded" style="width: 48px; height: 48px; border-color: #ec407a !important; background: rgb(90, 90, 90); display: flex; align-items: center; justify-content: center; font-weight: bold;">?</div>
              </div>
            </div>
            <div class="col-md-4 mb-2">
              <label for="descripcionBlasfemia">Descripción:</label>
              <textarea id="descripcionBlasfemia" class="form-control cain-input" rows="2" placeholder="Descripción / notas de tu blasphemy"></textarea>
            </div>
          </div>

          <hr style="border-color: #ec407a;"/>

          <div class="row mt-3">
            <div class="col-md-6">
              <label for="selectBlasfemiaHabilidad">Seleccionar Blasphemy para habilidades:</label>
              <select id="selectBlasfemiaHabilidad" class="form-select cain-input mb-2">
                <option selected disabled>Primero selecciona una blasphemy</option>
              </select>

              <label for="selectHabilidad">Seleccionar habilidad:</label>
              <select id="selectHabilidad" class="form-select cain-input mb-2">
                <option selected disabled>Selecciona una habilidad</option>
              </select>

              <button id="btnAgregarHabilidad" class="btn btn-cain-primary mt-2">Agregar habilidad</button>
            </div>

            <div class="col-md-6">
              <label>Inventario de habilidades:</label>
              <div id="inventarioHabilidades" class="p-2 rounded" style="min-height:150px; max-height:220px; overflow-y:auto; background: rgba(212, 212, 212, 0.6); border: 1px solid rgba(255, 255, 255, 0.15);">
                <!-- Habilidades agregadas dinámicamente -->
              </div>
              <small class="text-white-50">Puedes editar las habilidades directamente en el inventario.</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Agenda -->
      <div class="card cain-card mb-4">
        <div class="card-header cain-header">AGENDA</div>
        <div class="card-body">
          <div class="mb-3">
            <label for="agenda">Selecciona tu Agenda:</label>
            <select id="agenda" class="form-select cain-input">
              <option selected disabled>Elige una agenda</option>
            </select>
          </div>
          <div id="agendaDetails" style="background: linear-gradient(180deg, rgba(80,0,120,0.12), rgba(40,0,60,0.12)); border-radius:6px; padding: 12px; display: none;"></div>
        </div>
      </div>

      <!-- Equipo -->
      <div class="card cain-card mb-4">
        <div class="card-header cain-header">EQUIPO</div>
        <div class="card-body">
          <div class="row text-center mb-3 p-3" style="background: linear-gradient(180deg, rgba(207,78,233,0.08), rgba(112,2,139,0.06)); border-radius:8px; border:1px solid rgba(156,39,176,0.12);">
            <div class="col-md-6 mb-3">
              <label for="kitPoints">KIT POINTS</label>
              <input id="kitPoints" type="number" class="form-control cain-input mx-auto text-center" min="0" max="9" value="0" style="width: 100px;">
              <small class="text-white-50">Máximo: 9</small>
            </div>
            <div class="col-md-6 mb-3">
              <label for="scrip">SCRIP</label>
              <input id="scrip" type="number" class="form-control cain-input mx-auto text-center" min="0" max="100" value="0" style="width: 100px;">
              <small class="text-white-50">Máximo: 100</small>
            </div>
          </div>
          <div class="mb-2">
            <label for="inventario">Inventario:</label>
            <textarea id="inventario" class="form-control cain-input" rows="4" placeholder="Lista de armas, objetos, equipo..."></textarea>
          </div>
        </div>
      </div>

      <!-- SIN & SIN MARKS -->
      <div class="row">
        <!-- SIN -->
        <div class="col-md-5 mb-4">
          <div class="card cain-card h-100">
            <div class="card-header cain-header">SIN</div>
            <div class="card-body text-center">
              <div id="sinContador" class="fw-bold mb-3" style="color: #ec407a;">Puntos marcados: 0/10</div>
              <div id="sinContainer" style="display:grid; grid-template-columns: repeat(5,1fr); gap:10px;">
                <!-- Generados dinámicamente -->
              </div>
            </div>
          </div>
        </div>

        <!-- SIN MARKS -->
        <div class="col-md-7 mb-4">
          <div class="card cain-card h-100">
            <div class="card-header cain-header">SIN MARKS</div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <label>Marca principal:</label>
                  <select id="selectMarcaPrincipal" class="form-select cain-input mb-2">
                    <option selected disabled>Selecciona una marca</option>
                  </select>

                  <label>Sub-marca:</label>
                  <select id="selectSubMarca" class="form-select cain-input mb-2">
                    <option selected disabled>Selecciona una sub-marca</option>
                  </select>

                  <button id="btnAgregarMarca" class="btn btn-cain-primary w-100 mt-2">Agregar marca</button>
                </div>

                <div class="col-md-6 mt-3 mt-md-0">
                  <label>Inventario de marcas:</label>
                  <div id="inventarioMarcas" class="p-2 rounded" style="min-height:150px; max-height:220px; overflow-y:auto; background: rgba(212, 212, 212, 0.6); border: 1px solid rgba(255, 255, 255, 0.15);"></div>
                  <small class="text-white-50 d-block mt-1">Editable directamente.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Botones Finales -->
      <div class="text-center my-4">
        <button id="guardarBtn" class="btn btn-cain-primary btn-lg px-5">Guardar Hoja</button>
      </div>

    </div>
  `;

  // --- 2. LÓGICA E INTERACTIVIDAD (Event Listeners) ---
  
  // Volver al menú
  container.querySelector('#btn-volver').addEventListener('click', () => {
    navegar('menu');
  });

  // Utilidades para los selects
  const keysBlasfemias = Object.keys(habilidadesBlasfemias);
  const blasfemia1 = container.querySelector('#blasfemia1');
  const blasfemia2 = container.querySelector('#blasfemia2');
  const selectBlasfemiaHabilidad = container.querySelector('#selectBlasfemiaHabilidad');
  
  // Poblar los selects de Blasphemies[cite: 1]
  keysBlasfemias.forEach(k => {
    blasfemia1.add(new Option(k, k));
    blasfemia2.add(new Option(k, k));
    selectBlasfemiaHabilidad.add(new Option(k, k));
  });

  // Actualizar logos de Blasphemies[cite: 1]
  const updateLogo = (selectElement, logoId) => {
    const v = selectElement.value;
    const logoDiv = container.querySelector(logoId);
    if (logosBlasfemias[v]) {
      logoDiv.innerHTML = `<img src="${logosBlasfemias[v]}" style="width:100%; height:100%; object-fit:cover; border-radius: 4px;">`;
    } else {
      logoDiv.textContent = '?';
    }
  };

  blasfemia1.addEventListener('change', (e) => updateLogo(e.target, '#logoBlasfemia1'));
  blasfemia2.addEventListener('change', (e) => updateLogo(e.target, '#logoBlasfemia2'));

  // Actualizar el selector de habilidades según la blasfemia[cite: 1]
  const selectHabilidad = container.querySelector('#selectHabilidad');
  selectBlasfemiaHabilidad.addEventListener('change', (e) => {
    const blas = e.target.value;
    selectHabilidad.innerHTML = '<option selected disabled>Selecciona una habilidad</option>';
    if (habilidadesBlasfemias[blas]) {
      habilidadesBlasfemias[blas].forEach(h => selectHabilidad.add(new Option(h, h)));
    }
  });

  // Agregar Habilidades al inventario[cite: 1]
  container.querySelector('#btnAgregarHabilidad').addEventListener('click', () => {
    const blas = selectBlasfemiaHabilidad.value;
    const hab = selectHabilidad.value;
    if (!blas || !hab || blas === 'Primero selecciona una blasphemy' || hab === 'Selecciona una habilidad') { 
      alert('Selecciona una blasphemy y una habilidad para agregar.'); 
      return; 
    }
    
    const div = document.createElement('div');
    div.className = 'd-flex justify-content-between align-items-center p-2 mb-2 rounded';
    div.style.background = 'rgb(240, 201, 241)';
    div.style.color = '#000';
    div.contentEditable = true;
    div.innerHTML = `<span class="habilidad-texto">${blas} — ${hab}</span><button contenteditable="false" class="btn btn-sm btn-danger">X</button>`;
    
    // Botón eliminar dentro del item
    div.querySelector('button').addEventListener('click', (e) => {
      e.target.parentElement.remove();
    });
    
    container.querySelector('#inventarioHabilidades').appendChild(div);
  });

  // Poblar Agendas[cite: 1]
  const selectAgenda = container.querySelector('#agenda');
  Object.keys(agendas).forEach(k => {
    selectAgenda.add(new Option(agendas[k].name, k));
  });

  selectAgenda.addEventListener('change', () => {
    const val = selectAgenda.value;
    const det = container.querySelector('#agendaDetails');
    det.innerHTML = '';
    if (!val) {
      det.style.display = 'none';
      return;
    }
    
    const data = agendas[val];
    let html = `<div style="color:#ec407a; font-weight:700; margin-bottom:8px">${data.name}</div><ul>`;
    data.items.forEach(it => html += `<li style="color:#fff;">${it}</li>`);
    html += `</ul><div style="margin-top: 10px;">`;
    data.subitems.forEach(s => html += `<p style="font-size: 0.9rem; color:#cfc7d8; margin-bottom:4px;">${s}</p>`);
    html += `</div>`;
    
    det.innerHTML = html;
    det.style.display = 'block';
  });

  // Generar contador SIN dinámico[cite: 1]
  const sinContainer = container.querySelector('#sinContainer');
  const sinContador = container.querySelector('#sinContador');
  
  const actualizarContadorSIN = () => {
    const marcados = container.querySelectorAll('.sin-punto[data-marcado="true"]').length;
    sinContador.textContent = `Puntos marcados: ${marcados}/10`;
  };

  for(let i = 0; i < 10; i++) {
    const div = document.createElement('div');
    div.className = 'sin-punto p-2 rounded';
    div.dataset.index = i;
    div.dataset.marcado = "false";
    div.style.background = 'rgba(201, 201, 201, 0.7)';
    div.style.border = '2px solid #9c27b0';
    div.style.cursor = 'pointer';
    div.innerHTML = `<div class="fw-bold">${i+1}</div>`;
    
    div.addEventListener('click', () => {
      if (div.dataset.marcado === "false") {
        div.dataset.marcado = "true";
        div.style.background = 'rgba(155, 39, 176, 0.87)';
        div.style.borderColor = '#ec407a';
      } else {
        div.dataset.marcado = "false";
        div.style.background = 'rgba(201, 201, 201, 0.7)';
        div.style.borderColor = '#9c27b0';
      }
      actualizarContadorSIN();
    });
    sinContainer.appendChild(div);
  }

  // Poblar SIN Marks[cite: 1]
  const selectMarcaPrincipal = container.querySelector('#selectMarcaPrincipal');
  const selectSubMarca = container.querySelector('#selectSubMarca');
  
  Object.keys(sinMarks).forEach(key => {
    selectMarcaPrincipal.add(new Option(key, key));
  });

  selectMarcaPrincipal.addEventListener('change', (e) => {
    const chosen = e.target.value;
    selectSubMarca.innerHTML = '<option selected disabled>Selecciona una sub-marca</option>';
    const list = sinMarks[chosen].subMarcas || [];
    list.forEach(s => selectSubMarca.add(new Option(s, s)));
  });

  // Agregar SIN Mark al inventario[cite: 1]
  container.querySelector('#btnAgregarMarca').addEventListener('click', () => {
    const main = selectMarcaPrincipal.value;
    const sub = selectSubMarca.value;
    if(!main || !sub || main === 'Selecciona una marca' || sub === 'Selecciona una sub-marca') { 
      alert('Selecciona marca principal y sub-marca.'); 
      return; 
    }
    
    const el = document.createElement('div');
    el.className = 'd-flex justify-content-between align-items-center p-2 mb-2 rounded';
    el.style.background = 'rgb(240, 201, 241)';
    el.style.color = '#000';
    el.contentEditable = true;
    el.innerHTML = `<span class="marca-texto"><strong>${main}</strong>: ${sub}</span><button contenteditable="false" class="btn btn-sm btn-danger">X</button>`;
    
    el.querySelector('button').addEventListener('click', (e) => {
      e.target.parentElement.remove();
    });
    
    container.querySelector('#inventarioMarcas').appendChild(el);
  });

  // --- 3. RECOLECCIÓN DE DATOS (Preparación para SQLite) ---
  container.querySelector('#guardarBtn').addEventListener('click', () => {
    // Recolectar Habilidades
    const habilidadesNodes = container.querySelectorAll('.habilidad-texto');
    const habilidadesArr = Array.from(habilidadesNodes).map(node => node.textContent);
    
    // Recolectar SIN Marks
    const marcasNodes = container.querySelectorAll('.marca-texto');
    const marcasArr = Array.from(marcasNodes).map(node => node.textContent);

    // Recolectar Puntos SIN
    const sinNodes = container.querySelectorAll('.sin-punto[data-marcado="true"]');
    const sinArr = Array.from(sinNodes).map(node => node.dataset.index);

    const datosPersonaje = {
      basic: {
        nombre: container.querySelector('#nombre').value,
        edad: container.querySelector('#edad').value,
        faccion: container.querySelector('#faccion').value,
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
        descripcionBlasfemia: container.querySelector('#descripcionBlasfemia').value,
        habilidades: habilidadesArr
      },
      agenda: container.querySelector('#agenda').value,
      equipo: {
        kitPoints: container.querySelector('#kitPoints').value,
        scrip: container.querySelector('#scrip').value,
        inventario: container.querySelector('#inventario').value
      },
      sinSystem: {
        puntosSin: sinArr,
        marcas: marcasArr
      }
    };

    // Verificar si estamos ejecutando dentro del contenedor de Python (PyWebView)
    if (window.pywebview) {
      // Llamamos a la función de Python pasándole el objeto JS
      window.pywebview.api.guardar_personaje(datosPersonaje).then(respuesta => {
        if (respuesta.status === 'success') {
          alert(respuesta.mensaje);
        } else {
          alert('Error al guardar: ' + respuesta.mensaje);
        }
      });
    } else {
      // Por si estás probando la app en el navegador normal con npm run dev
      console.log("JSON listo (Modo Web):", JSON.stringify(datosPersonaje, null, 2));
      alert('Modo web: Revisa la consola para ver los datos.');
    }
  });

  return container;
}