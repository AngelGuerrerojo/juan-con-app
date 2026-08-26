// src/utils/cursedData.js
import { obtenerIdiomaActual } from './i18n.js';

const l = obtenerIdiomaActual();

export const cursedItemsData = [
  {
    id: "CURSED_OGRE", titulo: l === 'es' ? "OGRO" : "OGRE", color: "#0066cc",
    appearance: l === 'es' ? "Gigante, abrumador, frío, asqueroso..." : "Giant, overwhelming, cold, filthy...",
    curse: l === 'es' ? "Envuelve el área en oscuridad; Vomita miasma; Te hace sofocante para los demás; Hace algo oscuro, aplastante o vil." : "Shrouds the area in darkness; Vomits miasma; Makes you suffocating to others; Does something dark, crushing, or vile.",
    items: [
      { id: "OGR_1", nombre: l === 'es' ? "EL FRÍO" : "THE COLD", efecto: l === 'es' ? "En la ronda 3+ durante una escena de conflicto, infliges +1 corte en tu primera acción realizada con este objeto cada ronda." : "On round 3+ during a conflict scene, you deal +1 slash on your first action made with this item each round." },
      { id: "OGR_2", nombre: l === 'es' ? "HUMOS SUCIOS" : "DIRTY FUMES", efecto: l === 'es' ? "Puedes exhalar una bocanada de niebla densa de este objeto, gana u otorga +1D en la siguiente tirada que aproveche este efecto." : "You may exhume a puff of dense fog from this item, gain or grant +1D on the next roll taking advantage of this effect." },
      { id: "OGR_3", nombre: l === 'es' ? "MASA ABULTADA" : "BULGING MASS", efecto: l === 'es' ? "Las acciones realizadas para derribar una puerta, pared o barrera física de tamaño CAT con este objeto tienen una dificultad reducida." : "Actions done to break down a CAT sized door, wall, or physical barrier with this item have a reduced difficulty." }
    ]
  },
  {
    id: "CURSED_IDOL", titulo: l === 'es' ? "ÍDOLO" : "IDOL", color: "#ff00ff",
    appearance: l === 'es' ? "Glamoroso, hermoso, de culto, carnoso..." : "Glamorous, beautiful, cultic, fleshy...",
    curse: l === 'es' ? "Enreda los corazones de los demás; Susurra secretos inquietantes; Te hace obsesivo; Hace algo emocionalmente aplastante, manipulador o impactante." : "Entangle the hearts of others; Whispers disturbing secrets; Makes you obsessive; Does something emotionally crushing, manipulative, or shocking.",
    items: [
      { id: "IDL_1", nombre: l === 'es' ? "CORAZÓN DE PLÁSTICO" : "PLASTIC HEART", efecto: l === 'es' ? "Al deformar la carne, puedes modificar el rostro y físico de hasta CAT personas durante las próximas CAT horas gracias a este objeto." : "By warping flesh, you can modify up to CAT people's face and physique for the next CAT hours thanks to this item." },
      { id: "IDL_2", nombre: l === 'es' ? "AMOR DE ESTOCOLMO" : "STOCKHOLM LOVE", efecto: l === 'es' ? "Puedes cautivar a un captor o rehén con este objeto, gana u otorga +1D en la siguiente tirada que aproveche este efecto." : "You may captivate a captor or hostage with this item, gain or grant +1D on the next roll taking advantage of this effect." },
      { id: "IDL_3", nombre: l === 'es' ? "DULCE NADA" : "SWEET NOTHING", efecto: l === 'es' ? "Eres capaz de hablar con otros hasta una distancia CAT con este objeto. Pueden responderte y puedes hablar con voces que hayas escuchado antes." : "You are able to talk to others up to CAT distance with this item. They can talk back and you can speak in voices you've heard before." }
    ]
  },
  {
    id: "CURSED_HOUND", titulo: l === 'es' ? "SABUESO" : "HOUND", color: "#ff0000",
    appearance: l === 'es' ? "Sangriento, andrajoso, desgarrado y destrozado, brutal..." : "Bloody, ragged, torn and mangled, brutal...",
    curse: l === 'es' ? "Mata a los inocentes; Dispara a la multitud circundante; Te hace agresivo; Hace algo violento, aniquilador o maníaco." : "Kill the innocents; Fire into the surrounding crowd; Makes you aggressive; Does something violent, obliterating, or maniac.",
    items: [
      { id: "HND_1", nombre: l === 'es' ? "PÚAS SANGRIENTAS" : "BLOODY SPIKES", efecto: l === 'es' ? "Puedes expandir una matriz de picos grandes de tu sangre hasta un área CAT. Si empalas a una criatura, corta su talismán una vez." : "You may expand an array of large spikes from your blood up to CAT area. If impaling a creature, slash their talisman once." },
      { id: "HND_2", nombre: l === 'es' ? "VENGANZA" : "REVENGEANCE", efecto: l === 'es' ? "Las acciones realizadas para perseguir, moverte o saltar hacia un objetivo a distancia CAT con este objeto tienen una dificultad reducida." : "Actions done to pursue, move to, or jump up to a target in CAT distance with this item have a reduced difficulty." },
      { id: "HND_3", nombre: l === 'es' ? "OJO AFILADO" : "SHARPEN EYE", efecto: l === 'es' ? "Tu arma de servicio es capaz de disparar hasta alcance extremo sin ser difícil, incluyendo con este objeto o tus otras armas a distancia." : "Your service weapon is able to fire up to extreme range without being hard, including with this item or your other ranged weapons." }
    ]
  },
  {
    id: "CURSED_CENTIPEDE", titulo: l === 'es' ? "CIEMPIÉS" : "CENTIPEDE", color: "#8a2be2",
    appearance: l === 'es' ? "Biológico, venenoso, escalofriante, sádico..." : "Biological, venomenous, bone-chilling, sadistic...",
    curse: l === 'es' ? "Se agita incontrolablemente; Inyecta veneno en tus venas; Te hace hervir de rabia; Hace algo desordenado, rencoroso o chorreante de veneno." : "Thrashes around uncontrollably; Injects venom in your veins; Makes you seethe; Does something messy, spiteful, or dripping with venom.",
    items: [
      { id: "CNT_1", nombre: l === 'es' ? "CIEN MORDIDAS" : "HUNDRED BITES", efecto: l === 'es' ? "Las acciones realizadas para restringir a un objetivo, o aferrarse a una estructura, de hasta tamaño CAT con este objeto tienen una dificultad reducida." : "Actions done to restrain a target, or hold on to a structure, up to CAT size, with this item have a reduced difficulty." },
      { id: "CNT_2", nombre: l === 'es' ? "SACO DE VENENO" : "VENOM SACK", efecto: l === 'es' ? "Al usar BLAST con este objeto, puedes disparar un proyectil de veneno a un objetivo a largo alcance en lugar de cuerpo a cuerpo o corto." : "When using BLAST with this item, you may fire a venom projectile to target at long range instead of melee or short." },
      { id: "CNT_3", nombre: l === 'es' ? "RENCOR FURIOSO" : "RAGING SPITE", efecto: l === 'es' ? "Cuando fallarías una tirada con este objeto, puedes ganar un pathos adicional, sin embargo recibes 1d3 de estrés después de las consecuencias." : "When you would fail a roll with this item, you may gain one additional pathos, however you take 1d3 stress after consequences." }
    ]
  },
  {
    id: "CURSED_TOAD", titulo: l === 'es' ? "SAPO" : "TOAD", color: "#daa520",
    appearance: l === 'es' ? "Invaluable, rico, hinchado, escurridizo, engañado..." : "Priceless, rich, bloated, sneaky, tricked...",
    curse: l === 'es' ? "Traga y roba sin pensar; Inunda la habitación con barro; Te hace egoísta; Hace algo astuto, llamativo o impactante." : "Swallows and steals thoughtlessly; Flood the room with mud; Makes you selfish; Does something crafty, flashy, or shocking.",
    items: [
      { id: "TOA_1", nombre: l === 'es' ? "DEDO PEGAJOSO" : "STICKY FINGER", efecto: l === 'es' ? "Puedes ocultar cualquier cosa que valga hasta 3 KP en este objeto. Sin embargo, solo puedes ocultar una cosa a la vez por la duración." : "You may hide any thing worth up to 3 KP into this item. However, you can only hide one thing at a time for the duration." },
      { id: "TOA_2", nombre: l === 'es' ? "BOLSA DE CONTENCIÓN" : "BAG OF HOLDING", efecto: l === 'es' ? "Una vez por escena, puedes sacar un objeto aleatorio que valga hasta 3 KP en cualquier momento, el objeto siempre es útil de alguna manera." : "Once per scene, You may pull out a random item worth up to 3 KP at any moment, the item is always useful in some way." },
      { id: "TOA_3", nombre: l === 'es' ? "MONEDA DE LA SUERTE" : "LUCKY QUARTER", efecto: l === 'es' ? "Puedes usar agonía divina con este objeto una vez incluso si la agonía divina ya se ha usado durante esta escena." : "You may use divine agony with this item once even if divine agony has already been used during this scene." }
    ]
  },
  {
    id: "CURSED_LORD", titulo: l === 'es' ? "SEÑOR" : "LORD", color: "#40e0d0",
    appearance: l === 'es' ? "Hecho de plata, brillante, justo, de piedra..." : "Silver-made, shining, righteous, stony...",
    curse: l === 'es' ? "Juzga, sentencia y ejecuta a todos; Dispara láseres divinos indiscriminadamente; Te hace fanático; Hace algo justo, mordaz o dominante." : "Judges, jury, and execute all; Fires godly lasers indiscriminately; Makes you zealous; Does something righteous, scathing, or dominating.",
    items: [
      { id: "LRD_1", nombre: l === 'es' ? "CORAZÓN BLINDADO" : "PLATED HEART", efecto: l === 'es' ? "Mientras empuñas este objeto, recibes -1 de estrés de ataques de corte, sin embargo cualquier acción para ayudar a otro ser vivo tiene -1D." : "While wielding this item, you take -1 stress from slashing attacks, however any actions to aid another living being has -1D." },
      { id: "LRD_2", nombre: l === 'es' ? "LUZ DIVINA" : "DIVINE LIGHT", efecto: l === 'es' ? "Puedes crear un destello de luz cegador con este objeto, gana u otorga +1D en la siguiente tirada que aproveche este efecto." : "You may create a blinding flash of light with this item, gain or grant +1D on the next roll taking advantage of this effect." },
      { id: "LRD_3", nombre: l === 'es' ? "ESCALA JUSTA" : "RIGHTFUL SCALE", efecto: l === 'es' ? "Las acciones realizadas para convocar, comandar o dar órdenes a un área de personas de tamaño CAT con este objeto tienen una dificultad reducida." : "Actions done to call upon, command, or give orders to a CAT sized area of people with this item have a reduced difficulty." }
    ]
  },
  {
    id: "CURSED_MASS", titulo: l === 'es' ? "PRODUCIDO EN MASA" : "MASS PRODUCED", color: "#808080",
    appearance: l === 'es' ? "Controlado, monitoreado, restringido, moderno..." : "Controlled, monitored, restrained, modern...",
    curse: l === 'es' ? "Libérate de sus ataduras; Enfurece a otros hacia la violencia; Te hace enfurecer; Hace algo violento, incontrolado o directo." : "Break out of their restrain; Enrages others to violence; Makes you go berserk; Does something violent, uncontrolled, or straight-forward.",
    items: [
      { id: "MAS_1", nombre: l === 'es' ? "SUERO TIPO-A" : "TYPE-A SERUM", efecto: l === 'es' ? "1/cacería, puedes aumentar tu fuerza física en el CAT de este objeto por el resto de la escena actual." : "1/hunt, you can increase your physical strength by this item's CAT for the rest of the current scene." },
      { id: "MAS_2", nombre: l === 'es' ? "SUERO TIPO-B" : "TYPE-B SERUM", efecto: l === 'es' ? "1/cacería, puedes hacerte totalmente invisible para ganar +1D para esconderte, asesinar o cualquier tirada encubierta por el resto de la escena actual." : "1/hunt, you can go fully invisible to gain +1D to hide, assassinate, or any covert rolls for the rest of the current scene." },
      { id: "MAS_3", nombre: l === 'es' ? "SUERO TIPO-C" : "TYPE-C SERUM", efecto: l === 'es' ? "1/cacería, puedes tomar control de un grupo de humanos de tamaño CAT en el área. Esto dura hasta el final de la escena actual." : "1/hunt, you may take control of a CAT sized group of humans in the area. This last until the end of the current scene." }
    ]
  },
  {
    id: "CURSED_DRIFTER", titulo: l === 'es' ? "ERRANTE" : "DRIFTER", color: "#555555",
    appearance: l === 'es' ? "Elusivo, parpadeante, invisible, sobrenatural..." : "Elusive, flickering, invisible, supernatural...",
    curse: l === 'es' ? "Invoca al errante correspondiente; Engendra una anomalía; Te hace paranoico; Hace algo extraño, anormal o perturbador." : "Summon a corresponding drifter; Birth an anomality; Makes you paranoid; Does something strange, abnormal, or disturbing.",
    items: [
      { id: "DRI_1", nombre: l === 'es' ? "VASO DE DEJA VU" : "DEJA VU GLASS", efecto: l === 'es' ? "1/cacería, puedes experimentar un 'deja vu' para ganar +1D en tu tirada de acción, pero recibes 1d3+1 de estrés si nunca has realizado esta acción antes." : "1/hunt, you may experience a 'deja vu' to gain +1D to your action roll, but take 1d3+1 stress if you never did this action before." },
      { id: "DRI_2", nombre: l === 'es' ? "MECHÓN DE CABELLO" : "STRAIN OF HAIR", efecto: l === 'es' ? "1/cacería, puedes restringir a un objetivo antes de que tire su dado de riesgo. El admin lanza dos dados de riesgo y elige el más alto." : "1/hunt, you may restrain a target before their risk dice is rolled. The admin rolls two risk dice and pick the highest." },
      { id: "DRI_3", nombre: l === 'es' ? "GUSANOS GUSANOS" : "WORMS WORMS", efecto: l === 'es' ? "1/cacería, puedes quitar un gancho de ti o de un aliado a corta distancia. Luego, el objetivo recibe estrés igual a las marcas no llenas en él (mín 1)." : "1/hunt, you may remove a hook from you or an ally in close range. Then, the target takes stress equal to unfilled ticks on it (min 1)." }
    ]
  },
  {
    id: "CURSED_IMAGO", titulo: l === 'es' ? "IMAGO" : "IMAGO", color: "#9900cc",
    appearance: l === 'es' ? "En un capullo, nacido muerto, insectoide, modulable..." : "Cocooned, stillbirthed, insectoid, modulable...",
    curse: l === 'es' ? "Infecta a otros con sin; Abre una grieta al mar psíquico; Hace que tu deseo se exteriorice; Hace algo pecaminoso, psíquico o demasiado familiar." : "Infects others with sin; Open a rift to the psychic sea; Makes your desire outward; Does something sinful, psychic, or too familiar.",
    items: [
      { id: "IMA_1", nombre: l === 'es' ? "CAPARAZÓN ADAPTATIVO" : "ADAPTIVE SHELL", efecto: l === 'es' ? "Mientras empuñas este objeto, puedes ganar 1 de sin para recibir -1 de estrés de los ataques de sins, rastros, errantes o anomalías." : "While wielding this item, you may gain 1 sin to take -1 stress from attacks from sins, traces, drifters, or anomalies." },
      { id: "IMA_2", nombre: l === 'es' ? "SEMILLA FETAL" : "FETUS SEED", efecto: l === 'es' ? "1/cacería, cuando tienes desbordamiento de sin puedes recibir una lesión para negar temporalmente que una marca de pecado afecte tu tirada de resistencia." : "1/hunt, when you sin overflow you may take an injury to temporarily negate a sin mark you have in affecting your resist roll." },
      { id: "IMA_3", nombre: l === 'es' ? "FLOR ENMASCARADA" : "MASKED BLOOM", efecto: l === 'es' ? "Las acciones realizadas para hablar, relacionarse o conectar con humanos mundanos con este objeto tienen una dificultad reducida." : "Actions done to talk with, relate, or connect to mundane humans with this item have a reduced difficulty." }
    ]
  },
  {
    id: "CURSED_MOTHER", titulo: l === 'es' ? "FAVORITO DE MADRE" : "MOTHER'S FAVORITE", color: "#cc99ff",
    appearance: l === 'es' ? "Acorazado, patrón en espiral, coral, doble articulación..." : "Armored, spiraling pattern, coral, double jointed...",
    curse: l === 'es' ? "Inyecta a alguien con Madre; Mamá sabe lo que es mejor, cariño; Te hace ser AMADO; Hace algo pesado, creciente o afilado." : "Inject someone with Mother; Mother knows best, sweetie; Makes you LOVED; Does something heavy, growing, or sharp.",
    items: [
      { id: "MOT_1", nombre: l === 'es' ? "QUÉDATE EN CASA" : "STAY AT HOME", efecto: l === 'es' ? "Mientras empuñas este objeto, recibes -1 de estrés de cualquier arma mundana de CAT igual o inferior a este objeto." : "While wielding this item, you take -1 stress from any mundane weapon of CAT equal or lower than this item." },
      { id: "MOT_2", nombre: l === 'es' ? "COME TU COMIDA" : "EAT YOUR MEAL", efecto: l === 'es' ? "Este objeto puede 'comer' cualquier cadáver para crear un campo de coral de radio CAT, otorga +1D a la siguiente tirada que aproveche este efecto." : "This item can 'eat' any corpse to create a field of coral to CAT radius, grant +1D to the next roll taking advantage of this effect." },
      { id: "MOT_3", nombre: l === 'es' ? "VETE A LA CAMA" : "GET TO BED", efecto: l === 'es' ? "Durante el descanso, puedes pasar tiempo vinculándote con un compañero XO, con consentimiento. Luego, crea un Azúcar de Madre bajo tu control." : "During rest, you may spend bonding time with a fellow XO, with consent. Then, create a Mother's Sugar under your control." }
    ]
  },
  {
    id: "CURSED_HUSK", titulo: l === 'es' ? "CÁSCARA" : "HUSK", color: "#ff4500",
    appearance: l === 'es' ? "Carnoso, tejido con huesos, lleno de ojos, incómodo..." : "Fleshy, bone-woven, eyeful, uncomfortable...",
    curse: l === 'es' ? "Devora carne sin cuidado; Imita voces que has escuchado antes; Te deja hueco; Hace algo inhumano, manipulador o aterrador." : "Devours flesh carelessly; Mimics voices you heard before; Makes you hollow; Does something unhuman, manipulative, or terrifying.",
    items: [
      { id: "HSK_1", nombre: l === 'es' ? "CAMUFLAJE" : "CAMOUFLAGE", efecto: l === 'es' ? "Mientras empuñas este objeto, puedes recibir 1d3 de estrés para volverte invisible durante la acción que involucre este objeto." : "While wielding this item, you may take 1d3 stress to turn invisible for the duration of an action that involves this item." },
      { id: "HSK_2", nombre: l === 'es' ? "OSTEOMANCIA" : "OSTEOMANCY", efecto: l === 'es' ? "Puedes recibir 1d3 de estrés para conocer una cantidad CAT de hechos sobre un humano del que conoces el nombre con este objeto." : "You may take 1d3 stress to learn CAT number of facts about a human you know the name of with this item." },
      { id: "HSK_3", nombre: l === 'es' ? "MIMETISMO" : "MIMICRY", efecto: l === 'es' ? "Las acciones realizadas para huir, esconderse o mantenerse oculto a simple vista o en multitudes con este objeto tienen una dificultad reducida." : "Actions done to flee, hide, or stay hidden in plain sights or in crowds with this item have a reduced difficulty." }
    ]
  },
  {
    id: "CURSED_GARDEN", titulo: l === 'es' ? "JARDÍN" : "GARDEN", color: "#32cd32",
    appearance: l === 'es' ? "Enorme, fibra vegetal, de madera, gentil..." : "Enormous, plant-fiber, wooden, gentle...",
    curse: l === 'es' ? "Restringe tu entorno con plantas; Domina la vida silvestre; Te hace distante; Hace algo sobreprotector, restringido o lento." : "Restrains your surroundings with plants; Command the wildlife; Makes you aloof; Does something overprotective, restrained, or slow.",
    items: [
      { id: "GAR_1", nombre: l === 'es' ? "HOJA FLOTANTE" : "FLOATING LEAF", efecto: l === 'es' ? "Puedes flotar en el aire mientras empuñas este objeto, sin embargo recibes +1 de estrés de las consecuencias mientras flotas." : "You may float in the air while wielding this item however you take +1 stress from consequences while you are floating." },
      { id: "GAR_2", nombre: l === 'es' ? "BRISA SUAVE" : "GENTLE BREEZE", efecto: l === 'es' ? "Mientras empuñas este objeto durante el descanso, puedes aumentar el valor del resultado de uno de tus dados o de los de tu aliado en +1." : "While wielding this item during rest, you may increase the value of one of your or one of your ally's dice result by +1." },
      { id: "GAR_3", nombre: l === 'es' ? "PIERNA ENRAIZADA" : "ROOTED LEG", efecto: l === 'es' ? "Las acciones realizadas para mantenerse en equilibrio, sostener o protegerse contra una fuerza de tamaño CAT con este objeto tienen una dificultad reducida." : "Actions done to stay balanced, hold, or protect against a CAT sized force with this item have a reduced difficulty." }
    ]
  },
  {
    id: "CURSED_HERON", titulo: l === 'es' ? "GARZA" : "HERON", color: "#00ff00",
    appearance: l === 'es' ? "Multiplicado o dual, hambriento, torcido, con plumas..." : "Multiplied or dual, starved, crooked, feathery...",
    curse: l === 'es' ? "Separa a otros de la escena; Siembra paranoia alrededor; Te hace cobarde; Hace algo cruel, manipulador o cobarde." : "Seperate others from the scene; Breed paranoia around; Makes you bastardly; Does something viscious, manipulative, or cowardly.",
    items: [
      { id: "HRN_1", nombre: l === 'es' ? "ALA COBARDE" : "COWARDLY WING", efecto: l === 'es' ? "Puedes recibir 1 de estrés no letal para volar con este objeto durante la acción. Gana +1D a todas las tiradas realizadas para huir de una escena." : "You may take 1 non lethal stress to fly with this item for the duration of your action. Gain +1D to all rolls done to flee from a scene." },
      { id: "HRN_2", nombre: l === 'es' ? "MULTIPLICIDAD" : "MULTIPLICITY", efecto: l === 'es' ? "Puedes hacer una segunda o más copias de esta arma a un costo de 1 KP por copia en lugar de 3 (La original aún cuesta 3)." : "You may make a second or more copy of this weapon at the cost of 1 KP per copy instead of 3 (Original still cost 3)." },
      { id: "HRN_3", nombre: l === 'es' ? "SONRISA ENVIDIOSA" : "ENVIOUS GRIN", efecto: l === 'es' ? "Ganas +1D para convencer a una persona de lastimar, distraer o cambiar de bando con este objeto. Esto no funciona durante escenas de conflicto." : "You gain +1D to convince a person to hurt, distract, or switch sides with this item. This doesn't work during conflict scenes." }
    ]
  },
  {
    id: "CURSED_PYRE", titulo: l === 'es' ? "PIRA" : "PYRE", color: "#ff8c00",
    appearance: l === 'es' ? "En llamas, explosivo, hinchado, dañado o arruinado..." : "Burning, explosive, bloated, damaged or wrecked...",
    curse: l === 'es' ? "Explota sus alrededores; Causa un Punto Crítico dentro del área; Te hace arder por dentro; Hace algo frustrante, hirviente o explosivo." : "Blow up its surrounding; Cause a Flashpoint within the area; Makes you burn inside; Does something frustrating, boiling, or explosive.",
    items: [
      { id: "PYR_1", nombre: l === 'es' ? "ANIQUILACIÓN" : "ANNIHILATION", efecto: l === 'es' ? "1/cacería, puedes explotarte al recibir una lesión para infligir cortes a todos los seres vivos en un radio CAT igual a tus lesiones." : "1/hunt, you can explode yourself by taking an injury to inflict slashes to all living beings in a CAT radius equal to your injuries." },
      { id: "PYR_2", nombre: l === 'es' ? "CORAZÓN QUEMADO" : "BURNED HEART", efecto: l === 'es' ? "Mientras empuñas este objeto, 1/escena cuando recibes estrés, puedes infligir 1 corte a cualquier talismán en la misma habitación." : "While wielding this item, 1/scene when you take stress, you may inflict 1 slash to any talisman in the same room." },
      { id: "PYR_3", nombre: l === 'es' ? "ALAMBRE HIRVIENTE" : "SEETHING WIRE", efecto: l === 'es' ? "Las acciones realizadas con este objeto infligen un corte más en cualquier talismán con presión de 3 o más, o si estás al Borde de la Muerte." : "Actions done with this item inflict one more slash on any talisman at pressure 3 or higher, or if you are on Brink of death." }
    ]
  }
];