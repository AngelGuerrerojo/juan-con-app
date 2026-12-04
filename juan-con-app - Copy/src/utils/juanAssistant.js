// src/utils/juanAssistant.js
import { obtenerIdiomaActual } from './i18n.js';
import imgJuanIdle from '../assets/juan_idle.gif';
import imgScream from '../assets/bear-scream.gif';

// =========================================================================
// CUANDO TENGAS TUS NUEVOS GIFS EN src/assets/, DESCOMENTA ESTAS LÍNEAS:
// =========================================================================
// import gifJuanTalk from '../assets/juan_talk.gif';
// import gifJuanGlitch from '../assets/juan_glitch.gif';
// import gifJuanPeriodico from '../assets/juan_periodico.gif';
// import gifJuanBolsas from '../assets/juan_bolsas.gif';
// import gifJuanLimonada from '../assets/juan_limonada.gif';
// import gifJuanCaminar from '../assets/juan_caminar.gif';

export function renderJuanAssistant() {
  const l = obtenerIdiomaActual() || 'es';

  // Diccionario de animaciones (mientras creas cada GIF, usa imgJuanIdle como respaldo)
  const sprites = {
    // Estados de conversación
    idle: imgJuanIdle,
    talk: imgJuanIdle,       // Cambiar por: gifJuanTalk
    glitch: imgJuanIdle,     // Cambiar por: gifJuanGlitch

    // Estados de "Modo Libre" (cuando se cierra el globo de conversación)
    periodico: imgJuanIdle,  // Cambiar por: gifJuanPeriodico
    bolsas: imgJuanIdle,     // Cambiar por: gifJuanBolsas
    limonada: imgJuanIdle,   // Cambiar por: gifJuanLimonada
    caminar: imgJuanIdle     // Cambiar por: gifJuanCaminar
  };

  const frasesRandom = l === 'es' ? [
    "¡Hola! Parece que estás intentando sobrevivir a una misión de CAIN. ¿Necesitas ayuda con tu testamento?",
    "¿Sabías que TEMERITY gasta más presupuesto en café que en mantenerte con vida?",
    "He desactivado 14 firewalls de SEER para traerte esta bonita interfaz. ¡De nada!",
    "Bonito exorcista tienes ahí... sería una lástima que sacara un '1' en el dado de riesgo.",
    "CONSEJO DEL DÍA: Si escuchas el encendedor de alguien en un callejón oscuro... corre.",
    "Analizando tu disco duro... Es broma. ¿O no?",
    "Recuerda: Los exorcistas NO son humanos, pero yo soy un virus 100% artesanal."
  ] : [
    "Hello there! It looks like you're trying to survive a CAIN mission. Need help writing your will?",
    "Did you know TEMERITY spends more budget on coffee than on keeping you alive?",
    "I bypassed 14 SEER firewalls just to bring you this lovely UI. You're welcome!",
    "Nice exorcist you've got there... would be a shame if they rolled a '1' on the risk die.",
    "TIP OF THE DAY: If you hear a lighter flicking open in a dark alley... run.",
    "Scanning your hard drive... Just kidding. Or am I?",
    "Remember: Exorcists are NOT human, but I am a 100% locally-grown virus."
  ];

  const frasesQuejas = l === 'es' ? [
    "Enviando tu queja directamente a la trituradora de papel de CASTLE... ¡Listo!",
    "ERROR 404: Derechos laborales de exorcista no encontrados.",
    "Tu queja ha sido registrada. Un escuadrón de ejecución va en camino a tu ubicación."
  ] : [
    "Forwarding your complaint directly to CASTLE's paper shredder... Done!",
    "ERROR 404: Exorcist labor rights not found.",
    "Your complaint has been logged. An execution squad is en route to your location."
  ];

  const guiasAyuda = {
    guardar: {
      texto: l === 'es'
        ? "<strong> Guardar y Gestionar Exorcistas:</strong><br>• Tus cambios se <b>autoguardan solos</b> al editar cualquier campo en el <b>Dossier</b>.<br>• Arriba en el <b>Dossier</b> tienes el selector para cambiar de exorcista, crear uno nuevo o exportar/importar tu archivo de respaldo."
        : "<strong> Saving & Managing Exorcists:</strong><br>• All changes <b>auto-save automatically</b> as you edit fields in the <b>Dossier</b>.<br>• At the top of the <b>Dossier</b>, use the selector bar to switch profiles, create a new exorcist, or export/import backup files.",
      accionId: "personaje",
      accionLabel: l === 'es' ? "Abrir Dossier ahora" : "Open Dossier now"
    },
    mods: {
      texto: l === 'es'
        ? "<strong> Activar Expansiones (Mods):</strong><br>• Haz clic en el icono <b>Permisos</b> (arriba a la derecha en el escritorio).<br>• Marca <b>[✓ GRANT]</b> en <i>LEBA</i>, <i>Ishmael</i> o <i>Harpocrates</i> y dale a <b>Apply & Reboot</b>.<br>• ¡Al reiniciar aparecerán sus blasfemias, agendas y programas secretos en el escritorio!"
        : "<strong> Enabling Expansions (Mods):</strong><br>• Click the <b>Permissions</b> icon (top-right on the desktop).<br>• Check <b>[✓ GRANT]</b> on <i>LEBA</i>, <i>Ishmael</i>, or <i>Harpocrates</i> and click <b>Apply & Reboot</b>.<br>• Upon reboot, their powers, items, and secret desktop apps will appear!",
      accionId: "mod-manager",
      accionLabel: l === 'es' ? "Abrir Permisos del Sistema" : "Open System Permissions"
    },
    config: {
      texto: l === 'es'
        ? "<strong> Idioma, Sonido y Pantalla:</strong><br>• Haz clic en el botón verde <b>start</b> (abajo a la izquierda en la barra de tareas).<br>• En <b>Panel de Control</b> puedes cambiar el idioma (ES/EN), volumen o gestionar datos.<br>• También puedes alternar <b>Pantalla Completa</b> desde el menú Inicio."
        : "<strong> Language, Audio & Display:</strong><br>• Click the green <b>start</b> button (bottom-left on the taskbar).<br>• Open <b>Control Panel</b> to switch languages (ES/EN) or settings.<br>• You can also toggle <b>Full Screen</b> right from the Start menu.",
      accionId: "config",
      accionLabel: l === 'es' ? "Abrir Panel de Control" : " Open Control Panel"
    },
    mapa: {
      texto: l === 'es'
        ? "<strong> Programas de la Terminal CAIN:</strong><br>• <b>Dossier:</b> Hoja de tu exorcista.<br>• <b>Database:</b> Reglas y categorías CAT.<br>• <b>Expansions:</b> Kits de equipamiento (KP).<br>• <b>Supply:</b> Tienda de Scrip.<br>• <b>Apps extra:</b> <i>Cursed.exe</i>, <i>Rogue Tracker</i> y <i>BoundWpn.exe</i> (requieren activar su expansión)."
        : "<strong> CAIN Terminal Programs:</strong><br>• <b>Dossier:</b> Your exorcist sheet.<br>• <b>Database:</b> CAT rules & reference.<br>• <b>Expansions:</b> Equipment kits (KP).<br>• <b>Supply:</b> Scrip shop.<br>• <b>Extra Apps:</b> <i>Cursed.exe</i>, <i>Rogue Tracker</i> & <i>BoundWpn.exe</i> (require enabling their mod).",
      accionId: null
    }
  };

  const wrapper = document.createElement('div');
  wrapper.id = 'juan-buddy-container';

  const style = document.createElement('style');
  style.innerHTML = `
    #juan-buddy-container {
      position: fixed;
      bottom: 32px;
      right: 40px;
      z-index: 85000;
      display: flex;
      flex-direction: column;
      align-items: center;
      user-select: none;
      font-family: Tahoma, 'Segoe UI', sans-serif;
    }

    /* Transición suave cuando Juan decide caminar por el escritorio en Modo Libre */
    #juan-buddy-container.juan-walking-transition {
      transition: right 3.5s linear, bottom 1s ease-in-out;
    }

    .juan-balloon {
      position: relative;
      background-color: #ffffcc;
      color: #000;
      border: 1.5px solid #000;
      border-radius: 8px;
      padding: 10px 12px;
      width: 270px;
      margin-bottom: 14px;
      box-shadow: 3px 3px 0px rgba(0, 0, 0, 0.45);
      font-size: 11px;
      line-height: 1.35;
      display: block;
      animation: juanPopIn 0.15s ease-out;
    }

    /* PICO DEL GLOBO CENTRADO JUSTO ENCIMA DE JUAN */
    .juan-balloon::after {
      content: '';
      position: absolute;
      bottom: -11px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 11px 9px 0;
      border-style: solid;
      border-color: #000 transparent;
      display: block;
      width: 0;
    }
    .juan-balloon::before {
      content: '';
      position: absolute;
      bottom: -9px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 10px 8px 0;
      border-style: solid;
      border-color: #ffffcc transparent;
      display: block;
      width: 0;
      z-index: 1;
    }

    .juan-balloon-close {
      position: absolute;
      top: 4px;
      right: 7px;
      font-size: 10px;
      font-weight: bold;
      color: #666;
      cursor: pointer;
    }
    .juan-balloon-close:hover { color: #000; }

    .juan-actions {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 8px;
      border-top: 1px dotted #888;
      padding-top: 6px;
    }

    .juan-btn-opt {
      background: #ffffe1;
      border: 1px solid #7f7f7f;
      border-radius: 3px;
      padding: 4px 7px;
      font-size: 10.5px;
      text-align: left;
      cursor: pointer;
      color: #003399;
      display: flex;
      align-items: center;
      gap: 5px;
      font-family: Tahoma, sans-serif;
    }
    .juan-btn-opt:hover {
      background: #316ac5;
      color: #fff;
      border-color: #000;
    }

    .juan-btn-launch {
      background: #e5f1fb;
      border: 1px solid #0055e5;
      font-weight: bold;
      color: #003399;
      justify-content: center;
      margin-top: 2px;
    }
    .juan-btn-launch:hover {
      background: #0055e5;
      color: #fff;
    }

    .juan-btn-back {
      background: #ece9d8;
      border: 1px solid #888;
      color: #333;
      font-weight: bold;
      justify-content: center;
    }

    .juan-quick-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px;
      margin-top: 4px;
    }

    /* ETIQUETA FLOTANTE DEL MODO LIBRE (Puesto de limonada, periódico, etc.) */
    .juan-free-status {
      background: rgba(0, 0, 0, 0.72);
      color: #ffff99;
      border: 1px solid #ffff99;
      border-radius: 4px;
      padding: 2px 7px;
      font-size: 10px;
      margin-bottom: 6px;
      white-space: nowrap;
      display: none;
      pointer-events: none;
      text-shadow: 1px 1px 0 #000;
    }

    /* SPRITE DE JUAN (50% MÁS GRANDE: 142px) */
    .juan-sprite-wrap {
      cursor: grab;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .juan-sprite-wrap:active { cursor: grabbing; }

    .juan-sprite {
      width: 142px; /* 50% más grande que los 95px anteriores */
      height: auto;
      image-rendering: pixelated;
      filter: drop-shadow(3px 5px 4px rgba(0,0,0,0.45));
      transition: transform 0.15s ease;
    }
    .juan-sprite-wrap:hover .juan-sprite {
      transform: scale(1.04);
    }

    /* Volteo horizontal cuando camina hacia la derecha o izquierda */
    .juan-flip-x {
      transform: scaleX(-1) !important;
    }

    /* Animaciones CSS de apoyo para el Modo Libre mientras haces los GIFs */
    .juan-anim-walk {
      animation: juanWalkStep 0.35s steps(2) infinite;
    }
    @keyframes juanWalkStep {
      0%, 100% { margin-bottom: 0px; }
      50% { margin-bottom: 6px; }
    }

    @keyframes juanPopIn {
      from { transform: scale(0.85); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  wrapper.innerHTML = `
    <div class="juan-balloon" id="juan-balloon">
      <span class="juan-balloon-close" id="juan-close-balloon" title="Cerrar">✕</span>
      <div id="juan-text" style="padding-right: 10px;"></div>
      <div class="juan-actions" id="juan-menu-opts"></div>
    </div>

    <div class="juan-free-status" id="juan-free-badge"></div>

    <div class="juan-sprite-wrap" id="juan-drag-handle" title="${l === 'es' ? 'Haz clic para hablar con Juan / Arrastra para mover' : 'Click to talk to Juan / Drag to move'}">
      <img src="${sprites.idle}" class="juan-sprite" id="juan-img" draggable="false">
    </div>
  `;

  const balloon = wrapper.querySelector('#juan-balloon');
  const textEl = wrapper.querySelector('#juan-text');
  const menuOpts = wrapper.querySelector('#juan-menu-opts');
  const juanImg = wrapper.querySelector('#juan-img');
  const dragHandle = wrapper.querySelector('#juan-drag-handle');
  const freeBadge = wrapper.querySelector('#juan-free-status') || wrapper.querySelector('#juan-free-badge');

  let talkTimeout = null;
  let freeModeTimer = null;
  let walkStopTimeout = null;
  let modoLibreActivo = false;
  let accionLibreActual = 'idle';

  // Posición actual de Juan respecto al borde derecho e inferior
  let currentRight = 40;
  let currentBottom = 32;

  function animarSprite(spriteKey = 'talk', duracionAnim = 2000) {
    juanImg.src = sprites[spriteKey] || sprites.idle;
    if (talkTimeout) clearTimeout(talkTimeout);
    if (duracionAnim > 0) {
      talkTimeout = setTimeout(() => {
        if (!modoLibreActivo) juanImg.src = sprites.idle;
      }, duracionAnim);
    }
  }

  function abrirProgramaDesdeJuan(appId) {
    window.dispatchEvent(new CustomEvent('juan_abrir_ventana', { detail: { id: appId } }));
  }

  // =========================================================================
  // SISTEMA DE "MODO LIBRE" (CUANDO SE CIERRA LA CONVERSACIÓN)
  // =========================================================================
  function activarModoLibre() {
    modoLibreActivo = true;
    balloon.style.display = 'none';
    programarSiguienteAccionLibre(3500);
  }

  function desactivarModoLibre() {
    modoLibreActivo = false;
    accionLibreActual = 'idle';
    if (freeModeTimer) clearTimeout(freeModeTimer);
    if (walkStopTimeout) clearTimeout(walkStopTimeout);
    wrapper.classList.remove('juan-walking-transition');
    juanImg.classList.remove('juan-anim-walk', 'juan-flip-x');
    if (freeBadge) freeBadge.style.display = 'none';
    juanImg.src = sprites.idle;
  }

  function programarSiguienteAccionLibre(delayMs = null) {
    if (freeModeTimer) clearTimeout(freeModeTimer);
    if (!modoLibreActivo) return;

    const proximoTiempo = delayMs || (6000 + Math.floor(Math.random() * 6000));
    freeModeTimer = setTimeout(() => {
      if (!modoLibreActivo || !wrapper.isConnected) return;
      ejecutarAccionLibreAleatoria();
    }, proximoTiempo);
  }

  function ejecutarAccionLibreAleatoria() {
    if (!modoLibreActivo) return;

    // Limpiar efectos del estado anterior
    wrapper.classList.remove('juan-walking-transition');
    juanImg.classList.remove('juan-anim-walk', 'juan-flip-x');
    if (freeBadge) freeBadge.style.display = 'none';

    const accionesDisponibles = [
      'idle',
      'periodico',
      'bolsas',
      'limonada',
      'caminar'
    ];

    const elegida = accionesDisponibles[Math.floor(Math.random() * accionesDisponibles.length)];
    accionLibreActual = elegida;

    switch (elegida) {
      case 'periodico':
        juanImg.src = sprites.periodico;
        mostrarBadgeLibre(l === 'es' ? ' Leyendo el periódico de CASTLE...' : ' Reading the CASTLE newspaper...');
        programarSiguienteAccionLibre(8500);
        break;

      case 'bolsas':
        juanImg.src = sprites.bolsas;
        mostrarBadgeLibre(l === 'es' ? 'Silbando tranquilamente...' : ' Whistling casually...');
        programarSiguienteAccionLibre(7000);
        break;

      case 'limonada':
        juanImg.src = sprites.limonada;
        mostrarBadgeLibre(l === 'es' ? 'LIMONADA DE JUAN: 1 Scrip' : ' JUAN\'S LEMONADE: 1 Scrip');
        programarSiguienteAccionLibre(10000);
        break;

      case 'caminar': {
        juanImg.src = sprites.caminar;
        juanImg.classList.add('juan-anim-walk');

        // Elegir un nuevo punto horizontal en el escritorio
        const maxRight = Math.max(180, window.innerWidth - 220);
        const targetRight = Math.floor(30 + Math.random() * (maxRight - 30));

        // Si targetRight es menor a currentRight, se mueve a la derecha -> voltear si hace falta
        if (targetRight < currentRight) {
          juanImg.classList.add('juan-flip-x');
        } else {
          juanImg.classList.remove('juan-flip-x');
        }

        wrapper.classList.add('juan-walking-transition');
        currentRight = targetRight;
        wrapper.style.right = `${currentRight}px`;

        walkStopTimeout = setTimeout(() => {
          if (!modoLibreActivo) return;
          wrapper.classList.remove('juan-walking-transition');
          juanImg.classList.remove('juan-anim-walk', 'juan-flip-x');
          juanImg.src = sprites.idle;
          accionLibreActual = 'idle';
          programarSiguienteAccionLibre(5000);
        }, 3500);
        break;
      }

      default:
        juanImg.src = sprites.idle;
        programarSiguienteAccionLibre(6000);
        break;
    }
  }

  function mostrarBadgeLibre(texto) {
    if (!freeBadge) return;
    freeBadge.textContent = texto;
    freeBadge.style.display = 'block';
  }

  // =========================================================================
  // MENÚ DE CONVERSACIÓN Y AYUDA
  // =========================================================================
  function mostrarMenuPrincipal(mensajePersonalizado = null) {
    // Si estaba vendiendo limonada y le hiciste clic, te saluda desde el puesto
    const estabaEnLimonada = accionLibreActual === 'limonada';
    desactivarModoLibre();

    balloon.style.display = 'block';

    if (mensajePersonalizado) {
      textEl.innerHTML = mensajePersonalizado;
    } else if (estabaEnLimonada) {
      textEl.innerHTML = l === 'es'
        ? " <strong>¡Bienvenido al puesto de limonada de Juan!</strong><br>100% libre de veneno de ciempiés. ¿Qué vas a llevar hoy?"
        : " <strong>Welcome to Juan's Lemonade Stand!</strong><br>100% Centipede-venom free. What can I get you today?";
    } else {
      textEl.innerHTML = l === 'es'
        ? "¡Hola! Soy <strong>Juan.exe</strong>, tu virus asistente.<br>¿En qué parte del sistema CAIN te perdiste hoy?"
        : "Well hello there! I'm <strong>Juan.exe</strong>, your friendly assistant virus.<br>Need help navigating this hijacked CAIN terminal?";
    }

    menuOpts.innerHTML = `
      <button class="juan-btn-opt" id="juan-opt-help"> ${l === 'es' ? 'Guía y Navegación del Programa' : 'Program Guide & Navigation'}</button>
      <button class="juan-btn-opt" id="juan-opt-tip"> ${l === 'es' ? 'Dame un consejo de campo' : 'Give me a field tip'}</button>
      <button class="juan-btn-opt" id="juan-opt-complaint"> ${l === 'es' ? 'Presentar Queja (Complaints)' : 'File a Complaint'}</button>
      <button class="juan-btn-opt" id="juan-opt-uninstall"> ${l === 'es' ? 'Desinstalar a Juan' : 'Uninstall Juan'}</button>
    `;

    menuOpts.querySelector('#juan-opt-help').onclick = (e) => {
      e.stopPropagation();
      animarSprite('talk');
      mostrarMenuAyuda();
    };

    menuOpts.querySelector('#juan-opt-tip').onclick = (e) => {
      e.stopPropagation();
      const randomMsg = frasesRandom[Math.floor(Math.random() * frasesRandom.length)];
      animarSprite('talk');
      mostrarMenuPrincipal(randomMsg);
    };

    menuOpts.querySelector('#juan-opt-complaint').onclick = (e) => {
      e.stopPropagation();
      if (Math.random() < 0.25 && imgScream) {
        dispararSustoQuejas();
      } else {
        const qMsg = frasesQuejas[Math.floor(Math.random() * frasesQuejas.length)];
        animarSprite('glitch');
        mostrarMenuPrincipal(`<strong>[SYS.COMPLAINT]:</strong><br>${qMsg}`);
      }
    };

    menuOpts.querySelector('#juan-opt-uninstall').onclick = (e) => {
      e.stopPropagation();
      animarSprite('glitch');
      mostrarMenuPrincipal(
        l === 'es'
          ? "<em>Acceso denegado.</em> No puedes desinstalar a <strong>Juan.exe</strong>, ¡yo soy el que mantiene abierto este programa pirata!"
          : "<em>Access Denied.</em> You can't uninstall <strong>Juan.exe</strong>, I'm the one keeping this pirated software running!"
      );
    };
  }

  function mostrarMenuAyuda() {
    balloon.style.display = 'block';
    textEl.innerHTML = l === 'es'
      ? "<strong> Centro de Ayuda de Juan.exe:</strong><br>Selecciona qué quieres aprender a usar o a dónde quieres ir:"
      : "<strong> Juan.exe Help Center:</strong><br>Pick what you want to learn about or where you want to go:";

    menuOpts.innerHTML = `
      <button class="juan-btn-opt" data-topic="guardar"> ${l === 'es' ? '¿Cómo guardo o cambio de Exorcista?' : 'How to save or switch Exorcists?'}</button>
      <button class="juan-btn-opt" data-topic="mods"> ${l === 'es' ? '¿Cómo activo Expansiones (Mods)?' : 'How to enable Expansions (Mods)?'}</button>
      <button class="juan-btn-opt" data-topic="config"> ${l === 'es' ? '¿Dónde cambio Idioma o Pantalla?' : 'Where is Language & Fullscreen?'}</button>
      <button class="juan-btn-opt" data-topic="mapa"> ${l === 'es' ? '¿Para qué sirve cada icono / Atajos?' : 'What does each icon do / Shortcuts?'}</button>
      <button class="juan-btn-opt juan-btn-back" id="juan-back-main">⬅ ${l === 'es' ? 'Volver al menú' : 'Back to menu'}</button>
    `;

    menuOpts.querySelectorAll('[data-topic]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        mostrarDetalleGuia(btn.getAttribute('data-topic'));
      };
    });

    menuOpts.querySelector('#juan-back-main').onclick = (e) => {
      e.stopPropagation();
      mostrarMenuPrincipal();
    };
  }

  function mostrarDetalleGuia(topicKey) {
    const info = guiasAyuda[topicKey];
    if (!info) return;

    animarSprite('talk');
    textEl.innerHTML = info.texto;

    let botonesExtraHtml = '';
    if (info.accionId) {
      botonesExtraHtml = `<button class="juan-btn-opt juan-btn-launch" id="juan-launch-target">${info.accionLabel}</button>`;
    } else if (topicKey === 'mapa') {
      botonesExtraHtml = `
        <div class="juan-quick-grid">
          <button class="juan-btn-opt juan-btn-launch" data-open="personaje"> Dossier</button>
          <button class="juan-btn-opt juan-btn-launch" data-open="categorias"> Database</button>
          <button class="juan-btn-opt juan-btn-launch" data-open="expansion"> Expansions</button>
          <button class="juan-btn-opt juan-btn-launch" data-open="tienda"> Supply</button>
        </div>
      `;
    }

    menuOpts.innerHTML = `
      ${botonesExtraHtml}
      <button class="juan-btn-opt juan-btn-back" id="juan-back-help">⬅ ${l === 'es' ? 'Ver otras dudas' : 'Other questions'}</button>
    `;

    const btnLaunch = menuOpts.querySelector('#juan-launch-target');
    if (btnLaunch) {
      btnLaunch.onclick = (e) => {
        e.stopPropagation();
        abrirProgramaDesdeJuan(info.accionId);
      };
    }

    menuOpts.querySelectorAll('[data-open]').forEach(b => {
      b.onclick = (e) => {
        e.stopPropagation();
        abrirProgramaDesdeJuan(b.getAttribute('data-open'));
      };
    });

    menuOpts.querySelector('#juan-back-help').onclick = (e) => {
      e.stopPropagation();
      mostrarMenuAyuda();
    };
  }

  // Al cerrar el globo con la X, Juan entra en Modo Libre
  wrapper.querySelector('#juan-close-balloon').onclick = (e) => {
    e.stopPropagation();
    activarModoLibre();
  };

  function dispararSustoQuejas() {
    const scareDiv = document.createElement('div');
    scareDiv.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#000;display:flex;align-items:center;justify-content:center;';
    scareDiv.innerHTML = `<img src="${imgScream}" style="width:100vw;height:100vh;object-fit:cover;">`;
    document.body.appendChild(scareDiv);
    setTimeout(() => scareDiv.remove(), 1800);
  }

  // --- ARRASTRAR A JUAN POR EL ESCRITORIO Y HACER CLIC ---
  let isDraggingJuan = false;
  let hasMoved = false;
  let startX = 0, startY = 0;

  dragHandle.addEventListener('mousedown', (e) => {
    e.stopPropagation();
    isDraggingJuan = true;
    hasMoved = false;
    wrapper.classList.remove('juan-walking-transition');
    startX = e.clientX;
    startY = e.clientY;
    const rect = wrapper.getBoundingClientRect();
    currentRight = window.innerWidth - rect.right;
    currentBottom = window.innerHeight - rect.bottom;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDraggingJuan) return;
    const dx = startX - e.clientX;
    const dy = startY - e.clientY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) hasMoved = true;

    currentRight = Math.max(10, Math.min(window.innerWidth - 160, currentRight + dx));
    currentBottom = Math.max(32, Math.min(window.innerHeight - 200, currentBottom + dy));
    startX = e.clientX;
    startY = e.clientY;

    wrapper.style.right = `${currentRight}px`;
    wrapper.style.bottom = `${currentBottom}px`;
  });

  document.addEventListener('mouseup', () => {
    if (isDraggingJuan) {
      isDraggingJuan = false;
      if (!hasMoved) {
        if (balloon.style.display === 'none') {
          animarSprite('talk');
          mostrarMenuPrincipal();
        } else {
          activarModoLibre();
        }
      }
    }
  });

  // Inicializar con el menú principal abierto
  mostrarMenuPrincipal();

  return wrapper;
}