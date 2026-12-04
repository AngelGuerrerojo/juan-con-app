// src/expansiones/Harpocrates/boundweapons.js
import { state, setPersonajeActivo } from '../../store.js';
import { t, obtenerIdiomaActual } from '../../utils/i18n.js';

export function obtenerBoundWeaponsData() {
  const l = obtenerIdiomaActual();

  return [
    // --- COLUMNA IZQUIERDA (PÁGINAS 82-83) ---
    {
      id: "GRP_IGNITION",
      titulo: l === 'es' ? "SET // IGNICIÓN" : "SET // IGNITION",
      color: "#b71c1c",
      items: [
        {
          id: "IGNITION",
          nombre: l === 'es' ? "Ignición" : "Ignition",
          costo: 1,
          efecto: l === 'es'
            ? "Los ataques o acciones violentas con esta arma siempre liberan un rocío de chispas y calor. Esto puede encender o combustionar fácilmente objetos o sustancias inflamables."
            : "Attacks or violent actions with this weapon always release a spray of sparks and heat. This may easily ignite or combust flammable objects or substances."
        },
        {
          id: "EXPLOSIVE",
          nombre: l === 'es' ? "Explosiva" : "Explosive",
          costo: 1,
          req: l === 'es' ? "EVOLUCIONADO (Ignición)" : "EVOLVED (Ignition)",
          efecto: l === 'es'
            ? "Puedes sufrir 1d3+1 de estrés al atacar con esta arma para provocar una explosión. Gana u otorga +1D a la siguiente acción que aproveche esto."
            : "You may take 1d3+1 stress when attacking with this weapon to trigger an explosive blast. Gain or grant +1D to the next action that takes advantage of this happening."
        }
      ]
    },
    {
      id: "GRP_GENTLE",
      titulo: l === 'es' ? "SET // SILENCIO GENTIL" : "SET // GENTLE SILENCE",
      color: "#455a64",
      items: [
        {
          id: "GENTLE_SILENCE",
          nombre: l === 'es' ? "Silencio Gentil" : "Gentle Silence",
          costo: 1,
          efecto: l === 'es'
            ? "Las tiradas para evitar la detección u ocultar tu presencia nunca son imposibles, incluso a plena vista."
            : "Rolls to avoid detection or conceal your presence are never impossible, even in plain sight."
        },
        {
          id: "MOON_WINTER",
          nombre: l === 'es' ? "Luna en el Invierno" : "Moon in the Winter",
          costo: 1,
          req: l === 'es' ? "EVOLUCIONADO (Silencio Gentil)" : "EVOLVED (Gentle Silence)",
          efecto: l === 'es'
            ? "1/escena ganas +1D en acciones dañinas o violentas contra objetivos que hayas tomado desprevenidos."
            : "1/scene gain +1D on harmful or violent actions against targets you have caught unaware."
        }
      ]
    },
    {
      id: "GRP_MENACING",
      titulo: l === 'es' ? "SET // AMENAZANTE" : "SET // MENACING",
      color: "#006064",
      items: [
        {
          id: "MENACING",
          nombre: l === 'es' ? "Amenazante" : "Menacing",
          costo: 1,
          efecto: l === 'es'
            ? "Las acciones hechas para intimidar, infundir miedo o dar órdenes a seres vivos ganan +1D mientras esta arma esté desenfundada (Máx. +4D)."
            : "Actions made to intimidate, invoke fear in, or order living beings gain +1D while this weapon is drawn. (Max +4D)."
        }
      ]
    },
    {
      id: "GRP_KIN",
      titulo: l === 'es' ? "SET // SANGRE PROPIA" : "SET // KIN BY ANOTHER NAME",
      color: "#5d4037",
      items: [
        {
          id: "KIN_BY_ANOTHER_NAME",
          nombre: l === 'es' ? "Pariente con Otro Nombre" : "Kin By Another Name",
          costo: 1,
          efecto: l === 'es'
            ? "Esta arma se guarda dentro de tu cuerpo e injerta físicamente a ti. Cuesta 1 KP menos sacarla al salir de tu cuerpo. Una vez sacada, no puede quitarse sin amputar la extremidad a la que está unida. Puede guardarse en un descanso o al final de la misión, pero se niega a volver a salir hasta la próxima cacería."
            : "This weapon is stored within your body and physically grafted to you. It costs 1 less KP to retrieve as it exits your body. Once retrieved it cannot be removed from your body without removing the limb it is attached to. It can be withdrawn during a rest or at the end of the mission, but refuses to be retrieved until the next hunt."
        }
      ]
    },
    {
      id: "GRP_LAST_WORDS",
      titulo: l === 'es' ? "SET // ÚLTIMAS PALABRAS" : "SET // LAST WORDS",
      color: "#424242",
      items: [
        {
          id: "LAST_WORDS",
          nombre: l === 'es' ? "Últimas Palabras" : "Last Words",
          costo: 0,
          efecto: l === 'es'
            ? "Si sacas exactamente un 7 al resistir el desbordamiento de sin, puedes elegir rechazar convertirte en imago y morir como tú mismo clavándote o disparándote esta arma."
            : "If you roll exactly a 7 to resist sin overflow, you may choose to reject imagoing and die as yourself instead by plunging or firing this weapon into yourself."
        }
      ]
    },
    {
      id: "GRP_NULL",
      titulo: l === 'es' ? "SET // NULIFICACIÓN" : "SET // NULLIFICATION",
      color: "#0277bd",
      items: [
        {
          id: "NULL_RITUAL",
          nombre: l === 'es' ? "Ritual de Nulificación" : "Nullification Ritual",
          costo: 1,
          efecto: l === 'es'
            ? "Matar a un ser mundano con esta arma evita que su cuerpo sea controlado o manipulado psíquicamente post-mortem."
            : "Killing a mundane being with this weapon prevents their body from being controlled or psychically tampered with post-mortem."
        },
        {
          id: "ABOVE_HEAVEN",
          nombre: l === 'es' ? "Sobre el Cielo" : "Above Heaven",
          costo: 2,
          req: l === 'es' ? "EVOLUCIONADO (Ritual de Nulificación)" : "EVOLVED (Nullification Ritual)",
          efecto: l === 'es'
            ? "Ganas +2D en todos los choques psíquicos (psyche clashes) u otras contiendas psíquicas directas contra otros seres con capacidades psíquicas."
            : "You gain +2D on all psyche clashes or other direct psychic contests against other beings with psychic capabilities."
        }
      ]
    },
    {
      id: "GRP_VOID",
      titulo: l === 'es' ? "SET // PESO MUERTO" : "SET // DEADWEIGHT",
      color: "#1565c0",
      items: [
        {
          id: "DEADWEIGHT",
          nombre: l === 'es' ? "Peso Muerto" : "Deadweight",
          costo: 1,
          efecto: l === 'es'
            ? "1/misión, ganas 3 de pathos cuando desenfundas esta arma."
            : "1/mission, gain 3 pathos when you draw this weapon."
        },
        {
          id: "NIHILITY",
          nombre: l === 'es' ? "Nihilidad" : "Nihility",
          costo: 2,
          req: l === 'es' ? "EVOLUCIONADO (Peso Muerto)" : "EVOLVED (Deadweight)",
          efecto: l === 'es'
            ? "Ganas +1D en todas las acciones violentas o dañinas mientras tu límite de Pathos esté lleno. Pierdes 1 de pathos después de obtener 2+ éxitos en una tirada."
            : "Gain +1D on all violent or harmful actions while your Pathos cap is full. Lose 1 pathos after getting 2+ successes on a roll."
        }
      ]
    },
    {
      id: "GRP_FACADE",
      titulo: l === 'es' ? "SET // FACHADA HERMOSA" : "SET // BEAUTIFUL FACADE",
      color: "#ad1457",
      items: [
        {
          id: "BEAUTIFUL_FACADE",
          nombre: l === 'es' ? "Fachada Hermosa" : "Beautiful Facade",
          costo: 1,
          efecto: l === 'es'
            ? "Esta arma se vuelve llamativa (conspicuous) si no lo era. Al desenfundarla puedes gastar hasta 3 KP adicionales en accesorios o diseños. 1/misión cuando sufras estrés tras sacarla, redúcelo en el número de KP adicionales gastados."
            : "This weapon becomes conspicuous if it wasn't already. When you draw this weapon you may spend up to 3 additional KP in the form of accessories or custom designs on the weapon. 1/mission when you take stress after taking out this weapon, reduce it by the number of additional KP spent."
        }
      ]
    },

    // --- COLUMNA DERECHA (PÁGINAS 83-84) ---
    {
      id: "GRP_HEAVY",
      titulo: l === 'es' ? "SET // ALMA PESADA" : "SET // HEAVY SOUL",
      color: "#c62828",
      items: [
        {
          id: "HEAVY_SOUL",
          nombre: l === 'es' ? "Alma Pesada" : "Heavy Soul",
          costo: 2,
          efecto: l === 'es'
            ? "Esta arma es difícil de usar por defecto mientras su CAT sea mayor a tu 1/2 CAT. Gana +1D en todas las acciones hechas con ella para apalear, conmocionar o crear un impacto pesado."
            : "This weapon is hard to use by default while its CAT is higher than your 1/2 CAT. It gains +1D on all actions made with it to bludgeon, concuss, or create heavy impact."
        }
      ]
    },
    {
      id: "GRP_AMORPHOUS",
      titulo: l === 'es' ? "SET // AMORFA" : "SET // AMORPHOUS",
      color: "#4527a0",
      items: [
        {
          id: "AMORPHOUS",
          nombre: l === 'es' ? "Amorfa" : "Amorphous",
          costo: 1,
          efecto: l === 'es'
            ? "Esta arma puede cambiar libremente entre una forma cuerpo a cuerpo y a distancia. La primera vez que la transformas en una misión, ganas +1D en tu próxima tirada para hacer daño con ella."
            : "This weapon may freely switch between a melee and ranged form. The first time you transform this weapon in a mission, gain +1D to your next roll to deal harm with it."
        }
      ]
    },
    {
      id: "GRP_GRAVE",
      titulo: l === 'es' ? "SET // PORTADOR DE TUMBAS" : "SET // GRAVE BEARER",
      color: "#6a1b9a",
      items: [
        {
          id: "GRAVE_BEARER",
          nombre: l === 'es' ? "Portador de Tumbas" : "Grave Bearer",
          costo: 1,
          efecto: l === 'es'
            ? "Gana +1D para atacar enemigos con 2 o menos segmentos restantes en su talismán."
            : "Gain +1D to attack enemies with 2 or less segments remaining on their talisman."
        },
        {
          id: "EXECUTION",
          nombre: l === 'es' ? "Ejecución" : "Execution",
          costo: 0,
          req: l === 'es' ? "EVOLUCIONADO (Portador de Tumbas)" : "EVOLVED (Grave Bearer)",
          efecto: l === 'es'
            ? "Puedes reducir permanentemente tu límite de sin en 1 para añadir +2D a un ataque con esta arma y hacer que ese ataque sea sobrenatural."
            : "You may permanently reduce your sin cap by 1 to add +2D to an attack with this weapon and make that attack supernatural."
        }
      ]
    },
    {
      id: "GRP_SHARPNESS",
      titulo: l === 'es' ? "SET // FILO DIVISOR" : "SET // SHARPNESS",
      color: "#37474f",
      items: [
        {
          id: "SHARPNESS",
          nombre: l === 'es' ? "Filo" : "Sharpness",
          costo: 1,
          efecto: l === 'es'
            ? "Esta arma puede partir fácilmente acero u otros objetos con poca o ninguna resistencia. Esto puede afectar fácilmente los parámetros de las tiradas."
            : "This weapon may easily part steel or other objects with little to no resistance. This may easily affect the parameter of rolls."
        },
        {
          id: "WORLD_DIVIDING",
          nombre: l === 'es' ? "Divisora de Mundos" : "World Dividing",
          costo: 2,
          req: l === 'es' ? "EVOLUCIONADO (Filo)" : "EVOLVED (Sharpness)",
          efecto: l === 'es'
            ? "Esta arma ignora las reducciones a los cortes (slashes) que inflige debidas a la resistencia al armamento mundano."
            : "This weapon ignores reductions to slashes it deals due to resistance to mundane weaponry."
        }
      ]
    },
    {
      id: "GRP_HEAVEN",
      titulo: l === 'es' ? "SET // TOQUE DEL CIELO" : "SET // HEAVEN'S TOUCH",
      color: "#b28900",
      items: [
        {
          id: "HEAVENS_TOUCH",
          nombre: l === 'es' ? "Toque del Cielo" : "Heaven's Touch",
          costo: 3,
          efecto: l === 'es'
            ? "Esta arma gana +1D para atacar a binders o aquellos que han desafiado el ethos de CAIN. Esta arma brilla cuando un binder está cerca."
            : "This weapon gains +1D to attack binders, or those who have defied the ethos of CAIN. This weapon glows when a binder is nearby."
        }
      ]
    },
    {
      id: "GRP_DEFENDER",
      titulo: l === 'es' ? "SET // DEFENSOR" : "SET // DEFENDER",
      color: "#2e7d32",
      items: [
        {
          id: "DEFENDER",
          nombre: l === 'es' ? "Defensor" : "Defender",
          costo: 1,
          efecto: l === 'es'
            ? "Gana +1D en todas las tiradas hechas para defender a otro individuo usando esta arma."
            : "Gain +1D on all rolls made to defend another individual using this weapon."
        },
        {
          id: "PERFECT_PARRY",
          nombre: l === 'es' ? "Bloqueo Perfecto" : "Perfect Parry",
          costo: 1,
          req: l === 'es' ? "EVOLUCIONADO (Defensor)" : "EVOLVED (Defender)",
          efecto: l === 'es'
            ? "Una vez por ronda, sacar un 5+ como resultado final de una acción de Defender te permite infligir 1 corte (slash) a la fuente de daño de la que te defiendes."
            : "Once per round, rolling a 5+ as the final result of a Defend action allows you to deal 1 slash to the source of harm you are defending against."
        }
      ]
    },
    {
      id: "GRP_BLOODLETTER",
      titulo: l === 'es' ? "SET // SANGRADORA" : "SET // BLOODLETTER",
      color: "#d84315",
      items: [
        {
          id: "BLOODLETTER",
          nombre: l === 'es' ? "Sangradora" : "Bloodletter",
          costo: 1,
          efecto: l === 'es'
            ? "Cualquier ser que ataques con esta arma sufre 1 corte en su talismán si la escena de conflicto termina sin que haya sido abatido."
            : "Any being you attack with this weapon takes 1 slash on its talisman if the conflict scene ends without it being slain."
        },
        {
          id: "RELENTLESS",
          nombre: l === 'es' ? "Implacable" : "Relentless",
          costo: 1,
          req: l === 'es' ? "EVOLUCIONADO (Sangradora)" : "EVOLVED (Bloodletter)",
          efecto: l === 'es'
            ? "Gana +1D para rastrear o encontrar a cualquier ser que hayas dañado con esta arma."
            : "Gain +1D to track or find any being you've harmed with this weapon."
        }
      ]
    },
    {
      id: "GRP_CHARIOT",
      titulo: l === 'es' ? "SET // CARROZA CELESTE" : "SET // SOARING CHARIOT",
      color: "#4a148c",
      items: [
        {
          id: "SOARING_CHARIOT",
          nombre: l === 'es' ? "Carroza Celeste" : "Soaring Chariot",
          costo: 2,
          efecto: l === 'es'
            ? "Puedes sufrir 2 de estrés no letal para ser lanzado psíquicamente hasta a 1/2 CAT de distancia mientras empuñas esta arma."
            : "You may take 2 non-lethal stress to be psychically launched up to a 1/2 CAT distance while wielding this weapon."
        }
      ]
    }
  ];
}

