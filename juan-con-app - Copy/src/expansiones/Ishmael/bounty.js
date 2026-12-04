// src/expansiones/Ishmael/bounty.js
import { t, obtenerIdiomaActual } from '../../utils/i18n.js';
import { state, setPersonajeActivo } from '../../store.js';
import { mostrarConfirmacion } from '../../utils/alerts.js';
import { bountyArchetypes, bountyCodes } from './bountyData.js';
import imgDefaultAvatar from '../../assets/exorcist.png';

const themeColors = {
  RED: '#ff0033',
  YELLOW: '#ffaa00',
  CYAN: '#00e5ff',
  PURPLE: '#9900ff',
  PINK: '#ff66b2',
  BLUE: '#3366ff',
  BLACK: '#666'
};

const wantedStatuses = [
  { id: 'ALIVE', label: 'WANTED: ALIVE', color: '#666666' },
  { id: 'DEAD OR ALIVE', label: 'WANTED: DEAD OR ALIVE?', color: '#8e24aa' },
  { id: 'DEAD', label: 'WANTED: DEAD', color: '#ff0033' }
];

function resolveText(key, fallback) {
  try {
    return typeof t === 'function' ? (t(key) || fallback) : fallback;
  } catch (error) {
    return fallback;
  }
}

export function renderBounty() {
  const container = document.createElement('div');
  container.className = 'xp-bounty-app d-flex';
  const currentLanguage = obtenerIdiomaActual?.() || 'es';

  let fotoActualDataUrl = '';
  let wantedIndex = 1;

  const applyTheme = (colorCode) => {
    container.style.setProperty('--bounty-theme', colorCode || '#ff0033');
  };

  const style = document.createElement('style');
  style.textContent = `
    :root {
      --bounty-theme: #ff0033;
    }
    .xp-bounty-app {
      height: 100%;
      width: 100%;
      background: #050505;
      color: #fff;
      font-family: 'Courier New', Courier, monospace;
      overflow: hidden;
    }
    .bounty-shell {
      display: flex;
      width: 100%;
      height: 100%;
      min-height: 0;
    }
    .sidebar-bounty {
      width: 250px;
      min-width: 250px;
      background: #0b0b0b;
      border-right: 3px solid var(--bounty-theme);
      display: flex;
      flex-direction: column;
      padding: 10px;
      box-sizing: border-box;
    }
    .bounty-header {
      border-bottom: 2px solid var(--bounty-theme);
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .bounty-title {
      color: var(--bounty-theme);
      font-weight: 800;
      font-size: 20px;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .bounty-actions {
      display: grid;
      grid-template-columns: 1fr;
      gap: 5px;
    }
    .btn-bounty {
      background: #111;
      color: #fff;
      border: 1px solid #666;
      cursor: pointer;
      padding: 6px 8px;
      font-family: 'Courier New', monospace;
      font-weight: bold;
      transition: 0.2s ease;
    }
    .btn-bounty:hover {
      background: var(--bounty-theme);
      color: #000;
      border-color: var(--bounty-theme);
    }
    .bounty-list {
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding-right: 4px;
    }
    .bounty-item {
      background: #111;
      border: 1px solid #333;
      padding: 8px 10px;
      color: #d0d0d0;
      cursor: pointer;
      font-size: 12px;
      transition: 0.2s ease;
    }
    .bounty-item:hover,
    .bounty-item.activo {
      background: var(--bounty-theme);
      color: #000;
      border-color: var(--bounty-theme);
    }
    .main-bounty {
      flex: 1;
      padding: 15px;
      overflow-y: auto;
      background: #0a0a0a;
    }
    .btn-wanted-status {
      width: 100%;
      background: #666;
      border: 2px solid #fff;
      color: #fff;
      padding: 10px;
      font-family: 'Arial Black', sans-serif;
      font-size: 20px;
      cursor: pointer;
      margin-bottom: 15px;
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
    }
    .wanted-paper {
      background: #d9d9d9;
      color: #000;
      border: 2px solid #111;
      box-shadow: 4px 4px 0 var(--bounty-theme);
      padding: 16px;
      display: grid;
      grid-template-columns: minmax(180px, 250px) 1fr;
      gap: 20px;
    }
    .photo-box {
      width: 100%;
      aspect-ratio: 1;
      border: 3px solid #000;
      background: #fff;
      position: relative;
      overflow: hidden;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .photo-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      text-align: center;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
      font-size: 10px;
      font-weight: bold;
      padding: 4px;
      opacity: 0;
      transition: 0.2s ease;
    }
    .photo-box:hover .photo-overlay {
      opacity: 1;
    }
    .paper-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(140px, 1fr));
      gap: 10px 18px;
      align-items: end;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      font-weight: bold;
    }
    .paper-input,
    .paper-select,
    .paper-textarea {
      width: 100%;
      box-sizing: border-box;
      background: transparent;
      border: none;
      border-bottom: 1px solid #555;
      color: #000;
      font-family: 'Courier New', monospace;
      font-weight: bold;
      font-size: 12px;
      padding: 2px 0;
      outline: none;
    }
    .paper-select {
      background: #f0f0f0;
      border: 1px solid #666;
      padding: 4px 6px;
    }
    .paper-textarea {
      min-height: 110px;
      resize: vertical;
      border: 1px solid #666;
      background: #efefef;
      padding: 6px;
    }
    .theme-panel {
      margin-top: 20px;
      border: 2px solid var(--bounty-theme);
      background: #111;
      padding: 12px;
    }
    .theme-panel h4 {
      margin: 0 0 10px;
      color: var(--bounty-theme);
      font-size: 14px;
      text-transform: uppercase;
      border-bottom: 1px solid var(--bounty-theme);
      padding-bottom: 4px;
    }
    .row-inline {
      display: flex;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .mini-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #ddd;
      margin-bottom: 4px;
    }
    .ecstasy-track {
      display: flex;
      gap: 8px;
      justify-content: center;
      margin: 12px 0;
    }
    .ecstasy-circle {
      width: 22px;
      height: 22px;
      border: 2px solid var(--bounty-theme);
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
      transition: 0.2s ease;
    }
    .ecstasy-circle.active {
      background: var(--bounty-theme);
      box-shadow: 0 0 10px var(--bounty-theme);
    }
    .ability-preview-box {
      min-height: 64px;
      padding: 8px;
      border: 1px dashed var(--bounty-theme);
      background: #0c0c0c;
      color: #d0d0d0;
      font-size: 11px;
      margin-bottom: 8px;
    }
    .ability-row {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-bottom: 8px;
    }
    .ability-row select,
    .ability-row button {
      flex: 1;
      min-width: 0;
    }
    .habilidad-card-rogue {
      border-left: 4px solid var(--bounty-theme);
      background: #171717;
      border: 1px solid #2a2a2a;
      padding: 8px 10px;
      margin-top: 8px;
      color: #f0f0f0;
      font-size: 11px;
    }
    .habilidad-card-rogue strong {
      display: block;
      margin-bottom: 2px;
      font-size: 12px;
      color: #fff;
    }
    .inventory-list {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .inventory-item {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      background: #1a1a1a;
      border: 1px solid #2f2f2f;
      padding: 8px;
    }
    .inventory-item button {
      background: transparent;
      color: #ff5a5a;
      border: none;
      cursor: pointer;
      font-size: 14px;
      padding: 0;
      line-height: 1;
    }
    @media (max-width: 900px) {
      .wanted-paper {
        grid-template-columns: 1fr;
      }
      .sidebar-bounty {
        width: 210px;
        min-width: 210px;
      }
    }
  `;
  container.appendChild(style);

  const shell = document.createElement('div');
  shell.className = 'bounty-shell';
  shell.innerHTML = `
    <aside class="sidebar-bounty">
      <div class="bounty-header">
        <div class="bounty-title">ROGUE DATABASE</div>
        <div class="bounty-actions">
          <button class="btn-bounty" id="btn-nuevo-bounty" type="button">NEW TARGET</button>
          <button class="btn-bounty" id="btn-guardar-bounty" type="button">SAVE TARGET</button>
          <button class="btn-bounty" id="btn-eliminar-bounty" type="button">DELETE RECORD</button>
        </div>
      </div>
      <div class="bounty-list" id="lista-bounties"></div>
    </aside>

    <main class="main-bounty">
      <button id="btn-wanted" class="btn-wanted-status" type="button">WANTED: DEAD OR ALIVE?</button>

      <div class="wanted-paper">
        <div class="photo-box" id="bounty-photo-box" title="Upload portrait">
          <img id="bounty-photo-img" src="${imgDefaultAvatar}" alt="Target portrait" />
          <div class="photo-overlay">CLICK TO UPLOAD</div>
        </div>
        <input id="bounty-photo-input" type="file" accept="image/*" hidden />

        <div>
          <div class="paper-grid">
            <label class="field">
              <span>NAME:</span>
              <input id="bounty-name" class="paper-input" value="UNKNOWN BOUNTY" />
            </label>
            <label class="field">
              <span>CODE:</span>
              <select id="bounty-code" class="paper-select">
                <option value="">[ SELECT CODE ]</option>
              </select>
            </label>
            <label class="field">
              <span>SX:</span>
              <input id="bounty-sx" class="paper-input" value="UNKNOWN" />
            </label>
            <label class="field">
              <span>HAIR:</span>
              <input id="bounty-hair" class="paper-input" value="" />
            </label>
            <label class="field">
              <span>HT:</span>
              <input id="bounty-ht" class="paper-input" value="" />
            </label>
            <label class="field">
              <span>EYES:</span>
              <input id="bounty-eyes" class="paper-input" value="" />
            </label>
            <label class="field">
              <span>WT:</span>
              <input id="bounty-wt" class="paper-input" value="" />
            </label>
            <label class="field">
              <span>CAT:</span>
              <input id="bounty-cat" class="paper-input" type="number" min="1" max="9" value="3" />
            </label>
          </div>

          <div class="row-inline" style="margin-top: 14px;">
            <div class="mini-label">REWARD:</div>
            <div id="calculated-pay" class="mini-label" style="color:#000; font-size: 14px;">6 SCRIP</div>
          </div>

          <div class="row-inline">
            <div class="mini-label">EXECUTION TALISMAN</div>
            <div id="execution-talisman-val" class="mini-label" style="color:#000; font-size: 14px;">10 + PRESSURE</div>
          </div>

          <div class="mini-label" style="margin-top: 12px;">SIN:</div>
          <textarea id="bounty-sin" class="paper-textarea" placeholder="Write the bounty's sin description..."></textarea>
        </div>
      </div>

      <div class="theme-panel">
        <h4>Archetype & directives</h4>
        <label class="field" style="margin-bottom: 8px;">
          <span>ARCHETYPE</span>
          <select id="bounty-archetype" class="paper-select">
            <option value="">[ NO ARCHETYPE ]</option>
          </select>
        </label>
        <div id="archetype-static-info" class="ability-preview-box"></div>

        <div class="mini-label">DIVINE ECSTASY</div>
        <div class="ecstasy-track">
          <button type="button" class="ecstasy-circle" data-index="0"></button>
          <button type="button" class="ecstasy-circle" data-index="1"></button>
          <button type="button" class="ecstasy-circle" data-index="2"></button>
          <button type="button" class="ecstasy-circle" data-index="3"></button>
          <button type="button" class="ecstasy-circle" data-index="4"></button>
          <button type="button" class="ecstasy-circle" data-index="5"></button>
        </div>

        <div class="mini-label">BLASPHEMY FILE</div>
        <textarea id="bounty-blasphemy" class="paper-textarea" placeholder="BASE BLASPHEMY"></textarea>
        <div class="mini-label" style="margin-top: 10px;">FULL DESCRIPTION & MECHANICS</div>
        <textarea id="bounty-blasphemy-desc" class="paper-textarea" placeholder="Write the full description and mechanics..."></textarea>
      </div>

      <div class="theme-panel">
        <h4>Ability inventory</h4>
        <div class="ability-row">
          <select id="select-ability" class="paper-select">
            <option value="">[ SELECT ABILITY ]</option>
          </select>
        </div>
        <div id="ability-preview" class="ability-preview-box">Select an ability to preview.</div>
        <button id="btn-add-ability" class="btn-bounty" type="button">INJECT ABILITY</button>
        <div id="ability-inventory" class="inventory-list"></div>
      </div>

      <div class="theme-panel">
        <h4>Code summary</h4>
        <div id="code-desc-display" style="display:none; font-size:12px; color: #d0d0d0; line-height: 1.5;"></div>
      </div>
    </main>
  `;
  container.appendChild(shell);

  const btnWanted = shell.querySelector('#btn-wanted');
  const prizeOutput = shell.querySelector('#calculated-pay');
  const talismanValue = shell.querySelector('#execution-talisman-val');
  const catInput = shell.querySelector('#bounty-cat');
  const codeSelect = shell.querySelector('#bounty-code');
  const codeDescDisplay = shell.querySelector('#code-desc-display');
  const archetypeSelect = shell.querySelector('#bounty-archetype');
  const abilitySelect = shell.querySelector('#select-ability');
  const abilityPreview = shell.querySelector('#ability-preview');
  const abilityInventory = shell.querySelector('#ability-inventory');
  const archetypeInfo = shell.querySelector('#archetype-static-info');
  const photoBox = shell.querySelector('#bounty-photo-box');
  const photoInput = shell.querySelector('#bounty-photo-input');
  const photoImg = shell.querySelector('#bounty-photo-img');
  const listasBountiesDiv = shell.querySelector('#lista-bounties');

  const setWantedStatus = (index) => {
    wantedIndex = Number.isInteger(index) ? index : 1;
    const status = wantedStatuses[wantedIndex] || wantedStatuses[1];
    btnWanted.setAttribute('data-status-index', String(wantedIndex));
    btnWanted.textContent = status.label;
    btnWanted.style.backgroundColor = status.color;
  };

  btnWanted.addEventListener('click', () => {
    const nextIndex = (wantedIndex + 1) % wantedStatuses.length;
    setWantedStatus(nextIndex);
  });

  const recalcReward = () => {
    const catValue = Number.parseInt(catInput.value, 10) || 3;
    let reward = 6;
    if (catValue >= 5 && catValue <= 6) reward = 7;
    if (catValue >= 7) reward = 8;
    prizeOutput.textContent = `${reward} SCRIP`;
    talismanValue.textContent = `${7 + catValue} + PRESSURE`;
  };

  catInput.addEventListener('input', recalcReward);

  Object.keys(bountyCodes).forEach((key) => {
    codeSelect.add(new Option(key, key));
  });

  codeSelect.addEventListener('change', () => {
    const selected = codeSelect.value;
    if (selected && bountyCodes[selected]) {
      applyTheme(themeColors[selected] || '#ff0033');
      codeDescDisplay.textContent = bountyCodes[selected];
      codeDescDisplay.style.display = 'block';
    } else {
      applyTheme('#ff0033');
      codeDescDisplay.style.display = 'none';
    }
  });

  Object.keys(bountyArchetypes).forEach((key) => {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = key;
    archetypeSelect.appendChild(option);
  });

  const renderArchetypeInfo = (selectedKey) => {
    archetypeInfo.innerHTML = '';
    abilitySelect.innerHTML = '<option value="">[ SELECT ABILITY ]</option>';
    abilityPreview.textContent = 'Select an ability to preview.';

    if (!selectedKey || !bountyArchetypes[selectedKey]) {
      return;
    }

    const data = bountyArchetypes[selectedKey];
    const infoList = document.createElement('div');
    infoList.style.fontSize = '11px';
    infoList.style.color = '#d0d0d0';
    infoList.style.lineHeight = '1.6';

    const directives = Array.isArray(data.directives) ? data.directives : [];
    if (directives.length) {
      infoList.innerHTML += `<div><strong style="color:${data.color || '#fff'};">DIRECTIVES:</strong></div>`;
      directives.forEach((directive) => {
        infoList.innerHTML += `<div>${directive}</div>`;
      });
    }

    const afflictions = data.afflictions || {};
    const afflictionEntries = Object.entries(afflictions);
    if (afflictionEntries.length) {
      infoList.innerHTML += `<div style="margin-top: 6px;"><strong style="color:${data.color || '#fff'};">AFFLICTIONS:</strong></div>`;
      afflictionEntries.forEach(([level, description]) => {
        infoList.innerHTML += `<div>${level}: ${description}</div>`;
      });
    }

    archetypeInfo.appendChild(infoList);

    data.abilities.forEach((ability, index) => {
      abilitySelect.add(new Option(ability.titulo || `Ability ${index + 1}`, String(index)));
    });
  };

  archetypeSelect.addEventListener('change', (event) => {
    renderArchetypeInfo(event.target.value);
  });

  abilitySelect.addEventListener('change', (event) => {
    const selected = event.target.value;
    const selectedKey = archetypeSelect.value;
    if (!selectedKey || selected === '' || !bountyArchetypes[selectedKey]) {
      abilityPreview.textContent = 'Select an ability to preview.';
      return;
    }

    const ability = bountyArchetypes[selectedKey].abilities[Number(selected)];
    if (!ability) {
      abilityPreview.textContent = 'Select an ability to preview.';
      return;
    }

    abilityPreview.innerHTML = `<strong>${ability.titulo}</strong><br>${ability.descripcion}`;
  });

  const addAbilityCard = (title, description, color = '#ff0033') => {
    const item = document.createElement('div');
    item.className = 'habilidad-card-rogue';
    item.style.borderLeft = `4px solid ${color}`;
    item.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:start; gap:8px;">
        <strong>${title}</strong>
        <button type="button" aria-label="Remove" style="background:none; border:none; color:#ff6b6b; cursor:pointer; font-weight:bold; padding:0;">X</button>
      </div>
      <div>${description}</div>
    `;
    item.querySelector('button').addEventListener('click', () => item.remove());
    abilityInventory.appendChild(item);
  };

  shell.querySelector('#btn-add-ability').addEventListener('click', () => {
    const selectedKey = archetypeSelect.value;
    const selectedIndex = abilitySelect.value;
    if (!selectedKey || selectedIndex === '') {
      return;
    }

    const data = bountyArchetypes[selectedKey];
    const ability = data.abilities[Number(selectedIndex)];
    if (!ability) {
      return;
    }

    addAbilityCard(ability.titulo, ability.descripcion, data.color || '#ff0033');
    abilitySelect.value = '';
    abilityPreview.textContent = 'Select another ability.';
  });

  photoBox.addEventListener('click', () => photoInput.click());
  photoInput.addEventListener('change', () => {
    const file = photoInput.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      fotoActualDataUrl = reader.result || '';
      photoImg.src = fotoActualDataUrl || imgDefaultAvatar;
    };
    reader.readAsDataURL(file);
  });

  const updatePhotoPreview = (dataUrl = '') => {
    fotoActualDataUrl = dataUrl || '';
    photoImg.src = fotoActualDataUrl || imgDefaultAvatar;
  };

  const cargarDatosEnHoja = () => {
    const datos = state.personajeData || {};
    const basic = datos.basic || {};
    const codigo = datos.codigo || basic.codigo || 'RED';

    shell.querySelector('#bounty-name').value = basic.nombre || datos.nombre || 'UNKNOWN BOUNTY';
    shell.querySelector('#bounty-sx').value = basic.sexo || datos.sexo || 'UNKNOWN';
    shell.querySelector('#bounty-hair').value = basic.cabello || datos.cabello || '';
    shell.querySelector('#bounty-ht').value = basic.altura || datos.altura || '';
    shell.querySelector('#bounty-eyes').value = basic.ojos || datos.ojos || '';
    shell.querySelector('#bounty-wt').value = basic.peso || datos.peso || '';
    shell.querySelector('#bounty-sin').value = basic.descripcion || datos.descripcion || '';
    shell.querySelector('#bounty-cat').value = Number(basic.categoria || datos.categoria || 3);
    shell.querySelector('#bounty-blasphemy').value = datos.blasfemia1 || datos.blasfemia || '';
    shell.querySelector('#bounty-blasphemy-desc').value = datos.blasfemia2 || datos.descripcionBlasphemia || '';
    codeSelect.value = codigo;
    if (codigo && bountyCodes[codigo]) {
      codeDescDisplay.textContent = bountyCodes[codigo];
      codeDescDisplay.style.display = 'block';
      applyTheme(themeColors[codigo] || '#ff0033');
    }
    const activeArchetype = datos.seleccionada || datos.archetype || '';
    archetypeSelect.value = activeArchetype;
    renderArchetypeInfo(activeArchetype);
    updatePhotoPreview(datos.foto || basic.foto || '');
    recalcReward();
    setWantedStatus(wantedStatuses.findIndex((status) => status.id === (basic.edad || datos.edad || 'DEAD OR ALIVE')) || 1);
  };

  const cargarListaBounties = async () => {
    if (!window.pywebview) {
      listasBountiesDiv.innerHTML = '<div class="bounty-item">No API bridge connected.</div>';
      return;
    }

    try {
      const response = await window.pywebview.api.obtener_personajes();
      if (!response || response.status !== 'success') {
        listasBountiesDiv.innerHTML = '<div class="bounty-item">No records found.</div>';
        return;
      }

      const rogues = (response.data || []).filter((pj) => pj.faccion === 'ROGUE' || pj.faccion === 'BOUNTY');
      listasBountiesDiv.innerHTML = '';

      if (!rogues.length) {
        listasBountiesDiv.innerHTML = '<div class="bounty-item">No bounties saved.</div>';
        return;
      }

      rogues.forEach((pj) => {
        const item = document.createElement('div');
        item.className = `bounty-item ${state.personajeActivoId === pj.id ? 'activo' : ''}`;
        item.textContent = pj.nombre || pj.basic?.nombre || 'UNKNOWN BOUNTY';
        item.addEventListener('click', async () => {
          if (!window.pywebview) return;
          const res = await window.pywebview.api.cargar_personaje(pj.id);
          if (res && res.status === 'success') {
            setPersonajeActivo(pj.id, res.data);
            cargarDatosEnHoja();
            cargarListaBounties();
            window.dispatchEvent(new CustomEvent('cain_personaje_cambiado'));
          }
        });
        listasBountiesDiv.appendChild(item);
      });
    } catch (error) {
      listasBountiesDiv.innerHTML = '<div class="bounty-item">Error loading database.</div>';
    }
  };

  const guardarBounty = async () => {
    const datosBounty = {
      id: state.personajeActivoId || undefined,
      nombre: shell.querySelector('#bounty-name').value.trim() || 'UNKNOWN BOUNTY',
      foto: fotoActualDataUrl || '',
      faccion: 'ROGUE',
      categoria: Number.parseInt(catInput.value, 10) || 3,
      codigo: codeSelect.value || 'RED',
      sexo: shell.querySelector('#bounty-sx').value || 'UNKNOWN',
      cabello: shell.querySelector('#bounty-hair').value || '',
      altura: shell.querySelector('#bounty-ht').value || '',
      ojos: shell.querySelector('#bounty-eyes').value || '',
      peso: shell.querySelector('#bounty-wt').value || '',
      descripcion: shell.querySelector('#bounty-sin').value || '',
      baslfemia1: shell.querySelector('#bounty-blasphemy').value || '',
      blasphemia2: shell.querySelector('#bounty-blasphemy-desc').value || '',
      edad: wantedStatuses[wantedIndex]?.id || 'DEAD OR ALIVE',
      seleccionada: archetypeSelect.value || '',
      basic: {
        nombre: shell.querySelector('#bounty-name').value.trim() || 'UNKNOWN BOUNTY',
        faccion: 'ROGUE',
        categoria: Number.parseInt(catInput.value, 10) || 3,
        sexo: shell.querySelector('#bounty-sx').value || 'UNKNOWN',
        cabello: shell.querySelector('#bounty-hair').value || '',
        altura: shell.querySelector('#bounty-ht').value || '',
        ojos: shell.querySelector('#bounty-eyes').value || '',
        peso: shell.querySelector('#bounty-wt').value || '',
        descripcion: shell.querySelector('#bounty-sin').value || '',
        edad: wantedStatuses[wantedIndex]?.id || 'DEAD OR ALIVE',
        codigo: codeSelect.value || 'RED'
      },
      equipo: { scrip: Number.parseInt((prizeOutput.textContent || '0').match(/\d+/)?.[0] || '0', 10) }
    };

    if (!window.pywebview) {
      setPersonajeActivo(state.personajeActivoId, datosBounty);
      return;
    }

    const response = await window.pywebview.api.guardar_personaje(datosBounty);
    if (response && response.status === 'success') {
      setPersonajeActivo(response.id || state.personajeActivoId, datosBounty);
      cargarListaBounties();
      window.dispatchEvent(new CustomEvent('cain_personaje_cambiado'));
    }
  };

  shell.querySelector('#btn-guardar-bounty').addEventListener('click', guardarBounty);

  shell.querySelector('#btn-nuevo-bounty').addEventListener('click', async () => {
    const nuevoData = {
      basic: {
        nombre: 'UNKNOWN BOUNTY',
        faccion: 'ROGUE',
        categoria: 3,
        edad: 'DEAD OR ALIVE',
        codigo: 'RED'
      },
      equipo: { scrip: 0 },
      nombre: 'UNKNOWN BOUNTY',
      faccion: 'ROGUE',
      categoria: 3,
      edad: 'DEAD OR ALIVE',
      codigo: 'RED',
      foto: ''
    };

    if (!window.pywebview) {
      setPersonajeActivo(null, nuevoData);
      cargarDatosEnHoja();
      return;
    }

    const response = await window.pywebview.api.guardar_personaje(nuevoData);
    if (response && response.status === 'success') {
      setPersonajeActivo(response.id, nuevoData);
      cargarDatosEnHoja();
      cargarListaBounties();
      window.dispatchEvent(new CustomEvent('cain_personaje_cambiado'));
    }
  });

  shell.querySelector('#btn-eliminar-bounty').addEventListener('click', async () => {
    if (!state.personajeActivoId || !window.pywebview) return;

    const confirmed = await mostrarConfirmacion(
      'DELETE RECORD?',
      'This action will erase the bounty from the database.',
      'error'
    );

    if (!confirmed) return;

    const response = await window.pywebview.api.eliminar_personaje(state.personajeActivoId);
    if (response && response.status === 'success') {
      setPersonajeActivo(null, null);
      cargarListaBounties();
      cargarDatosEnHoja();
    }
  });

  setWantedStatus(1);
  recalcReward();
  renderArchetypeInfo('');
  cargarListaBounties();
  cargarDatosEnHoja();

  return container;
}