export function obtenerGestationData() {
  const l = obtenerIdiomaActual();
  return [
    {
      id: "GEST_SLAUGHTERHOUSE",
      nombre: l === 'es' ? "Instinto de Matadero" : "Slaughterhouse Instinct",
      costo: 0,
      color: "#b71c1c",
      req: l === 'es' ? "GESTACIÓN // Agenda: Matar" : "GESTATION // Agenda: Kill",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: Matar. 1/misión tras cumplirlo, esta arma gana +1 CAT, crece ligeramente y emana sed de sangre. Mientras esté en este estado, cuando termine una escena sin haber cumplido este ítem de agenda, ganas 1 sin y 1d3 de estrés no letal. Vuelve a la normalidad al terminar la misión."
        : "Gain the bolded agenda item: Kill. 1/mission after you fulfill this agenda item, this weapon gains +1 CAT, grows slightly in size, and radiates palpable bloodlust. While in this state when a scene ends without you fulfilling this agenda item, gain 1 sin and 1d3 non-lethal stress. It returns to normal after the mission is over."
    },
    {
      id: "GEST_ENDLESS_GRIEF",
      nombre: l === 'es' ? "Duelo Interminable" : "Endless Grief",
      costo: 0,
      color: "#0d47a1",
      req: l === 'es' ? "GESTACIÓN // Agenda: Morir" : "GESTATION // Agenda: Die",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: Morir. Si fueras a cumplir este ítem de agenda, puedes tomar 1 acción antes de hacerlo y activar Agonía Divina en esa acción incluso si normalmente no pudieras. Esta arma gana +1 CAT por el resto de la misión (acumulable). Si vuelves a cumplir este ítem en la misma misión, ganas 1d3+X sin irreductible."
        : "Gain the bolded agenda item: Die. If you would fulfill this agenda item, you may take 1 action before doing so, and trigger divine agony on that action even if you could not do so normally. This weapon gains +1 CAT for the rest of the mission. This can stack. If you would fulfill this agenda item again in the same mission, gain 1d3+X irreducible sin."
    },
    {
      id: "GEST_EGOSPLITTER",
      nombre: l === 'es' ? "Partidor de Ego Resplandeciente" : "Resplendent Egosplitter",
      costo: 0,
      color: "#7b1fa2",
      req: l === 'es' ? "GESTACIÓN // Agenda: Digno de atención" : "GESTATION // Agenda: Worthy of attention",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: demostrar a alguien que eres digno de su atención. 1/misión al cumplirlo, esta arma gana +1 CAT y se vuelve llamativa (conspicuous). Cada vez que pase una escena sin cumplirlo de nuevo en este estado, intercambia temporalmente uno de tus ítems de agenda en negrita con el no negrita (si no puedes, sufres 1d3+X sin irreductible)."
        : "Gain the bolded agenda item: show someone you are worthy of their attention. Once per mission when you fulfill this agenda item, this weapon gains +1 CAT and becomes conspicuous if it wasn't already. Whenever a scene passes without you fulfilling this agenda item again while in this state, temporarily swap one of your bolded agenda items with your unbolded one (or take 1d3+X irreducible sin)."
    },
    {
      id: "GEST_MERCILESS_JUSTICAR",
      nombre: l === 'es' ? "Justiciero Despiadado" : "Merciless Justicar",
      costo: 0,
      color: "#006064",
      req: l === 'es' ? "GESTACIÓN // Agenda: Castigar la maldad" : "GESTATION // Agenda: Punish wickedness",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: castigar la maldad. Esta arma gana +1 CAT y +1D en ataques hechos con ella contra el pecado durante la escena de ejecución. Si tú o tu grupo alguna vez perdonan a un host, sufres 6d6 de sin irreductible."
        : "Gain the bolded agenda item: punish wickedness. This weapon gains +1 CAT and +1D on attacks made with this weapon to the sin during the execution scene. If you or your group would ever spare a host, take 6d6 irreducible sin."
    },
    {
      id: "GEST_GLUTTONS_BLACK_VEIN",
      nombre: l === 'es' ? "Réquiem de Detestación de Vena Negra" : "Glutton's Black Vein Detestation Requiem",
      costo: 0,
      color: "#4a148c",
      req: l === 'es' ? "GESTACIÓN // Agenda: Matar innecesariamente" : "GESTATION // Agenda: Kill needlessly",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: matar innecesariamente. Al cumplirlo por 1ra vez en una misión, ganas el Centipede Bite Hook (1/descanso al cumplirlo de nuevo puedes quitarle 1 trazo). Mientras tengas este Hook, todas tus acciones para infligir daño o violencia ganan +1D (y puedes ganar +1D adicional trazando el hook una vez o activando su aflicción)."
        : "Gain the bolded agenda item: kill needlessly. When you fulfill this agenda item for the first time in a mission, gain the Centipede Bite Hook. 1/rest when you would fulfill it again you may remove a slash on it. While you have the Centipede Bite Hook, all of your actions to inflict harm or violence gain +1D (+1D extra by slashing this hook once or triggering its affliction)."
    },
    {
      id: "GEST_INNUMERABLE_MASS",
      nombre: l === 'es' ? "Masa Innumerable del Glotón" : "Glutton's Innumerable Mass",
      costo: 0,
      color: "#e65100",
      req: l === 'es' ? "GESTACIÓN // Agenda: Tomar más de lo necesario" : "GESTATION // Agenda: Take more than you need",
      efecto: l === 'es'
        ? "Gana el ítem de agenda en negrita: tomar más de lo que necesitas. 1/escena al cumplirlo tomando armas, munición, explosivos u otro ítem peligroso, esta arma lo absorbe añadiendo +1D a una reserva temporal llamada tu 'pot' (máx. +3D). Al atacar con esta arma puedes cobrar todos los dados de tu pot como dados extra, pero sufres 2 de sin irreductible por cada dado sin éxito en la tirada final."
        : "Gain the bolded agenda item: take more than you need. Once per scene when you fulfill this agenda by taking weapons, ammunition, explosives, or another dangerous item, this weapon may absorb that item into itself, adding +1D to your 'pot' (max +3D). While attacking with this weapon you may cash in every dice in your pot as bonus die, taking 2 irreducible sin for each unsuccessful result."
    }
  ];
}

export const boundWeaponsData = obtenerBoundWeaponsData();

export function renderBoundWeapons() {
  const l = obtenerIdiomaActual();
  const groupsData = obtenerBoundWeaponsData();
  const gestationData = obtenerGestationData();

  const container = document.createElement('div');
  container.className = 'xp-bound-app';

  // Aseguramos estructura de datos en el personaje activo
  const d = state.personajeData || {};
  if (!d.boundWeapon) {
    d.boundWeapon = { nombre: "", tipoArma: "Melee", tipoSin: "", traumas: ["", "", ""], mejoras: {}, imagen: "" };
  }
  if (!d.boundWeapon.mejoras) d.boundWeapon.mejoras = {};
  if (!d.boundWeapon.traumas) d.boundWeapon.traumas = ["", "", ""];

  // ESTILOS WINDOWS XP / TERMINAL CORPORATIVA CAIN
  const style = document.createElement('style');
  style.innerHTML = `
    .xp-bound-app {
      background-color: #ece9d8;
      font-family: Tahoma, 'Segoe UI', sans-serif;
      color: #000;
      height: 100%;
      overflow-y: auto;
      padding: 15px;
    }
    .xp-dossier-box {
      background: #f5f4ea;
      border: 1px solid #7a9ea9;
      border-radius: 3px;
      margin-bottom: 15px;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .xp-dossier-header {
      background: linear-gradient(to right, #003399, #0055e5);
      color: #fff;
      padding: 5px 10px;
      font-weight: bold;
      font-size: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .xp-summary-panel {
      background: #fff;
      border: 2px inset #dcd9c6;
      padding: 12px;
      margin-bottom: 15px;
    }
    .xp-input, .xp-select {
      font-family: Tahoma, sans-serif;
      font-size: 11px;
      background: #fff;
      color: #000;
      border: 2px inset #dcd9c6;
      padding: 3px 6px;
      width: 100%;
    }
    .xp-input:focus, .xp-select:focus {
      outline: 1px solid #0055e5;
    }
    .xp-label {
      font-size: 10px;
      font-weight: bold;
      color: #333;
      display: block;
      margin-bottom: 2px;
      text-transform: uppercase;
    }
    #image-preview {
      width: 100%;
      height: 185px;
      background-color: #fff;
      border: 2px inset #dcd9c6;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 6px;
      color: #666;
      font-size: 11px;
      overflow: hidden;
    }
    .xp-telemetry-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-bottom: 10px;
    }
    .xp-telemetry-cell {
      background: #ece9d8;
      border: 1px solid #aca899;
      box-shadow: inset 1px 1px 0px #fff;
      padding: 5px;
      text-align: center;
    }
    .xp-telemetry-cell .lbl {
      font-size: 9px;
      color: #555;
      font-weight: bold;
      display: block;
    }
    .xp-telemetry-cell .val {
      font-family: 'Courier New', monospace;
      font-size: 14px;
      font-weight: bold;
      color: #003399;
    }
    .xp-card-item {
      background: #fff;
      border: 1px solid #dcd9c6;
      padding: 8px;
      margin-bottom: 8px;
      border-radius: 2px;
      transition: background-color 0.1s;
    }
    .xp-card-item:hover {
      background-color: #e5f1fb;
    }
    .selected-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .selected-list li {
      margin-bottom: 8px;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 6px;
      font-size: 11px;
    }
  `;
  container.appendChild(style);

  const mid = Math.ceil(groupsData.length / 2);
  const leftGroups = groupsData.slice(0, mid);
  const rightGroups = groupsData.slice(mid);

  container.innerHTML += `
    <!-- ENCABEZADO DE LA VENTANA -->
    <div style="border-bottom: 2px solid #0055e5; padding-bottom: 5px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: flex-end;">
      <h2 style="margin: 0; font-size: 16px; color: #000; font-weight: bold;">
        ${t('bound.titulo') || (l === 'es' ? 'REGISTRO DE ARMAS VINCULADAS DE CAIN // ACTIVO' : 'CAIN BOUND WEAPON REGISTRY // ACTIVE')}
      </h2>
      <span style="font-size: 10px; color: #666; font-weight: bold;">TEMERITY GRACE-BINDING PROTOCOL // REF: 1679-BW</span>
    </div>

    <!-- EXPEDIENTE CORPORATIVO DEL ARMA Y TELEMETRÍA -->
    <div class="xp-dossier-box">
      <div class="xp-dossier-header">
        <span>${l === 'es' ? 'EXPEDIENTE TÉCNICO DE VINCULACIÓN DE GRACIA (2 KP)' : 'GRACE-BINDING TECHNICAL DOSSIER (2 KP)'}</span>
        <span style="font-size: 10px; font-weight: normal; opacity: 0.9;">[ CASTLE // TM-EXP ]</span>
      </div>
      <div style="padding: 12px;">
        <div class="row g-3">
          <!-- Datos y Preguntas de Trauma -->
          <div class="col-md-7">
            <div class="xp-telemetry-grid">
              <div class="xp-telemetry-cell">
                <span class="lbl">${l === 'es' ? 'CATEGORÍA BASE' : 'BASE CATEGORY'}</span>
                <span id="bound-cat-val" class="val">CAT 0</span>
              </div>
              <div class="xp-telemetry-cell">
                <span class="lbl">${l === 'es' ? 'SOBRECARGA AL SACAR' : 'DRAW SIN SURGE'}</span>
                <span id="bound-sin-val" class="val">1d3 + 0 SIN</span>
              </div>
              <div class="xp-telemetry-cell">
                <span class="lbl">${l === 'es' ? 'RANURAS ACTIVAS' : 'ACTIVE SLOTS'}</span>
                <span id="bound-count-val" class="val">0 / 3</span>
              </div>
            </div>

            <div class="row g-2 mb-2">
              <div class="col-sm-6">
                <label class="xp-label">${l === 'es' ? 'Designación del Arma:' : 'Weapon Designation:'}</label>
                <input type="text" id="arma-nombre" class="xp-input" placeholder="${t('bound.placeholder_nombre') || (l === 'es' ? 'Ej. Colmillo de Anatolia...' : 'E.g. Anatolian Fang...')}" value="${d.boundWeapon?.nombre || ''}">
              </div>
              <div class="col-sm-3">
                <label class="xp-label">${l === 'es' ? 'Morfología:' : 'Morphology:'}</label>
                <select id="arma-tipo" class="xp-select">
                  <option value="Melee" ${d.boundWeapon?.tipoArma === 'Melee' ? 'selected' : ''}>Melee</option>
                  <option value="Ranged" ${d.boundWeapon?.tipoArma === 'Ranged' ? 'selected' : ''}>Ranged</option>
                  <option value="Amorphous" ${d.boundWeapon?.tipoArma === 'Amorphous' ? 'selected' : ''}>Amorphous</option>
                </select>
              </div>
              <div class="col-sm-3">
                <label class="xp-label">${l === 'es' ? 'Pecado Semilla:' : 'Seed Sin Type:'}</label>
                <input type="text" id="arma-sin" class="xp-input" placeholder="Ogre, Hound..." value="${d.boundWeapon?.tipoSin || ''}">
              </div>
            </div>

            <div style="background: #ece9d8; border: 1px solid #aca899; padding: 8px; margin-top: 8px;">
              <div style="font-size: 10px; font-weight: bold; color: #003399; margin-bottom: 6px;">
                ${l === 'es' ? 'REGISTRO DEL RITUAL DE VINCULACIÓN (PREGUNTAS DE TRAUMA SELLADAS)' : 'BINDING RITUAL LOG (SEALED TRAUMA QUESTIONS)'}
              </div>
              ${[0, 1, 2].map(idx => `
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: ${idx < 2 ? '5px' : '0'};">
                  <span style="font-size: 10px; font-weight: bold; color: #444; min-width: 70px;">TRAUMA 0${idx + 1}:</span>
                  <input type="text" class="xp-input trauma-input" data-idx="${idx}" placeholder="${l === 'es' ? 'Registro confidencial destruido en el ritual...' : 'Confidential record destroyed in ritual...'}" value="${d.boundWeapon.traumas[idx] || ''}">
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Fotografía de Evidencia del Arma -->
          <div class="col-md-5">
            <label class="xp-label">${l === 'es' ? 'Evidencia Fotográfica del Armamento:' : 'Weaponry Photographic Evidence:'}</label>
            <div id="image-preview">
              <span>${t('bound.subir_foto') || (l === 'es' ? '[ SIN ARCHIVO VISUAL ADJUNTO ]' : '[ NO VISUAL FILE ATTACHED ]')}</span>
            </div>
            <input type="file" id="file-upload" class="xp-input" accept="image/*" style="padding: 2px;">
          </div>
        </div>
      </div>
    </div>

    <!-- PANEL DE RESUMEN DE MEJORAS SELECCIONADAS -->
    <div class="xp-summary-panel">
      <div style="font-weight: bold; font-size: 12px; color: #0055e5; margin-bottom: 8px;">
        ${t('bound.lista_seleccionados') || (l === 'es' ? 'MEJORAS Y GESTACIÓN ACTIVAS EN EL ARMA' : 'ACTIVE WEAPON ENHANCEMENTS & GESTATION')}
      </div>
      <ul id="selected-list" class="selected-list"></ul>
    </div>

    <!-- TABLERO DE MEJORAS (2 COLUMNAS AL ESTILO CURSED ITEMS) -->
    <div class="row">
      <div class="col-md-6">
        ${leftGroups.map(group => renderGroup(group, d, l)).join('')}
      </div>
      <div class="col-md-6">
        ${rightGroups.map(group => renderGroup(group, d, l)).join('')}
      </div>
    </div>

    <!-- SECCIÓN DE GESTACIÓN (PÁGINAS 85-86) -->
    <div style="border: 1px solid #7a9ea9; background: #fff; margin-top: 5px; margin-bottom: 15px; border-radius: 3px; overflow: hidden; box-shadow: 2px 2px 5px rgba(0,0,0,0.1);">
      <div style="background: #512da8; color: #fff; padding: 5px 10px; font-weight: bold; font-size: 12px; display: flex; justify-content: space-between; align-items: center;">
        <span style="text-shadow: 1px 1px 1px rgba(0,0,0,0.4); font-size: 14px; font-family: 'Arial Black', Impact, sans-serif;">
          ${l === 'es' ? 'PROTOCOLO DE GESTACIÓN // ESTADO FINAL (R:0)' : 'GESTATION PROTOCOL // FINAL STATE (R:0)'}
        </span>
        <span style="font-weight: normal; font-size: 9px; opacity: 0.85; font-family: Tahoma;">[ OVERFLOW MOD +2 // MAX 1 ]</span>
      </div>
      <div style="padding: 10px; background: #f5f4ea;">
        <p style="font-size: 10px; color: #333; margin-bottom: 10px; border-bottom: 1px solid #512da866; padding-bottom: 6px; line-height: 1.3;">
          <strong style="color: #512da8;">${l === 'es' ? 'Condición de Activación:' : 'Activation Condition:'}</strong>
          ${l === 'es'
            ? ' Disponible gratis tras resistir exitosamente un desbordamiento de sin con modificador final de +2 o mayor. No cuenta para el límite de 3 mejoras base, pero al seleccionarla el arma alcanza su estado final y no puede recibir más mejoras.'
            : ' Available for free after successfully resisting sin overflow with a +2 or higher final modifier. Does not count towards the 3 enhancement capacity, but once taken your Bound Weapon reaches its final state.'}
        </p>
        <div class="row">
          ${gestationData.map((item, index) => {
            const num = String(index + 1).padStart(2, '0');
            return `
              <div class="col-md-6">
                <div class="xp-card-item" style="border-left: 3px solid ${item.color};">
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <div>
                      <span style="color: #888; font-size: 10px; margin-right: 5px; font-weight: bold;">${num}</span>
                      <strong style="color: ${item.color}; font-size: 11px;">${item.nombre} (R:0)</strong>
                    </div>
                    <input type="checkbox" class="bound-checkbox gestation-cb" data-id="${item.id}" data-costo="0" data-gestation="true" data-nombre="${item.nombre} (R:0)" data-efecto="${item.efecto}" data-origen="${item.req}" data-color="${item.color}" ${d.boundWeapon?.mejoras?.[item.id] ? 'checked' : ''} style="width: 14px; height: 14px; cursor: pointer; accent-color: ${item.color};">
                  </div>
                  <div style="font-size: 9px; color: ${item.color}; font-weight: bold; padding-left: 20px; margin-bottom: 3px;">
                    ${item.req}
                  </div>
                  <div style="font-size: 10px; color: #444; line-height: 1.25; padding-left: 20px;">
                    ${item.efecto}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  function renderGroup(group, d, l) {
    const color = group.color || '#444444';
    return `
      <div style="border: 1px solid #7a9ea9; background: #fff; margin-bottom: 15px; border-radius: 3px; overflow: hidden; box-shadow: 2px 2px 5px rgba(0,0,0,0.1);">
        <div style="background: ${color}; color: #fff; padding: 4px 8px; font-weight: bold; font-size: 12px; display: flex; justify-content: space-between; align-items: center;">
          <span style="text-shadow: 1px 1px 1px rgba(0,0,0,0.4); font-size: 13px; font-family: 'Arial Black', Impact, sans-serif;">${group.titulo}</span>
          <span style="font-weight: normal; font-size: 9px; opacity: 0.85; font-family: Tahoma;">[ SYS.REC ]</span>
        </div>
        <div style="padding: 10px; background: #f5f4ea;">
          <div style="font-weight: bold; font-size: 9px; color: #888; margin-bottom: 5px;">
            ${l === 'es' ? 'MEJORAS DISPONIBLES' : 'AVAILABLE ENHANCEMENTS'}
          </div>
          ${group.items.map((item, index) => {
            const num = String(index + 1).padStart(2, '0');
            return `
              <div class="xp-card-item" style="border-left: 3px solid ${color};">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <div>
                    <span style="color: #888; font-size: 10px; margin-right: 5px; font-weight: bold;">${num}</span>
                    <strong style="color: ${color}; font-size: 11px;">${item.nombre} (R:${item.costo})</strong>
                  </div>
                  <input type="checkbox" class="bound-checkbox" data-id="${item.id}" data-costo="${item.costo}" data-nombre="${item.nombre} (R:${item.costo})" data-efecto="${item.efecto}" data-origen="${group.titulo}" data-color="${color}" ${d.boundWeapon?.mejoras?.[item.id] ? 'checked' : ''} style="width: 14px; height: 14px; cursor: pointer; accent-color: ${color};">
                </div>
                <div style="font-size: 9px; color: #666; font-weight: bold; padding-left: 20px; margin-bottom: 3px;">
                  Rating: R:${item.costo} ${item.req ? ' | <span style="color: #b71c1c;">' + item.req + '</span>' : ''}
                </div>
                <div style="font-size: 10px; color: #444; line-height: 1.25; padding-left: 20px;">
                  ${item.efecto}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // --- REFERENCIAS A ELEMENTOS ---
  const fileInput = container.querySelector('#file-upload');
  const imgPreview = container.querySelector('#image-preview');
  const listContainer = container.querySelector('#selected-list');
  const catVal = container.querySelector('#bound-cat-val');
  const sinVal = container.querySelector('#bound-sin-val');
  const countVal = container.querySelector('#bound-count-val');

  // --- CARGAR IMAGEN AL ENTRAR A LA PANTALLA ---
  if (d.boundWeapon?.imagen) {
    imgPreview.style.backgroundImage = `url(${d.boundWeapon.imagen})`;
    imgPreview.style.backgroundSize = 'contain';
    imgPreview.style.backgroundPosition = 'center';
    imgPreview.style.backgroundRepeat = 'no-repeat';
    imgPreview.innerHTML = '';
  }

  // --- ACTUALIZAR LISTA DE SELECCIONADOS Y TELEMETRÍA ---
  const updateList = () => {
    listContainer.innerHTML = '';
    const checks = container.querySelectorAll('.bound-checkbox:checked');

    let baseCount = 0;
    let totalRating = 0;

    if (checks.length === 0) {
      listContainer.innerHTML = `<li style="color: #888; font-style: italic; border: none;">${l === 'es' ? '[ Ninguna mejora vinculada seleccionada ]' : '[ No bound enhancements selected ]'}</li>`;
    } else {
      checks.forEach(cb => {
        const isGestation = cb.getAttribute('data-gestation') === 'true';
        const costo = parseInt(cb.getAttribute('data-costo') || '0', 10);

        if (!isGestation) {
          baseCount++;
          totalRating += costo;
        }

        const li = document.createElement('li');
        const nombre = cb.getAttribute('data-nombre');
        const efecto = cb.getAttribute('data-efecto');
        const origen = cb.getAttribute('data-origen');
        const colorItem = cb.getAttribute('data-color') || '#003399';

        li.innerHTML = `
          <strong style="color: ${colorItem};">* ${nombre}</strong> <span style="font-size: 9px; color: #666;">[ ${origen} ]</span><br>
          <span style="font-size: 10px; color: #444;">${efecto}</span>
        `;
        listContainer.appendChild(li);
      });
    }

    const weaponCat = Math.min(3, baseCount);
    if (catVal) catVal.textContent = `CAT ${weaponCat}`;
    if (sinVal) sinVal.textContent = `1d3 + ${totalRating} SIN`;
    if (countVal) {
      countVal.textContent = `${baseCount} / 3`;
      countVal.style.color = baseCount > 3 ? '#b71c1c' : '#003399';
    }
  };

  // --- GUARDAR CAMBIOS ---
  const guardar = () => {
    const n = container.querySelector('#arma-nombre');
    const tipo = container.querySelector('#arma-tipo');
    const sin = container.querySelector('#arma-sin');
    if (!n) return;

    d.boundWeapon = d.boundWeapon || {};
    d.boundWeapon.nombre = n.value;
    d.boundWeapon.tipoArma = tipo ? tipo.value : 'Melee';
    d.boundWeapon.tipoSin = sin ? sin.value : '';
    d.boundWeapon.mejoras = d.boundWeapon.mejoras || {};
    d.boundWeapon.traumas = d.boundWeapon.traumas || ["", "", ""];

    container.querySelectorAll('.trauma-input').forEach(inp => {
      const idx = parseInt(inp.getAttribute('data-idx'), 10);
      d.boundWeapon.traumas[idx] = inp.value;
    });

    container.querySelectorAll('.bound-checkbox').forEach(cb => {
      d.boundWeapon.mejoras[cb.getAttribute('data-id')] = cb.checked;
    });

    updateList();
    setPersonajeActivo(state.personajeActivoId, d);
    if (window.pywebview) window.pywebview.api.guardar_personaje(d);
  };

  // Permitir solo 1 opción de Gestación activa a la vez
  container.querySelectorAll('.gestation-cb').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.checked) {
        container.querySelectorAll('.gestation-cb').forEach(other => {
          if (other !== e.target) other.checked = false;
        });
      }
      guardar();
    });
  });

  // --- SUBIR Y PREVISUALIZAR IMAGEN ---
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(event) {
        const base64Img = event.target.result;
        imgPreview.style.backgroundImage = `url(${base64Img})`;
        imgPreview.style.backgroundSize = 'contain';
        imgPreview.style.backgroundPosition = 'center';
        imgPreview.style.backgroundRepeat = 'no-repeat';
        imgPreview.innerHTML = '';

        d.boundWeapon = d.boundWeapon || {};
        d.boundWeapon.imagen = base64Img;
        guardar();
      };
      reader.readAsDataURL(file);
    }
  });

  container.querySelectorAll('#arma-nombre, #arma-tipo, #arma-sin, .trauma-input, .bound-checkbox:not(.gestation-cb)').forEach(el => {
    el.addEventListener('change', guardar);
  });

  updateList();

  return container;
}

export const renderBound = renderBoundWeapons;