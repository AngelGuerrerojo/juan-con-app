// src/utils/cainData.js

// ============================================================================
// 1. IMPORTACIÓN DE ASSETS (LOGOS DE BLASFEMIAS) Y TRADUCTOR
// ============================================================================
import { obtenerIdiomaActual } from './i18n.js';
import imgAngler from '../assets/imgAngler.png';
import imgBind from '../assets/imgBind.png';
import imgBlood from '../assets/imgBlood.png';
import imgBloom from '../assets/imgBloom.png';
import imgBonbon from '../assets/imgBonbon.png';
import imgCarnage from '../assets/imgCarnage.png';
import imgConquest from '../assets/imgConquest.png';
import imgCuisine from '../assets/imgCuisine.png';
import imgCycle from '../assets/imgCycle.png';
import imgData from '../assets/imgData.png';
import imgDeath from '../assets/imgDeath.png';
import imgEdit from '../assets/imgEdit.png';
import imgEgoism from '../assets/imgEgoism.png';
import imgEnigmata from '../assets/imgEnigmata.png';
import imgErudition from '../assets/imgErudition.png';
import imgExpiration from '../assets/imgExpiration.png';
import imgFamine from '../assets/imgFamine.png';
import imgFlux from '../assets/imgFlux.webp';
import imgGate from '../assets/imgGate.webp';
import imgGuilt from '../assets/imgGuilt.png';
import imgHusk from '../assets/imgHusk.png';
import imgHysteria from '../assets/imgHysteria.png';
import imgJaunt from '../assets/imgJaunt.png';
import imgLeech from '../assets/imgLeech.png';
import imgLens from '../assets/imgLens.png';
import imgMelt from '../assets/imgMelt.png';
import imgMother from '../assets/imgMother.png';
import imgPalace from '../assets/imgPalace.png';
import imgPandora from '../assets/imgPandora.png'; // Imagen de HEX
import imgPhysic from '../assets/imgPhysic.png';
import imgPugile from '../assets/imgPugile.png';
import imgRevulsion from '../assets/imgRevulsion.png';
import imgRoar from '../assets/imgRoar.png'; // Imagen de CHORUS
import imgRot from '../assets/imgRot.png';
import imgRotate from '../assets/imgRotate.png';
import imgSevered from '../assets/imgSevered.png';
import imgSmother from '../assets/imgSmother.webp';
import imgSomnia from '../assets/imgSomnia.png';
import imgSympathy from '../assets/imgSympathy.webp';
import imgTension from '../assets/imgTension.png';
import imgTongue from '../assets/imgTongue.png';
import imgTrack from '../assets/imgTrack.png';
import imgValence from '../assets/imgValence.png';
import imgVector from '../assets/imgVector.png';
import imgWar from '../assets/imgWar.png';
import imgWave from '../assets/imgWave.png';
import imgWire from '../assets/imgWire.png';
import imgWitness from '../assets/imgWitness.png';
import imgWhisper from '../assets/imgWhisper.png'; // Nombrada sin "img"
import imgArdence from '../assets/imgArdence.webp'; // <-- Verifica si la tienes

const l = obtenerIdiomaActual();

export const expansionKits = {

  // --- KITS BASE / POSESIONES ---

  "BIKER": {
    codigo: "KS3",
    titulo: l === 'es' ? "KIT DE MOTOCICLISTA" : "BIKER KIT",
    costo: 4,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Asignado con aprobación. Tienes un casco resistente (1 KP) y acceso a una motocicleta en misiones. La moto tiene un talismán de 6 para daño y puede llevar a dos personas cómodamente. Si se destruye, se te descuentan 2 scrip para un reemplazo." : "Allocated with approval. You have a sturdy helmet (1 KP) and access to a motorbike on missions. The bike has a 6 talisman for harm and can fit two people comfortably. If it's totaled, you are docked 2 scrip for a replacement."
  },

  "REPAIR": {
    codigo: "K41",
    titulo: l === 'es' ? "KIT DE REPARACIÓN" : "REPAIR KIT",
    costo: 4,
    tags: ["Conspicuous", "Focus"],
    descripcion: l === 'es' ? "Kit estandarizado equipado con todas las herramientas necesarias para trabajos de reparación en el campo. Gasta 1 KP para sacar uno de los siguientes: Llave ajustable, alicates, juego de destornilladores, 20 sujetadores (pernos, tuercas, tornillos o clavos), martillo, trinquete, llave de cruz (2 KP)." : "Standardized kit equipped with all the tools necessary for on-field repair jobs. Spend 1 KP to pull out one of the following: Adjustable wrench, plier, screwdriver set, 20 fasteners (bolts, nuts, screws, or nails), hammer, ratchet, wheel brace (2 KP)."
  },

  // --- RED MARKET KITS (LEBA) ---

  "NA_MUSES": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE MUSAS" : "MUSES' KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Equipado con una burbuja de cámara de eco para permanecer inaudible para los oficiales de CAIN. Gasta 1 KP para sacar uno de los siguientes: Instrumento musical eléctrico, instrumento musical acústico, afinador, altavoz, cables de conexión de audio, cabina de DJ (2 KP), burbuja de eco (2 KP)." : "Equipped with an echo chamber bubble to remain unheard from CAIN officials. Spend 1 KP to pull out one of the following: Electric music instrument, accoustic music instrument, tuner, speaker, audio connecting cables, DJ booth (2 KP), echo bubble (2 KP)."
  },

  "NA_TERRORIST": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT TERRORISTA" : "TERRORIST KIT",
    costo: 5,
    tags: ["Conspicuous", "Focus"],
    descripcion: l === 'es' ? "Alta artillería, explosivos, extremadamente peligroso para todos los humanos. Ten cuidado con esto. Gasta 1 KP para sacar uno de los siguientes: granada explosiva, molotov, C4, ametralladora M60 (2 KP), mini-gun (2 KP), caja de munición de camisa de metal completa (2 KP), Armamento de alto explosivo (RPG, Lanzagranadas, etc...) (2 KP)." : "High ordnance, explosives, extremely dangerous to all humans. Be careful with this. Spend 1 KP to pull out one of the following: explosive grenade, molotov, C4, M60 machine gun (2 KP), mini-gun (2 KP), full metal jacket ammunition box (2 KP), High explosive weaponry (RPG, Grenade Launcher, etc...) (2 KP)."
  },

  "NA_REPORTER": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE REPORTERO" : "REPORTER KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Para dejar que tu voz grite hacia el mundo. Tienes un mensaje. Haz que se sepa. Gasta 1 KP para sacar uno de los siguientes: Póster de propaganda, megáfono, altavoz, cambiador de voz, máscara facial, cámara profesional (2 KP), impresora de tinta, tinta, máquina de escribir." : "To let your voice shout outwards upon the world. You have a message. Let it be known. Spend 1 KP to pull out one of the following: Propaganda poster, megaphone, speaker, voice changer, facemask, professional camera (2 KP), ink printer, ink, typewritter."
  },

  "NA_TOXIN": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE TOXINAS" : "TOXIN KIT",
    costo: 5,
    tags: [],
    descripcion: l === 'es' ? "Favores y conexiones le permiten a uno reunir estos productos sin provocar a CASTLE. Gasta 1 KP para sacar uno de los siguientes: Alcohol a menos del 10%, Alcohol al 10% o más (2 KP), 1g de droga dura (Metanfetamina, LSD, etc...) (2 KP), un paquete de cigarrillos, Hierba." : "Favors and connections allow one to gather these produce without provoking CASTLE. Spend 1 KP to pull out one of the following: Alcohol at less than 10%, Alcohol at or higher than 10% (2 KP), 1g of hard drug (Meth, LSD, etc...) (2 KP), a pack of cigarettes, Weed."
  },

  "NA_GARDEN": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE JARDINERÍA" : "GARDEN KIT",
    costo: 5,
    tags: [],
    descripcion: l === 'es' ? "Herramientas y suministros para plantar tu propio jardín, semillas provistas por 0 KP cada una. Gasta 1 KP para sacar uno de los siguientes: Un producto fresco (fruta, verdura, etc...), pala, azadón, regadera, balde, cizallas, podadoras, botas de jardín, hoz de mano." : "Tools and supplies to plant your very own garden, seeds provided for 0 KP each. Spend 1 KP to pull out one of the following: A fresh produce (fruit, vegetable, etc...), shovel, hoe, watering can, bucket, shears, pruners, garden boots, handheld scycle."
  },

  "NA_CHEF": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE CHEF" : "CHEF KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Variedad de instrumentos para permitir que uno cocine en cualquier lugar que desee, impulsado por el amor. Gasta 1 KP para sacar uno de los siguientes: Sartenes, ollas, cuencos, tabla de picar, utensilios de madera, utensilios de acero, rodillo, hornillas, leña para fogata, peladores." : "Array of instruments to allow one to cook anywhere they so desire, fueled by love. Spend 1 KP to pull out one of the following: Pans, pots, bowls, chopping board, wooden utensils, steel utensils, rolling pin, cookers, firecamp wood, peelers."
  },

  // --- KITS DE TRABAJO CASTLE ---

  "CLERICAL_KIT": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT CLERICAL" : "CLERICAL KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Algunos artículos pueden necesitar Enfoque. Kit oficial de exorcistas que realizan deberes clericales o de investigación para personal senior de CAIN. Gasta 1 KP para sacar uno de los siguientes: Copia física de un almanaque de archivo SEER (2 KP), anteojos de buena calidad, unos buenos bolígrafos, carpeta gruesa, notas de historia del área local." : "Some items may need Focus. Official kit of exorcists performing clerical or research duties for senior CAIN staff. Spend 1 KP to pull out one of the following: Hard copy of a SEER archive almanac (2 KP), good quality eyeglasses, a few good pens, thick binder, local area history notes."
  },

  "CLEANER_KIT": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE LIMPIADOR" : "CLEANER KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Kit oficial de exorcistas que realizan deberes de limpieza en su tiempo libre, encargados de limpiar las secuelas de otras cacerías. Trabajo odioso. Gasta 1 KP para sacar uno de los siguientes: Overoles impermeables y antimanchas, gafas de protección, máscara de gas, guantes pesados, antitoxina (2 KP, 1 carga)." : "Official kit of exorcists performing cleaning duties in their off-time, tasked with cleaning up the aftermath of other hunts. Odious work. Spend 1 KP to pull out one of the following: Stain and waterproof overalls, goggles, gas mask, heavy gloves, antitoxin (2 KP, 1 charge)."
  },

  "DELINQUENT_KIT": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DELINCUENTE" : "DELINQUENT KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "No autorizado por el economato, en su mayoría del mercado negro. Gasta 1 KP para sacar uno de los siguientes: Navaja de bolsillo, encendedor, cuchillo de bota, paquete de cigarrillos variados, horquillas, pomada para el cabello." : "Unsanctioned by commissary, mostly black market. Spend 1 KP to pull out one of the following: Pocket knife, lighter, boot knife, pack of various cigarettes, hair pins, hair grease."
  },

  "DRIVER_KIT": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE CONDUCTOR" : "DRIVER KIT",
    costo: 6,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Asignado con aprobación. Tienes guantes de conducción de buena calidad (1KP) y acceso a un auto en misiones. El auto tiene un talismán de 10 para daño y puede llevar a cuatro personas cómodamente. Si se destruye, se te descuentan 2 scrip para un reemplazo." : "Allocated with approval. You have good quality driving gloves (1KP) and access to a car on missions. The car has a 10 talisman for harm and can fit four people comfortably. If it's totaled, you are docked 2 scrip for a replacement."
  },

  "FIELD": {
    codigo: "K5",
    titulo: l === 'es' ? "KIT DE CAMPO" : "FIELD KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Kit oficial de exorcistas que realizan trabajo de monitoreo de campo. Gasta 1 KP para sacar uno de los siguientes: Libreta impermeable, capa para todo clima, buenas botas, comida de supervivencia, tienda de campaña y saco de dormir (3 KP), mira óptica." : "Official kit of exorcists performing field monitoring work. Spend 1 KP to pull out one of the following: Waterproof notebook, all-weather cape, good boots, survival food, tent and sleeping bag (3 KP), optical scope."
  },

  "JUNK_KIT": {
    codigo: "N/A",
    titulo: l === 'es' ? "KIT DE CHATARRA" : "JUNK KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Hurgado en partes. Gasta 1 KP para sacar uno de los siguientes: Bandas de goma, kit de cableado, buen bolígrafo, chicle, destornillador, cinta, abrazaderas en C, palanca, caja de herramientas abollada." : "Scrounged in parts. Spend 1 KP to pull out one of the following: Rubber bands, wiring kit, good pen, chewing gum, screwdriver, tape, c-clamps, crowbar, dented toolbox."
  },

  "MONITOR": {
    codigo: "K51",
    titulo: l === 'es' ? "KIT DE MONITOR" : "MONITOR KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de exorcistas que trabajan como monitores en sus instalaciones de almacenamiento. Gasta 1 KP para sacar uno de los siguientes: Radio bidireccional, linterna de alta resistencia, bastón de choque, gorra, granada aturdidora (2 KP)." : "Official kit of exorcists working as monitors in its storage facilities. Spend 1 KP to pull out one of the following: Two way radio, heavy duty flashlight, shock baton, cap, flash bang grenade (2 KP)."
  },

  "MORGUE": {
    codigo: "K59",
    titulo: l === 'es' ? "KIT DE MORGUE" : "MORGUE KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Algunos artículos pueden necesitar Enfoque. Kit oficial de exorcistas que realizan trabajo forense en los cuerpos clasificados de humanos mundanos llevados a las instalaciones de CAIN. Algunos han sido afectados por fuerzas aterradoras y requieren borrados de memoria post-trabajo. Gasta 1 KP para sacar uno de los siguientes: Pinzas, visor de aumento compacto, escalpelo, recolector de muestras, máscara de respiración compacta, toallitas húmedas." : "Some items may need Focus. Official kit of exorcists performing forensic work on the classified bodies of mundane humans brought into CAIN facilities. Some have been affected by terrifying forces and require memory wipes post work. Spend 1 KP to pull out one of the following: Tweezers, compact magnifying scope, scalpel, sample collector, compact breathing mask, wet wipes."
  },

  "PORTER": {
    codigo: "K45",
    titulo: l === 'es' ? "KIT DE PORTEADOR" : "PORTER KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Kit oficial de exorcistas junior que trabajan como porteadores en sus cavernosas instalaciones internas. Gasta 1 KP para sacar uno de los siguientes: Mochila resistente, escalera plegable, pitones, piolet, 30 pies de cuerda de buena calidad para asegurar carga, linterna." : "Official kit of junior exorcists working as porters in its cavernous internal facilities. Spend 1 KP to pull out one of the following: Sturdy backpack, foldable ladder, pitons, ice pick, 30ft of good quality cord for securing cargo, flashlight."
  },

  "STUDY": {
    codigo: "K36",
    titulo: l === 'es' ? "KIT DE ESTUDIO" : "STUDY KIT",
    costo: 2,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de estudiantes de todas las edades que continúan su educación en las instalaciones escolares mientras trabajan. Gasta 1 KP para sacar uno de los siguientes: Diccionario electrónico, guía de traducción, mapa local, estuche de lápices, libreta, libro de texto sobre un tema relevante (2 KP)." : "Official kit of students of all ages continuing their education in school facilities while on-job. Spend 1 KP to pull out one of the following: Electronic dictionary, translation guide, local map, pencil case, notebook, textbook on a relevant subject (2 KP)."
  },

  "WARDEN": {
    codigo: "T12",
    titulo: l === 'es' ? "KIT DE ALCAIDE" : "WARDEN KIT",
    costo: 2,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de exorcistas junior que trabajan como vigilantes de puertas para instalaciones de TEMERITY extremadamente sensibles construidas para contener fuerzas más allá de la comprensión humana. Altamente investigados. Gasta 1 KP para sacar uno de los siguientes: Texto sagrado (2 KP), cuentas de oración, gran daga de emisión estándar, píldora suicida, aceite perfumado, incensario antiguo." : "Official kit of junior exorcists working as door watchmen for extremely sensitive TEMERITY facilities built to contain forces beyond human comprehension. Highly vetted. Spend 1 KP to pull out one of the following: Holy text (2 KP), prayer beads, standard issue great dagger, suicide pill, scented oil, antique censer."
  }
};

// --- QUEENBEE STORE ---
export const queenbeeKits = {
  "QB_01_SHOES": {
    codigo: "QB-01",
    titulo: l === 'es' ? "ZAPATOS ELEGANTES" : "FANCY SHOES",
    costo: 2,
    tags: ["Queenbee"],
    descripcion: l === 'es' ? "Calzado formal y elegante para ocasiones de alto nivel o fuera de servicio." : "Formal and elegant footwear for high-level occasions or off-duty."
  },
  "QB_02_MAKEUP": {
    codigo: "QB-02",
    titulo: l === 'es' ? "OPCIONES DE MAQUILLAJE" : "MAKE UP OPTIONS",
    costo: 1,
    tags: ["Queenbee"],
    descripcion: l === 'es' ? "Un kit de maquillaje de alta calidad que puede aplicarse antes de cada misión." : "A high-quality makeup kit that can be applied before every mission."
  },
  "QB_03_UNDERGARMENTS": {
    codigo: "QB-03",
    titulo: l === 'es' ? "ROPA INTERIOR ELEGANTE" : "FANCY UNDERGARMENTS",
    costo: 1,
    tags: ["Queenbee"],
    descripcion: l === 'es' ? "Lencería, ligueros o ropa interior de diseñador para usar fuera de servicio." : "Designer lingerie, garters, or undergarments for off-duty wear."
  },
  "QB_04_HANDBAG": {
    codigo: "QB-04",
    titulo: l === 'es' ? "BOLSO DE MANO" : "HANDBAG",
    costo: 2,
    tags: ["Queenbee"],
    descripcion: l === 'es' ? "Una bolsa de diseñador de alta gama para llevar objetos pequeños. Se puede usar cuando estás sin armadura." : "A high-end designer bag to carry small items. Can be used when unarmored."
  }
};


// --- BLASFEMIAS ---
export const blasfemiasData = {

  "TENSION": {
    logo: imgTension,
    descripcionBase: l === 'es' ? "Proyecta un campo psíquico puntual de increíble densidad y durabilidad. A menudo toma la forma de una superficie metálica brillante." : "Project a spot psychic field of incredible density and durability. This often takes the form of a metallic shimmering surface.",
    pasiva: l === 'es' ? "ALMA DE HIERRO: Cuando llenas tu talismán de ejecución, tira 1d6. Con 4+, pasas a 1 de estrés por debajo del máximo en su lugar, ignoras el exceso y pierdes esta pasiva hasta descansar." : "IRON SOUL: When you fill your execution talisman, roll 1d6. On 4+, go to 1 stress under maximum instead, ignore excess, and lose this passive until rest.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SEVERANCE (Instantáneo, Corto): Proyecta un campo de tensión sobre cualquier borde para cortar objetos/oponentes limpiamente. Tira PSYCHE. +1D si proteges a alguien." : "SEVERANCE (Instant, Short): Project a tension field over any edge to cut objects/opponents cleanly. Roll PSYCHE. +1D if protecting someone.",
      l === 'es' ? "MALLEATE (Hasta descansar, Transmutar, Adyacente): Haz un área de materia no viva (tamaño CAT) increíblemente maleable. Elige Goma, Barro o Líquido. Otorga +1D a un aliado que lo aproveche." : "MALLEATE (Until rest, Transmute, Adjacent): Make an area of nonliving matter (size CAT) incredibly pliable. Choose Rubber, Mud, or Liquid. Grants +1D to ally taking advantage.",
      l === 'es' ? "AEGIS (Instantáneo, Corto): Intervén cuando un aliado recibe daño externo. Responde preguntas del Admin para tirar d6s y reducir el estrés entrante (2+ reduce 1, 6 reduce 2)." : "AEGIS (Instant, Short): Intervene when an ally takes external harm. Answer Admin questions to roll d6s and reduce incoming stress (2+ reduces 1, 6 reduces 2).",
      l === 'es' ? "STASIS (1 escena, Maldición, Corto): Enciérrate a ti o a un grupo CAT en una jaula de tensión paralizante. Inmune a todo daño/efecto externo, pero no puedes moverte/actuar." : "STASIS (1 scene, Curse, Short): Lock yourself or a CAT group in a paralyzing tension cage. Immune to all outside harm/effects, but cannot move/act.",
      l === 'es' ? "FORTRESS (Hasta descansar, Invocar, Corto): Crea un gran plano plano de fuerza brillante (hasta tamaño CAT). Duro como un objeto sólido. Tiene un talismán de durabilidad de 2+CAT." : "FORTRESS (Until rest, Summon, Short): Create a large flat plane of shimmering force (up to CAT size). Hard as solid object. Has a 2+CAT durability talisman."
    ]
  },

  "ARDENCE": {
    logo: imgArdence,
    descripcionBase: l === 'es' ? "Manipula la energía potencial para crear destellos de calor o frío extremos. La más potente y peligrosa de las blasfemias." : "Manipulate potential energy to create flashes of extreme heat or cold. The most potent and dangerous of blasphemies.",
    pasiva: l === 'es' ? "HORNO INTERNO: Recibe un gancho de Poder Inestable para aumentar el CAT de un poder de Ardence hasta +2. Si el gancho se llena, sufres una lesión (o explotas aniquilándote)." : "INNER FURNACE: Take an Unstable Power hook to increase the CAT of an Ardence power by up to +2. If hook fills, you gain an injury (or explode annihilating yourself).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "HELL (Hasta Descansar, Transmutar, Adyacente): Vierte energía en el suelo (área CAT+2). Elige Cocer a fuego lento, Escalfar o Hervir (mortal, inflige 2 de estrés). Puede agrietar vidrio/hervir agua." : "HELL (Until Rest, Transmute, Adjacent): Dump energy into the ground (CAT+2 area). Choose Simmer, Poach, or Boil (deadly, deals 2 stress). May crack glass/boil water.",
      l === 'es' ? "SABRE (Instantáneo, Rango CAT): Libera un rayo de energía altamente denso que perfora paredes. Tira PSYCHE. Muy ruidoso. (Opcional: Levanta el limitador para infligir +1 corte pero recibe 2 de estrés irreductible)." : "SABRE (Instant, CAT range): Release a highly dense beam of energy that pierces walls. Roll PSYCHE. Very loud. (Optional: Lift limiter to deal +1 slash but take 2 irreducible stress).",
      l === 'es' ? "FURY (Instantáneo, Largo): Ráfaga de energía destructiva. Responde preguntas del Admin para +1D. Si aceptas daño indiscriminado, el área es SIEMPRE del máximo CAT." : "FURY (Instant, Long): Blast of destructive energy. Answer Admin questions for +1D. If you accept indiscriminate harm, area is ALWAYS max CAT.",
      l === 'es' ? "VOID (Instantáneo, Corto): Crea un vacío repentino causando un trueno. Succiona objetos/humanos según su fuerza (Débil, Medio, Fuerte) hasta tamaño CAT. Ensordecedor." : "VOID (Instant, Short): Create a flash vacuum causing a thunderclap. Sucks in objects/humans based on strength (Weak, Medium, Strong) up to CAT size. Deafening.",
      l === 'es' ? "STORM (Toda la cacería, Transmutar, Extremo): Gasta explosiones de Psique para alterar el microclima (área CAT+2, máximo CAT 7). Elige Despejado, Lluvia, Frío, Niebla o Vendaval." : "STORM (Entire Hunt, Transmute, Extreme): Spend Psyche bursts to alter microclimate (CAT+2 area, max CAT 7). Choose Clear, Rain, Cold, Fog, or Gale."
    ]
  },

  "FLUX": {
    logo: imgFlux,
    descripcionBase: l === 'es' ? "Manipula la dirección y el flujo del tiempo mismo. Este poder es relativamente nuevo y apenas comprendido." : "Manipulate the direction and flow of time itself. This power is relatively new and barely understood.",
    pasiva: l === 'es' ? "ROBAR TIEMPO: Por un descanso por cacería, cualquiera en tu grupo puede volver a tirar todos sus dados de descanso, tomando el segundo resultado como definitivo (Causa déjà vu)." : "STEAL TIME: For one rest per hunt, anyone in your group may re-roll all their resting dice, taking the second result as final (Causes déjà vu).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "RELEVANT (Instantáneo, Adyacente): Invierte el paso por el tiempo de un objeto (tamaño CAT) durante la última hora. Revierte el daño o lo mueve físicamente." : "RELEVANT (Instant, Adjacent): Reverse an object's (CAT size) passage through time for the last hour. Reverts damage or physically moves it.",
      l === 'es' ? "STOP (Instantáneo, Transmutar, Personal): Gasta hasta 3 explosiones para detener el tiempo local (área CAT). Tira 1d6 segundos por explosión gastada. Puedes actuar pero no usar poderes psíquicos." : "STOP (Instant, Transmute, Self): Spend up to 3 bursts to stop local time (CAT area). Roll 1d6 seconds per burst spent. You can act but cannot use psychic powers.",
      l === 'es' ? "SCHISM (1 Escena, Transmutar, Adyacente): Crea una burbuja (área CAT) abriendo una ventana 1 día en el pasado/futuro. Objetos sacados del pasado desaparecen; los cambios no afectan el presente." : "SCHISM (1 Scene, Transmute, Adjacent): Create a bubble (CAT area) opening a window 1 day in past/future. Past objects taken out disappear; changes don't affect present.",
      l === 'es' ? "QUICKENING (Instantáneo, Adyacente): Acelera la curación. Cura 1d3 de estrés (+1 si estás herido), o estabiliza a un grupo de humanos de tamaño CAT moribundo." : "QUICKENING (Instant, Adjacent): Accelerate healing. Heal 1d3 stress (+1 if injured), or stabilize a dying CAT group of humans.",
      l === 'es' ? "STUTTER (Instantáneo, Rango CAT): Invierte brevemente el tiempo para volver a tirar una tirada de acción fallida que acabas de ver. Toma el segundo resultado. Gana un gancho de Inestabilidad Temporal." : "STUTTER (Instant, CAT range): Briefly reverse time to re-roll a failed action roll you just saw. Taking the second result. Gain Temporal Instability hook."
    ]
  },

  "VECTOR": {
    logo: imgVector, 
    descripcionBase: l === 'es' ? "Imbuye objetos o seres vivos con estallidos de velocidad repentinos y agudos. Tiene la tasa de mortalidad más alta de usuarios no entrenados." : "Imbue objects or living beings with sudden and sharp bursts of velocity. Has the highest fatality rate of untrained users.",
    pasiva: l === 'es' ? "FRENO: Elimina automáticamente la velocidad de todos los proyectiles que te golpearían, recibiendo estrés de ellos." : "BRAKE: Automatically remove velocity from all projectiles that would hit you, taking stress from them.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CURRENT (Hasta descansar, Transmutar, Rango CAT+2): Crea una fuerza Vector persistente empujando en una dirección. Los aliados que se mueven con ella ganan +1D; los enemigos luchan." : "CURRENT (Until rest, Transmute, CAT+2 range): Creates a persistent Vector force pushing in one direction. Allies moving with it gain +1D; enemies struggle.",
      l === 'es' ? "BULLET (Instantáneo, Rango CAT+1): Crea balas de aire presurizado que golpean con fuerza extrema. Gana +1D desde una posición elevada o para desarmar/incapacitar." : "BULLET (Instant, CAT+1 range): Creates pressurized air bullets that hit with extreme force. Gain +1D from elevated position or to disarm/disable.",
      l === 'es' ? "FLING (Instantáneo, Adyacente): Envíate a ti mismo o a un objetivo volando (tamaño + rango debe ser CAT+2 o menos). O elimina toda la velocidad de un objetivo para detenerlo por completo." : "FLING (Instant, Adjacent): Send yourself or target flying (size + range must be CAT+2 or less). Or remove all velocity from a target to bring it to a complete stop.",
      l === 'es' ? "LIFT (1 escena, Encantar, Personal): Invierte el efecto de la gravedad sobre ti y un grupo de tamaño CAT. Corre por superficies verticales, cae lento y planea un rango CAT." : "LIFT (1 scene, Charm, Self): Reverse gravity's effect on yourself and CAT sized group. Run on vertical surfaces, slow fall, and glide CAT range.",
      l === 'es' ? "FINESSE (Instantáneo, Rango CAT): Manipula finamente hilos de fuerza para habilidades motoras finas (abrir puertas, escribir) a un rango CAT." : "FINESSE (Instant, CAT range): Finely manipulate threads of force for fine motor skills (opening doors, typing) at CAT range."
    ]
  },

  "GATE": {
    logo: imgGate,
    descripcionBase: l === 'es' ? "Manipula el espacio como un escultor trabaja con arcilla. EL ABUSO PUEDE LLEVAR A PÉRDIDA EXTREMA DE PERSONAL." : "Manipulate space as a sculptor works with clay. ABUSE CAN LEAD TO EXTREME PERSONNEL LOSS.",
    pasiva: l === 'es' ? "BOLSILLO: Encaja un desgarro comprimido en el espacio dentro de la ropa que usas. Gana +1 KP. Guarda/recupera hasta 3 KP de objetos en un espacio seguro extradimensional." : "POCKET: Fit a compressed tear in space into clothing you wear. Gain +1 KP. Stow/retrieve up to 3 KP of items in an extra dimensional safe space.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "BLOOM (1 escena, Invocar, Corto): Crea CAT+1 duplicados controlables de tus extremidades/manos emergiendo de desgarros en el espacio. Tienes sensación y control." : "BLOOM (1 scene, Summon, Short): Create CAT+1 controllable duplicates of your limbs/hands emerging from tears in space. You have sensation and control.",
      l === 'es' ? "MAZE (Toda la cacería, Transmutar, Adyacente): Reorganiza estructuras construidas por humanos (puertas, gravedad, tamaños de habitaciones) en un área CAT. El Admin puede ganar una copia de este poder." : "MAZE (Entire Hunt, Transmute, Adjacent): Rearrange human-built structures (doors, gravity, room sizes) in CAT area. Admin may gain a copy of this power.",
      l === 'es' ? "TEAR (Hasta Descansar, Invocar, Rango CAT): Crea un portal conectando dos puntos que puedas ver. Objetos de hasta la mitad del tamaño CAT pueden pasar, preservando el impulso." : "TEAR (Until Rest, Summon, CAT range): Create a portal connecting two points you can see. Objects up to 1/2 CAT size can move through, preserving momentum.",
      l === 'es' ? "PINCH (Instantáneo, Rango Especial): Mueve un objeto o ser que puedas ver justo a tu lado. El tamaño + distancia debe ser CAT+2 o menos." : "PINCH (Instant, Special range): Move an object or being you can see right next to you. Size + distance must be CAT+2 or less.",
      l === 'es' ? "TRANSMISSION (Instantáneo, Rango CAT+2): Muévete instantáneamente a un área en rango. El Admin hace preguntas para determinar si llegas a salvo, fuera de objetivo o recibes estrés." : "TRANSMISSION (Instant, CAT+2 range): Instantly move to an area in range. Admin asks questions to determine if you arrive safely, off-target, or take stress."
    ]
  },

  "SMOTHER": {
    logo: imgSmother,
    descripcionBase: l === 'es' ? "Suprime las propiedades innatas del universo. Miéntale a Dios. Los usuarios son buenos candidatos para trasplantes de órganos." : "Suppress the innate properties of the universe. Lie to God. Users are good candidates for organ transplantation.",
    pasiva: l === 'es' ? "ABSENTIA: Mejora el CAT de cualquier poder Smother en +2 (Máx 7). Cuando lo hagas, gana el gancho de Absentia (Faltan partes del cuerpo si se llena)." : "ABSENTIA: Improve the CAT of any Smother power by +2 (Max 7). When you do, gain the Absentia Hook (Missing body parts if filled).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "ABSTRACT (1 escena, Transmutar, Corto): Elimina propiedades reconocibles de CAT+1 herramientas/objetos. No se pueden usar para el propósito previsto (Las pistolas no disparan, las puertas no se abren)." : "ABSTRACT (1 scene, Transmute, Short): Remove recognizable properties of CAT+1 tools/objects. They can't be used for intended purpose (Guns don't shoot, doors don't open).",
      l === 'es' ? "SMOOTH (1 escena, Transmutar, Corto): Elimina casi toda la fricción de un grupo o área CAT. Se vuelve increíblemente resbaladizo." : "SMOOTH (1 scene, Transmute, Short): Remove almost all friction from a CAT group or area. It becomes incredibly slippery.",
      l === 'es' ? "HOLLOW (Hasta Descansar, Encantar, Adyacente): Elimina el peso de un solo objeto/humano/exorcista (tamaño máximo CAT), dándoles un peso total de 1 lb." : "HOLLOW (Until Rest, Charm, Adjacent): Remove weight from a single object/human/exorcist (max CAT size), giving them a total weight of 1 lb.",
      l === 'es' ? "DARK AGE (Hasta Descansar, Encantar, Corto): Deshabilita avances humanos simples (Electricidad, Internet, Motores, Presión de agua, etc.) en un área CAT a tu alrededor." : "DARK AGE (Until Rest, Charm, Short): Disable simple human advancements (Electricity, Internet, Engines, Water pressure, etc.) in a CAT area around you.",
      l === 'es' ? "BLIND (1 escena, Transmutar, Adyacente): Un objetivo o ubicación deja de producir sonido, reflejar luz, o ambos." : "BLIND (1 scene, Transmute, Adjacent): A target or location ceases producing sound, reflecting light, or both."
    ]
  },

  "WHISPER": {
    logo: imgWhisper,
    descripcionBase: l === 'es' ? "Tu sombra es animada y hambrienta. Conoce el futuro. La creencia común sostiene que la sombra vista es un componente de tu propia muerte futura." : "Your shadow is animate and hungry. It knows the future. Common belief holds the shadow seen is a component of your own future death.",
    pasiva: l === 'es' ? "SOMBRA: Albergas un ser separado (tu sombra) que te sigue. Puede moverse corta distancia, atravesar paredes, y puedes hablarle telepáticamente (cuesta 1 estrés)." : "SHADOW: You harbor a separate being (your shadow) that follows you. It can move short distance, pass through walls, and you can talk telepathically to it (costs 1 stress).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SHIVER (1 escena, Encantar, Personal): Envía un pulso psíquico a un rango CAT. Siente una fuerte sensación de frío/incomodidad cuando tu objetivo está cerca para rastrearlo fácilmente." : "SHIVER (1 scene, Charm, Self): Send a psychic pulse to CAT range. Feel a strong sense of cold/discomfort when your target is near to easily track them.",
      l === 'es' ? "DISSECT (Instantáneo, Rango CAT): Haz preguntas a tu sombra sobre un objetivo (¿Miente? ¿Emoción principal? ¿De dónde vino?). La sombra responde en máx 3 palabras." : "DISSECT (Instant, CAT range): Ask your shadow questions about a target (Is lying? Main emotion? Where did they come from?). Shadow answers in max 3 words.",
      l === 'es' ? "OMEN (Instantáneo, Personal): Pregunta a tu sombra qué pasará si tomas un curso de acción simple. Haz una tirada previa del dado de riesgo antes de actuar y decide si comprometerte o retroceder." : "OMEN (Instant, Self): Ask shadow what will happen if you take a simple course of action. Pre-roll the risk die before acting and decide to commit or back out.",
      l === 'es' ? "PRECOGNITION (Instantáneo, Personal): Visión retrospectiva del pasado para hacer preparativos para el momento actual. Marca KP si usas equipo. Recibe estrés si es complicado." : "PRECOGNITION (Instant, Self): Flash back to the past to make preparations for the current moment. Mark KP if using gear. Take stress if complicated.",
      l === 'es' ? "OMNIPRESENCE (Instantáneo, Rango CAT+2): Entra en una escena en la que está un aliado, habiéndola predicho ya. Tira PSYCHE para elegir beneficios (escondido, ileso, tener herramienta útil)." : "OMNIPRESENCE (Instant, CAT+2 range): Walk in on a scene an ally is in, having already predicted it. Roll PSYCHE to choose benefits (hidden, unhurt, have useful tool)."
    ]
  },

  "EDIT": {
    logo: imgEdit, 
    descripcionBase: l === 'es' ? "La forma en que son las cosas no es como debían ser. Filtra los hilos de posibilidades e invítalos a fusionarse con el mundo real." : "The way things are is not the way they had to be. Filter the threads of possibilities and invite them to meld with the real world.",
    pasiva: l === 'es' ? "MÍMICO: Altera cosas menores sobre tu apariencia cuando descansas (altura, rasgos faciales, edad). Aún te pareces vagamente a ti mismo." : "MIMIC: Alter minor things about your appearance when resting (height, facial features, age). You still look faintly similar to yourself.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "UNIFORM (Hasta Descansar, Encantar, Personal): Oficialmente te conviertes en parte de cualquier profesión/grupo (5+ miembros). Altera la realidad para darte uniforme, ID y reconocimiento vago." : "UNIFORM (Until Rest, Charm, Self): Officially become part of any profession/group (5+ members). Alters reality to give you uniform, ID, and vague recognition.",
      l === 'es' ? "ABSURD (1 escena, Maldición, Corto): Intercambia un grupo CAT de humanos/exorcistas con una versión diferente de una línea temporal alternativa (cambia ropa/apariencia)." : "ABSURD (1 scene, Curse, Short): Swap a CAT group of humans/exorcists with a different version from an alternate timeline (changes clothes/appearance).",
      l === 'es' ? "UTILITY (Hasta Descansar, Corto): Hace que aparezca cualquier objeto/herramienta genérica mundana. El Admin elige los defectos (usado, pertenece a alguien, imitación, faltan partes)." : "UTILITY (Until Rest, Short): Cause any mundane generic object/tool to appear. Admin chooses flaws (used, belongs to someone, knockoff, missing parts).",
      l === 'es' ? "FILTER (1 escena, Transmutar, Adyacente): En el área de una habitación pequeña, haz que la materia sea transparente/opaca, cambia la iluminación, fija objetos en el espacio o diseca/reensambla objetos de forma segura." : "FILTER (1 scene, Transmute, Adjacent): In a small room area, make matter transparent/opaque, change lighting, pin objects in space, or safely dissect/reassemble objects.",
      l === 'es' ? "COPY (1 escena, Invocar, Adyacente): Crea un doppelgänger exacto de un objetivo. Sigue instrucciones simples de 1-2 oraciones. Se disuelve si es tocado por otros o dañado." : "COPY (1 scene, Summon, Adjacent): Create an exact doppelgänger of a target. It follows simple 1-2 sentence instructions. Dissolves if touched by others or harmed."
    ]
  },

  "BIND": {
    logo: imgBind,
    descripcionBase: l === 'es' ? "Con la voluntad de un portador, incluso los Pecados pueden ser controlados, atados a talismanes especialmente preparados en forma espiritual." : "With the will of a wielder, even Sins can be controlled, bound to specially prepared talismans in spirit form.",
    pasiva: l === 'es' ? "ATADURA DE PECADO: Tienes la esencia obediente de un pecado menor atado a ti bajo tu control. Forma animal, invisible a humanos, capacidades generales CAT 0." : "SIN BINDING: You have the obedient essence of a minor sin bound to you under your control. Animalistic form, invisible to humans, general capabilities CAT 0.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "FORBIDDEN SPIRIT (Instantáneo, Personal): Empodera tu pecado para una acción. Se transforma, se vuelve tamaño CAT+1, y puede levantar/golpear/lanzar objetos. Reduce tu costo de estrés en 1." : "FORBIDDEN SPIRIT (Instant, Self): Empower your sin for one action. It transforms, becomes CAT+1 size, and can lift/strike/throw objects. Reduces your stress cost by 1.",
      l === 'es' ? "SURRENDER (Hasta Descansar, Encantar, Personal): Fusiónate parcialmente con la esencia de tu pecado. Manifiesta una marca de pecado temporal y tira por su habilidad. Puede volverse permanente con desbordamiento." : "SURRENDER (Until Rest, Charm, Self): Partially fuse with your sin's essence. Manifest a temporary sin mark and roll for its ability. May become permanent on overflow.",
      l === 'es' ? "HORDE SPIRIT (1 escena, Personal): Transforma tu pecado en un vehículo o criatura montable de hasta tamaño CAT. Puede ir a velocidad CAT, llevar pasajeros y planear." : "HORDE SPIRIT (1 scene, Self): Transform your sin into a vehicle or rideable creature up to CAT size. It can go CAT speed, hold passengers, and glide.",
      l === 'es' ? "HUNTER SPIRIT (1 escena, Personal): El pecado puede separarse hasta un rango extremo, volar, ver en la oscuridad/térmico. Puedes disociar tu cuerpo para usar sus sentidos." : "HUNTER SPIRIT (1 scene, Self): Sin can separate up to extreme range, fly, see in the dark/thermal. You can dissociate your body to use its senses.",
      l === 'es' ? "PENUMBRA (Hasta Descansar, Invocar, Adyacente): Crea una prisión circular (tamaño CAT+1). Elige un manto (Blanco: previene Pecados, Negro: previene humanos). Tiene durabilidad 4+CAT." : "PENUMBRA (Until Rest, Summon, Adjacent): Create a circular prison (CAT+1 size). Choose a mantle (White: prevents Sins, Black: prevents humans). Has 4+CAT durability."
    ]
  },

  "PALACE": {
    logo: imgPalace,
    descripcionBase: l === 'es' ? "El contenido de tu mente es tan sólido para ti como la realidad misma." : "The contents of your mind are as solid to you as plain reality.",
    pasiva: l === 'es' ? "SANTUARIO: Tú y los aliados con los que descansas pueden entrar a tu palacio psíquico. Mejora las tiradas de descanso en +1. Tú controlas su apariencia." : "SANCTUM: You and allies you rest with can enter your psychic palace. Improves resting rolls by +1. You control its appearance.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CELLAR (Instantáneo, Encantar, Rango Infinito): Simula situaciones en tu palacio antes de actuar en la realidad. Configura aliados CAT. Tira para preparar; el fallo cuesta estrés para volver a tirar." : "CELLAR (Instant, Charm, Infinite Range): Simulate situations in your palace before acting in reality. Set up CAT allies. Roll to prep; failure costs stress to reroll.",
      l === 'es' ? "LIBRARY (Instantáneo, Personal): Accede a una biblioteca de información. Gana +1D en tiradas de investigación. El Admin tira para ver si la info es rara/prohibida; recibe estrés si es perturbadora." : "LIBRARY (Instant, Self): Access a library of information. Gain +1D on investigation rolls. Admin rolls to see if info is rare/forbidden; take stress if disturbing.",
      l === 'es' ? "FOYER (1 escena, Invocar): El palacio tiene un tulpa (sirviente) leal. Ayuda en investigación (+1D), o manifiéstalos brevemente en la realidad (capacidades CAT 0)." : "FOYER (1 scene, Summon): Palace has a loyal tulpa (servant). Aid in research (+1D), or briefly manifest them in reality (CAT 0 capabilities).",
      l === 'es' ? "BAR (Instantáneo, Personal): Abre cualquier puerta cerrada a tu bar físico real. Descansa en el bar para borrar estrés, destildar ganchos o eliminar lesiones gastando cargas." : "BAR (Instant, Self): Open any closed door to your actual physical bar. Rest in the bar to erase stress, untick hooks, or remove injuries by spending charges.",
      l === 'es' ? "PARLOR (1 escena, Área de investigación): Trae la sombra psíquica o la conciencia de objetivos CAT a tu palacio. Puede traer dobles para interactuar con ellos." : "PARLOR (1 scene, Investigation area): Bring the psychic shadow or consciousness of CAT targets into your palace. Can bring doubles to interact with."
    ]
  },

  "JAUNT": {
    logo: imgJaunt,
    descripcionBase: l === 'es' ? "Corta el cuerpo y el alma con un cuchillo de trinchar. Los usuarios de Jaunt son los más propensos a 'vaciarse' durante el sueño y dejar un caparazón vacío." : "Slice the body and soul with a carving knife. Jaunt users are the most likely to 'hollow' during sleep and leave an empty shell.",
    pasiva: l === 'es' ? "CABLE FANTASMA: Une tu mente telepáticamente con CAT personas dispuestas que toques. Habla telepáticamente a larga distancia, siente estados emocionales." : "GHOSTWIRE: Join your mind telepathically with CAT willing people you touch. Talk telepathically at long distance, sense emotional states.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "POSSESSION (1 Escena, Maldición, Corto): Desplaza la percepción hacia afuera para poseer un humano/animal/cadáver. El cuerpo real está indefenso. Te echan si el objetivo recibe daño." : "POSSESSION (1 Scene, Curse, Short): Shunt perception out to possess a human/animal/corpse. Real body is defenseless. Kicked out if target takes harm.",
      l === 'es' ? "GEIST (1 escena, Personal): Conviértete en energía psíquica pura. Vuela a velocidad CAT, invisible, atraviesa paredes. No puede interactuar con el mundo físico. Destruido por fuerza sobrenatural = 1 estrés." : "GEIST (1 scene, Self): Become pure psychic energy. Fly at CAT speed, invisible, pass through walls. Cannot interact with physical world. Destroyed by supernatural force = 1 stress.",
      l === 'es' ? "THREADS (Hasta Descansar, Encantar, Personal): Cierra los ojos para ver rastros de gracia/almas. Ve a los seres vivos a través de las paredes (rango CAT). Ciego a materia inerte." : "THREADS (Until Rest, Charm, Self): Close eyes to see traces of grace/souls. See living beings through walls (CAT range). Blind to non-living matter.",
      l === 'es' ? "PASSENGER (1 Escena, Maldiciones, Extremo): Atrae la presencia psíquica de objetivos CAT dispuestos a tu cuerpo. Comparten tus sentidos/control. Sufres daño por sus acciones." : "PASSENGER (1 Scene, Curses, Extreme): Pull psychic presence of CAT willing targets into your body. They share your senses/control. You suffer harm from their actions.",
      l === 'es' ? "DESECRATE (Instantáneo, Adyacente): Fuerza una apariencia de vida en cadáveres CAT tocando sus ojos. Hazles 3 preguntas basadas en su conocimiento antes de morir." : "DESECRATE (Instant, Adjacent): Force a semblance of life into CAT corpses touching their eyes. Ask them 3 questions based on their knowledge before they died."
    ]
  },

  "SYMPATHY": {
    logo: imgSympathy,
    descripcionBase: l === 'es' ? "Los humanos dejan impresiones en todo lo que tocan. Puedes hacer más que tocar." : "Humans leave impressions on everything they touch. You can do more than touch.",
    pasiva: l === 'es' ? "RESONANCIA: Tira en la tabla de resonancia al inicio de una misión. Al usar un objeto con el que tienes resonancia, ganas un bono de +1D." : "RESONANCE: Roll on the resonance table at the start of a mission. When using an item you are resonant with, you gain +1D bonus.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "BOND (1 Escena, Encantar): Vínculate estrechamente con un objeto. Se vuelve indestructible, regresa a tu mano, y puede descargarse para un golpe sobrenatural nivel CAT." : "BOND (1 Scene, Charm): Bond tightly with an item. It becomes indestructible, recalls to your hand, and can be discharged for a supernatural CAT-level strike.",
      l === 'es' ? "PSYCHOMETRY (Instantáneo, Adyacente): Toca objetos para ver sus recuerdos de forma remota hace un número de días igual a CAT. Tira PSYCHE para hacer preguntas." : "PSYCHOMETRY (Instant, Adjacent): Touch objects to remotely view their memories back a number of days equal to CAT. Roll PSYCHE to ask questions.",
      l === 'es' ? "AMPLIFY (1 Escena, Invocar, Adyacente): Expande las propiedades mundanas de un objeto que no sea arma a niveles CAT extremos (ej. velocidad de un auto, brillo de una luz)." : "AMPLIFY (1 Scene, Summon, Adjacent): Expand the mundane properties of a non-weapon object to extreme CAT levels (e.g. a car's speed, a light's brightness).",
      l === 'es' ? "DIPLOMACY (Instantáneo, Corto): Haz peticiones simples a objetos como si fueran personas (ej. pide a una puerta que se abra, a un auto que arranque). Objetos responden preguntas de sí/no." : "DIPLOMACY (Instant, Short): Make simple requests of objects as if they were people (e.g., ask a door to open, a car to start). Objects can answer yes/no questions.",
      l === 'es' ? "ALLIANCE (1 Escena, Invocar, Corto): Un objeto en rango puede actuar para ayudar a un aliado. La fortuna se dobla alrededor del objeto para ayudar." : "ALLIANCE (1 Scene, Summon, Short): An object in range can take action to set up an ally. Fortune bends around the object to help."
    ]
  },  

  "TONGUE": {
    logo: imgTongue,
    descripcionBase: l === 'es' ? "Tu palabra es ley. Manifestar blasfemias de la Lengua requiere condicionamiento especial de terapia del habla." : "Your word is law. Manifesting Tongue blasphemies requires special speech therapy conditioning.",
    pasiva: l === 'es' ? "LA PALABRA: Tus poderes no tienen efecto si no puedes hablar o si se suprime el sonido. Usar el mismo poder más de una vez antes de descansar tiene efectos crecientes (2ª vez: +1 CAT, 1 estrés; 3ª vez: +2 CAT, ensordece cerca; 4ª vez: Se resuelve a CAT 7 automáticamente, luego sufres muerte instantánea)." : "THE WORD: Your powers have no effect if you can't speak or if sound is suppressed. Using the same power more than once before resting has ramping effects (2nd time: +1 CAT, 1 stress; 3rd time: +2 CAT, deafens nearby; 4th time: Resolves at CAT 7 automatically, then suffer instant death).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "BANG (Instantáneo, Rango CAT): Di 'bang' para causar una afluencia masiva de fuerza/ola de presión en un área CAT. Tira PSYCHE." : "BANG (Instant, CAT range): Say 'bang' to cause a massive influx of force/pressure wave in a CAT area. Roll PSYCHE.",
      l === 'es' ? "SILENCE (1 escena, Transmutar, Largo): Di 'silencio' para detener todo el ruido y mecanismos que producen ruido en un área CAT." : "SILENCE (1 scene, Transmute, Long): Say 'silence' to stop all noise and noise-producing mechanisms in a CAT area.",
      l === 'es' ? "NARRATE (Instantáneo, Corto): Di una oración sobre un grupo tamaño CAT y hazla realidad (ej. 'Él estaba abriendo la puerta')." : "NARRATE (Instant, Short): Speak a sentence about a CAT-sized group and make it true (e.g. 'He was opening the door').",
      l === 'es' ? "DIE (Instantáneo, Maldición): Di 'muere' para matar al instante a todos los humanos mundanos en un área CAT. Si se usa para matar, llena permanentemente de 1 a 1d3 cajas de sin." : "DIE (Instant, Curse): Say 'die' to instantly kill all mundane humans in a CAT area. If used to kill, permanently fill 1 to 1d3 sin boxes.",
      l === 'es' ? "SNAP, CLICK, POP (Instantáneo, Corto): Di una de estas palabras para producir su efecto (ej. 'click' para abrir una puerta, 'snap' para romper un arma)." : "SNAP, CLICK, POP (Instant, Short): Say one of these words to produce its effect (e.g. 'click' to open a door, 'snap' to break a weapon)."
    ]
  },

  "TRACK": {
    logo: imgTrack,
    descripcionBase: l === 'es' ? "Un poderoso reproductor de música maldito es el foco de tus poderes. Haces una lista de reproducción de 6 canciones al inicio de cada cacería." : "A powerful cursed music player is the focus of your powers. You make a playlist of 6 songs at the start of each hunt.",
    pasiva: l === 'es' ? "PLAYLIST: Tienes un reproductor de música maldito. Algunos poderes se activan con esta lista de reproducción. La música se puede escuchar diegéticamente. (No usa KP)" : "PLAYLIST: You have a cursed music player. Some powers key off this playlist. Music can be heard diegetically. (Does not use KP)",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "VIBE (1 escena, Personal, Encantar): Reproduce una pista (Melancolía, Relajante, o Angustiosa) para ganar un bono específico para la escena." : "VIBE (1 scene, Self, Charm): Play a track (Melancholy, Chill, or Angsty) to gain a specific bonus for the scene.",
      l === 'es' ? "SHUFFLE D-C60 (Instantáneo, Transmutar, Área CAT): Intercambia las posiciones y el impulso de objetos/personas en el área." : "SHUFFLE D-C60 (Instant, Transmute, CAT area): Swap the positions and momentum of objects/people in the area.",
      l === 'es' ? "REPLAY (Toda la Misión, Encantar, Corto): Graba un curso de actividad de 10 seg sin explosión. Gasta una explosión para reproducir un doble psíquico físicamente tangible de esa grabación." : "REPLAY (Whole Mission, Charm, Short): Record a 10-second course of activity without a burst. Spend a burst to replay a physically tangible psychic double of that recording.",
      l === 'es' ? "BOOST (Instantáneo, Corto): Actívalo antes de una tirada PSYCHE. Anota los primeros tres dígitos de la duración de una pista para ganar +CAT basado en los dados que coincidan." : "BOOST (Instant, Short): Activate before a PSYCHE roll. Record first three digits of a track's length to gain +CAT based on matching dice rolled.",
      l === 'es' ? "STEREO TITLE (Invocar, Instantáneo, Corto): Manifiesta un constructo psíquico basado en cualquier parte del título de una pista en reproducción, hasta magnitud/tamaño CAT." : "STEREO TITLE (Summon, Instant, Short): Manifest a psychic construct based on any part of a playing track's title up to CAT size/magnitude."
    ]
  },

  "WIRE": {
    logo: imgWire,
    descripcionBase: l === 'es' ? "Son como venas, si lo piensas. Incluso puedes escuchar su latido. Los usuarios desarrollan la capacidad de escuchar líneas telefónicas y señales eléctricas." : "They're like veins, if you really think about it. You can even hear its heartbeat. Users develop the ability to hear phone lines and electric signals.",
    pasiva: l === 'es' ? "ARTERIA PRINCIPAL: Tienes un teléfono celular con internet inalámbrico. No consume KP y puede producirse/eliminarse a voluntad con energía psíquica." : "MAIN ARTERY: You have a cell phone with wireless internet. It doesn't take KP and can be produced/removed at will from psychic energy.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "TERMINAL (Hasta descansar, Personal, Encantar): Manifiesta una terminal de computadora desde tu cuerpo con conexión a internet rápida." : "TERMINAL (Until rest, Self, Charm): Manifest a computer terminal from your body with fast internet connection.",
      l === 'es' ? "DECK (1 Escena, Adyacente, Maldición): Despliega un teclado desde cualquier objeto/humano. Úsalo para recopilar información de ellos como si fueran una computadora." : "DECK (1 Scene, Adjacent, Curse): Flip a keyboard out from any object/human. Use it to gather info on them as if they were a computer.",
      l === 'es' ? "DISK (Instantáneo, Adyacente): Toca a un humano/exorcista/objeto dispuesto y almacénalo como un CD en estasis. Puedes leer su información. Expúlsalo más tarde." : "DISK (Instant, Adjacent): Touch a willing human/exorcist/object and store them as a CD in stasis. Can read their info. Eject them later.",
      l === 'es' ? "SURGE (Instantáneo, Rango CAT+2): Transponte en electricidad psíquica y viaja rápidamente a través de una línea telefónica o computadora en red hasta un destino." : "SURGE (Instant, CAT+2 range): Transpose into psychic electricity and travel rapidly through a phone line or networked computer to a destination.",
      l === 'es' ? "CALL (Instantáneo): Llama a cualquier humano, sin, o exorcista. Si contestan, se manifiesta un teléfono para ellos. Solo cuesta explosión si contestan." : "CALL (Instant): Call any human, sin, or exorcist. If they pick up, a phone manifests for them. Only costs burst if they pick up."
    ]
  },

  "MOTHER": {
    logo: imgMother,
    descripcionBase: l === 'es' ? "No sale de mi cabeza. Cuidado con ser subsumido en Madre, convirtiéndote en el Favorito de una Madre." : "She won't get out of my head. Beware becoming subsumed into Mother, becoming a Mother's Favorite.",
    pasiva: l === 'es' ? "ABRAZO DE MADRE: Al desbordar sin, puedes ganar una Marca de Madre en vez de una normal (tira 2d6 elige el más bajo para mantener el control). Da extrañas modificaciones corporales." : "MOTHER'S EMBRACE: When you sin overflow, you may gain a Mother's Mark instead of a regular sin mark (roll 2d6 pick lowest to keep control). Gives bizarre body modifications.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "UNRAVEL (Hasta descansar, Personal, Encantar): Deshazte en una masa palpitante. Cabe a través de tuberías pequeñas o se esparce. Humanos aterrorizados." : "UNRAVEL (Until rest, Self, Charm): Unravel into a pulsing mass. Fit through small pipes or spread out. Humans terrified.",
      l === 'es' ? "POLYP (Toda la Cacería, Encantar, Adyacente): Coloca inofensivamente tus ojos/boca en otra superficie/persona. Ve/habla a través de ellos." : "POLYP (Entire Hunt, Charm, Adjacent): Harmlessly place your eyes/mouth on another surface/person. See/speak through them.",
      l === 'es' ? "KNOT (Toda la Cacería, Personal): Captura el estrés como nudos en relieve en tu piel (hasta 3). Reduce el estrés en 2 por nudo. Explótalos más tarde para efectos." : "KNOT (Entire Hunt, Self): Capture stress as raised knots on your skin (up to 3). Reduce stress by 2 per knot. Burst later for effects.",
      l === 'es' ? "COLONY (Instantáneo, Personal, Aliado, Corto): Gana 1d3 sin, otorga un escudo carnoso que absorbe 2 de estrés." : "COLONY (Instant, Self, Ally, Short): Gain 1d3 sin, grant a fleshy shield absorbing 2 stress.",
      l === 'es' ? "COIL (Instantáneo, Corto): Una extremidad se pela convirtiéndose en un látigo de carne. Azota a un objetivo infligiendo daño o atrayéndolo." : "COIL (Instant, Short): Limb peels apart into a flesh whip. Lash a target dealing harm or pulling them."
    ]
  },

  "HYSTERIA": {
    logo: imgHysteria,
    descripcionBase: l === 'es' ? "Libera la locura que acecha en todo. Quítate la máscara." : "Release the madness that lurks in everything. Take off the mask.",
    pasiva: l === 'es' ? "DELIRIO: Al usar un poder de Hysteria, puedes afectar hasta CAT objetivos adicionales en rango. Gana el gancho de Apostasía." : "DELIRIUM: When using a Hysteria power, you may affect up to CAT additional targets in range. Gain the Apostasy hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "FUGUE (Maldición Corto, 1 escena): La emoción principal del objetivo causa un frenesí. Elige efectos como solo dañar al objetivo más cercano o perder el enfoque." : "FUGUE (Curse Close, 1 scene): Target's primary emotion causes a frenzy. Choose effects like only harming closest target or losing focus.",
      l === 'es' ? "SEETHE (Encantar, Corto, 1/descanso): El objetivo responde preguntas con la verdad. Ganan +explosión si actúan en base a ello." : "SEETHE (Charm, Short, 1/rest): Target answers questions truthfully. They gain +burst if they act on it.",
      l === 'es' ? "HARLEQUIN (Maldición, Rango CAT, 1 escena): Designa un Señuelo (Red Herring). El objetivo está obsesionado, distraído o enojado con él." : "HARLEQUIN (Curse, CAT range, 1 scene): Designate a Red Herring. Target is obsessed, distracted, or angry at it.",
      l === 'es' ? "INFECT (Transmutar Toque, Hasta Descansar): Inculca un virus psíquico. Detónalo más tarde usando un poder de Maldición/Transmutar sin una explosión." : "INFECT (Transmute Touch, Until Rest): Instill a psychic virus. Detonate later using a Curse/Transmute power without a burst.",
      l === 'es' ? "OUTBURST (Maldición, Rango CAT, 1 escena): El objetivo estalla en una emoción incontrolable, se mueve a paso de tortuga y se vuelve ruidoso/obvio." : "OUTBURST (Curse, CAT Range, 1 scene): Target bursts into uncontrollable emotion, moves at a crawl, and becomes loud/obvious."
    ]
  },

  "GUILT": {
    logo: imgGuilt,
    descripcionBase: l === 'es' ? "Estás acostumbrado al fracaso. Es tu mayor vergüenza. Es tu cuchilla más afilada." : "You are used to failure. It is your greatest shame. It is your sharpest blade.",
    pasiva: l === 'es' ? "PESIMISTA: Máx Pathos aumenta en 1/2 CAT+1. Gana Pathos cuando ayudar a un aliado resulta en fracaso/lesión. Usa Pathos para la tabla de Contrición." : "PESSIMIST: Max Pathos increases by 1/2 CAT+1. Gain Pathos when aiding an ally results in failure/injury. Use Pathos for Contrition table.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "HEAVY (Transmutar, Cerca, Hasta Descansar): Aumenta el peso de un objeto. Gasta Pathos para aumentarlo más." : "HEAVY (Transmute, Close, Until Rest): Increase the weight of an object. Spend Pathos to increase further.",
      l === 'es' ? "COLLAPSE (Transmutar, 1 Escena): Haz que las cosas se desmoronen. Los objetos se rompen, el impulso cesa o los seres vivos se vuelven letárgicos." : "COLLAPSE (Transmute, 1 Scene): Cause things to fall apart. Objects break, momentum ceases, or living beings become lethargic.",
      l === 'es' ? "CONTRITION (Activo): Gasta Pathos para ganar +1D, anular aflicciones, recuperar explosiones psíquicas o infligir un daño devastador." : "CONTRITION (Active): Spend Pathos to gain +1D, negate afflictions, regain psyche bursts, or deal devastating damage.",
      l === 'es' ? "MARTYR (Instantáneo, Rango CAT, (+)/escena): Redirige a ti mismo la acción dañina destinada a un aliado. Reduce el estrés recibido según las preguntas del Admin." : "MARTYR (Instant, CAT range, (+)/scene): Redirect harmful action meant for an ally to yourself. Reduce stress taken based on Admin questions.",
      l === 'es' ? "BLAME (Instantáneo, 1/descanso): Cambia la causalidad para que un desastre sea de alguna manera tu culpa. Explica cómo y gana Pathos." : "BLAME (Instant, 1/rest): Change causality so a disaster is somehow your fault. Explain how and gain Pathos.",
      l === 'es' ? "FIZZLE (Instantáneo, Corto): Haz que cualquier acción que veas fracase (gasta 1 Pathos en lugar de una explosión)." : "FIZZLE (Instant, Short): Cause any action you see to fail (spend 1 Pathos instead of a burst)."
    ]
  },

  "REVULSION": {
    logo: imgRevulsion,
    descripcionBase: l === 'es' ? "Un aura de asco te rodea. Manipula a todos y a todo." : "An aura of disgust surrounds you. Play everyone and everything.",
    pasiva: l === 'es' ? "PÚTRIDO: Los aliados no pueden usar Preparar/Trabajo en equipo contigo si están al alcance de la mano. Inmune a conexión psíquica forzada. Alto sin repele enemigos." : "PUTRID: Allies cannot use Set-Up/Teamwork with you if in arm's reach. Immune to forced psychic connection. High sin repels enemies.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CONTAMINATE (Transmutar, Rango CAT, 1 escena): Arruina un espacio, haciéndolo agónicamente sucio e incómodo para los seres vivos." : "CONTAMINATE (Transmute, CAT range, 1 scene): Ruin a space, making it agonizingly unclean and uncomfortable for living beings.",
      l === 'es' ? "STENCH (Transmutar, Instantáneo): Imbuye un objeto con un campo intolerable de antipatía por un momento, causando desbandadas o repeliendo balas." : "STENCH (Transmute, Instant): Imbue an object with an intolerable field of antipathy for a moment, causing routs or repelling bullets.",
      l === 'es' ? "ISOLATE (Maldición, Corto, Hasta Descansar): Transfiere tu antipatía psíquica a un objetivo. Todos lo perciben como asqueroso y no le ayudarán." : "ISOLATE (Curse, Short, Until Rest): Transfer your psychic antipathy to a target. All perceive them as disgusting and won't assist them.",
      l === 'es' ? "SPEW (Maldición, Instantáneo, Cerca, 1/escena): Obliga a un objetivo a expulsar por la fuerza el contenido de su estómago, un recuerdo culpable o su peor miedo." : "SPEW (Curse, Instant, Close, 1/scene): Force a target to forcibly eject contents of their stomach, a guilty memory, or worst fear.",
      l === 'es' ? "OVERWHELM (Maldición, Rango CAT, 1 escena): Asalta dos sentidos (Vista/Olfato/Oído/Tacto/Gusto), abrumándolos y distorsionándolos." : "OVERWHELM (Curse, CAT Range, 1 scene): Assault two senses (Sight/Smell/Hearing/Touch/Taste), overwhelming and distorting them."
    ]
  },

  "VALENCE": {
    logo: imgValence,
    descripcionBase: l === 'es' ? "Controla los vínculos entre todo y todos." : "Control the bonds between everything and everyone.",
    pasiva: l === 'es' ? "ADEPTO: Al usar un poder de Transmutar, puedes recibir 2 de estrés para aumentar el CAT en 1. Si lo haces, gana el gancho de Hubris." : "ADEPT: When you use a Transmute power, you may take 2 stress to increase CAT by 1. If you do, gain the Hubris hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "FUSE (Transmutar, Corto, 1 Escena): Une cualquier par de superficies que se toquen a nivel molecular hasta el final de la escena." : "FUSE (Transmute, Short, 1 Scene): Bond any two touching surfaces on a molecular level until the end of the scene.",
      l === 'es' ? "DISSOLVE (Maldición, Distancia CAT+1, Hasta Descansar): Desintegra los vínculos entre dos personas. Olvidan todo el uno del otro." : "DISSOLVE (Curse, CAT+1 distance, Until Rest): Disintegrate the bonds between two people. They forget everything about each other.",
      l === 'es' ? "ALCHEMY (Transmutar, Toque, 1 escena): Cambia la composición de un objeto en Oro, Cristal, Sal, Hierro, Oxígeno, Aluminio, Agua o Mercurio." : "ALCHEMY (Transmute, Touch, 1 scene): Change the composition of an object into Gold, Glass, Salt, Iron, Oxygen, Aluminum, Water, or Mercury.",
      l === 'es' ? "CATALYZE (Instantáneo, Distancia CAT, 1/escena): Inicia o acelera una reacción (combustión, vacilación, fuerza cinética, química)." : "CATALYZE (Instant, CAT distance, 1/scene): Jump-start or accelerate a reaction (combustion, hesitation, kinetic force, chemical).",
      l === 'es' ? "TEMPER (Transmutar, Maldición, 1 Escena): Haz que la emoción de una criatura o un objeto se vuelva extremadamente Frágil o Endurecida (denso/intenso)." : "TEMPER (Transmute, Curse, 1 Scene): Make a creature's emotion or an object extremely Brittle (fragile) or Harden (dense/intense)."
    ]
  },

  "ROAR": {
    logo: imgRoar,
    descripcionBase: l === 'es' ? "Manipula las vibraciones entre el aire como un director manda a una orquesta." : "Manipulate the vibrations between the air as a conductor commands an orchestra.",
    pasiva: l === 'es' ? "SENSIBLE: Escucha detalles diminutos hasta una distancia de CAT-1. Algunos poderes otorgan el gancho de Tinnitus (sordera al llenarse)." : "SENSITIVE: Hear minute details up to CAT-1 distance. Some powers grant the Tinnitus hook (deafness upon filling).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CHORUS (Encantar, Largo, 1 Escena): El objetivo imita tu voz, o intercambia los sonidos producidos por dos objetivos diferentes." : "CHORUS (Charm, Long, 1 Scene): Target mimics your voice, or swap the sounds produced by two different targets.",
      l === 'es' ? "CONCUSS (Instantáneo, 1/escena): Ráfaga de sonido amplificado. Rompe vidrios, ensordece y daña estructuras o seres vivos." : "CONCUSS (Instant, 1/scene): Amplified sound blast. Shatters glass, deafens, and harms structures or living beings.",
      l === 'es' ? "TUNE (Transmutar, Área CAT, 1 Escena): Altera las vibraciones. Silencia o triplica el volumen, causa disonancia paralizante, o hace eco en bucle." : "TUNE (Transmute, CAT Area, 1 Scene): Alter vibrations. Silence or triple volume, cause seizing dissonance, or echo sounds on loop.",
      l === 'es' ? "RESONATE (Encantar, 1 Escena): Mejora el rango auditivo y automáticamente enfócate en palabras clave elegidas. Gana ecolocalización natural." : "RESONATE (Charm, 1 Scene): Improve hearing range and automatically focus on chosen keywords. Gain natural echolocation.",
      l === 'es' ? "RING (Transmutar, Distancia CAT+1, 1 Escena): Manipula cómo viajan las voces, permitiendo a los aliados escucharse mutuamente sin importar los obstáculos." : "RING (Transmute, CAT+1 distance, 1 Scene): Manipulate how voices travel, allowing allies to hear each other regardless of obstacles."
    ]
  },

  "WITNESS": {
    logo: imgWitness,
    descripcionBase: l === 'es' ? "Sé testigo de todo. Incluso de las cosas que no estaban destinadas a ser vistas." : "Bear witness to everything. Even the things not meant to be seen.",
    pasiva: l === 'es' ? "XANTHOUS: Tus recuerdos no pueden ser borrados o manipulados. Recuerda con precisión todo de los últimos CAT meses." : "XANTHOUS: Your memories cannot be erased or manipulated. Accurately recall everything from the last CAT months.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "TRUESIGHT (Encantar, Personal, 1 escena): Ve las cosas como realmente son. Cuando alguien miente, pregúntale por qué/a quién protege." : "TRUESIGHT (Charm, Self, 1 scene): See things for what they truly are. When someone lies, ask them why/who they protect.",
      l === 'es' ? "GLARE (Invocar, Corto, 1 escena): Crea una luz etérea cegadora. Percibes con gran detalle dondequiera que la luz toque." : "GLARE (Summon, Short, 1 scene): Create a blinding ethereal light. You perceive in great detail wherever the light touches.",
      l === 'es' ? "SCATHE (Instantáneo, Corto): Pulso psíquico hirviente. Instantáneamente fatal para los humanos. Tambalea y daña a los seres sobrenaturales." : "SCATHE (Instant, Short): Boiling psychic pulse. Instantly fatal to humans. Staggers and damages supernatural beings.",
      l === 'es' ? "SANCTIFY (Transmutar, Área CAT+1, Hasta Descansar): Pasa 2 min concentrándote. Sabe quién/qué entra, sale o está dentro del área." : "SANCTIFY (Transmute, CAT+1 area, Until Rest): Spend 2 mins focusing. Know who/what enters, leaves, or is within the area.",
      l === 'es' ? "REDACT (Transmutar, Rango CAT+1, Hasta Descansar): Bloquea sin problemas una pieza de información (nombre, ubicación, muerte) de las mentes de todos en rango." : "REDACT (Transmute, CAT+1 range, Until Rest): Seamlessly block a piece of information (name, location, death) from the minds of everyone in range."
    ]
  },

  "PHYSIC": {
    logo: imgPhysic,
    descripcionBase: l === 'es' ? "Elimina el dolor, las heridas, e incluso las cicatrices." : "Remove the pain, the wounds, and even the scars.",
    pasiva: l === 'es' ? "SABUESO: Siempre sabes dónde está un Exorcista aliado herido en distancia CAT+2. Gana +1D rastreando enemigos gravemente heridos." : "BLOODHOUND: Always know where an injured allied Exorcist is in CAT+2 distance. Gain +1D tracking heavily injured enemies.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CURE (Instantáneo, Corto): Reorganiza traumas. Tira PSYCHE + 1d3 para quitar estrés de un aliado. Sobrecurar elimina una lesión (otorga gancho de Necrosis)." : "CURE (Instant, Short): Rearrange traumas. Roll PSYCHE + 1d3 to remove stress from an ally. Overheal to remove an injury (grants Necrosis hook).",
      l === 'es' ? "WOUND (Instantáneo, Corto, 1/escena): Revierte la curación para crear heridas entrópicas. Mata al instante a humanos mundanos. Tira PSYCHE para daño." : "WOUND (Instant, Short, 1/scene): Reverse healing to create entropic wounds. Instantly kills mundane humans. Roll PSYCHE for damage.",
      l === 'es' ? "REMOVE (Maldición, Distancia CAT, Hasta Descansar): Elimina perfectamente un recuerdo traumático. Puede usarse para restringir el dominio de un Sin basado en el trauma." : "REMOVE (Curse, CAT Distance, Until Rest): Seamlessly remove a traumatic memory. Can be used to restrict a Sin's domain based on trauma.",
      l === 'es' ? "TRIAGE (Encantar, Área CAT+1, 1 escena, 1/descanso): Conecta la curación a aliados. El aliado más herido cura +1 de fuentes. Permite revertir aflicciones." : "TRIAGE (Charm, CAT+1 area, 1 scene, 1/rest): Connect healing to allies. Most injured ally heals +1 from sources. Allows reverting afflictions.",
      l === 'es' ? "MEND (Transmutar, Instantáneo): Repara cualquier objeto roto de tamaño CAT o menor, siempre que conocieras su forma original." : "MEND (Transmute, Instant): Repair any broken object of CAT size or smaller, provided you knew its original form."
    ]
  },

  "SEVERED": {
    logo: imgSevered,
    descripcionBase: l === 'es' ? "Divide cualquier cosa en dos mitades del mismo todo. Incluyéndote a ti mismo." : "Split anything into two halves of the same whole. Including yourself.",
    pasiva: l === 'es' ? "DIVIDIR: Gasta una explosión o reacciona a un daño cortante para crear una copia exacta de ti mismo. Controlas ambos cuerpos, compartes estadísticas/inventario, recibes +1 de estrés." : "SPLIT: Spend a burst or react to cutting harm to create an exact copy of yourself. You control both bodies, share stats/inventory, take +1 stress.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "MULTIPLY (Instantáneo, Toque): Toca un objeto mundano para crear CAT copias de él que mantienen todas sus propiedades hasta descansar." : "MULTIPLY (Instant, Touch): Touch a mundane object to create CAT copies of it that maintain all properties until rest.",
      l === 'es' ? "PARADE (Invocar, 1 escena): Crea hasta CAT+3 copias menos poderosas de ti mismo. Siguen órdenes de 1 palabra y tienen un talismán de durabilidad compartido." : "PARADE (Summon, 1 scene): Create up to CAT+3 less powerful copies of yourself. They follow 1-word commands and have a shared durability talisman.",
      l === 'es' ? "CLEAVE (Transmutar, Toque, 1 escena): Parte inofensivamente un objeto o criatura en piezas (hasta 4). Las partes mantienen función y control." : "CLEAVE (Transmute, Touch, 1 scene): Harmlessly part an object or creature into pieces (up to 4). Parts maintain function and control.",
      l === 'es' ? "PASS (Instantáneo, 1/escena): Transfiere instantáneamente un objeto sostenido a tu 'otro' (copia), ignorando distancia u obstáculos. Sin costo de explosión." : "PASS (Instant, 1/scene): Instantly transfer an held object to your 'other' (copy), ignoring distance or obstacles. No burst cost.",
      l === 'es' ? "ABEL (Encantar, Instantáneo): Mata instantáneamente una versión de ti inofensivamente. Si te regeneras de partes cortadas/parade, mata al resto." : "ABEL (Charm, Instant): Instantly kill one version of yourself harmlessly. If regenerating from cleaved/parade parts, kill the rest."
    ]
  },

  "SOMNIA": {
    logo: imgSomnia,
    descripcionBase: l === 'es' ? "Haz tus sueños realidad. Convierte la realidad en nada más que un sueño." : "Make your dreams reality. Turn reality into nothing but a dream.",
    pasiva: l === 'es' ? "HYPNOS: Inmune a fenómenos psíquicos mientras duermes/descansas. Las aflicciones no pueden evitar que descanses." : "HYPNOS: Immune to psychic phenomena while asleep/resting. Afflictions cannot prevent you from resting.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "HAZE (Encantar, Personal, 1 escena): Vuélvete intangible. Objetos/criaturas te atraviesan, pero interactúas con las paredes normalmente. También puedes hacer intangible un objeto." : "HAZE (Charm, Self, 1 scene): Become intangible. Objects/creatures pass through you, but you interact with walls normally. Can make an object intangible too.",
      l === 'es' ? "SLEEPWALK (Encantar, Personal, 1/descanso): Quédate dormido pero el cuerpo se mueve en respuesta a las amenazas. Inmune a fenómenos psíquicos pero recibe daño mundano." : "SLEEPWALK (Charm, Self, 1/rest): Fall asleep but body moves in response to threats. Immune to psychic phenomena but take mundane damage.",
      l === 'es' ? "SURREAL (Transmutar, Área CAT, 1 escena): Cambia el paisaje a Felicidad, Terror o Incongruencia, alterando superficies, luz y apariencias." : "SURREAL (Transmute, CAT Area, 1 scene): Change landscape to Bliss, Terror, or Incongruence, altering surfaces, light, and appearances.",
      l === 'es' ? "MANIFEST (Invocar, 1 Escena): Manifiesta constructos intangibles (objetos/animales). Gasta +1 explosión para hacerlos físicamente tangibles y bloquear ataques." : "MANIFEST (Summon, 1 Scene): Manifest intangible constructs (objects/animals). Spend +1 burst to make them physically tangible and block attacks.",
      l === 'es' ? "LULL (Transmutar, 1 Escena): Ajusta los niveles de vigilia en un área. Pon criaturas a Dormir (letárgicas/inconscientes) o a Despertar (enérgicas/incapaces de dormir)." : "LULL (Transmute, 1 Scene): Adjust waking levels in an area. Put creatures to Sleep (lethargic/unconscious) or Wake (energetic/unable to sleep)."
    ]
  },

  "EXPIRATION": {
    logo: imgExpiration,
    descripcionBase: l === 'es' ? "Controla el hambre natural que descansa en el aire. Acelera la oxidación para un efecto devastador." : "Control the natural hunger that rests within the air. Accelerate oxidation to a devastating effect.",
    pasiva: l === 'es' ? "EXHALAR: Controla propiedades menores del aire en un área CAT (presión, humedad, sonidos de respiración, olores)." : "EXHALE: Control minor properties of air in a CAT area (pressure, humidity, sounds of breathing, scents).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "OXIDE (Instantáneo, Distancia CAT+1): Degrada rápidamente metales/inflamables. Descascara (oxida hasta hacer polvo) o Quema (ignición instantánea)." : "OXIDE (Instant, CAT+1 distance): Rapidly degrade metals/flammables. Flake (rust into dust) or Burn (instantaneous ignition).",
      l === 'es' ? "DECOMPOSE (Encantar Personal, 1 escena): Descompone materia orgánica inanimada (cadáveres/plantas/comida) en un lodo oscuro inflamable en segundos." : "DECOMPOSE (Charm Self, 1 scene): Break down inanimate organic matter (corpses/plants/food) into a flammable dark sludge in seconds.",
      l === 'es' ? "INCENSE (Maldición, Distancia CAT, 1/descanso): Expulsa vapor/humo atmosférico que deriva hacia rastros sobrenaturales, puntos débiles estructurales o cadáveres." : "INCENSE (Curse, CAT distance, 1/rest): Expel atmospheric vapor/smoke that drifts toward supernatural traces, structural weak points, or corpses.",
      l === 'es' ? "REPOSE (Transmutar, Área CAT, 1 escena): Detén la descomposición, venenos y retrasa la muerte en el área. Carga con el estrés de un aliado moribundo para salvarlo." : "REPOSE (Transmute, CAT area, 1 scene): Halt decay, poisons, and delay death in the area. Burden yourself with a dying ally's stress to save them.",
      l === 'es' ? "BLOAT (Transmutar, Toque, 1 escena, 1/descanso): Haz que un ser vivo o muerto emane humo/vapores altamente explosivos y peligrosos." : "BLOAT (Transmute, Touch, 1 scene, 1/rest): Make a living or dead being emanate highly explosive and dangerous smog/fumes."
    ]
  },

  "PUGILE": {
    logo: imgPugile,
    descripcionBase: l === 'es' ? "Refina violentamente tu cuerpo. Deja que tus manos se manchen." : "Violently refine your body. Let your hands be stained.",
    pasiva: l === 'es' ? "DESHONRADO: Añade +1 al resultado final de todas las tiradas para resistir el desbordamiento de sin. Algunos poderes ganan 'Metamorfosis' si el sin está a la mitad o más." : "DISGRACED: Add +1 to the final result of all rolls to resist sin overflow. Some powers gain 'Metamorphosis' effects if sin is at half or more.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "APOTHEOSIS (Personal, 1 escena, 1/escena): Baja el límite de sin en 2, tira por una marca de pecado. Gana 1 habilidad de sin más de esa marca. Transforma la carne maldita." : "APOTHEOSIS (Self, 1 scene, 1/scene): Lower sin cap by 2, roll for a sin mark. Gain 1 more sin ability from that mark. Transforms cursed flesh.",
      l === 'es' ? "FUSILLADE (Permanente): El rango de Explosión se convierte en Toque. Saca 2+ 6s en una acción violenta -> recibe 1d3 sin para infligir +1 corte." : "FUSILLADE (Permanent): Blast range becomes Touch. Roll 2+ 6s on a violent action -> take 1d3 sin to deal +1 slash.",
      l === 'es' ? "ACCELERATE (Encantar, Personal, 1 escena): Muévete físicamente hasta distancia CAT en menos de un segundo. 1/escena actúa sin reacciones hostiles." : "ACCELERATE (Charm, Self, 1 scene): Physically move up to CAT distance in less than a second. 1/scene act without hostile reactions.",
      l === 'es' ? "STAIN (Transmutar, Área CAT+2, Hasta Descansar): Se activa al matar. Advierte a otros seres sobrenaturales en el área; los débiles te evitan, los fuertes pueden desafiarte." : "STAIN (Transmute, CAT+2 area, Until Rest): Trigger on kill. Warns other supernatural beings in the area; weak ones avoid you, strong ones may challenge.",
      l === 'es' ? "IMPLODE (Instantáneo, Área CAT, 1/escena): Detona una marca de pecado en un área CAT para una poderosa explosión. La marca se destruye temporalmente y el cuerpo se mutila." : "IMPLODE (Instant, CAT Area, 1/scene): Detonate a sinmark in a CAT area for a powerful explosion. Sinmark is temporarily destroyed and body mutilated."
    ]
  },

  "WAVE": {
    logo: imgWave,
    descripcionBase: l === 'es' ? "Controla el flujo y reflujo del propio mar psíquico." : "Control the ebb and flow of the psychic sea itself.",
    pasiva: l === 'es' ? "MANANTIAL: Eleva tu máximo de explosiones de psique de 3 a 4. Tu firma psíquica es fácilmente detectable dentro de una distancia CAT para seres sobrenaturales." : "WELLSPRING: Raise your psyche burst max from 3 to 4. Your psychic signature is easily detectable within CAT distance to supernatural beings.",
    modificadores: { maxSin: 0, maxPsycheBurst: 1 },
    habilidades: [
      l === 'es' ? "LIGHTHOUSE (Instantáneo, Distancia CAT+1, escena): Quema gracia para un destello altamente visible. Invoca un errante o actúa como señal para aliados." : "LIGHTHOUSE (Instant, CAT+1 distance, scene): Burn grace for a highly visible flash. Summons a drifter or acts as a signal for allies.",
      l === 'es' ? "DRAIN (Transmutar, Área CAT, 1 Escena, 1/misión): Sumidero masivo drena gracia de errantes, rastros, sins y aliados. Las tiradas de PSYCHE se vuelven difíciles." : "DRAIN (Transmute, CAT Area, 1 Scene, 1/mission): Massive sinkhole drains grace from drifters, traces, sins, and allies. PSYCHE rolls become hard.",
      l === 'es' ? "TIDE (Transmutar, 1 Escena): Torrente de energía psíquica hasta un área CAT. Elige Inundación (empuja lejos como una cascada) o Retroceso (tira como resaca)." : "TIDE (Transmute, 1 Scene): Torrent of psychic energy up to CAT area. Choose Flood (pushes away like a waterfall) or Recede (pulls like a riptide).",
      l === 'es' ? "PATTERN (Instantáneo, 1/descanso): Úsalo durante una escena de descanso. Impón una forma de onda estable para predecir fenómenos. Haz preguntas al Admin sobre efectos/movimientos futuros." : "PATTERN (Instant, 1/rest): Use during a rest scene. Impose stable wave-form to predict phenomena. Ask Admin questions about future effects/movement.",
      l === 'es' ? "BREACH (Encantar, Instantáneo): Separa las olas. Recibe 1, 2 o 4 de estrés para moverte físicamente a través de fenómenos psíquicos (miasma, dominios, barreras impenetrables)." : "BREACH (Charm, Instant): Part the waves. Take 1, 2, or 4 stress to physically move through psychic phenomena (miasma, domains, impenetrable barriers)."
    ]
  },

  "ERUDITION": {
    logo: imgErudition,
    descripcionBase: l === 'es' ? "Controla el flujo de información percibida. Todos los ríos corren hacia ti." : "Control the flow of perceived information. All rivers run towards you.",
    pasiva: l === 'es' ? "COMO ES ARRIBA: Puedes verte a ti mismo en 3ra persona dentro de un corto alcance. Es difícil escabullirse físicamente o esconderse de ti." : "AS ABOVE: You can see yourself from the 3rd person within short range. It is difficult to physically sneak or hide from you.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "OSMOSIS (Encantar, Corto, Hasta Descansar, 1/descanso): Mantén contacto visual para absorber habilidades, conocimiento o destrezas especializadas de un objetivo. Gana +1D en tiradas relacionadas." : "OSMOSIS (Charm, Short, Until Rest, 1/rest): Maintain eye contact to absorb skills, knowledge, or specialized skills from a target. Gain +1D on related rolls.",
      l === 'es' ? "CODEX (Permanente): Registra poderes de blasfemias encontrados (máx 1/2 CAT+2). 1/descanso, usa un poder registrado en tu CAT, luego elimínalo." : "CODEX (Permanent): Record encountered blasphemy powers (max 1/2 CAT+2). 1/rest, use a recorded power at your CAT, then remove it.",
      l === 'es' ? "MINDWALK (Encantar, Personal, 1 escena, 1/descanso): Fuerza el paso a la mente del objetivo como un espacio físico. Gana CAT+1 acciones para investigar, sondear o editar recuerdos." : "MINDWALK (Charm, Self, 1 scene, 1/rest): Force way into target's mind as a physical space. Gain CAT+1 actions to investigate, probe, or edit memories.",
      l === 'es' ? "DEDUCE (Instantáneo, 1/misión): Desglosa CAT+1 piezas de información. Haz preguntas de sí/no al Admin (El Admin tira dado de destino para responder o negarse)." : "DEDUCE (Instant, 1/mission): Break down CAT+1 pieces of information. Ask Admin yes/no questions (Admin rolls fate die to answer or refuse).",
      l === 'es' ? "CONFLUENCE (Instantáneo, Área CAT, 1/escena): Obliga a las personas a experimentar una superposición compartida de tu comprensión de un tema, habilidad o situación." : "CONFLUENCE (Instant, CAT area, 1/scene): Force individuals to experience a shared overlay of your understanding of a topic, skill, or situation."
    ]
  },

  "ENIGMATA": {
    logo: imgEnigmata,
    descripcionBase: l === 'es' ? "Vuélvete indescifrable. Desciende sin fin hacia lo psíquico. Solo hacia abajo es el camino a seguir." : "Become indecipherable. Endlessly descend into the psychic. Only down is the way forward.",
    pasiva: l === 'es' ? "ASÍ ABAJO: Gana la pasiva de Santuario (sin dado de descanso extra). Es innavegable, peligroso y contiene un tulpa hostil. Los poderes dan el gancho de 'Descenso'." : "SO BELOW: Gain Sanctum passive (no extra rest die). It is unnavigable, dangerous, and contains a hostile tulpa. Powers give 'Descent' hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SINK (Transmutar, Área CAT, 1 escena, 1/misión): Húndete en una capa por debajo de la realidad. Los seres tienen un talismán de ejecución de 3. Tulpa te caza aquí." : "SINK (Transmute, CAT area, 1 scene, 1/mission): Sink into a layer beneath reality. Beings have an execution talisman of 3. Tulpa hunts you here.",
      l === 'es' ? "CIPHER (Instantáneo, Toque, 1 escena, 1/escena): Crea un glifo cognitopeligroso (Enganchante, Perturbador, o Dañino). Talismán = CAT." : "CIPHER (Instant, Touch, 1 scene, 1/scene): Create a cognitohazard glyph (Latching, Disturbing, or Harmful). Talisman = CAT.",
      l === 'es' ? "RIDDLE (Encantar, Transmutar, 1 escena): Haz que la información tocada sea inútil, confusa e incoherente. Puedes hacerlo permanente con el gancho de Descenso." : "RIDDLE (Charm, Transmute, 1 scene): Render touched information useless, jumbled, and incoherent. Can make it permanent with Descent hook.",
      l === 'es' ? "IMPRISON (Toque, 1 descanso): Toca a una criatura para desviar ambas conciencias a tu Santuario. Tulpa los caza a ambos mientras el tiempo afuera se detiene." : "IMPRISON (Touch, 1 rest): Touch a creature to shunt both consciousnesses into your Sanctum. Tulpa hunts both while time outside slows to a stop.",
      l === 'es' ? "MNEMOS (Transmutar, Cerca, 1/escena): Haz que los recuerdos de CAT objetivos fallen por 11 segundos. El dado de destino determina consecuencias (muerte, recuperación, o derrame)." : "MNEMOS (Transmute, Close, 1/scene): Cause memories of CAT targets to fail for 11 seconds. Fate die determines consequences (death, recovery, or brain bleed)."
    ]
  },

  "BLOOM": {
    logo: imgBloom,
    descripcionBase: l === 'es' ? "Despliega potencial y forma como pétalos en primavera. Deja cambio a tu paso." : "Unfold potential and form like petals in spring. Leave change in your wake.",
    pasiva: l === 'es' ? "COMO ADENTRO: Cuando ganas sin, alivias la misma cantidad de estrés. Cuando ganas una marca de pecado, puedes elegir evolucionarla gratis." : "AS WITHIN: Whenever you gain sin you relieve the same amount of stress. Whenever you gain a sin mark you may choose to evolve it for free.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SCION (Encantar, Toque, 1 escena, 1/descanso): Sin costo de explosión. Imprime tu firma psíquica para otorgar a un aliado uno de tus poderes de blasfemia o marcas de pecado." : "SCION (Charm, Touch, 1 scene, 1/rest): No burst cost. Imprint your psychic signature to grant an ally one of your blasphemy powers or sin marks.",
      l === 'es' ? "POLLEN (Encantar, 1 escena): Invoca escamas/insectos (tamaño CAT). Puede manipular objetos lejanos, oscurecer la visión o distraer." : "POLLEN (Charm, 1 scene): Summon scales/insects (CAT size). Can manipulate objects far away, obscure vision, or distract.",
      l === 'es' ? "FLIT (Encantar, 1 escena, 1/descanso): Pasa a través de la atención como el viento. Hasta CAT veces, tu acción no desencadena atención ni reacciones de otros seres." : "FLIT (Charm, 1 scene, 1/rest): Pass through attention like wind. Up to CAT times, your action doesn't trigger notice or reactions from other beings.",
      l === 'es' ? "METASTASIZE (Instantáneo, Toque, 1/descanso): Transmuta un ser vivo. Otorga/transforma una marca de pecado en exorcistas. Los humanos sufren el dado de destino (errante, deterioro o semilla de pecado)." : "METASTASIZE (Instant, Touch, 1/rest): Transmute living being. Grant/transform sin mark on exorcists. Mundane humans suffer fate die (drifter, decay, or sinseed).",
      l === 'es' ? "BLOSSOM (Instantáneo, Área CAT, 1/escena): Haz crecer violentamente materia orgánica/plantas. Los seres mundanos desarrollan tumores masivos y envejecen físicamente." : "BLOSSOM (Instant, CAT area, 1/scene): Violently grow organic matter/plants. Mundane beings develop massive tumors and age physically."
    ]
  },

  "HUSK": {
    logo: imgHusk,
    descripcionBase: l === 'es' ? "Deshazte de la presencia y la intención como piel muerta. Deja caparazones a tu paso." : "Shed presence and intent like dead skin. Leave shells in your wake.",
    pasiva: l === 'es' ? "ASÍ AFUERA: No sangras, resistes el dolor mundano y no respiras. Sin presencia psíquica. Imago se convierte en una Cáscara." : "SO WITHOUT: You do not bleed, resist mundane pain, and don't breathe. No psychic presence. Imago becomes a Shell.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "THIN (Transmutar, Área CAT, 1 escena): Adelgaza el aire. Humanos se asfixian, seres sobrenaturales luchan, los incendios se apagan." : "THIN (Transmute, CAT area, 1 scene): Thin the air. Humans asphyxiate, supernatural beings struggle, fires are snuffed out.",
      l === 'es' ? "DISEMBOWEL (Transmutar, Corto, 1/escena): Extrae un órgano vital o recuerdo de un humano, o un componente vital de un objeto (hasta tamaño CAT+1)." : "DISEMBOWEL (Transmute, Short, 1/scene): Pull vital organ or memory from a human, or vital component from an object (up to CAT+1 size).",
      l === 'es' ? "CHAFF (Invocar, Corto): Crea CAT duplicados casi idénticos delgados como el papel. La primera vez que recibes estrés, anúlalo arrugando un husk en su lugar." : "CHAFF (Summon, Short): Create CAT near-identical paper-thin duplicates. First time you take stress, negate it by crumpling a husk instead.",
      l === 'es' ? "MOLT (Instantáneo, 1/misión): Muda de tu piel (cuesta 2 de estrés). Elimina aflicciones/cicatrices/restaura extremidades. Tira PSYCHE o pierde un recuerdo importante." : "MOLT (Instant, 1/mission): Molt from your skin (cost 2 stress). Removes affliction/scars/restores limbs. Roll PSYCHE or lose an important memory.",
      l === 'es' ? "DREAD (Maldición, Distancia CAT, 1 escena): Tú y el objetivo se vuelven incapaces de ver, percibir o comunicarse con nadie más excepto entre ustedes." : "DREAD (Curse, CAT distance, 1 scene): Target and you become unable to see, perceive, or communicate with anyone else except each other."
    ]
  },

  "BONBON": {
    logo: imgBonbon,
    descripcionBase: l === 'es' ? "Uno para mí... ¡y uno para ti y uno para mí!" : "One for me... and one for you and one for me!",
    pasiva: l === 'es' ? "DULCE COMO EL UNIVERSO: Gasta 1 KP para producir un caramelo. Consumirlo alivia 1 estrés (en un 4+). Los poderes infligen el gancho de Sobredosis." : "SWEET AS THE UNIVERSE: Spend 1 KP to produce a small candy. Consuming it relieves 1 stress (on a 4+). Powers inflict Overdose hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CRUNCH (Transmutar, Corto, 1 escena, 1/escena): El objetivo (hasta tamaño CAT) se vuelve metafísicamente comestible. Morderlo lo disuelve como azúcar. Da gancho de Sobredosis." : "CRUNCH (Transmute, Short, 1 scene, 1/scene): Target (up to CAT size) becomes metaphysically edible. Biting dissolves it like sugar. Gives Overdose hook.",
      l === 'es' ? "CAPTIVATE (Transmutar, Corto, 1 escena): Llena un ser/objeto con energía psíquica irresistible. Los seres mundanos se obsesionan y pelean por ello." : "CAPTIVATE (Transmute, Short, 1 scene): Fill a being/object with irresistible psychic energy. Mundane beings become obsessed and fight over it.",
      l === 'es' ? "ADDICTION (Maldición, Corto, 1 escena, 1/descanso): Se activa cuando el ser consume comida/bebida/drogas. Se vuelven impotentemente adictos con fuertes síndromes de abstinencia." : "ADDICTION (Curse, Short, 1 scene, 1/rest): Trigger when being consumes food/drink/drugs. They become helplessly addicted with intense withdrawals.",
      l === 'es' ? "INFLUENCE (Maldición, Área CAT, 1 escena): Todos los seres vivos elegidos se embriagan (borrachos/drogados). Recibe el gancho de Sobredosis para aumentar el CAT." : "INFLUENCE (Curse, CAT area, 1 scene): All living beings of choice become inebriated (drunk/high). Take Overdose hook to increase CAT.",
      l === 'es' ? "SPIKE (Encantar, Corto, Instantáneo, 1/escena): Sobrecarga el sistema nervioso. Mata humanos. Los aliados ganan +1D por pregunta del Admin y reciben ganchos de Sobredosis." : "SPIKE (Charm, Short, Instant, 1/scene): Overload nervous system. Kills mundane humans. Allies gain +1D per Admin question and take Overdose hooks."
    ]
  },

  "MELT": {
    logo: imgMelt,
    descripcionBase: l === 'es' ? "Debilita el mundo a tu alrededor a través de la influencia psíquica corrosiva." : "Weaken the world around you through corrosive psychic influence.",
    pasiva: l === 'es' ? "ASÍ EL ALMA / CÁUSTICA: La influencia psíquica y la sangre son altamente corrosivas. Ataques mundanos que perforan tu piel infligen -1 estrés. Derrite ataduras pequeñas o quema químicamente la piel al toque." : "SO THE SOUL / CAUSTIC: Psychic influence and blood are highly corrosive. Mundane attacks piercing your skin deal -1 stress. Melt small bindings or chemically burn skin on touch.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "TOXIN (Invocar, Toque): Produce una potente neurotoxina (Paralizante, Alucinógeno, o Letal) desde tu piel para afectar a objetivos al contacto/consumo." : "TOXIN (Summon, Touch): Produce a potent neurotoxin (Paralytic, Hallucinogen, or Lethal) from your skin to affect targets upon contact/consumption.",
      l === 'es' ? "SOFTEN (Maldición, Toque): Moldea la mente de alguien. Toca a un humano para que sea incapaz de enfocarse en otra cosa que no seas tú, haciéndolo susceptible a sugerencias." : "SOFTEN (Curse, Touch): Mold someone's mind. Touch a mundane human to make them unable to focus on anything but you, making them susceptible to suggestions.",
      l === 'es' ? "SLIP (Encantar, 1/escena): Disuelve tu presencia. Forma una membrana psíquica resbaladiza, haciéndote imposible de contener y difícil de percibir." : "SLIP (Charm, 1/scene): Dissolve your presence. Form a slippery psychic membrane, making you impossible to restrain and hard to perceive or focus on.",
      l === 'es' ? "CLOUD (Transmutar, Área CAT, 1 escena): Esparce influencia corrosiva en el aire. Objetos/estructuras mundanas se degradan y desprenden; respirar es doloroso." : "CLOUD (Transmute, CAT Area, 1 scene): Spread corrosive influence in the air. Mundane objects/structures degrade and slough off; breathing is painful.",
      l === 'es' ? "CAUSTIC SPRAY (Activo): Recibe 1d3+1 estrés (reducido por lesiones) para morderte la boca y rociar sangre altamente corrosiva que quema/disuelve objetivos." : "CAUSTIC SPRAY (Active): Take 1d3+1 stress (reduced by injuries) to bite your mouth and spray highly corrosive blood that burns/dissolves targets."
    ]
  },

  "CONQUEST": {
    logo: imgConquest,
    descripcionBase: l === 'es' ? "Toma el control. Es lo que hace tu especie." : "Take control. It's what your kind does.",
    pasiva: l === 'es' ? "CABALLO BLANCO: Objetos pequeños de tu propiedad o cosas que sostengas en la mano no te pueden ser quitados por ningún medio." : "WHITE HORSE: Small objects you have ownership over or things you are holding in your hand cannot be taken away from you by any means.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "TAME (Maldición, Corto, 1 escena): Toma el control de rastros (talismán combinado <= CAT+1), un errante (CAT <= al tuyo), o animales mundanos. Te tratan como amigo/aliado." : "TAME (Curse, Short, 1 scene): Take control of traces (combined talisman <= CAT+1), a drifter (CAT <= yours), or mundane animals. They treat you as a friend/ally.",
      l === 'es' ? "PESTILENCE (Maldición, Área CAT+2, 1/misión): Controla los patógenos en la piel de un objetivo para causar una enfermedad grave que se propaga rápidamente a todos los humanos mundanos en el área." : "PESTILENCE (Curse, CAT+2 area, 1/mission): Control pathogens on a target's skin to cause a severe disease that rapidly spreads to all mundane humans in the area.",
      l === 'es' ? "COMMAND (Maldición, Lejos, 1 escena): Emite un comando (Congelar, Soltar, Acercarse, Huir) a un grupo de humanos de tamaño CAT o a un solo ser sobrenatural." : "COMMAND (Curse, Far, 1 scene): Issue a command (Freeze, Drop, Approach, Flee) to a CAT-sized group of humans or a single supernatural being.",
      l === 'es' ? "ANCHOR (Transmutar, Corto, 1 escena): Crea una zona de presión abrumadora (Área CAT). A los objetivos les resulta difícil moverse. Salir del área cuesta 1d3+1 estrés." : "ANCHOR (Transmute, Short, 1 scene): Create a zone of overwhelming pressure (CAT area). Targets find it difficult to move. Leaving the area costs 1d3+1 stress.",
      l === 'es' ? "TERRITORY (Área CAT+1, 1 escena, 1/descanso): Designa un área como tu territorio. Las criaturas sobrenaturales saben instintivamente que te pertenece; los humanos actúan con deferencia." : "TERRITORY (CAT+1 area, 1 scene, 1/rest): Designate an area as your territory. Supernatural creatures instinctively know it belongs to you; humans act in deference."
    ]
  },

  "WAR": {
    logo: imgWar,
    descripcionBase: l === 'es' ? "Haz la guerra con violencia abrumadora. Es lo que hace tu especie." : "Wage war with overwhelming violence. It's what your kind does.",
    pasiva: l === 'es' ? "CABALLO ROJO: Todas las armas que empuñas tienen un bono de +1 en su puntuación CAT. Atrae telequinéticamente armas sueltas dentro de corta distancia a tus manos." : "RED HORSE: All weapons you wield have a +1 bonus to their CAT score. Telekinetically pull loose weapons within close distance to your hands.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "DETONATE (Instantáneo, Distancia CAT, 1/escena): Haz explotar un punto en un área CAT+1 (mín CAT 2). Evapora objetos mundanos y es instantáneamente fatal para humanos." : "DETONATE (Instant, CAT Distance, 1/scene): Make a point explode in a CAT+1 area (min CAT 2). Evaporates mundane objects and is instantly fatal to humans.",
      l === 'es' ? "TACTICUS (Encantar, 1/descanso): Sin costo de explosión. Simula la batalla en tu mente para predecir movimientos del oponente. Gana +1D o tira el dado de riesgo junto con el Admin." : "TACTICUS (Charm, 1/rest): No burst cost. Simulate the battle in your mind to predict opponent's moves. Gain +1D or roll the risk die alongside the Admin.",
      l === 'es' ? "SPEAR (Instantáneo, 1/escena): Impúlsate a velocidad mach hasta distancia CAT. Atraviesa paredes/criaturas sin recibir daño físico." : "SPEAR (Instant, 1/scene): Propel yourself at mach speed up to CAT distance. Break through walls/creatures without taking physical damage.",
      l === 'es' ? "WEAPON (Transmutar, Toque, 1 escena): Convierte cualquier objeto mundano en un arma sobrenatural (CAT = tuyo, Talismán = CAT+2). Destruida cuando el talismán se llena." : "WEAPON (Transmute, Touch, 1 scene): Turn any mundane object into a supernatural weapon (CAT = yours, Talisman = CAT+2). Destroyed when talisman fills.",
      l === 'es' ? "BELLUM (Área CAT+1, 1 escena, 1/descanso): Llena a los seres vivos de ira/violencia extrema. Se atacan mutuamente y su CAT físico aumenta en 1." : "BELLUM (CAT+1 Area, 1 scene, 1/rest): Fill living beings with extreme anger/violence. They attack each other and their physical CAT increases by 1."
    ]
  },

  "FAMINE": {
    logo: imgFamine,
    descripcionBase: l === 'es' ? "Mata de hambre al mundo de todo lo significativo. Es lo que hace tu especie." : "Starve the world of everything meaningful. It's what your kind does.",
    pasiva: l === 'es' ? "CABALLO NEGRO: Manteniendo contacto visual, sabes instintivamente qué es lo que más desea una persona. Gana +1D en tu próxima tirada para aprovecharte de eso." : "BLACK HORSE: By maintaining eye contact, instinctively know what a person desires most. Gain +1D on your next roll to take advantage of it.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "EMPTY (Maldición, Corto, Hasta descansar): Haz que una cantidad CAT de seres vivos experimenten anhedonia extrema (falta de alegría), volviéndolos letárgicos y susceptibles." : "EMPTY (Curse, Short, Until rest): Cause a CAT amount of living beings to experience extreme anhedonia (lack of joy/satisfaction), making them lethargic and susceptible.",
      l === 'es' ? "AMICIDE (Maldición, 1 escena, 1/descanso): Induce canibalismo incontrolable e inanición en criaturas en rango, haciéndolas devorarse entre sí." : "AMICIDE (Curse, 1 scene, 1/rest): Induce uncontrollable cannibalism and starvation on creatures in range, making them devour each other.",
      l === 'es' ? "SCARCITY (Transmutar, Área CAT+2, Hasta Descansar, 1/misión): Sin costo de explosión. Drena por completo el área de recursos (munición, comida, agua, electricidad desaparecen)." : "SCARCITY (Transmute, CAT+2 area, Until Rest, 1/mission): No burst cost. Completely drain the area of resources (ammo, food, water, electricity disappear).",
      l === 'es' ? "DESICCATE (Instantáneo, Área CAT+1): Seca la vitalidad del área. Mata vida vegetal, elimina el agua y convierte a criaturas mundanas en cáscaras secas." : "DESICCATE (Instant, CAT+1 area): Dry out the area's vitality. Kills plant life, removes water, and turns mundane creatures into dried husks.",
      l === 'es' ? "FLOCK (Invocar, Distancia CAT, Instantáneo): Llama plagas/cuervos/insectos para devorar la carne de un objetivo hasta el hueso." : "FLOCK (Summon, CAT distance, Instant): Call pests/crows/insects to devour a target's flesh down to the bone."
    ]
  },

  "DEATH": {
    logo: imgDeath,
    descripcionBase: l === 'es' ? "Arrastra todo hacia su justo final. Es lo que hace tu especie." : "Drag everything towards its rightful end. It's what your kind does.",
    pasiva: l === 'es' ? "CABALLO PÁLIDO: Controla la fuerza vital humana para dejarles vivir más tiempo, o 1/descanso matar al instante a un humano tocado. Reacciona a la muerte de un aliado gastando todas las explosiones para hacer literalmente un 'trato con la muerte'." : "PALE HORSE: Control human life force to let them survive longer, or 1/rest instantly kill a touched human. React to ally death by spending all bursts to make a literal 'deal with death'.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SAP (Instantáneo, Corto): Sifona fuerza vital psíquica. Inflige cortes al talismán de un objetivo y quita estrés a ti/aliados igual a cortes infligidos +1." : "SAP (Instant, Short): Siphon psychic life force. Deal slashes to a target's talisman and remove stress from yourself/allies equal to slashes dealt +1.",
      l === 'es' ? "ENTROPY (Transmutar, Área CAT, 1 escena): Acelera el tiempo para seres/objetos mundanos. Humanos envejecen, animales mueren, objetos se oxidan/fallan." : "ENTROPY (Transmute, CAT area, 1 scene): Accelerate time for mundane beings/objects. Humans age/expire, animals die, objects rust/malfunction.",
      l === 'es' ? "OBLITERATION (Instantáneo, Distancia CAT, 1/escena): Elimina un pedazo del mundo (hasta tamaño CAT) de la existencia. Borra luz, calor, materia orgánica por completo." : "OBLITERATION (Instant, CAT distance, 1/scene): Remove a chunk of the world (up to CAT size) from existence. Erases light, heat, organic matter completely.",
      l === 'es' ? "EMPATHY (Instantáneo, Área CAT, 1/descanso): Se activa cuando un ser muere cerca de ti. Todo humano mundano en el área muere exactamente de la misma manera que murió el objetivo." : "EMPATHY (Instant, CAT area, 1/rest): Trigger when a being dies near you. Every mundane human in the area dies in the exact same way the target died."
    ]
  },

  "PANDORA": {
    logo: imgPandora,
    descripcionBase: l === 'es' ? "Un vínculo construido por cadenas y desconfianza. Pronuncias una frase en un idioma que tu compañero habla con fluidez." : "A bond built by shackles and mistrust. You utter a phrase in a language your buddy is fluent in.",
    pasiva: l === 'es' ? "BUDDY: Posees un objeto con un Compañero (Buddy) sintiente. Los poderes solo funcionan si lo llevas. Buddy interviene; obedecerle otorga +1D." : "BUDDY: You own an object with a sentient Buddy. Powers only work if carrying it. Buddy interjects; abiding by it grants +1D.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "HEX (Maldición, 1 escena, 1/escena): 'Cuando tú [Acción], Dios te hará [Maldición]'. Si el objetivo realiza la acción, sufre la maldición." : "HEX (Curse, 1 scene, 1/scene): 'When you [Action], God will make you [Curse]'. If target does the action, they suffer the curse.",
      l === 'es' ? "SENSORIAL (Instantáneo, Rango CAT): Buddy ayuda a encontrar una entidad. Responde preguntas para obtener información detallada sobre su ubicación/estado." : "SENSORIAL (Instant, CAT range): Buddy helps find an entity. Answer questions (color, physiognomy, fears) to get detailed location/state info.",
      l === 'es' ? "TRANSFORM (Transmutar, Personal, 1 escena, 1/descanso): Gasta todas las explosiones. El artefacto se fusiona con tu ropa, dándote un traje y un arma sobrenatural." : "TRANSFORM (Transmute, Self, 1 scene, 1/rest): Spend all bursts. Artifact fuses to clothes, giving you a chosen outfit and a supernatural weapon (CAT potency).",
      l === 'es' ? "REALM (Maldición, 1/descanso): Envíate a ti o a objetivos CAT a un reino de sombras. Puedes proponer un juego 50/50 para enviarlos a ellos en lugar de a ti." : "REALM (Curse, 1/rest): Send yourself or CAT targets into a shadowy realm. Can propose a 50/50 game to send them instead of you.",
      l === 'es' ? "SHED (Maldición, Toda la Cacería, 1/cacería): El artefacto anima una cantidad CAT de cadáveres. Son leales a ti (o al Buddy si está presente)." : "SHED (Curse, Whole Hunt, 1/hunt): Artifact animates a CAT amount of corpses. They are loyal to you (or the Buddy if present).",
      l === 'es' ? "DISLOCATE (Transmutar, Personal, 1 escena): Afloja tendones/huesos para volverte anormalmente alto/largo (hasta tamaño CAT) o cultivar raíces en superficies." : "DISLOCATE (Transmute, Self, 1 scene): Loosen tendons/bones to grow freakishly tall/long (up to CAT size) or grow roots into surfaces."
    ]
  },

  "ROT": {
    logo: imgRot,
    descripcionBase: l === 'es' ? "No importa adónde habrías ido, al Cielo o al Infierno. Tu gracia te impidió tener libertad." : "It doesn't matter where you would have gone, Heaven or Hell. Your grace stopped you from having freedom.",
    pasiva: l === 'es' ? "SLASHER: Eres un cadáver tambaleante. Crea un talismán de DESAFÍO A LA MUERTE (segmentos = CAT). Córtalo cuando mueras para revivir. Llenarlo te mata permanentemente." : "SLASHER: You are a stumbling corpse. Create a DEATH DEFIANCE talisman (segments = CAT). Slash it when you die to revive. Filling it permanently kills you.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "COSTUME (Transmutar, Personal, Cacería): Crea un traje carnoso para ocultar tu verdadera naturaleza. Protege tu identidad pero es incómodo y limita acciones." : "COSTUME (Transmute, Self, Hunt): Create a fleshy suit to hide your true nature. Protects your identity but is uncomfortable and limits certain actions.",
      l === 'es' ? "MESH (Transmutar, Personal): Marchítate en sangre/músculo y reconstrúyete instantáneamente en cualquier punto del rango CAT donde esté presente tu sangre." : "MESH (Transmute, Self): Wither into blood/sinew and rebuild yourself instantly at any point in CAT range where your blood is present.",
      l === 'es' ? "REMNANTS (Invocar, Objetivos CAT, Escena): Desentierra almas de vuelta como apariciones fantasmales. Pueden revelarse a humanos y poseer objetos." : "REMNANTS (Summon, CAT targets, Scene): Dig back souls as ghostly apparitions. They can reveal themselves to humans and possess objects.",
      l === 'es' ? "FEAST (Encantar, Personal, Hasta descansar, 1/cacería): Desprende piel para sangrar una sangre dulce y adictiva. Alimentar a los aliados limpia 1 de estrés por persona." : "FEAST (Charm, Self, Until rest, 1/hunt): Shed skin/muscles to bleed a sweet addicting blood. Feeding allies clears 1 stress per person."
    ]
  },

  "ANGLER": {
    logo: imgAngler,
    descripcionBase: l === 'es' ? "Los cazadores trabajan por la gloria; los Pescadores (Anglers) trabajan por sustento." : "Hunters work for glory; Anglers work for sustenance.",
    pasiva: l === 'es' ? "LADO POSITIVO: Mantén múltiples efectos de Invocación activos reduciendo su CAT en 1. Ignorar esta penalización requiere una tirada de 1d6 (en 4-, invoca un errante hostil)." : "SILVER LINING: Keep multiple Summon effects active by reducing their CAT by 1. Ignoring this penalty requires a 1d6 roll (on 4-, summon a hostile drifter).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "BUBBLES (Hasta descansar, Corto): Invoca burbujas CAT. Consumen objetos mundanos al contacto y flotan. Se revientan con cortes/estrés." : "BUBBLES (Until rest, Short): Summon CAT bubbles. They consume mundane objects on contact and float. Popped by slashes/stress.",
      l === 'es' ? "VESSEL (Invocar Transmutar, Toque, 1/cacería): Moldea el mar en un recipiente humano vacío como de arcilla. Realiza tareas simples y repite el conocimiento imbuido." : "VESSEL (Summon Transmute, Touch, 1/hunt): Mold sea into an empty clay-like human vessel. Performs simple mindless tasks and repeats imbued knowledge.",
      l === 'es' ? "FOUNTAIN (1 escena, Toque, 1/descanso): Talla un pilar de agua oscura (altura hasta CAT+2). Permite flotar de forma segura y ver/entrar a otros constructos psíquicos." : "FOUNTAIN (1 scene, Touch, 1/rest): Carve a pillar of dark water (up to CAT+2 height). Allows safe floating and viewing/entering other psychic constructs.",
      l === 'es' ? "SHOAL (Invocar, Corto, Hasta descansar): Invoca un banco de pequeños errantes que cubren tu rostro/rasgos identificables y a CAT individuos. (Talismán ejecución CAT)." : "SHOAL (Summon, Short, Until rest): Summon a shoal of small drifters that cover up your face/identifiable features and CAT other individuals. (Execution talisman CAT).",
      l === 'es' ? "BAIT (Maldición, Toque, Hasta descansar): Ve a través de los ojos de CAT objetivos. Siente sus sensaciones, y puedes usar habilidades de Angler a través de ellos." : "BAIT (Curse, Touch, Until rest): See through the eyes/grace of CAT targets. Feel their sensations, and you can use Angler abilities through them."
    ]
  },

  "CYCLE": {
    logo: imgCycle,
    descripcionBase: l === 'es' ? "La Tierra se mueve en ciclos alrededor del sol. Tú te mueves en círculos alrededor de los muertos." : "Earth moves in cycles around the sun. You move in circles around the dead.",
    pasiva: l === 'es' ? "VALQUIRIA: Tienes un vehículo psíquico motorizado (Carroza). Alcanza hasta velocidad CAT. Tiene un talismán de cortes CAT (cuesta todos los estallidos o 1 dado de descanso repararlo)." : "VALKYRIE: You have a motorized psychic vehicle (Chariot). Goes up to CAT speed. Has a CAT slashes talisman (costs all bursts or 1 rest die to fix).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "RADAR (Transmutar, Extremo, Hasta descansar): Deja un objeto (<1 KP) con alguien para rastrearlo en GPS. Activo: La Carroza se conduce automáticamente hacia el objetivo." : "RADAR (Transmute, Extreme, Until rest): Leave an item (<1 KP) with someone to track them on GPS. Active: Chariot drives itself to the target automatically.",
      l === 'es' ? "OVERWHELM (Encantar, Personal/CHARIOT, 1/escena): Invoca a tu yo del futuro conduciendo a máxima velocidad para actuar dos veces. Luego gasta una explosión para viajar al pasado y cumplir el bucle." : "OVERWHELM (Charm, Self/CHARIOT, 1/scene): Summon future self driving at top speed to act twice. Later, spend a burst to travel back in time and fulfill the loop.",
      l === 'es' ? "GRIP (Encantar, CHARIOT, Instantáneo): Desafía la gravedad (conduce en paredes/techos/líquidos) mientras te mueves. Activo: Conduce sobre superficies inestables (gases, personas)." : "GRIP (Charm, CHARIOT, Instant): Defy gravity (drive on walls/ceilings/liquids) while moving. Active: Drive on unstable surfaces (gases, people).",
      l === 'es' ? "GEAR (Encantar, CHARIOT, Escena): Cambia a una marcha especial alcanzando velocidad CAT+PSYCHE. Chocar por encima de velocidad CAT 7 es muerte instantánea e inevitable." : "GEAR (Charm, CHARIOT, Scene): Shift to a special gear reaching CAT+PSYCHE speed. Crashing above CAT 7 speed is instant unavoidable death.",
      l === 'es' ? "GO BIG GO HOME (Invocar, Corto, Escena, 1/descanso): Invoca una señal de tráfico psíquica. Cualquiera que la desafíe debe tirar PSYCHE para romper la regla." : "GO BIG GO HOME (Summon, Short, Scene, 1/rest): Summon a psychic traffic sign (No Parking, Speed Limit, Dead End). Anyone defying it must roll PSYCHE to break the rule."
    ]
  },

  "LENS": {
    logo: imgLens,
    descripcionBase: l === 'es' ? "Disparo tras disparo hasta que esté hecho." : "Blast after blast until it is done.",
    pasiva: l === 'es' ? "MODS DE ARMA/PISTOLA: Reemplaza Blast con GUN. Gasta una explosión para invocar un arma de fuego espectral. Modifica pistolas con partes psíquicas (Gana un espacio de mod por habilidad Lens)." : "GUN / WEAPON MODS: Replace Blast with GUN. Spend a burst to summon a spectral firearm (Stats scale with CAT). Has Ammo Shortage talisman. Modify guns with psychic parts (Gain a mod spot per Lens ability).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "ELIMINATE (Instantáneo, rango GUN): Borra cualquier rastro de existencia de la realidad. Objetivo CAT <= al tuyo. Si el ataque no mata, sufre la mitad de cortes infligidos como estrés." : "ELIMINATE (Instant, GUN range): Erase any trace of existence from reality. Target CAT <= yours. If attack doesn't kill, suffer half slashes dealt as stress.",
      l === 'es' ? "PREDATOR EYES (Una vez por descanso, rango GUN): Congela la imagen de los objetivos. Apunta a la mitad de objetivos CAT, dispara instantáneamente y siempre acierta en objetos inanimados." : "PREDATOR EYES (Once per rest, GUN range): Freeze image of targets. Aim at 1/2 CAT targets, instantly fire and always hit inanimate objects.",
      l === 'es' ? "SIGNAL (Invocar, Instantáneo, rango GUN): Vincula la presencia psíquica de un objetivo dispuesto a una bala. El objetivo se teletransporta a donde golpee la bala." : "SIGNAL (Summon, Instant, GUN range): Link psychic presence of a willing target to a bullet. Target teleports to where bullet hits.",
      l === 'es' ? "SENTRY (Transmutar, corto, 1 escena): Convierte la pistola invocada en torreta psíquica automática. Mantiene mods. Dispara automáticamente (Talismán de ejecución CAT)." : "SENTRY (Transmute, short, 1 scene): Turn summoned gun into automatic psychic turret. Keeps mods. Shoots automatically (Execution talisman CAT).",
      l === 'es' ? "MARKED (Instantáneo, rango GUN): Controla la trayectoria exacta de las balas/proyectiles remotamente. La bala disminuye a velocidad CAT mientras es controlada." : "MARKED (Instant, GUN range): Control exact trajectory of bullets/projectiles remotely. Bullet slows to CAT speed while controlled."
    ]
  },

  "DATA": {
    logo: imgData,
    descripcionBase: l === 'es' ? "El internet no fue inventado, fue descubierto." : "The internet was not invented, it was discovered.",
    pasiva: l === 'es' ? "Uh Oh! :( : Al usar una habilidad Data, sufre 2 de estrés para aumentar CAT hasta +1. Si eres herido por blasfemia Data, sufres fallo fatal de sistema (inconsciente por la escena)." : "Uh Oh! :( : When using a Data ability, suffer 2 stress to increase CAT up to +1. If injured by Data blasphemy, suffer fatal system failure (unconscious for scene).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "MEMETICS X (Una vez por escena, Maldición): Fuerza ventanas emergentes (pop-ups) en las mentes de CAT objetivos. Sobrecarga con anuncios reemplazando vista, oído o voz." : "MEMETICS X (Once a scene, Curse): Force pop-ups in CAT targets' minds. Overload with ads replacing sight, hearing, or voice. Lasts 1/2 CAT minutes.",
      l === 'es' ? "RECORD (Instantáneo, Personal, Transmutar): Graba información que presencias. Crea una cinta de video/CD expulsado de tu cara. Aliados pueden rehacer pruebas de percepción fallidas viéndolo." : "RECORD (Instant, Self, Transmute): Record information you witness. Create a video tape/CD ejected from your face. Allies can redo failed perception tests by watching it.",
      l === 'es' ? "SPYWARE (Escena, Rango CAT): Sumerge tu conciencia en un objeto tecnológico. Salta entre objetos conectados. Recibe estrés para controlar el objeto." : "SPYWARE (Scene, CAT range): Submerge consciousness into a technological object. Jump between connected objects. Take stress to control the object.",
      l === 'es' ? "FIREWALL (Corto, Invocar, 1 escena, 1/descanso): Establece un bloqueo protegiendo a CAT individuos. Reacciona al estrés contraatacando con ataques cibernéticos/electricidad." : "FIREWALL (Short, Summon, 1 scene, 1/rest): Set up blockade protecting CAT individuals. React to stress by counterattacking with cybernetic attacks/electricity.",
      l === 'es' ? "CALCULUS (Encantar, escena, personal): Procesa información como cadenas de datos. Mide velocidad/ángulos, calcula fuerza requerida, procesa información a velocidad CAT." : "CALCULUS (Charm, scene, self): Process info as data strings. Measure velocity/angles, calculate required force, process info at CAT speed."
    ]
  },

  "CARNAGE": {
    logo: imgCarnage,
    descripcionBase: l === 'es' ? "Ladra y gruñe al canto de las sirenas." : "Bark and snarl at the sirens song.",
    pasiva: l === 'es' ? "SED DE SANGRE: Gana gancho de Berserk tras acciones agresivas. Con 3 ganchos, entras en Berserk (pierdes el control, buscas violencia, infliges +1 corte con arma de servicio)." : "BLOODLUST: Gain Berserk hook after aggressive actions (clear on rest). At 3 hooks, go Berserk (lose control, seek violence, inflict +1 slash with service weapon).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "ENGULF (Instantáneo, corto): La mirada de odio convierte un objeto tamaño CAT en cenizas al instante. Un CAT más alto se desvanece lentamente al final de la escena." : "ENGULF (Instant, short): Hate stare turns CAT-sized object to ash instantly. Higher CAT fades slowly by end of scene.",
      l === 'es' ? "BLOODY MESS (Encantar, instantáneo, personal): Describe la evisceración de humano/rastro en la ejecución. Desencadena lucha o huida. Inflige +1 corte a objetivos asustados." : "BLOODY MESS (Charm, instant, self): Describe evisceration of human/trace upon execution. Triggers fight or flight. Deal +1 slash to afraid targets.",
      l === 'es' ? "EVISCERATE (Instantáneo, Área 1/2 CAT, 1/descanso): Gasta explosión para un poderoso golpe mundano. Gana +1D por pregunta del Admin. La onda de choque destruye el área." : "EVISCERATE (Instant, 1/2 CAT area, 1/rest): Spend burst for a powerful mundane strike. Gain +1D per Admin question. Shockwave destroys area.",
      l === 'es' ? "DEVOUR (Maldición, Instantáneo, 1/descanso): Intimida a un ser vivo para que obedezca una orden simple. Se vuelven hostiles después." : "DEVOUR (Curse, Instant, 1/rest): Intimidate a living being to obey a simple command. They become hostile afterward.",
      l === 'es' ? "SEETHE (Invocar, escena, corto): Irradia nube de ira de fuego púrpura. Seres psíquicamente sensibles dentro sienten una urgencia incontrolable de matar." : "SEETHE (Summon, scene, short): Irradiate purple fiery rage cloud. Psychically sensitive beings inside feel uncontrollable urge to kill."
    ]
  },

  "LEECH": {
    logo: imgLeech,
    descripcionBase: l === 'es' ? "El único talismán que necesitas es aquel que lo consume todo." : "The one talisman you need is that which consumes all.",
    pasiva: l === 'es' ? "CAMALEÓN: Crea Talismán Mímico al inicio de la cacería. Gasta una explosión para cortarlo y usar CUALQUIER habilidad de blasfemia vista en esta cacería." : "CHAMELEON: Create Mimic Talisman (CAT segments) at start of hunt. Spend a burst to slash it and use ANY blasphemy ability seen this hunt.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "UNSEEN (Encantar, personal, escena): Mézclate como un camaleón. Los humanos mundanos no pueden detectarte si te quedas quieto." : "UNSEEN (Charm, self, scene): Blend in like a chameleon. Mundane humans cannot detect you if still.",
      l === 'es' ? "MOLD (Transmutar, personal, escena): Remodela tu cara como arcilla con la apariencia de cualquier persona o entidad vista en esta cacería." : "MOLD (Transmute, self, scene): Reshape your face like clay into the visage of any person or entity seen this hunt.",
      l === 'es' ? "STARVE (Maldición, Corto, 1/descanso): Mata de hambre de emoción a humanos/psíquicos, dejándolos completamente insensibles y racionales hasta el final de la escena." : "STARVE (Curse, Short, 1/rest): Starve humans/psychics of emotion, rendering them completely numb and rational until end of scene.",
      l === 'es' ? "PICKPOCKET (Maldición, toque, 1/descanso): Roba un objeto/órgano directamente de un objetivo. Los órganos esenciales siguen funcionando como si estuvieran dentro. Regresa al final de la escena." : "PICKPOCKET (Curse, touch, 1/rest): Rob an object/organ directly from a target. Essential organs keep working as if inside. Returns at scene end.",
      l === 'es' ? "MIRAGE (Maldición, rango CAT, escena): Sumerge a CAT personas en una Alucinación compartida superpuesta a la realidad. Los objetivos caen insensibles." : "MIRAGE (Curse, CAT range, scene): Immerse CAT people in a shared Hallucination overlaid on reality. Targets fall insensate."
    ]
  },

  "BLOOD": {
    logo: imgBlood,
    descripcionBase: l === 'es' ? "Manipula las venas rojas, el dulce néctar de la vida eterna." : "Manipulate the red veins, the sweet nectar of life eternal.",
    pasiva: l === 'es' ? "HEMÓFAGO: Bebe sangre para conocer la ubicación del objetivo y ganar telepatía menor (la potencia disminuye con la edad de la sangre)." : "HEMOPHAGE: Drink blood to tell target's location and gain minor telepathy (potency decreases with blood age).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "CAVALRY (Instantáneo, Distancia CAT+2): Embiste en línea recta hacia un exorcista aliado, causando destrucción pero nunca dañando al objetivo." : "CAVALRY (Instant, CAT+2 distance): Rampage in a straight line towards an allied exorcist, causing destruction but never harming the target.",
      l === 'es' ? "BLOODBAG (Invocar, Adyacente, Hasta descansar): Reanima un cadáver en un familiar. Disuélvelo para curar a un aliado 1d3+1 estrés." : "BLOODBAG (Summon, Adjacent, Until rest): Reanimate a corpse into a familiar (CAT talisman, 1/2 CAT capabilities). Dissolve it to heal an ally 1d3+1 stress.",
      l === 'es' ? "COAGULATE (Maldición, Corto, 1 Escena): Espesa la sangre para controlar funciones motoras. Otorga talismán de 3 cortes para controlarlos. Córtalo para +1D para los aliados." : "COAGULATE (Curse, Short, 1 Scene): Thicken blood to control motor functions. Grant 3-slash talisman to control them. Slash it for +1D for allies.",
      l === 'es' ? "BUBBLE (Instantáneo, Personal): Crea una burbuja flotante de sangre tamaño CAT. Estalla al contacto sólido, cegando cerca. Estalla temprano si te hieren." : "BUBBLE (Instant, Self): Create a CAT-sized hovering bubble of blood. Pops on solid contact, blinding nearby. Pops early if injured.",
      l === 'es' ? "HARDENED (Transmutar, Corto, 1 Escena): Crea estructuras de sangre endurecida (Tamaño CAT, CAT+2 HP, soporta 10 ton por CAT). Se derrite en el agua." : "HARDENED (Transmute, Short, 1 Scene): Create hardened blood structures (CAT size, CAT+2 HP, supports 10 tons per CAT). Melts in water."
    ]
  },

  "ROTATE": {
    logo: imgRotate,
    descripcionBase: l === 'es' ? "Viaja hacia el infinito a escalas inigualables y que superan todas las expectativas." : "Ride towards infinity at scales unmatched and exceeds all expectations.",
    pasiva: l === 'es' ? "SOCIOS: Gira un objeto esférico para aumentar exponencialmente el CAT del siguiente poder Rotate. Gana gancho de Infinito (pérdida de estabilidad/precisión)." : "PARTNERS: Spin a spherical object to exponentially increase next Rotate power CAT (up to 7) and +1D per 5 secs/1 round. Gains Infinity hook (loss of stability/precision).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "TILT (Transmutar, Instantáneo, Adyacente): Toca al objetivo de hasta tamaño CAT. Cambia su ángulo de gravedad por unos momentos, desorientándolos/dañándolos." : "TILT (Transmute, Instant, Adjacent): Touch target up to CAT size. Change their angle of gravity for a few moments, disorienting/harming them.",
      l === 'es' ? "SPIN (Maldición, Corto, 1 Escena, 1/Descanso): Haz girar CAT objetos sueltos a alta velocidad. Los aliados pueden pisarlos o destruirlos para volar distancia CAT+2/defenderse." : "SPIN (Curse, Short, 1 Scene, 1/Rest): Spin CAT loose objects at high speed. Allies can step on them or destroy them to fly CAT+2 distance/defend.",
      l === 'es' ? "TWIST (Instantáneo, Corto): Lanza el objeto Socio para torcer la rotación de las extremidades CAT en direcciones perturbadoras." : "TWIST (Instant, Short): Throw Partner item to twist rotation of CAT limbs in disturbing directions.",
      l === 'es' ? "ROULETTE (Instantáneo, Personal): Añade PSYCHE a la tirada en lugar de +1D (hasta CAT-2 veces). Los resultados de '1' infligen 1 estrés irreductible." : "ROULETTE (Instant, Self): Add PSYCHE to roll instead of +1D (up to CAT-2 times). Results of '1' deal 1 irreducible stress.",
      l === 'es' ? "LOOP (Personal, 1 escena, 1/descanso): Crea bucle de retroalimentación. Si una tirada de bucle acierta triples, gana +1D gratis en tiradas o regenera explosiones psíquicas por 9m16s." : "LOOP (Self, 1 scene, 1/rest): Create feedback loop. If a looping roll (+1D) hits triples, gain free +1D on rolls or regen psyche bursts for 9m16s."
    ]
  },

  "CUISINE": {
    logo: imgCuisine,
    descripcionBase: l === 'es' ? "Haz de cualquier cosa un buffet delicioso abriendo tu propia cocina." : "Make anything a delicious buffet by opening your very own kitchen.",
    pasiva: l === 'es' ? "GRAN CHEF: +1 KP. Abre la cocina durante el descanso para gastar KP en platos psíquicos (1 KP: Recupera KP, 2 KP: Limpia sin, 3 KP: Limpia aflicción)." : "GRAND CHEF: +1 KP. Open kitchen during rest to spend KP on psychic dishes (1 KP: Regain KP, 2 KP: Clear sin, 3 KP: Clear affliction).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SEASONING (Maldición, Adyacente): Aplica efectos (Picante/Salado/Dulce/Ahumado) a las mentes u objetos de los objetivos de forma literal o metafórica." : "SEASONING (Curse, Adjacent): Apply effects (Spicy/Salty/Sweet/Smoked) to targets' minds or objects literally/metaphorically.",
      l === 'es' ? "STORAGE (Instantáneo, Personal): Saca ingredientes/carne mundanos de la cocina (1 KP). Después de 3+ KP, recibe 1 de estrés no letal por objeto." : "STORAGE (Instant, Self): Pull mundane ingredients/meat from kitchen (1 KP). After 3+ KP, take 1 nonlethal stress per item.",
      l === 'es' ? "CUTLERY (Instantáneo, Corto): Desata cortes psíquicos indiscriminados y parcialmente invisibles. Controla área/objetivos/visibilidad con los éxitos." : "CUTLERY (Instant, Short): Unleash indiscriminate, partially invisible psychic cuts. Control area/targets/visibility with successes.",
      l === 'es' ? "FRIDGE (Encantar, Adyacente, Instantáneo): Congelación rápida de materia viva para pausar condición/lesiones/ganchos/aflicciones por 1.5 escenas CAT." : "FRIDGE (Charm, Adjacent, Instant): Flash-freeze living matter to pause condition/injuries/hooks/afflictions for 1.5 CAT scenes.",
      l === 'es' ? "OVEN (Maldición, Corto, 1 Escena): Cocina lentamente a objetivos CAT. La temperatura aumenta, encendiendo al objetivo y el entorno. Recibe 1 corte por ronda en conflicto." : "OVEN (Curse, Short, 1 Scene): Slowly cook CAT targets. Temperature rises steadily, igniting target and surroundings. Takes 1 slash per round in conflict."
    ]
  },

  "EGOISM": {
    logo: imgEgoism,
    descripcionBase: l === 'es' ? "Revela el verdadero yo, desenmascara tus males." : "Reveal the true self, unmask your evils.",
    pasiva: l === 'es' ? "SUPERYÓ: +1 al límite de desbordamiento de sin. Reduce el sin en 2 en lugar de reducirlo a la mitad. Toma sin de los aliados cercanos." : "SUPEREGO: +1 sin overflow cap. Reduce sin by 2 instead of halving. Take sin from nearby allies attempting to use it.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      l === 'es' ? "SWALLOW (Instantáneo, Adyacente): Traga el gancho, aflicción o lesión de un aliado. Si ya tienes la aflicción, recibes 1d3+1 de sin." : "SWALLOW (Instant, Adjacent): Swallow an ally's hook, affliction, or injury. If you already have the affliction, take 1d3+1 sin.",
      l === 'es' ? "IDLE (Encantar, Personal, 1 Escena): Pon el alma de los objetivos CAT en tranquilidad ociosa. Resiste sustancias/ilusiones, pero las actividades físicas se vuelven difíciles." : "IDLE (Charm, Self, 1 Scene): Put soul of CAT targets in idle tranquility. Resist mind-altering substances/illusions, but physical activities become hard.",
      l === 'es' ? "ENTANGLE (Invocar, Corto, 1 Escena): Ancla tu alma en el reino mortal. Puedes controlarla como una extensión, pero comparte estrés." : "ENTANGLE (Summon, Short, 1 Scene): Ground your soul in the mortal realm. You can control it as an extension, but share stress.",
      l === 'es' ? "DISTORT (Maldición, Adyacente, 1 Escena): Distorsiona el cuerpo del objetivo para ajustarse a sus verdaderos sentimientos (hincharse, torcerse). Obstaculiza las capacidades físicas." : "DISTORT (Curse, Adjacent, 1 Scene): Distort target's body to conform to their true feelings (bloat, twist). Hinders physical capabilities.",
      l === 'es' ? "PEACE (Instantáneo, Corto): Emana un aura de paz interior para detener la intención violenta en un área CAT. Neutraliza/hazte amigo de objetivos hostiles." : "PEACE (Instant, Short): Emanate aura of inner peace to stop violent intent in CAT area. Neutralize/befriend hostile targets."
    ]
  }
};

// ============================================================================
// 3. DIRECTIVAS OPERATIVAS (AGENDAS)
// ============================================================================
export const agendas = {
  "BEAST": {
    name: l === 'es' ? "AGENDA // BESTIA" : "AGENDA // BEAST",
    items: [l === 'es' ? "Métete en una pelea." : "Get into a fight."],
    subitems: [l === 'es' ? "Desata tus impulsos instintivos." : "Unleash your instinctual urges."],
    habilidades: [
      l === 'es' ? "INSECTA: Gana +1D al infligir daño o violencia contra oponentes humanos." : "INSECTA: Gain +1D when inflicting harm or violence against human opponents.",
      l === 'es' ? "TE LLEVARÉ CONMIGO: Recupera 1 explosión de psique cuando recibes una lesión, llenas un gancho o recibes una aflicción." : "I'LL TAKE YOU DOWN WITH ME: Regain 1 psyche burst when you take an injury, fill out a hook, or take an affliction.",
      l === 'es' ? "REGLA DE LA NATURALEZA: Cuando infliges violencia, si sacas dos o más 6s, inflige 1 corte más en talismanes y recupera 1 explosión de psique." : "RULE OF NATURE: When you inflict violence, if you roll two or more 6s, inflict 1 more slash on talismans and regain 1 psyche burst.",
      l === 'es' ? "MÚSCULO ROJO: Recibe 2 de estrés no letal para ganar +1D en cualquier tirada violenta o de fuerza." : "RED MUSCLE: Take 2 nonlethal stress to gain +1D on any violent or forceful roll.",
      l === 'es' ? "MOSTRAR LOS DIENTES: Mientras tengas 2+ lesiones/aflicciones, usar capacidades mundanas contra fuerzas sobrenaturales ya no es difícil, y tus habilidades físicas humanas están a 1/2 CAT en lugar de CAT 0." : "BARE TEETH: While you have 2+ injuries/afflictions, using mundane capabilities against supernatural forces is no longer hard, and your human physical abilities are at 1/2 CAT instead of CAT 0."
    ]
  },

  "DOOMED": {
    name: l === 'es' ? "AGENDA // CONDENADO" : "AGENDA // DOOMED",
    items: [l === 'es' ? "Demuestra tu humanidad." : "Demonstrate your humanity."],
    subitems: [l === 'es' ? "Demuestra tu distancia de la humanidad." : "Demonstrate your distance from humanity."],
    habilidades: [
      l === 'es' ? "XENOFLASH: Ignora los '1's sacados al ganar Sin." : "XENOFLASH: Ignore '1's rolled for gaining Sin.",
      l === 'es' ? "EL ÚLTIMO ALIENTO DE LA HUMANIDAD: Elige una marca de pecado que tengas y evolucionala. Ya no modifica las tiradas de resistencia." : "HUMANITY'S LAST BREATH: Pick a sin mark you have and evolve it. It no longer modifies resistance rolls.",
      l === 'es' ? "ACELERACIÓN: Cuando ganas 2 o más de Sin como parte de una acción, tu acción también gana +1D." : "QUICKENING: When you gain 2 or more Sin as part of an action, your action also gains +1D.",
      l === 'es' ? "MUTACIÓN SIMPÁTICA: Recibe 1d3 de sin para otorgar a un aliado los beneficios de cualquier habilidad de marca de pecado que tengas por una escena. Su cuerpo muta temporalmente." : "SYMPATHETIC MUTATION: Take 1d3 sin to grant an ally the benefits of any sin mark ability you have for one scene. Their body mutates temporarily.",
      l === 'es' ? "METAMORFOSIS: Entre misiones o al descansar, gana 1 de sin para volver a tirar la habilidad de una de tus marcas de pecado." : "METAMORPHOSIS: Between missions or when resting, gain 1 sin to re-roll the ability of one of your sin marks."
    ]
  },

  "FIREBUG": {
    name: l === 'es' ? "AGENDA // PIRÓMANO" : "AGENDA // FIREBUG",
    items: [l === 'es' ? "Resuelve problemas creativamente." : "Solve problems creatively."],
    subitems: [l === 'es' ? "Toma la solución simple." : "Take the simple solution."],
    habilidades: [
      l === 'es' ? "¡JACK!: Al inicio de una misión, elige una habilidad que tengas en 0. Mejórala a 1d solo por la duración de esta misión." : "JACK!: At the start of a mission, choose a skill you have at 0. Improve it to 1d for the duration of this mission only.",
      l === 'es' ? "SIEMPRE HAY UNA MANERA: Si no hay entrada/salida, puedes encontrar una. Logras pasar, pero el Admin elige: es peligroso, solo cabe uno, o dejas algo atrás." : "ALWAYS A WAY: If there isn't an entrance/exit, you can find one. You get through, but Admin picks: it's dangerous, fits only one, or you leave something behind.",
      l === 'es' ? "DEDO DE ACEITE: Comienzas una misión con 1d3+1 Kit Points extra." : "OILFINGER: You start a mission with 1d3+1 extra Kit Points.",
      l === 'es' ? "FUERZA BRUTA: Marca 1 KP para +1D en cualquier tirada que implique arreglar, crear, romper o modificar dispositivos/máquinas." : "BRUTE FORCE: Mark 1 KP for +1D on any roll that involves fixing, crafting, breaking, or modifying devices/machines.",
      l === 'es' ? "PUNTO DÉBIL: Cuando un aliado actúa con fuerza, otórgale +1D y +1 corte en caso de éxito (1/descanso, solo 1 aliado por tirada)." : "WEAK SPOT: When an ally acts forcefully, grant them +1D and +1 slash on success (1/rest, only 1 ally per roll)."
    ]
  },

  "GUARDIAN": {
    name: l === 'es' ? "AGENDA // GUARDIÁN" : "AGENDA // GUARDIAN",
    items: [l === 'es' ? "Protege a tu gente." : "Protect your people."],
    subitems: [l === 'es' ? "No dejes a nadie atrás." : "Leave nobody behind."],
    habilidades: [
      l === 'es' ? "MURO DE HIERRO: Cuando defiendes a alguien cercano, desvía cualquier consecuencia hacia ti. La segunda vez en una escena, recibe 1 de estrés no letal primero." : "IRON WALL: When you defend someone close to you, divert any consequences to yourself. The second time in a scene, take 1 nonlethal stress first.",
      l === 'es' ? "LA AGONÍA RECURSIVA: Borra 1 de estrés cuando la presión aumenta si tienes más de 3." : "THE RECURSIVE AGONY: Erase 1 stress when pressure increases if you have more than 3.",
      l === 'es' ? "CASTLE: Cuando cualquier aliado recibe una lesión, borras 1 de estrés y ganas +1D en tu próxima acción." : "CASTLE: When any ally takes an injury, you erase 1 stress and gain +1D on your next action.",
      l === 'es' ? "CONTRAPESO: Al descansar, los aliados que gastan dados de descanso pueden fijar los resultados de sus dados a los tuyos." : "COUNTERWEIGHT: When resting, allies that spend resting dice can set the results of their dice to yours instead.",
      l === 'es' ? "ANALGÉSICO: Tu primera lesión recibida no reduce tu estrés máximo." : "PAINKILLER: Your first injury taken does not reduce maximum stress."
    ]
  },

  "LONER": {
    name: l === 'es' ? "AGENDA // SOLITARIO" : "AGENDA // LONER",
    items: [l === 'es' ? "Demuestra tu habilidad superior." : "Demonstrate your superior skill."],
    subitems: [l === 'es' ? "Actúa solo y rechaza ayuda." : "Act alone and reject help."],
    habilidades: [
      l === 'es' ? "POLVO AL POLVO: El estrés ya no se transfiere cuando recibes una lesión (el exceso se pierde)." : "DUST TO DUST: Stress no longer rolls over when you take an injury (excess is lost).",
      l === 'es' ? "GOLPE SILENCIOSO: Gana +1D en acciones de fuerza contra objetivos que no son conscientes de tu presencia." : "SILENT STRIKE: Gain +1D on forceful actions taken against targets who are unaware of your presence.",
      l === 'es' ? "LO HARÉ YO MISMO: 1/escena, cuando alguien falla, interviene para ayudar. Recibe 1d3+1 estrés no letal, tira 1D y súmalo al total, logrando el éxito." : "I'LL DO IT MYSELF: 1/scene, when someone fails, step in to help. Take 1d3+1 nonlethal stress, roll 1D and add it to the total, potentially succeeding.",
      l === 'es' ? "TORRE: Cuando preparas con éxito a un aliado, recibe 2 de estrés no letal para preparar a otro aliado con la misma acción." : "ROOK: When you successfully set up an ally, take 2 nonlethal stress to set up another ally with the same action.",
      l === 'es' ? "NO ES NADA: Ignora recibir una lesión diciendo 'No es nada'. Borra la mitad del estrés y gana el gancho 'No es nada'. Si se llena, sufres muerte instantánea." : "IT'S NOTHING: Ignore taking an injury by saying 'It's Nothing'. Erase half stress and gain the 'It's Nothing' hook. If filled, you suffer instant death."
    ]
  },

  "HARDLINE": {
    name: l === 'es' ? "AGENDA // LÍNEA DURA" : "AGENDA // HARDLINE",
    items: [l === 'es' ? "Sigue las Órdenes." : "Follow Orders."],
    subitems: [l === 'es' ? "Desobedece las Órdenes." : "Disobey Orders."],
    habilidades: [
      l === 'es' ? "TRAJE NEGRO: Gana +1D en acciones para liderar, intimidar o dar órdenes a humanos mundanos." : "BLACK SUIT: Gain +1D on actions to lead, intimidate, or give orders to mundane humans.",
      l === 'es' ? "MEA CULPA: La primera vez en una cacería que recibes una lesión o una aflicción, alivia 1d3+1 de sin." : "MEA CULPA: The first time in a hunt you take an injury or an affliction, relieve 1d3+1 sin.",
      l === 'es' ? "ELIMINAR LA MANCHA: Gana +1D e inflige +1 corte la primera vez que tiras contra sins con la mitad o menos de su talismán de ejecución restante." : "ELIMINATE THE STAIN: Gain +1D and inflict +1 slash the first time you roll against sins with half or less of their execution talisman remaining.",
      l === 'es' ? "MENTE ÚNICA: Solo puedes ser afectado por una aflicción como máximo (elige cuál mantener)." : "SINGLE MINDED: You can only be affected by one affliction maximum (choose which to keep).",
      l === 'es' ? "SEGÚN EL LIBRO: 1/cacería, cuando seas testigo del Dominio de un sin, obliga al Admin a mostrarte el texto exacto de las reglas de ese Dominio." : "BY THE BOOK: 1/hunt, when you witness a sin's Domain, force the Admin to show you the exact rules text of that Domain."
    ]
  },

  "MACHINE": {
    name: l === 'es' ? "AGENDA // MÁQUINA" : "AGENDA // MACHINE",
    items: [l === 'es' ? "Ejecuta la misión sin fallos." : "Execute the mission flawlessly."],
    subitems: [l === 'es' ? "Sacrifica tu bienestar por la eficiencia." : "Sacrifice your well-being for efficiency."],
    habilidades: [
      l === 'es' ? "EL TRABAJO: Gana +1D en cualquier tirada. Recibe 1 de estrés por cada vez que hayas usado esta habilidad en esta misión. Se reinicia al descansar." : "THE WORK: Gain +1D on any roll. Take 1 stress for each time you've used this ability this mission. Resets on rest.",
      l === 'es' ? "ESTALLIDO CEREBRAL: Al investigar, recibe 1 de estrés no letal para volver a tirar un dado. La repetición es definitiva." : "BRAIN BURST: When investigating, take 1 nonlethal stress to re-roll one die. The re-roll is final.",
      l === 'es' ? "SEGUNDO ALIENTO: Cuando la presión llega a 4, borra todo el estrés o elimina una aflicción." : "SECOND WIND: When pressure hits 4, erase all stress or remove an affliction.",
      l === 'es' ? "TIEMPO EXTRA: Gana +1D en todas las acciones de investigación/análisis por una escena, pero pierdes esta habilidad y todas las demás actividades se vuelven difíciles hasta que descanses." : "OVERTIME: Gain +1D on all investigation/analysis actions for a scene, but lose this ability and all other activities become hard until you rest.",
      l === 'es' ? "PEQUEÑO UNIVERSO ORDENADO: Dos veces por cacería, fuera del conflicto, ajusta cualquier talismán en tu hoja o en la de un aliado hacia arriba o hacia abajo en 1." : "NEAT LITTLE UNIVERSE: Twice a hunt, outside conflict, adjust any talisman on your sheet or an ally's up or down by 1."
    ]
  },

  "MOTH": {
    name: l === 'es' ? "AGENDA // POLILLA" : "AGENDA // MOTH",
    items: [l === 'es' ? "Descubre verdades ocultas o incómodas." : "Uncover hidden or uncomfortable truths."],
    subitems: [l === 'es' ? "Descubre una verdad incómoda sobre ti mismo." : "Uncover an uncomfortable truth about yourself."],
    habilidades: [
      l === 'es' ? "JOYA DE PSIQUE: La primera vez en una cacería que tú/un aliado responda la pregunta de trauma de un Sin, recupera 1 explosión de psique, recupera 1 sin y borra 1 de estrés." : "PSYCHE JEWEL: The first time in a hunt you/ally answers a Sin's trauma question, regain 1 psyche burst, recover 1 sin, and erase 1 stress.",
      l === 'es' ? "ALIENACIÓN: Tu límite de desbordamiento de sin aumenta en +2." : "ALIENATION: Your sin overflow cap increases by +2.",
      l === 'es' ? "RAPTO: Borra 1 de estrés cuando ganes una aflicción, lesión o gancho." : "RAPTURE: Erase 1 stress when you gain an affliction, injury, or hook.",
      l === 'es' ? "LARVAL: Si terminas una misión con 7 o más de sin, gana 1 xp. Si sufres desbordamiento de sin, gana 1 xp." : "LARVAL: If you end a mission at 7 or higher sin, gain 1 xp. If you suffer sin overflow, gain 1 xp.",
      l === 'es' ? "DESVELAR: Pregúntale al Admin '¿A qué le tiene miedo esta persona?'. Gana +1D al actuar en base a la respuesta por la escena, luego pierde la habilidad hasta descansar." : "UNVEIL: Ask Admin 'What is this person afraid of?'. Gain +1D when acting on the answer for the scene, then lose ability until rest."
    ]
  },

  "TORCH": {
    name: l === 'es' ? "AGENDA // ANTORCHA" : "AGENDA // TORCH",
    items: [l === 'es' ? "Lidera desde el frente." : "Lead from the front."],
    subitems: [l === 'es' ? "Deja que otro tome la iniciativa." : "Let another take the lead."],
    habilidades: [
      l === 'es' ? "LANZADOR DE VIENTO DE ALEGRÍA Y SUERTE: Cuando tiras 0d para cualquier acción, nunca es difícil." : "JOY LUCK WIND THROWER: When you roll 0d for any action, it's never hard.",
      l === 'es' ? "SANGRE CALIENTE: Tu primera acción en una escena de conflicto gana +1D e inflige +1 corte más en talismanes." : "HOT BLOODED: Your first action in a conflict scene gains +1D and inflicts +1 more slash on talismans.",
      l === 'es' ? "FUENTE DE PODER: 1/cacería, gana 1d3 explosiones de psique (pueden superar el máximo). No puedes gastarlas, pero los aliados pueden gastarlas como propias." : "FONT OF POWER: 1/hunt, gain 1d3 psyche bursts (can exceed max). You can't spend them, but allies can spend your bursts as their own.",
      l === 'es' ? "RECORDAR: Al final de la sesión, describe algo que hizo un aliado que te impresionó y dale 1 xp (1/aliado/sesión)." : "RECOLLECT: At session end, describe something an ally did that impressed you and give them 1 xp (1/ally/session).",
      l === 'es' ? "ESFORZARSE: 1/cacería, haz una repetición completa de cualquier acción que tú o un aliado acaban de realizar, tomando el segundo resultado como final." : "STRIVE: 1/hunt, make a complete re-roll of any action you or an ally just took, taking the second result as final."
    ]
  },

  "TEMPERANCE": {
    name: l === 'es' ? "AGENDA // TEMPLANZA" : "AGENDA // TEMPERANCE",
    items: [l === 'es' ? "Pon a las personas antes que a la misión." : "Put people before the mission."],
    subitems: [l === 'es' ? "Pon la misión primero intencionalmente." : "Put the mission first intentionally."],
    habilidades: [
      l === 'es' ? "SANADOR: La primera vez que descansas en una cacería, ganas un dado de descanso extra." : "HEALER: The first time you rest in a hunt, gain an extra resting die.",
      l === 'es' ? "ENFOCADO: 1/cacería, usa un poder de blasfemia que solo te afecte a ti o a tus aliados sin gastar una explosión, y gana +1 CAT." : "FOCUSED: 1/hunt, use a blasphemy power that affects only you or your allies without spending a burst, and it gains +1 CAT.",
      l === 'es' ? "COMPLEJO DE SALVADOR: Gana +1D en acciones para prevenir o evitar directamente el daño a humanos." : "SAVIOR COMPLEX: Gain +1D on actions to directly prevent or avoid harm to humans.",
      l === 'es' ? "CUIDADO: 1/cacería, fuera de conflicto, tira y aplica un dado de descanso a ti mismo o a un aliado cercano sin desencadenar una escena de descanso." : "CARE: 1/hunt, outside conflict, roll and apply a resting die to yourself or a nearby ally without triggering a rest scene.",
      l === 'es' ? "GENTILEZA: Durante una escena, recibe 1 de estrés menos cuando recibas estrés. Se rompe si realizas una acción violenta/dañina. Se reinicia al descansar." : "GENTLENESS: For one scene, take 1 less stress when you take stress. Breaks if you take a forceful/harmful action. Resets on rest."
    ]
  },

  "SHADOW": {
    name: l === 'es' ? "AGENDA // SOMBRA" : "AGENDA // SHADOW",
    items: [l === 'es' ? "Eclipsa a tu rival." : "Outshine your rival."],
    subitems: [l === 'es' ? "Deja que tu rival te eclipse." : "Let your rival outshine you."],
    habilidades: [
      l === 'es' ? "ALCANZAR: Si tu rival tiene menos estrés cuando la presión aumenta, borra 1 de estrés. Si tienen más explosiones de psique, recupera 1." : "CATCH UP: If your rival has less stress when pressure increases, erase 1 stress. If they have more psyche bursts, regain 1.",
      l === 'es' ? "SINCRONIZAR: Cuando preparas a tu rival, recibe 1 de estrés no letal y gana +1D en la acción de preparar." : "SYNCHRONIZE: When you set up your rival, take 1 nonlethal stress and gain +1D on the action to set up.",
      l === 'es' ? "NO PUEDES MORIR AHORA: 1/cacería, si tu rival fuera a recibir una lesión/muerte instantánea, recibe 2d3 de estrés para dejar que lo ignoren." : "YOU CAN'T DIE NOW: 1/hunt, if rival would take an injury/instant death, take 2d3 stress to let them ignore it (they go to 1 stress under max).",
      l === 'es' ? "SEMILLA DE SOMBRA: Elige un poder de blasfemia que tenga tu rival. Úsalo en esta cacería, pero solo al máximo de CAT 0." : "SHADOW SEED: Choose a blasphemy power your rival has. Use it this hunt, but only at max CAT 0.",
      l === 'es' ? "TÉCNICA DE PINZA: Al hacer trabajo en equipo con tu rival, recibe 1 de estrés no letal, pero puedes volver a tirar un dado una vez (tomando el 2do resultado)." : "PINCER TECHNIQUE: When doing teamwork with your rival, take 1 nonlethal stress, but you can re-roll one die once (taking 2nd result)."
    ]
  },

  "SORCERER": {
    name: l === 'es' ? "AGENDA // HECHICERO" : "AGENDA // SORCERER",
    items: [l === 'es' ? "Demuestra exhibiciones llamativas de poder." : "Demonstrate flashy displays of power."],
    subitems: [l === 'es' ? "Invita a la catástrofe." : "Invite catastrophe."],
    habilidades: [
      l === 'es' ? "TÉCNICA PERFECTA: Elige un poder de blasfemia. 1/cacería, aumenta su CAT en +1 durante toda una escena (o 2 rondas en conflicto)." : "PERFECT TECHNIQUE: Pick a blasphemy power. 1/hunt, increase its CAT by +1 for an entire scene (or 2 rounds in conflict).",
      l === 'es' ? "TRUCO: Elige una habilidad de blasfemia. Úsala dos veces por cacería sin gastar una explosión de psique, pero al máximo de CAT 0." : "CANTRIP: Pick a blasphemy ability. Use it twice a hunt without spending a psyche burst, but max CAT 0.",
      l === 'es' ? "MOVIMIENTO FINAL: Elige un poder. Aumenta sus dados y CAT en +1 la próxima vez que lo uses, pero no podrás usar blasfemias nuevamente y todas las acciones serán difíciles hasta descansar." : "FINISHING MOVE: Pick a power. Increase its dice and CAT by +1 next time used, but you cannot use blasphemies again and all actions are hard until rest.",
      l === 'es' ? "TÉCNICA MÍMICA: Elige un poder de cualquier Blasfemia que no tengas. (No cambia los límites de xp o sin)." : "MIMIC TECHNIQUE: Pick a power from any Blasphemy you don't have. (Doesn't change xp or sin caps).",
      l === 'es' ? "OLA: Cuando uses una blasfemia, aumenta el CAT de la próxima blasfemia usada por un aliado contra el mismo objetivo en +1 y otorga +1D (1/descanso)." : "WAVE: When you use a blasphemy, increase CAT of next blasphemy used by an ally against the same target by +1 and grant +1D (1/rest)."
    ]
  },

  "SONGBIRD": {
    name: l === 'es' ? "AGENDA // PÁJARO CANTOR" : "AGENDA // SONGBIRD",
    items: [l === 'es' ? "Haz que alguien cumpla tus órdenes." : "Get someone to do your bidding."],
    subitems: [l === 'es' ? "Haz algo desinteresado." : "Do something selfless."],
    habilidades: [
      l === 'es' ? "CODEPENDENCIA: Cuando alguien te prepara, puedes intercambiar 1 de estrés (de ti hacia ellos, o viceversa)." : "CODEPENDENCY: When someone sets you up, you can trade 1 stress around (from you to them, or vice versa).",
      l === 'es' ? "ESPIRAL: Siempre puedes notar si alguien te está mintiendo, aunque no la naturaleza de la mentira." : "SPIRAL: You can always tell if someone is lying to you, though not the nature of the lie.",
      l === 'es' ? "HILOS: Descansa con una pareja que consienta; añaden +1 a tus resultados de descanso. Hasta el próximo descanso, puedes obligarlos a hacer trabajo en equipo/prepararte una vez." : "STRINGS: Rest with a consenting partner; they add +1 to your resting results. Until next rest, you can force them to teamwork/set you up once.",
      l === 'es' ? "FIBRA BLANCA: Recibe 2 de estrés no letal para ganar +1D en cualquier tirada para mentir o manipular a alguien." : "WHITE FIBER: Take 2 nonlethal stress to gain +1D on any roll to lie or manipulate someone.",
      l === 'es' ? "FASCINACIÓN: Declara fascinación por un personaje. Cuando saquen 6 en riesgo, pierdes 1 de estrés. Cuando saquen 1, ganas 1 de estrés no letal." : "FASCINATION: Declare fascination with a character. When they roll 6 on risk, lose 1 stress. When 1, gain 1 nonlethal stress."
    ]
  },

  "DEMON": {
    name: l === 'es' ? "AGENDA // DEMONIO" : "AGENDA // DEMON",
    items: [l === 'es' ? "Gana algo valioso a expensas de otra persona." : "Gain something valuable at someone else's expense."],
    subitems: [l === 'es' ? "Sacrifica algo valioso por alguien más." : "Sacrifice something valuable for someone else."],
    habilidades: [
      l === 'es' ? "ESTIMULANTES DEL MERCADO NEGRO: Puedes gastar 2 scrip en una misión como una explosión de psique." : "BLACK MARKET STIMS: You can spend 2 scrip a mission as a psyche burst.",
      l === 'es' ? "CONEXIONES DE PROVEEDOR: Obtén un descuento en todos los kits y artículos estéticos por 1 scrip (mínimo 1). Se aplica a todos los artículos en CAT 0." : "SUPPLIER CONNECTIONS: Gain a discount on all kit and aesthetic items by 1 scrip (min 1). Applies to all items at CAT 0.",
      l === 'es' ? "PRESTAMISTA SOMBRÍO: Entre misiones, puedes elegir ganar 1d3 scrip, pero comienzas la siguiente misión con 1 Lesión." : "SHADY LENDER: Between missions, you can choose to gain 1d3 scrip, but start the next mission with 1 Injury.",
      l === 'es' ? "DESALMADO: Ganas +1 scrip por ejecutar sins." : "HEARTLESS: You gain +1 scrip for executing sins.",
      l === 'es' ? "IMPECABLE: 1/misión, destruye una expansión estética/de kit que poseas con un valor de 3+ scrip en lugar de sufrir una lesión." : "SPOTLESS: 1/mission, destroy an aesthetic/kit expansion you own worth 3+ scrip instead of suffering an injury."
    ]
  },

  "SURVIVOR": {
    name: l === 'es' ? "AGENDA // SOBREVIVIENTE" : "AGENDA // SURVIVOR",
    items: [l === 'es' ? "Sobrevive." : "Survive."],
    subitems: [l === 'es' ? "Renuncia a tu supervivencia por la misión." : "Give up your survival for the mission."],
    habilidades: [
      l === 'es' ? "VOLUNTAD DE VIVIR (Especial): +1 estrés máximo. 1 de 6 probabilidades de ignorar la muerte instantánea (tira 1d6). No puedes cambiar de esta agenda sin gastar 2 avances." : "WILL TO LIVE (Special): +1 max stress. 1 in 6 chance of ignoring instant death (roll 1d6). Cannot swap out of this agenda without spending 2 advances."
    ]
  },

  "DOLL": {
    name: l === 'es' ? "AGENDA // MUÑECA" : "AGENDA // DOLL",
    items: [l === 'es' ? "Renuncia a algo." : "Give up on something."],
    subitems: [l === 'es' ? "Haz algo doloroso por voluntad propia." : "Willingly do something painful."],
    habilidades: [
      l === 'es' ? "FLOP: 1/cacería, tírate al suelo. Serás tratado como muerto/inconsciente. No serás blanco en conflictos. Termina si tiras una acción o termina la escena." : "FLOP: 1/hunt, throw yourself to the ground. Treated as dead/unconscious. Won't be targeted in conflict. Ends if you roll an action or scene ends.",
      l === 'es' ? "SUAVE: Tira -1d para acciones difíciles, pero siempre gana +1d para tiradas directas (reunir info, sin riesgo)." : "SOFT: Roll -1d for hard actions, but always gain +1d for straight rolls (gathering info, no risk).",
      l === 'es' ? "ALFILETERO: Los exorcistas en rango corto pueden recibir lesiones/aflicciones en tu lugar (ganan 1 xp, máximo 1/misión)." : "PINCUSHION: Exorcists in short range can take injuries/afflictions in your place (they gain 1 xp, max 1/mission).",
      l === 'es' ? "ACOMPAÑANTE: Al hacer trabajo en equipo, el líder siempre recibe 2 de estrés no letal, pero siempre gana +1D." : "TAGALONG: When doing teamwork, the leader always takes 2 nonlethal stress, but always gains +1D.",
      l === 'es' ? "SOÑAR DESPIERTO: Al inicio del conflicto, borra hasta 4 de estrés. Si lo haces, tira un máximo de 1d en acciones por el resto de la escena." : "DAYDREAM: At start of conflict, erase up to 4 stress. If so, roll a max of 1d on actions for the rest of the scene."
    ]
  },

  "CRADLE": {
    name: l === 'es' ? "AGENDA // CUNA" : "AGENDA // CRADLE",
    items: [l === 'es' ? "Protege a tu protegido de las consecuencias de sus acciones." : "Protect your ward from the consequences of their actions."],
    subitems: [l === 'es' ? "Deja que tu protegido sufra." : "Let your ward suffer."],
    habilidades: [
      l === 'es' ? "MATRIFAGIA: Tu protegido puede infligirte 3 de estrés irreducible no letal en lugar de usar una explosión de psique (si está a corto alcance)." : "MATRIPHAGY: Your ward can deal 3 nonlethal irreducible stress to you in place of a psyche burst (if in short range).",
      l === 'es' ? "MIMAR: 1/escena de conflicto, realiza la acción de defender o ayudar gratis apuntando solo a tu protegido (no cuesta tu acción)." : "CODDLE: 1/conflict scene, take defend or aid action for free targeting only your ward (doesn't cost your action).",
      l === 'es' ? "FRÁGIL: Gana +1 de estrés máximo, pero ya no puede borrar estrés por ningún medio que no sea recibir una lesión." : "FRAGILE: Gain +1 max stress, but can no longer clear stress by any means other than taking an injury.",
      l === 'es' ? "DEVORADOR DE PECADOS: 1/cacería, gesto cálido hacia el protegido -> transfiere cualquier cantidad de estrés y hasta 1 aflicción/gancho a ti." : "SIN EATER: 1/hunt, warm gesture to ward -> transfer any amount of stress and up to 1 affliction/hook to you (can cause injury/death).",
      l === 'es' ? "OFRENDA: Gana 1d3+1 sin para evitar la lesión del protegido, o 1d6+2 para evitar la muerte instantánea (1/cacería cada uno). El protegido se queda a 1 de estrés bajo el máximo." : "OFFERING: Gain 1d3+1 sin to prevent ward's injury, or 1d6+2 to prevent instant death (1/hunt each). Ward stays at 1 stress below max."
    ]
  },

  "BROKEN": {
    name: l === 'es' ? "AGENDA // ROTO" : "AGENDA // BROKEN",
    items: [l === 'es' ? "Busca el final de tu historia." : "Seek the end of your story."],
    subitems: [l === 'es' ? "Encuentra una razón para seguir adelante." : "Find a reason to keep going."],
    habilidades: [
      l === 'es' ? "RASGADO EN LAS COSTURAS (Especial): Después de que aumente la presión, marca 1d3 cajas de sin. En el desbordamiento, elige mantener/perder el control. Retira al exorcista." : "RIPPED AT THE SEAMS (Special): After pressure increases, mark 1d3 sin boxes. On overflow, choose to keep/lose control. Retire exorcist after mission (execution/exile)."
    ]
  },

  "PARAROMANTIC": {
    name: l === 'es' ? "AGENDA // PARAROMÁNTICO" : "AGENDA // PARAROMANTIC",
    items: [l === 'es' ? "Aprovecha la oportunidad para romper la brecha." : "Take a chance to breach the divide."],
    subitems: [l === 'es' ? "Aléjalos." : "Push them away."],
    habilidades: [
      l === 'es' ? "6TO SENTIDO: Siempre sabe cuando es observado. Tira PSYCHE para determinar si es sobrenatural." : "6TH SENSE: Always know when observed. Roll PSYCHE to determine if it is supernatural.",
      l === 'es' ? "AMANTE: Siempre inflige +1 corte a lo sobrenatural y siempre recibe estrés de lo sobrenatural." : "PARAMOUR: Always deal +1 slash to the supernatural and always take stress from the supernatural.",
      l === 'es' ? "PSIQUE RETORCIDA: 1/descanso, después de encontrar un sin/errante, un poder que uses dirigido a objetos puede usarse en humanos mundanos." : "TWISTED PSYCHE: 1/rest, after encountering a sin/drifter, a power you use targeting objects may be used on mundane humans.",
      l === 'es' ? "RAREZA: Los seres sobrenaturales que puedan percibirte nunca te apuntarán en la primera ronda de una escena de conflicto." : "ODDITY: Supernatural beings that can perceive you will never target you in the first round of a conflict scene.",
      l === 'es' ? "CLARIDAD INVERTIDA: Con 2+ lesiones en la misma escena que un sin, pide al Admin la respuesta a una pregunta de trauma." : "INVERTED CLARITY: With 2+ injuries in same scene as sin, ask Admin the answer to a trauma question (Admin connects dots on info you already possess)."
    ]
  },

  "NEEDLE": {
    name: l === 'es' ? "AGENDA // AGUJA" : "AGENDA // NEEDLE",
    items: [l === 'es' ? "Haz algo loco por desesperación." : "Do something crazy out of desperation."],
    subitems: [l === 'es' ? "Actúa con precisión fría y calculada." : "Act with cold, calculated precision."],
    habilidades: [
      l === 'es' ? "PRECISIÓN QUIRÚRGICA: Tira +1D en acciones que requieran motricidad fina o gran agudeza mental." : "SURGICAL PRECISION: Roll +1D on actions that require fine motor skills or high mental acuity.",
      l === 'es' ? "ESPADA DE OCKHAM: 1/misión, pregúntale al Admin exactamente a dónde ir a continuación para encontrar información vital." : "OCKHAM'S BROADSWORD: 1/mission, ask Admin exactly where to go next to find vital information.",
      l === 'es' ? "SALIDA LIMPIA: Elige uno para que nunca sea posible al salir: sin dejar rastro / sin ser detectado / con lo que viniste a buscar." : "CLEAN EXIT: Pick one to never be possible when leaving: without a trace / without being detected / with what you came for.",
      l === 'es' ? "OJO DE CUERVO: Recibe 2 de estrés no letal para ganar +1D en cualquier acción para suprimir o negar una amenaza inminente." : "CROW'S EYE: Take 2 non-lethal stress to gain +1D on any action to suppress or negate an incoming threat.",
      l === 'es' ? "EL HILO: Una vez por misión, cuando tienes éxito, el aliado elegido puede hacer inmediatamente una tirada de acción y compartir riesgos contigo (sin gastar su turno)." : "THE THREAD: Once a mission, when you succeed, your chosen ally may immediately make an action roll and share risks/consequences with you (doesn't take their turn)."
    ]
  },

  "MENTOR": {
    name: l === 'es' ? "AGENDA // MENTOR" : "AGENDA // MENTOR",
    items: [l === 'es' ? "Da consejos." : "Give advice."],
    subitems: [l === 'es' ? "Déjalos fracasar." : "Let them fail."],
    habilidades: [
      l === 'es' ? "POR ENCIMA DEL HOMBRO: Los exorcistas aliados ganan +1D para liderar, intimidar o dar órdenes si estás de pie junto a ellos." : "OVER THE SHOULDER: Allied exorcists gain +1D to lead, intimidate, or give orders to any if you are standing adjacent to them.",
      l === 'es' ? "EXPERIMENTADO: 1/misión, si le dices a alguien cómo hacer algo y tienen éxito, ganan 1 exp." : "EXPERIENCED: 1/mission, if you tell someone how to do something and they succeed, they gain 1 exp.",
      l === 'es' ? "MANO MEDIDA: 1/misión, cuando preparas a un aliado y tiene éxito, ambos alivian 1d3 de estrés." : "MEASURED HAND: 1/mission, when you set up an ally and they succeed, both of you relieve 1d3 stress.",
      l === 'es' ? "A LARGO PLAZO: 1/misión, retrasa que el gancho de un aliado se llene hasta que descanse. Si se olvidan y les recuerdas, ambos ganan +1 exp." : "THE LONG GAME: 1/mission, delay an ally's hook from filling up until they rest. If they forget and you remind them, you both gain +1 exp.",
      l === 'es' ? "SEGUNDA OPINIÓN: 1/descanso, cuando un aliado elegido falla una tirada, puede volver a tirar pero aún sufre las consecuencias de la tirada original." : "SECOND OPINION: 1/rest, when a chosen ally fails a roll, they may re-roll but still suffer consequences from the original roll."
    ]
  },

  "MAW": {
    name: l === 'es' ? "AGENDA // FAUCES" : "AGENDA // MAW",
    items: [l === 'es' ? "Rechaza una oportunidad de satisfacerte." : "Turn down an opportunity to satisfy yourself."],
    subitems: [l === 'es' ? "Date un gusto." : "Indulge."],
    habilidades: [
      l === 'es' ? "INSACIABLE: Usa dos consumibles como una sola acción, reduciendo el costo total de KP en 1." : "INSATIABLE: Use two consumables as one action, lowering the overall KP cost by 1.",
      l === 'es' ? "CERDO LARGO: Cuando consumes la carne de un ser sintiente por primera vez en una misión, recuperas 1 explosión de psique y alivias 1 de sin." : "LONG PIG: When you consume the flesh of a sentient being for the first time in a mission, regain 1 psyche burst and relieve 1 sin.",
      l === 'es' ? "GARGANTA: Come sin consecuencias. El veneno, los objetos no comestibles, etc. no te dañan." : "GULLET: Eat without consequence. Poison, inedible objects, etc. do not harm you (outright dangerous things like explosives still hurt).",
      l === 'es' ? "EL GUSANO TARDÍO: Actuar de último en la ronda de una escena de conflicto inflige +1 corte en cualquier complicación de la que te ocupes." : "THE LATE WORM: Acting last in the round of a conflict scene slashes +1 segment on any complication you deal with.",
      l === 'es' ? "ESE SABOR FUGAZ: Elige 1 vicio. 1/descanso cuando participas, alivia 1d3 de estrés y 1d3 de sin. El Admin tira 2d6 en secreto; en 2-4 pierdes este beneficio." : "THAT FLEETING TASTE: Pick 1 vice. 1/rest when you partake, relieve 1d3 stress & 1d3 sin. Admin secretly rolls 2d6; on 2-4 you lose this benefit until rolling 11-12."
    ]
  },

  "PERSECUTOR": {
    name: l === 'es' ? "AGENDA // PERSEGUIDOR" : "AGENDA // PERSECUTOR",
    items: [l === 'es' ? "Desafía tus creencias." : "Challenge your beliefs."],
    subitems: [l === 'es' ? "Refuerza tus creencias." : "Reinforce your beliefs."],
    habilidades: [
      l === 'es' ? "BUSCADOR DE BRUJAS: Siempre sabes cuando algo directamente frente a ti es sobrenatural o mundano." : "WITCHFINDER: You always know when something directly in front of you is supernatural or mundane.",
      l === 'es' ? "JURADO, VERDUGO: Si reduces un talismán de ejecución a 0, recibe 1 de estrés para infligir 1 corte que no puede reducirse de ninguna manera." : "JURY, EXECUTIONER: If you reduce an execution talisman to 0, take 1 stress to deal 1 slash which cannot be reduced in any way.",
      l === 'es' ? "PRUEBA A: Gana +1D en tiradas para convencer a otra persona si tienes evidencia física pertinente al argumento." : "EXHIBIT A: Gain +1D on rolls to convince another individual if you have physical evidence pertaining to the argument.",
      l === 'es' ? "RELOJES ROTOS: Haz una afirmación en la reunión inicial. Gana +1D para probarlo. Si es correcto, pierde la bonificación pero gana 1 explosión de psique." : "BROKEN CLOCKS TWICE A DAY: Make a specific claim at briefing. Gain +1D to prove it. If correct, lose bonus but gain 1 psyche burst.",
      l === 'es' ? "JUICIO PONDERADO: 1/descanso, cuando avergüenzas públicamente a una persona, recupera 1 explosión de psique." : "WEIGHTED JUDGMENT: 1/rest, when you publicly shame an individual, regain 1 psyche burst."
    ]
  },

  "SCUM": {
    name: l === 'es' ? "AGENDA // ESCORIA" : "AGENDA // SCUM",
    items: [l === 'es' ? "Traiciona la confianza de alguien." : "Betray someone's trust."],
    subitems: [l === 'es' ? "Mantén una promesa." : "Keep a promise."],
    habilidades: [
      l === 'es' ? "SCHADENFREUDE: 1/descanso, sé testigo del sufrimiento de un aliado para aliviar 1d3 de estrés." : "SCHADENFREUDE: 1/rest, witness an ally's affliction hook fill or intense suffering to relieve 1d3 stress (+1 if self-inflicted).",
      l === 'es' ? "CORAZÓN DE COBRE: 1/misión, realiza una acción innecesaria y cruel contra los inocentes para aliviar 1d3+1 de sin." : "HEART OF COPPER: 1/mission, take needless, cruel action against the innocent to relieve 1d3+1 sin.",
      l === 'es' ? "ESTAFAR: Tira +1D para engañar/manipular. Si un exorcista aliado se beneficia, recibe 1 de estrés no letal." : "SWINDLE: Roll +1D to deceive/manipulate. If an allied exorcist benefits from this, take 1 non-lethal stress.",
      l === 'es' ? "SANGUIJUELA: Cuando un aliado usa un consumible, reduce su alivio en 1 para aliviarte a ti esa misma cantidad en su lugar." : "LEECH: When an ally uses a consumable, reduce their relief by 1 to relieve the same amount from yourself instead.",
      l === 'es' ? "DESPRECIADO: El sin debe atacarte con su ataque severo si aún no lo ha usado en esta misión." : "DESPISED: The sin must target you with its severe attack if it hasn't used it this mission."
    ]
  },

  "MORTICIAN": {
    name: l === 'es' ? "AGENDA // FUNERARIO" : "AGENDA // MORTICIAN",
    items: [l === 'es' ? "Cuida a los que aún están aquí." : "Take care of those still here."],
    subitems: [l === 'es' ? "Fálta el respeto a los muertos." : "Disrespect the dead."],
    habilidades: [
      l === 'es' ? "CONSUELOS FRÍOS: Consuela a un aliado tras un trauma de muerte para aliviar 1d3 de estrés (1/aliado/misión)." : "COLD COMFORTS: Comfort an ally after death-related trauma to relieve 1d3 stress (1/ally/mission).",
      l === 'es' ? "TRABAJO SILENCIOSO: Maneja cadáveres sin perturbarlos. Gana +1D para obtener información de un cuerpo muerto." : "QUIET WORK: Handle corpses without disturbing them. Gain +1D to gain information from a dead body.",
      l === 'es' ? "MEMENTO MORI: Obtén el Kit de Morgue gratis. 1/misión, recupera un artículo de este kit por 0 KP." : "MEMENTO MORI: Get the Morgue Kit for free. 1/mission, retrieve an item from this kit for 0 KP.",
      l === 'es' ? "ETIQUETAR Y EMPACAR: Siempre es posible para ti transportar/ocultar un cuerpo. Gana +1D en acciones para hacerlo." : "TAG & BAG: It's always possible for you to transport/conceal a body. Gain +1D on actions to do so.",
      l === 'es' ? "PALIDEZ: Cuando una criatura viva muere cerca, retrasa cualquier consecuencia psíquica/sobrenatural de su muerte por unos minutos/rondas." : "PALLOR: When a living creature near you dies, delay any psychic/supernatural consequences of their death for a number of rounds/minutes."
    ]
  },

  "ORDAINED": {
    name: l === 'es' ? "AGENDA // ORDENADO" : "AGENDA // ORDAINED",
    items: [l === 'es' ? "Predícale al coro." : "Preach to the choir."],
    subitems: [l === 'es' ? "Comete un pecado." : "Commit a sin."],
    habilidades: [
      l === 'es' ? "IMPOSICIÓN DE MANOS: Gana +1D para curar/estabilizar. 1/escena, un consumible que usas en otro alivia 1d3 de estrés adicional." : "LAY ON HANDS: Gain +1D to heal/stabilize. 1/scene, a consumable you use on another relieves additional 1d3 stress.",
      l === 'es' ? "LIBERACIÓN: Al usar el Clavo de Abel, por cada requisito adicional cumplido más allá del primero, elimina 1 segmento del talismán del sin." : "DELIVERANCE: When using the Nail of Abel, for every additional requirement fulfilled beyond the first, remove 1 segment from the sin's talisman.",
      l === 'es' ? "CONFESIONARIO: Durante el descanso, responde '¿Has pecado?'. Si eres sincero, el Admin puede aliviar 1/2/3 de sin." : "CONFESSIONAL: During resting, answer 'Have you sinned?'. If sincere, Admin may relieve 1/2/3 sin.",
      l === 'es' ? "JUGUETE DEL DESTINO: Al inicio, el Admin tira el dado de riesgo para tu misión. Gana +1 exp si la completas." : "DESTINY'S PLAYTHING: At start, Admin rolls risk die (1-4 difficult, 5-6 moderate) for your mission. Gain +1 exp if you complete it.",
      l === 'es' ? "ESPADA LLAMEANTE DEL JUICIO: Tienes un arma de servicio mejorable con scrip (+1 máx CAT). Si se pierde, siempre la encuentras al final de la escena de ejecución." : "FLAMING SWORD OF JUDGMENT: Have a service weapon upgradeable through scrip (+1 max CAT). If lost, you always find it at the end of execution scene."
    ]
  },

  "ZEALOT": {
    name: l === 'es' ? "AGENDA // FANÁTICO" : "AGENDA // ZEALOT (MONITORED)",
    items: [l === 'es' ? "Purga al impuro." : "Purge the unclean."],
    subitems: [l === 'es' ? "Muestra misericordia a los malvados." : "Show mercy to the wicked."],
    habilidades: [
      l === 'es' ? "ANTROPOIDE: Gana +1D en acciones que involucren la vida de humanos mundanos como daño colateral." : "ANTHROPOID: Gain +1D on actions that involve the life of mundane humans as collateral damage.",
      l === 'es' ? "DARWINISMO: Cuando un humano mundano muere frente a ti, gana 1d3 de estrés." : "DARWINISMO: When a mundane human in front of you dies, gain 1d3 stress.",
      l === 'es' ? "VENAS DE HIERRO: Reduce el estrés recibido de una fuente mundana en una cantidad igual a tus lesiones." : "IRON VEINS: Reduce stress taken from a mundane source by an amount equal to your injuries.",
      l === 'es' ? "CUANDO EL CIELO LLAMA: 1/escena, en tiradas de ataque contra lo sobrenatural, puedes gastar explosiones de psique para infligir más cortes." : "WHEN HEAVEN CALLS: 1/scene, on attack rolls against the supernatural, you may spend psyche bursts to inflict more slashes.",
      l === 'es' ? "NO SOY TU SALVADOR: 1/descanso, ignora una súplica de ayuda de un humano mundano para borrar 1 de estrés." : "NOT YOUR SAVIOR: 1/rest, ignore a plea for help from a mundane human to erase 1 stress."
    ]
  },

  "DRUDGE": {
    name: l === 'es' ? "AGENDA // ESCLAVO" : "AGENDA // DRUDGE",
    items: [l === 'es' ? "Límpialo." : "Clean it up."],
    subitems: [l === 'es' ? "Haz un desastre." : "Make a mess."],
    habilidades: [
      l === 'es' ? "ATASCAR EL DRENAJE: Cuando la presión aumente, gana 1 pathos. Gana +1D para preparar a aliados con menos pathos que tú." : "CLOGGING THE DRAIN: When pressure increases, gain 1 pathos. Gain +1D to set up allies with less pathos than you.",
      l === 'es' ? "PERSONAJE DE FONDO: Las acciones que no son difíciles/riesgosas se camuflan; eres imperceptible mientras las realizas." : "BACKGROUND CHARACTER: Actions that aren't hard/risky blend in; you are unnoticeable while taking them.",
      l === 'es' ? "TRABAJO INGRATO: Al final de la sesión, gasta pathos para aliviar 1 estrés por pathos. Si gastas, gana 1 de sin." : "THANKLESS JOB: At session end, spend pathos to relieve 1 stress per pathos (Max 3). If spent, gain 1 sin.",
      l === 'es' ? "EL OTRO ZAPATO: Al inicio, elige 2 números (1-7). Si encuentras sin y la presión coincide -> gana 1 pathos y 1 explosión de psique." : "THE OTHER SHOE: At start, pick two numbers (1-7). Encounter sin while pressure matches -> gain 1 pathos & 1 psyche burst.",
      l === 'es' ? "PLAN DE SEGURO: Al final de la misión, si recibiste 2 o más lesiones, gana 1d3 scrip." : "INSURANCE PLAN: At mission end, if you received 2 or more injuries, gain 1d3 scrip."
    ]
  },

  "PIXIE": {
    name: l === 'es' ? "AGENDA // DUENDECILLO" : "AGENDA // PIXIE",
    items: [l === 'es' ? "Lleva luz a un lugar oscuro." : "Bring light to a dark place."],
    subitems: [l === 'es' ? "Abraza la oscuridad." : "Embrace the dark."],
    habilidades: [
      l === 'es' ? "¡KIRAKIRA!: Gasta 1 KP para sacar un lindo accesorio. Si lo haces 3 veces, el último es explosivo (como granada)." : "KIRAKIRA!: Spend 1 KP to pull out a cute accessory. If done 3 times consecutively, the last item is explosive (like a grenade).",
      l === 'es' ? "AZUCARAR: Siempre pasas por inofensivo para cualquiera la primera vez que te encuentran." : "SUGARCOAT: Always pass as harmless/non-threatening to anyone the first time they encounter you.",
      l === 'es' ? "CARAMELO GIRATORIO: 1/escena, realiza una acción violenta mientras giras/ríes. Describe la acción antes de detenerte para ganar +1D." : "WHIRLING CANDY: 1/scene, make a violent action while spinning/laughing. Describe action before stopping to gain +1D.",
      l === 'es' ? "SONRISA PASTEL: La primera vez que tengas éxito en un rol social, lanza una sonrisa distractora, otorgando al próximo aliado una preparación." : "PASTEL SMILE: First time you succeed on a social roll, flash a distracting smile, granting next acting ally set-up.",
      l === 'es' ? "MUÑECA DE PAPEL: No sientas dolor por lesiones. Cada vez que ganas una lesión, la primera tirada después gana +1D." : "PAPER DOLL: Feel no pain from injuries. Each time you gain an injury, the first roll afterward gains +1D."
    ]
  },

  "IDEALIST": {
    name: l === 'es' ? "AGENDA // IDEALISTA" : "AGENDA // IDEALIST",
    items: [l === 'es' ? "Aferrate a tus ideales." : "Hold onto your ideals."],
    subitems: [l === 'es' ? "Deja que la realidad aplaste tus ideales." : "Let reality crush your ideals."],
    habilidades: [
      l === 'es' ? "LAS ESTRELLAS ENTRE TÚ Y YO: Selecciona a un aliado 'inspiración'. Si pasa tirada difícil = alivias estrés. Si se lesiona = recibes 1 de estrés." : "THE STARS BETWEEN YOU AND I: Select an 'inspiration' ally. They pass hard roll with 2 successes = you relieve stress. They take injury = you take 1 stress.",
      l === 'es' ? "PASTOS MÁS VERDES: Cuando ganas una aflicción, todos los demás exorcistas aliados pueden reducir sus ganchos de aflicción en 1." : "GREENER GRASSES: Whenever you gain an affliction, every other allied exorcist may tick down their affliction hooks by 1.",
      l === 'es' ? "CORAZONES BRILLANTES: Cuando todos tienen 1+ lesión, la primera tirada de trabajo en equipo en la escena gana +1D." : "GLITTERING HEARTS: When everyone has 1+ injury, the first teamwork roll made this scene gains +1D.",
      l === 'es' ? "PERSEVERANCIA: 1/descanso, cuando falles en negar una amenaza, recibe 2 de estrés no letal para reintentarlo." : "PERSEVERANCE: 1/rest, when you fail to negate a threat, take 2 non-lethal stress to reattempt.",
      l === 'es' ? "RECUERDA, Y ELLA ESTÁ SONRIENDO: 1/misión, al borde de la muerte -> haz tirada de PSYCHE difícil. Éxito = remueve la lesión." : "REMEMBER, AND SHE'S SMILING: 1/mission, on brink of death & > half sin boxes -> make hard PSYCHE roll. Success = remove injury."
    ]
  },

  "VICTIM": {
    name: l === 'es' ? "AGENDA // VÍCTIMA" : "AGENDA // VICTIM",
    items: [l === 'es' ? "Juega a ser la víctima." : "Play the victim."],
    subitems: [l === 'es' ? "Asume la responsabilidad." : "Take responsibility."],
    habilidades: [
      l === 'es' ? "DERROTISTA: Límite de Pathos +2. Con 2+ lesiones, todas las tiradas riesgosas son difíciles por defecto." : "DEFEATIST: Pathos cap +2. With 2+ injuries, all risky rolls are hard by default.",
      l === 'es' ? "NO ME TOQUES: 1/descanso, rechaza la ayuda ofrecida de un aliado para aliviar 1 de estrés." : "DON'T TOUCH ME: 1/rest, refuse offered aid from an ally to relieve 1 stress.",
      l === 'es' ? "ADORMECIDO: 1/misión, ignora un efecto psíquico que hace que una tirada sea difícil." : "NUMB: 1/mission, ignore a psychic effect that makes a roll hard.",
      l === 'es' ? "DAMISELA: Los exorcistas aliados siempre ganan +1D en tiradas para salvarte del peligro." : "DAMSEL: Allied exorcists always gain +1D on rolls to save you from danger.",
      l === 'es' ? "POR FAVOR, SOLO ESTA VEZ...: 1/misión, añade +2D a tirada difícil y riesgosa. Éxito = alivia estrés, pierde habilidad. Fallo = estrés +2." : "PLEASE, JUST THIS ONCE...: 1/mission, add +2D to hard & risky roll. Pass = relieve 1d3 stress, 1 sin, lose ability. Fail = take 1d3+2 stress."
    ]
  },

  "QUEENBEE": {
    name: l === 'es' ? "AGENDA // ABEJA REINA" : "AGENDA // QUEENBEE",
    items: [l === 'es' ? "Gánate su respeto." : "Earn their respect."],
    subitems: [l === 'es' ? "Exige su respeto." : "Demand their respect."],
    habilidades: [
      l === 'es' ? "GUARDARROPA: Estéticas cuestan 0 scrip. Gana acceso a Estética Expandida (Zapatos Elegantes, Maquillaje, etc)." : "WARDROBE: Aesthetic options cost 0 scrip. Gain access to Expanded Aesthetics (Fancy Shoes, Make Up, Fancy Undergarments, Handbag).",
      l === 'es' ? "REVÉS: 1/escena, al ser insultado, gana +1D en la primera acción para vengarte." : "BACKHAND: 1/scene, when insulted/challenged, gain +1D on the first action to get back at them.",
      l === 'es' ? "LACAyo: Nombra un Lacaio al inicio. Ganan +1D en tiradas para prepararte. Si fallas la tirada posterior, ambos reciben estrés." : "LACKEY: Appoint a Lackey at start. They gain +1D on set-up rolls for you. If you fail the subsequent roll, both take 1d3 stress.",
      l === 'es' ? "CHICA MALA: Acciones para intimidar o degradar a otra persona nunca pueden ser difíciles o imposibles." : "MEAN GIRL: Actions to bully or degrade another person can never be hard or impossible for you.",
      l === 'es' ? "IMPECABLE: Tira con 3+ 6s -> alivia 1 sin. Falla una tirada -> recibe 1 sin." : "FLAWLESS: Roll with 3+ 6s -> relieve 1 sin. Fail a roll -> take 1 sin."
    ]
  },

  "CHEATER": {
    name: l === 'es' ? "AGENDA // TRAMPOSO" : "AGENDA // CHEATER",
    items: [l === 'es' ? "Mantenlo limpio." : "Keep it above the table."],
    subitems: [l === 'es' ? "Haz trampa." : "Cheat."],
    habilidades: [
      l === 'es' ? "MEZCLARSE: Imposible de detectar en la oscuridad hasta que realices una acción agresiva." : "BLEND IN: Impossible to detect in darkness until you make an aggressive action.",
      l === 'es' ? "LUCIRSE: Realiza maniobras acrobáticas sin tiradas difíciles y nunca sufres estrés por caer." : "SHOW OFF: Perform acrobatic maneuvers without hard rolls and never suffer stress from falling.",
      l === 'es' ? "TU SIGUIENTE LÍNEA ES: 1/descanso, induce a alguien a decir una frase específica no dañina." : "YOUR NEXT LINE IS: 1/rest, induce someone to say a specific non-harmful phrase.",
      l === 'es' ? "VOLUNTAD DE REBELIÓN: 1/cacería, usa agonía divina durante el desbordamiento para borrar sin igual al Pathos liberado." : "WILL OF REBELLION: 1/hunt, use divine agony during overflow to erase sin equal to Pathos released (cannot gain pathos for rest of hunt).",
      l === 'es' ? "PARCHE DE ERROR: 1/cacería, si eres atacado por una tirada de 1, ruégales que no lo hagan. Crean una complicación en lugar de estrés." : "ERROR PATCH: 1/hunt conflict, if attacked by a roll of 1, beg them not to. They create a complication instead of dealing stress (doesn't stop severe attacks)."
    ]
  },

  "DREAMER": {
    name: l === 'es' ? "AGENDA // SOÑADOR" : "AGENDA // DREAMER",
    items: [l === 'es' ? "Tómalo con calma." : "Take it easy."],
    subitems: [l === 'es' ? "Trabaja a través del dolor." : "Work through the pain."],
    habilidades: [
      l === 'es' ? "HONK SHOOO: 1/escena, bosteza durante una interacción no hostil para adormecer a un humano." : "HONK SHOOO: 1/scene, yawn during a non-hostile interaction to make a human drowsy.",
      l === 'es' ? "SOLO 5 MINUTOS MÁS: 1/descanso, después de sufrir estrés, desmáyate en el suelo y gasta 1 dado de descanso." : "JUST 5 MORE MINUTES: 1/rest, after suffering stress, pass out on the floor and spend 1 rest dice as if resting.",
      l === 'es' ? "SR. ABRAZOS: Elige un oso de peluche. Descansa junto a él para borrar 1 sin." : "MR CUDDLES: Pick a teddy bear at start. Rest alongside it to erase 1 sin.",
      l === 'es' ? "TIEMPO EXTRA: Tira un 1 -> gasta un dado de descanso para convertirlo en un éxito." : "OVERTIME: Roll a 1 -> spend a rest dice to turn it into a success.",
      l === 'es' ? "SIESTA DE BELLEZA: Cada descanso, vuelve a tirar tu dado de descanso limpiando 1 pathos y elige el más alto." : "BEAUTY NAP: Every rest scene, reroll your rest die by clearing 1 pathos and pick highest."
    ]
  },

  "JESTER": {
    name: l === 'es' ? "AGENDA // BUFÓN" : "AGENDA // JESTER",
    items: [l === 'es' ? "Búrlate de una situación oscura." : "Make light of a dark situation."],
    subitems: [l === 'es' ? "Ríndete a la desesperación." : "Give in to despair."],
    habilidades: [
      l === 'es' ? "IMPREDECIBLE: Los humanos nunca pueden entenderte por completo. Gana +1D para impresionar o asustar a un humano." : "UNPREDICTABLE: Humans can never understand you fully. Gain +1D to impress, surprise, or scare a human.",
      l === 'es' ? "PISTA DE RISAS: Cuando tiras un 1, todos los aliados en rango CAT borran 1 Estrés." : "LAUGH TRACK: When you roll a 1, all allies in CAT range erase 1 Stress.",
      l === 'es' ? "¡AÚN LO TENGO!: Con 0 explosiones, finge gastar una. Si te descubren -> ellos borran 2 sin, tú sufres 3. Si lo tienes -> gana 1, inflige 2." : "I STILL GOT IT!: At 0 bursts, pretend to spend one. If called out -> they erase 2 sin, you suffer 3 sin. If you actually have it -> gain 1 burst, inflict 2 sin.",
      l === 'es' ? "¡CAOS, CAOS!: Tira una habilidad en 0 -> sufre 1 sin para tirar 1d3+1. Usa el resultado como tu habilidad." : "CHAOS, CHAOS!: Roll a skill at 0 -> suffer 1 sin to roll 1d3+1. Use result as your skill amount.",
      l === 'es' ? "MENOS MAL QUE NO FUI YO: 1/cacería, ignora la muerte instantánea. Explota en sangre pero reaparece detrás del asesino." : "GLAD I WASN'T THAT GUY: 1/hunt, ignore instant death. Explode into blood but reappear behind killer."
    ]
  },

  "ACE": {
    name: l === 'es' ? "AGENDA // AS" : "AGENDA // ACE",
    items: [l === 'es' ? "Demuestra perfección absoluta." : "Display utter perfection."],
    subitems: [l === 'es' ? "Fracasa." : "Fail."],
    habilidades: [
      l === 'es' ? "SOY MEJOR QUE TÚ: (Gratis). +1 CAT cuando preparas a alguien para beneficiarte a ti. +1d a una habilidad. Si fallas/mueres, pierdes la agenda." : "I AM BETTER THAN YOU: (Gain free). +1 CAT when setting someone up to benefit only you. +1d to a skill (can exceed 3D). If you fail/fall to death's door, lose agenda and 3 sin boxes."
    ]
  },

  "NEWBORN": {
    name: l === 'es' ? "AGENDA // RECIÉN NACIDO" : "AGENDA // NEWBORN",
    items: [l === 'es' ? "Rompe las limitaciones de tus poderes." : "Break through the limitations of your powers."],
    subitems: [l === 'es' ? "Haz que el mar crezca más." : "Make the sea grow further."],
    habilidades: [
      l === 'es' ? "PREDISPOSICIÓN: Desafía al destino -> limpia 2 lesiones. Desbordamiento de sin -> limpia 1 lesión. Todas las tiradas difíciles hasta descanso." : "PREDISPOSITION: Defy fate -> clear 2 injuries. Sin overflow -> clear 1 injury. All rolls hard until rest.",
      l === 'es' ? "CUNA DE AGUAS ESTIGIAS: Durante el descanso, gasta dados de descanso para otorgar +1 Explosión de Psique a un aliado (hasta 4)." : "CRADLE OF STYGIAN WATERS: During rest, spend rest dice to grant +1 Psyche Burst to ally (up to 4).",
      l === 'es' ? "INSTINTOS DE NATACIÓN: +1D PSYCHE investigando lo paranormal. Durante desbordamiento, +1D en todos los usos de blasfemia." : "SWIMMING INSTINCTS: +1D PSYCHE investigating paranormal. During overflow, +1D in all blasphemy usages.",
      l === 'es' ? "SANGRE PÚRPURA: 1/descanso, con 0 explosiones y afectado por poder psíquico negativo, recupera 1 explosión y recibe 1 de sin." : "PURPLE BLOODED: 1/rest, at 0 bursts and affected by negative psychic power, recover 1 burst and take 1 sin.",
      l === 'es' ? "MIRAR AL ABISMO: Gana marca de pecado vía desbordamiento -> +1D a habilidad hasta 3D. No puedes ganar la 6ta habilidad de la marca." : "STARE INTO THE ABYSS: Gain sin mark via overflow -> +1D to skill up to 3D. Cannot gain 6th mark ability."
    ]
  },

  "TRAITOR": {
    name: l === 'es' ? "AGENDA // TRAIDOR" : "AGENDA // TRAITOR",
    items: [l === 'es' ? "Toma el destino en tus propias manos." : "Take fate into your own hands."],
    subitems: [l === 'es' ? "Traiciona." : "Betray."],
    habilidades: [
      l === 'es' ? "MI NUEVO COMIENZO: (Gratis). En un momento clímax, revela la agenda y traiciona a los aliados usando la hoja de Rogue Binder." : "MY NEW BEGINNING: (Gain free). At a climatic moment, reveal agenda and betray allies using Rogue Binder sheet. If you escape, become a bounty target."
    ]
  },

  "SHARK": {
    name: l === 'es' ? "AGENDA // TIBURÓN" : "AGENDA // SHARK",
    items: [l === 'es' ? "Desafía la autoridad." : "Defy authority."],
    subitems: [l === 'es' ? "Promueve cambios significativos." : "Promote meaningful change."],
    habilidades: [
      l === 'es' ? "ARTESANO DE NARICES SANGRIENTAS: Los humanos con los que peleas sufren conmociones/amnesia." : "ARTISAN OF BLOODIED NOSES: Humans you fight/knock out get concussions/amnesia.",
      l === 'es' ? "PSICO-ERUDITOS: Conflicto -> reproduce una canción. 1/ronda anima a alguien (+1D, gratis)." : "PSYCHOLARS: Conflict -> play a song. 1/round hype someone up (+1D, free).",
      l === 'es' ? "ARRESTO: Conflicto -> predice consecuencia de una acción. Si es correcto, divide las consecuencias." : "BUST: Conflict -> predict consequence of an action. If correct, split consequences.",
      l === 'es' ? "HERMANDAD REBELDE: Humanos de estilo alternativo son amigables, la policía sospecha." : "REBEL BROTHERHOOD: Alternative style humans amicable towards you, police suspicious.",
      l === 'es' ? "MUERDE LA MANO QUE TE DA DE COMER: La ropa se mantiene pero se ve golpeada. CAIN deduce 1 scrip." : "BITE THE HAND THAT FEEDS: Clothes stay between hunts but look beaten up. CAIN docks 1 scrip."
    ]
  },

  "LEGION": {
    name: l === 'es' ? "AGENDA // LEGIÓN" : "AGENDA // LEGION",
    items: [l === 'es' ? "Mantén unido al grupo." : "Hold the group together."],
    subitems: [l === 'es' ? "Separa al grupo a la fuerza." : "Separate the group forcefully."],
    habilidades: [
      l === 'es' ? "SIMIOS FUERTES JUNTOS: Si lideras trabajo en equipo, solo tú sufres las consecuencias del fracaso." : "APES TOGETHER STRONG: If leader in teamwork, only you take consequences for failure.",
      l === 'es' ? "RAZA DE DIOSES: Recibe 1d3+1 estrés para preparar a un aliado sin gastar tu acción." : "GOD RACE: Take 1d3+1 stress to set up an ally without spending your action.",
      l === 'es' ? "ESFUERZO SINDICALIZADO: Fin de la misión -> CAIN paga mín. 5 scrip. Si fallas, se deduce para limpieza." : "UNIONIZED EFFORT: Mission end -> CAIN pays min 5 scrip regardless. If fail, docked for cleanup.",
      l === 'es' ? "NADIE SE QUEDA ATRÁS: Fin de sesión -> cuenta cuando salvaste a un exorcista para darle 1 xp." : "NO ONE LEFT BEHIND: Session end -> recount saving an exorcist to grant them 1 xp.",
      l === 'es' ? "EL TIMÓN: Defiende a un exorcista aliado con 1+ lesiones -> tira +1D y toma el más alto." : "THE HELM: Defend an allied exorcist with 1+ injuries -> roll +1D and take highest."
    ]
  },

  "YESMAN": {
    name: l === 'es' ? "AGENDA // ADULÓN" : "AGENDA // YESMAN",
    items: [l === 'es' ? "Adula a alguien." : "Suck up to someone."],
    subitems: [l === 'es' ? "Defiéndete a ti mismo." : "Stand up for yourself."],
    habilidades: [
      l === 'es' ? "ESQUEMA PIRAMIDAL: Entra a una habitación e inmediatamente sabe quién tiene el control." : "PYRAMID SCHEME: Enter a room and immediately know who is in control of it.",
      l === 'es' ? "INTERMEDIARIO: 1/cacería, retrasa la reacción de un enemigo después del turno de un aliado." : "MIDDLE MAN: 1/hunt, delay an enemy's reaction after an ally's turn until after your action.",
      l === 'es' ? "PEÓN: 1/escena, prepara a alguien y asume cualquier/toda consecuencia que ellos tomarían." : "PAWN: 1/scene, set up someone and take any/all consequences they would take.",
      l === 'es' ? "SEMILLA EN BLANCO: Elige un aliado. Comunícate telepáticamente durante la cacería." : "BLANK SEED: Pick an ally. Telepathically communicate for the duration of the hunt.",
      l === 'es' ? "LABIOS SUELTOS: 1/cacería, sabe qué movimiento de tensión usó el Admin cuando se llenó el talismán." : "LOOSE LIPS: 1/hunt, know what tension move the Admin used when tension talisman filled."
    ]
  },

  "HUMAN": {
    name: l === 'es' ? "AGENDA // HUMANO" : "AGENDA // HUMAN",
    items: [l === 'es' ? "Mantén tu posición." : "Hold your ground."],
    subitems: [l === 'es' ? "Abandona la pelea." : "Give up the fight."],
    habilidades: [
      l === 'es' ? "PRIMERA PIEDRA: 1/misión, primera acción mundana en conflicto no es difícil, pero recibe 1d3 de estrés si falla." : "FIRST ROCK: 1/mission, first mundane action in conflict is not hard, but take 1d3 stress if it fails.",
      l === 'es' ? "DETERMINACIÓN: 1/descanso, cuando recibirías una lesión, gana una aflicción al azar en su lugar." : "DETERMINATION: 1/rest, when you would take an injury, gain a random affliction instead.",
      l === 'es' ? "RECEPTOR DE DOLOR: Con 2+ lesiones, reduce el estrés externo en 1. Se borra si las lesiones sanan." : "PAIN TAKER: With 2+ injuries, reduce external stress by 1. Cleared if injuries heal.",
      l === 'es' ? "CONCENTRADO: Primera vez al borde de la muerte -> +1D a todas las acciones esta escena, usa AGONÍA DIVINA otra vez." : "LOCKED-IN: First time dropping to brink of death -> +1D all actions this scene, use DIVINE AGONY again.",
      l === 'es' ? "DESTELLO ROJO: 1/sesión, si los dados de riesgo sacan 6 natural -> inflige 1 corte a cualquier talismán." : "RED FLASH: 1/session, risk dice rolls 6 naturally -> deal 1 slash to any talisman."
    ]
  },

  "GHOST": {
    name: l === 'es' ? "AGENDA // FANTASMA" : "AGENDA // GHOST",
    items: [l === 'es' ? "No llames la atención." : "Don't attract attention."],
    subitems: [l === 'es' ? "Atrae atención no deseada." : "Attract unwanted attention."],
    habilidades: [
      l === 'es' ? "PRESENCIA INVISIBLE: Cuando te notan por primera vez en una escena, no pueden reconocerte por una acción." : "UNSEEN PRESENCE: When first noticed in a scene, cannot be recognized for one action.",
      l === 'es' ? "CRIMINAL ELEGANTE: No recibir estrés al final del conflicto -> cura 1d3 de estrés de un aliado." : "SMOOTH CRIMINAL: Take no stress at end of conflict -> heal 1d3 stress of an ally.",
      l === 'es' ? "ALGUIEN QUE SOLÍA CONOCER: 1/misión, un NPC del pasado te recuerda negativamente. Gana +1D para reconectar." : "SOMEBODY I USED TO KNOW: 1/mission, NPC from the past remembers you negatively. Gain +1D to reconnect.",
      l === 'es' ? "DISFORIA CORPORAL: Recibe 1d3 sin para ganar el beneficio de la habilidad de marca de pecado de un aliado por una escena." : "BODY DYSPHORIA: Take 1d3 sin to gain benefit of ally's sin mark ability for one scene.",
      l === 'es' ? "INVISIBLE: La primera vez que recibes estrés en conflicto, redúcelo en -2." : "INVISIBLE: First time you take stress in conflict, reduce it by -2."
    ]
  }
};

// ============================================================================
// 8. SIN MARKS (MARCAS DE PECADO)
// ============================================================================
export const sinMarks = {
  "EYES": {
    titulo: l === 'es' ? "1. OJOS" : "1. EYES",
    apariencia: l === 'es' ? "Esclerótica negra o alterada, iris blanco, pupila dividida, hendida o duplicada." : "Black or altered sclera, white iris, split, slit, or duplicate pupil.",
    habilidades: {
      1: l === 'es' ? "Puedes ver claramente hasta distancias extremas, como si pudieras 'hacer zoom' en tu visión." : "You can see clearly up to extreme distance, as if you could 'zoom in' your vision.",
      2: l === 'es' ? "Puedes ver a través de las paredes y la materia no viva a corta distancia." : "You can see through walls and nonliving matter in short distance.",
      3: l === 'es' ? "Al cerrar los ojos, puedes sentir el estado emocional ambiental de los humanos o exorcistas cercanos. Una vez por cacería, gana +1D al actuar en base a esto." : "When closed, you can sense the ambient emotional state of nearby humans or exorcists. Once a hunt, gain +1D when acting on this.",
      4: l === 'es' ? "Una vez por cacería, puedes paralizar momentáneamente a un humano con solo mirarlo. El efecto dura hasta que rompes el contacto visual, pasa un minuto o ambos sufren daño." : "Once a hunt, you can momentarily paralyze a human by merely looking at them. The effect lasts until you break eye contact, a minute passes, or either of you suffer harm.",
      5: l === 'es' ? "Puedes ver claramente en la oscuridad y no te afectan la oscuridad, el clima ni la obstrucción de la visión." : "You can see clearly in the dark and are unaffected by darkness, weather, or obscurement.",
      6: l === 'es' ? "Gana +1D en Vigilancia o Investigación. Esto podría llevarte hasta 4D de base." : "Gain +1D to Surveillance or Investigation. This could put you up to 4D base."
    }
  },
  "JAW": {
    titulo: l === 'es' ? "2. MANDÍBULA" : "2. JAW",
    apariencia: l === 'es' ? "Mandíbula dividida o extendida, mandíbula faríngea, colmillos, lengua negra, saliva viscosa." : "Split or extended jaw, pharyngeal jaw, fangs, black tongue, viscous saliva.",
    habilidades: {
      1: l === 'es' ? "Puedes escupir veneno negro hasta corta distancia. Es un arma a distancia mundana con más o menos la misma efectividad que una pistola." : "You can spit black venom up to short distance. It's a mundane ranged weapon with about the same effectiveness as a pistol.",
      2: l === 'es' ? "Puedes ganar 1d3 de sin para volver a tirar cualquier tirada que requiera hablar, tomando el segundo resultado como definitivo." : "You can gain 1d3 sin to re-roll any roll requiring speech, taking the second result as final.",
      3: l === 'es' ? "Puedes susurrar mensajes cortos en el viento de 6 palabras o menos que un objetivo de tu elección puede escuchar en su oído dentro de una larga distancia. El objetivo no puede responder." : "You can whisper short messages into the wind of 6 words or less that a target of your choice can hear in their ear within long distance. The target cannot reply.",
      4: l === 'es' ? "Ganas +1D al negociar, mandar o convencer humanos." : "You gain +1D when negotiating with, commanding, or convincing humans.",
      5: l === 'es' ? "Una vez por cacería, puedes darle una orden corta de una sola palabra a un humano, quien luego intenta seguirla inmediatamente lo mejor que pueda. No obedecerán órdenes que sean obviamente perjudiciales." : "Once a hunt, you can give a short, one word command to a human, who then immediately attempts to follow it to the best of their ability. Humans will not obey obviously harmful commands.",
      6: l === 'es' ? "Gana +1D en Autoridad, Conexión o Negociación. Esto podría llevarte hasta 4D de base." : "Gain +1D to Authority, Connection, or Negotiation. This could put you up to 4D base."
    }
  },
  "BACK_OR_CHEST": {
    titulo: l === 'es' ? "3. ESPALDA O PECHO" : "3. BACK OR CHEST",
    apariencia: l === 'es' ? "Espinas, lesiones, decoloración o deformación de la piel, regeneración rápida, piel endurecida o suelta o escamas, alas vestigiales, costillas extra." : "Spines, lesions, skin discoloration or warping, rapid regeneration, hardened or loose skin or scales, vestigial wings, extra ribs.",
    habilidades: {
      1: l === 'es' ? "Puedes tirar un dado de descanso extra mientras descansas. Si lo haces, ganas la misma cantidad de sin." : "You can roll an extra resting die while resting. If you do, gain the same amount of sin.",
      2: l === 'es' ? "Ya no necesitas respirar. Las toxinas o venenos mundanos ya no te afectan. No puedes intoxicarte con alcohol." : "You no longer need to breathe. You are no longer affected by mundane toxin or poison. You cannot become intoxicated by alcohol.",
      3: l === 'es' ? "Cuando descansas, puedes ganar 1d3 de sin para eliminar una aflicción o gancho." : "When you rest, you can gain 1d3 sin to remove an affliction or hook.",
      4: l === 'es' ? "Tienes la posibilidad de ignorar cualquier lesión (tira un d6, ignórala si sale un 6)." : "You have a chance of ignoring any injury (roll a d6, ignore on a 6).",
      5: l === 'es' ? "Elimina automáticamente 1 de estrés cuando la presión aumente." : "Automatically erase 1 stress when pressure increases.",
      6: l === 'es' ? "Gana +1D en Acondicionamiento (Conditioning). Esto podría llevarte hasta 4D de base." : "Gain +1D to Conditioning. This could put you up to 4D base."
    }
  },
  "ARMS_OR_HANDS": {
    titulo: l === 'es' ? "4. BRAZOS O MANOS" : "4. ARMS OR HANDS",
    apariencia: l === 'es' ? "Garras, mano o brazo partido, brazo adicional, piel o músculos retorcidos, decoloración, dedos extra." : "Claws, split hand or arm, extra arm, twisting skin or muscles, discoloration, extra fingers.",
    habilidades: {
      1: l === 'es' ? "Puedes ganar 1d3 de sin al realizar una proeza de fuerza física para aumentar el CAT de esa proeza en +2." : "You can gain 1d3 sin when performing a feat of physical strength to increase the CAT of that feat by +2.",
      2: l === 'es' ? "Una vez por cacería, puedes fusionar cualquier arma u objeto mundano que puedas sostener en tu carne, pudiendo ocultarlo o producirlo a voluntad." : "Once a hunt, you may merge any single mundane weapon or item you could hold into your flesh, able to conceal or produce it at will.",
      3: l === 'es' ? "Una vez por cacería, puedes disolver toda la materia no viva en un cubo de aproximadamente 1/2 tamaño CAT en un lodo negro con el toque de tu tercer dedo (anular)." : "Once a hunt, you can dissolve all non-living matter in a cube about 1/2 CAT size into a black sludge with a touch of your third (ring) finger.",
      4: l === 'es' ? "Una vez por cacería, puedes ganar 1d3 de sin para transformar tu brazo o mano en un arma cuerpo a cuerpo por una escena. Es un arma cuerpo a cuerpo sobrenatural de 1/2 potencia CAT." : "Once a hunt, you can gain 1d3 sin to morph your arm or hand into a melee weapon for a scene. It is a supernatural melee weapon of 1/2 CAT potency.",
      5: l === 'es' ? "Puedes volver a tirar cualquier tirada de fuerza o interfaz (interfacing), tomando el segundo resultado como definitivo. Si lo haces, gana 1d3 de sin." : "You can re-roll any force or interfacing roll, taking the second result as final. If you do, gain 1d3 sin.",
      6: l === 'es' ? "Gana +1D en Fuerza (Force) o Coordinación (Coordination). Esto podría llevarte hasta 4D de base." : "Gain +1D to Force or Coordination. This could put you up to 4D base."
    }
  },
  "SKIN_HAIR_LEGS": {
    titulo: l === 'es' ? "5. PIEL, CABELLO O PIERNAS" : "5. SKIN, HAIR, OR LEGS",
    apariencia: l === 'es' ? "Gran decoloración o decoloración, piel transparente, marcha deformada, piernas digitígradas o múltiples, manchas, cambio de color de cabello." : "Major discoloration or bleaching, transparent skin, warping of gait, digitigrade or multiple legs, patchiness, change in hair color.",
    habilidades: {
      1: l === 'es' ? "Puedes ganar 1d3 de sin para saltar a un objeto de tamaño CAT en altura sin tirar dados. Puedes hacer esto como parte de una tirada de acción." : "You can gain 1d3 sin to leap up to an object CAT size in height without rolling. You can do this as part of an action roll.",
      2: l === 'es' ? "Mientras las tocas con tu carne desnuda, puedes trepar o caminar sobre paredes como si fueran superficies planas." : "While touching them with your bare flesh, you can climb or walk on walls as though they were flat surfaces.",
      3: l === 'es' ? "Tienes +1D cuando corres o esprintas en campo abierto, como en un camino." : "You have +1D when running or sprinting on open ground, such as a road.",
      4: l === 'es' ? "Puedes ganar 1 de sin durante una tirada de acción para planear una gran distancia por el aire como parte de la acción. Tienes que comenzar desde una altura para obtener este beneficio." : "You can gain 1 sin during an action roll to glide a long distance through the air as part of the action. You have to start at height to gain this benefit.",
      5: l === 'es' ? "Puedes ganar 1d3 de sin para volverte completamente invisible a la percepción mundana por la duración de una tirada de acción." : "You can gain 1d3 sin to go completely invisible to mundane perception for the duration of an action roll.",
      6: l === 'es' ? "Gana +1D en Sigilo (Covert) o Interfaz (Interfacing). Esto podría llevarte hasta 4D de base." : "Gain +1D to Covert or Interfacing. This could put you up to 4D base."
    }
  }
};

// ============================================================================
// 4. VÍNCULO CON VIRTUDES (OPTATIVO)
// ============================================================================
export const virtudesData = {
  "JUSTICE": {
    titulo: l === 'es' ? "EL VERDUGO" : "THE EXECUTIONER",
    color: "#ec407a",
    strictures: [
      l === 'es' ? "No puedes desobedecer órdenes de un superior." : "You cannot disobey orders from a superior.",
      l === 'es' ? "Siempre tira 0D en acciones que creas que romperían la ley." : "Always roll 0D on actions you believe would break the law."
    ],
    bondAbilities: [
      l === 'es' ? "0: Gana un disparador de xp extra: ¿Defendiste el dogma de CAIN?" : "0: Gain an extra xp trigger: Did you uphold the dogma of CAIN?",
      l === 'es' ? "I: Gana la blasfemia LAW. Puedes usarla una vez por cacería." : "I: Gain the Law blasphemy. You can use it once a hunt.",
      l === 'es' ? "II: Si ejecutaste un pecado en lugar de perdonarlo, entonces baja el sin en 1 después de reducirlo a la mitad. Si perdonaste a un pecado o fallaste en ejecutarlo, aumenta el sin en 1d3 después de reducirlo a la mitad." : "II: If you executed a sin rather than sparing it, then lower sin by 1 after halving it. If you spared a sin or failed to execute it, increase sin by 1d3 after halving it instead.",
      l === 'es' ? "III: Siempre obtienes el último efecto de LAW gratis (hacer algo específico menos difícil o arriesgado)." : "III: You always gain the last effect of Law for free (make something specific less hard or risky)."
    ],
    highBlasphemy: l === 'es' ? "LAW: Crea una 'Corte' dentro de un área CAT+1. Altera la realidad física según los términos elegidos." : "LAW: Create a 'Court' within a CAT+1 area. Alter physical reality according to the chosen terms."
  },

  "CHASTITY": {
    titulo: l === 'es' ? "LA RESTRICCIÓN" : "THE RESTRAINT",
    color: "#e91e63",
    strictures: [
      l === 'es' ? "No puedes participar en actos inmodestos o indecentes." : "You cannot engage in immodest or indecent acts.",
      l === 'es' ? "Siempre tiras 0D en acciones que involucren contacto piel con piel con otro humano o exorcista." : "You always roll 0D on actions involving skin-to-skin contact with another human or exorcist."
    ],
    bondAbilities: [
      l === 'es' ? "0: Puedes obligar a los humanos a ser incapaces de hacer contacto de piel contigo, flotando siempre a al menos 2 pulgadas de distancia. Puedes hacer esto una vez por misión y dura hasta descansar." : "0: You can force humans to be unable to make skin contact with you, always hovering at least 2 inches away. You may do this once a mission and it lasts until rest.",
      l === 'es' ? "I: Gana la blasfemia Dama de Hierro." : "I: Gain the Iron Maiden blasphemy.",
      l === 'es' ? "II: Gana +1 personalización gratis al inicio de cada misión para tu Dama de Hierro." : "II: Gain +1 customization for free at the start of each mission for your Iron Maiden.",
      l === 'es' ? "III: Al usar Dama de Hierro y responder 'sí' a las tres preguntas, la invocas exactamente donde quieres. Si usas esto ofensivamente, inflige un número de cortes igual a tu ½ CAT." : "III: When using Iron Maiden and answering “yes” on all three questions, you summon it exactly where you want it. If using this offensively, it deals a number of slashes equal to your ½ CAT."
    ],
    highBlasphemy: l === 'es' ? "DAMA DE HIERRO: Invoca un traje de armadura psicocinética mediante despliegue orbital." : "IRON MAIDEN: Summon a psychokinetic suit of armor through orbital deployment."
  },

  "SOBRIETY": {
    titulo: l === 'es' ? "EL RESUELTO" : "THE RESOLUTE",
    color: "#ff9800",
    strictures: [
      l === 'es' ? "No puedes consumir sustancias embriagadoras." : "You cannot consume intoxicating substances.",
      l === 'es' ? "Siempre tiras 0D en acciones tomadas para evitar dolor inmediato." : "You always roll 0D on actions taken to avoid immediate pain."
    ],
    bondAbilities: [
      l === 'es' ? "0: Nunca molestas a otro individuo al rechazarlos: ofertas, sustancias, avances o cualquier otra cosa." : "0: You never upset another individual when turning them down: offers, substances, advances, or otherwise.",
      l === 'es' ? "I: Gana el poder Claridad. Puedes usarlo una vez por misión." : "I: Gain the Clarity power. You may use it once per mission.",
      l === 'es' ? "II: Ganas la capacidad de pedir scrip prestado a otros exorcistas. Una vez por misión, romper tu primera restricción alivia 1 de sin." : "II: You gain the ability to borrow scrip from other exorcists. Once per mission, breaking your first stricture relieves 1 sin.",
      l === 'es' ? "III: Ganas acceso a Lucidez de la Mente Rota. Solo puedes activarlo cuando estás al borde de la muerte y persiste después como una pasiva permanente." : "III: You gain access to Lucidity of the Broken Mind. You may only activate it when you are on the brink of death and it persists afterwards as a permanent passive."
    ],
    highBlasphemy: l === 'es' ? "CLARIDAD: Entra en un estado de respuesta al peligro sobrenatural a través de dolor extremo." : "CLARITY: Enter a supernatural danger-response state through extreme pain."
  },

  "ABSOLUTION": {
    titulo: l === 'es' ? "EL LAMENTANTE" : "THE MOURNER",
    color: "#f4511e",
    strictures: [
      l === 'es' ? "No puedes cometer actos de crueldad ni prolongar el sufrimiento." : "You cannot commit acts of cruelty or prolong suffering.",
      l === 'es' ? "Siempre tiras 0D en acciones que pongan a civiles o inocentes en peligro." : "You always roll 0D on actions that place civilians or innocents in harm's way."
    ],
    bondAbilities: [
      l === 'es' ? "0: Cuando alguien intenta confesarte la verdad, siempre puedes escucharla, sin importar la distancia, barreras físicas o psíquicas." : "0: When someone tries to confess the truth to you, you can always hear it, regardless of distance, physical, or psychic barriers.",
      l === 'es' ? "I: Gana el poder Guillotina. Puedes usarlo una vez por misión." : "I: Gain the Guillotine power. You may use it once per mission.",
      l === 'es' ? "II: Puedes recibir 2 de estrés no letal para ganar +2D en cualquier tirada para conectar, empatizar o acercarte a cualquier otro individuo." : "II: You may take 2 non-lethal stress to gain +2D on any roll to connect to, empathize with, or get closer to any other individual.",
      l === 'es' ? "III: Puedes usar Guillotina múltiples veces en una misión. Por cada vez después de la primera, debes sacrificar una extremidad existente de tu elección. Si no tienes más extremidades, tu cuerpo desaparece después de que la blasfemia se resuelva. Haz un nuevo exorcista." : "III: You may use Guillotine multiple times in a mission. For every time after the first you must sacrifice an existing limb of your choice. If you have no more limbs to sacrifice, your body disappears after the blasphemy resolves. Make a new exorcist."
    ],
    highBlasphemy: l === 'es' ? "GUILLOTINA: Invoca la Guillotina del Pecado para destruir instantáneamente un área." : "GUILLOTINE: Summon the Sin Guillotine to instantly destroy an area."
  },

  "FAITH": {
    titulo: l === 'es' ? "EL TÍMIDO" : "THE TIMID",
    color: "#ffffff",
    strictures: [
      l === 'es' ? "No puedes dañar a nadie." : "You cannot harm anyone.",
      l === 'es' ? "Siempre tiras 0D en acciones groseras o descorteses." : "You always roll 0D on rude or discourteous actions."
    ],
    bondAbilities: [
      l === 'es' ? "0: Una vez por cacería, si eres capaz de comer dulces, puedes aliviar 1 de sin." : "0: Once a hunt, if you are able to eat sweets, you can relieve 1 sin.",
      l === 'es' ? "I: Ganas la blasfemia Null. Puedes usarla una vez por cacería." : "I: You gain the Null blasphemy. You can use it once a hunt.",
      l === 'es' ? "II: El desbordamiento de sin solo reduce tu límite de desbordamiento de sin en 1 en lugar de 2." : "II: Sin overflow only reduces your sin overflow cap by 1 instead of 2.",
      l === 'es' ? "III: Cuando lo decidas, tu Blasfemia Null se convierte en la Desafío Inmaculado del Cielo. Esta elección es irreversible." : "III: When you so choose, your Null Blasphemy becomes the Immaculate Defiance of Heaven. This choice is irreversible."
    ],
    highBlasphemy: l === 'es' ? "NULL: Inmunidad completa a fenómenos psíquicos." : "NULL: Complete immunity to psychic phenomena."
  },

  "PRUDENCE": {
    titulo: l === 'es' ? "EL NEGOCIADOR" : "THE NEGOTIATOR",
    color: "#2196f3",
    strictures: [
      l === 'es' ? "Debes honrar cada acuerdo que hagas." : "You must honor every agreement you make.",
      l === 'es' ? "Siempre tiras 0D al elegir la violencia sobre la negociación." : "You always roll 0D when choosing violence over negotiation."
    ],
    bondAbilities: [
      l === 'es' ? "0: Cuando estrechas la mano de un humano dispuesto en un trato o promesa, si alguien lo rompe, sufre muerte instantánea. Esto te aplica a ti, y tanto tú como tu objetivo conocen los efectos." : "0: When you shake hands with a willing human on a deal or promise, if someone breaks it, they suffer instant death. This applies to you, and both you and your target are aware of the effects.",
      l === 'es' ? "I: Gana la blasfemia Shake. Puedes usarla una vez por cacería." : "I: Gain the Shake blasphemy. You can use it once a hunt.",
      l === 'es' ? "II: Tu habilidad de rango 0 ahora se aplica a exorcistas y sins." : "II: Your rank 0 ability now applies to exorcists and sins.",
      l === 'es' ? "III: Puedes usar Shake una vez más durante una cacería, pero si lo haces, el GM elige el juego." : "III: You can use Shake once again during a hunt, but if you do, the GM picks the game."
    ],
    highBlasphemy: l === 'es' ? "SHAKE: Obliga a los participantes a obedecer las reglas de un juego." : "SHAKE: Force participants to obey the rules of a game."
  },

  "HOPE": {
    titulo: l === 'es' ? "EL SOÑADOR" : "THE DREAMER",
    color: "#9c27b0",
    strictures: [
      l === 'es' ? "No puedes llamar la atención sobre ti mismo." : "You cannot draw attention to yourself.",
      l === 'es' ? "Siempre tiras 0D en acciones de preparación." : "You always roll 0D on setup actions."
    ],
    bondAbilities: [
      l === 'es' ? "0: Una vez por misión, puedes volver a tirar cualquier acción realizada en sigilo o para evitar ser notado, tomando el segundo resultado como definitivo." : "0: Once a mission, you can re-roll any action taken in stealth or to avoid notice, taking the second result as final.",
      l === 'es' ? "I: Gana la blasfemia Velo. Puedes usarla una vez por misión." : "I: Gain the Veil blasphemy. You can use it once a mission.",
      l === 'es' ? "II: Los humanos mundanos siempre olvidan que estuviste allí si estás fuera de vista durante 77 segundos o más. No puedes desactivar esta habilidad." : "II: Mundane humans always forget you were there if you are out of sight for 77 seconds or more. You cannot turn this ability off.",
      l === 'es' ? "III: Puedes usar Velo para borrar memoria por períodos más largos." : "III: You can use Veil to erase memory for longer periods."
    ],
    highBlasphemy: l === 'es' ? "VELO: Borra recuerdos a gran escala." : "VEIL: Erase memories on a massive scale."
  },

  "FORTITUDE": {
    titulo: l === 'es' ? "EL DESASTRE" : "THE DISASTER",
    color: "#d32f2f",
    strictures: [
      l === 'es' ? "No puedes dejar pasar una oportunidad de pelear." : "You cannot pass up an opportunity to fight.",
      l === 'es' ? "Siempre tiras 0D al elegir hablar en lugar de actuar." : "You always roll 0D when choosing to talk instead of acting."
    ],
    bondAbilities: [
      l === 'es' ? "0: Nunca tiras 0D para infligir daño o violencia (siempre tira al menos 1D)." : "0: You never roll 0D for inflicting harm or violence (always roll at least 1D).",
      l === 'es' ? "I: Cualquier cantidad de daño que infliges es instantáneamente fatal para los humanos." : "I: Any amount of harm you inflict is instantly fatal to humans.",
      l === 'es' ? "II: Ganas la blasfemia Fuerza. Puedes usarla de forma segura una vez por cacería. Si la usas por segunda vez, al final de la escena te desgarras por dentro y sufres muerte instantánea." : "II: You gain the Strength blasphemy. You can use it safely once a hunt. If you use it a second time, when the scene ends, you rip apart from the inside and suffer instant death.",
      l === 'es' ? "III: Puedes usar Fuerza de forma segura una segunda vez." : "III: You can safely use Strength a second time."
    ],
    highBlasphemy: l === 'es' ? "FUERZA: Gana habilidades físicas iguales a tu CAT." : "STRENGTH: Gain physical abilities equal to your CAT."
  },

  "CHARITY": {
    titulo: l === 'es' ? "LOS GEMELOS" : "THE TWINS",
    color: "#673ab7",
    strictures: [
      l === 'es' ? "No puedes participar en actos indecentes." : "You cannot participate in indecent acts."
    ],
    bondAbilities: [
      l === 'es' ? "0: Puedes participar en telepatía con cualquier exorcista con quien tengas contacto piel con piel." : "0: You can engage in telepathy with any single exorcist you have skin-to-skin contact with.",
      l === 'es' ? "I: Gana la blasfemia Entrelazar (Entwine)." : "I: Gain the Entwine blasphemy.",
      l === 'es' ? "II: Al inicio de una misión, puedes elegir una habilidad de agenda de cualquier otro miembro del grupo. Por el resto de la misión, puedes usar esta habilidad como tuya." : "II: At the start of a mission, you can pick an agenda ability from any other party member. For the rest of the mission, you can use this agenda ability as your own.",
      l === 'es' ? "III: Los poderes que apuntarían a 'personal' ahora pueden apuntar a cualquier exorcista con el que estés Entrelazado." : "III: Powers that target ‘self’ can now target any exorcist you are Entwined with."
    ],
    highBlasphemy: l === 'es' ? "ENTRELAZAR: Comparte tu mente y cuerpo con otro exorcista." : "ENTWINE: Share your mind and body with another exorcist."
  },

  "PATIENCE": {
    titulo: l === 'es' ? "EL CÍNICO" : "THE CYNIC",
    color: "#00ff66",
    strictures: [
      l === 'es' ? "Nunca pierdas la calma; mantén la cabeza fría." : "Never lose your cool; keep a level head.",
      l === 'es' ? "Siempre tiras 0D cada vez que te tomas algo en serio." : "Always roll 0D whenever you take something seriously."
    ],
    bondAbilities: [
      l === 'es' ? "0: Una vez por escena, puedes reemplazar cualquier habilidad en la que tengas 0 puntos con PSYCHE. Si lo haces, sufres 1 de sin, y si la acción no era arriesgada antes, ahora lo es." : "0: Once a scene, you may replace any skill you have 0 points in with PSYCHE. If you do so, suffer 1 sin, and if the action wasn't risky before, it is now.",
      l === 'es' ? "I: Gana la blasfemia Tomo. Puedes crear un grabado para él una vez por misión." : "I: Gain the Tome blasphemy. You can create an engraving for it once a mission.",
      l === 'es' ? "II: Puedes crear dos grabados para tu Tomo por misión." : "II: You can create two engravings for your Tome per mission.",
      l === 'es' ? "III: Cuando entras en desbordamiento de sin, puedes usar cualquier grabado en tu Tomo una vez más, sin importar si han sido elegidos para esta cacería o ya se han usado una vez." : "III: When you enter sin overflow, you are able to use any engraving on your Tome once more, regardless if they have been chosen for this hunt or have already been used once."
    ],
    highBlasphemy: l === 'es' ? "TOMO: Invoca un artefacto psíquico capaz de almacenar habilidades mediante Grabados." : "TOME: Summon a psychic artifact capable of storing abilities through Engravings."
  }
};

// ============================================================================
// 9. QUIRKS (MODIFICADORES DE BLASFEMIAS)
// ============================================================================
export const quirksData = {
  "TENSION": [
    {
      titulo: l === 'es' ? "ALMA DE PLOMO" : "LEAD SOUL",
      reemplaza: "Iron Soul",
      descripcion: l === 'es' ? "Tu cuerpo está imbuido de campos de tensión que te hacen extremadamente denso, pesado y resistente. Tu peso se triplica y solo fuerzas 2 categorías superiores a tu categoría actual pueden moverte en contra de tu voluntad. Tus golpes desarmados cuentan como armas de servicio (y pueden mejorarse). Además, solo puedes recibir un máximo de 1 de estrés por caídas o impactos de vehículos u objetos, sin importar la categoría. A cambio, las acciones que requieren moverte rápidamente son difíciles para ti por defecto." : "Your body is suffused with tension fields that make you extremely dense, heavy, and tough. Your weight is tripled and only forces 2 categories higher than your current category can move you against your will. Your unarmed strikes count as service weapons (and can be upgraded). In addition, you can only take a maximum of 1 stress from falling or impacts from vehicles or objects, no matter the category. In return, actions that require you to move quickly are hard for you by default."
    },
    {
      titulo: l === 'es' ? "ALMA DE ACERO" : "STEEL SOUL",
      reemplaza: "Iron Soul",
      descripcion: l === 'es' ? "Te especializas en proyectar campos de tensión sobre armas blancas. Ganas el poder Severance gratis (incluso superando el límite de 5 poderes). Siempre lo usas a +1 CAT. Sin embargo, solo puedes usarlo mientras empuñas un arma blanca en una o ambas manos. Además, puedes proyectar una fuerza cortante psíquica a corto alcance tirando PSYCHE. Esto no cuesta una explosión de psique pero no tiene suficiente fuerza para dañar significativamente a alguien - suficiente para cortar una correa, cuerda o causar cortes menores." : "You specialize in projecting tension fields over bladed weapons. You gain the Severance power for free (even past the cap of 5 powers). You always use it at +1 CAT. However, you can only use it while wielding a bladed weapon in one or both hands. Additionally, you can project a psychic cutting force at short range by rolling PSYCHE. This doesn't cost a psyche burst but doesn't have enough force to significantly harm someone - enough to sever a strap, cord, or cause minor cuts."
    },
    {
      titulo: l === 'es' ? "ALMA DE PLATA" : "SILVER SOUL",
      reemplaza: "Iron Soul",
      descripcion: l === 'es' ? "Tu cuerpo está infundido con campos psíquicos que son más fuertes cuando sigues tus convicciones, y más débiles cuando no lo haces. Cuando terminas una escena de conflicto, borras automáticamente 1 de estrés si seguiste algún objeto de agenda en esa escena. Si no seguiste ninguno, gana 2 de estrés no letal en su lugar." : "Your body is infused with psychic fields that are stronger when you follow your convictions, and weaker when you don't. When you end a conflict scene, you automatically erase 1 stress if you followed any agenda item in that scene. If you didn't follow any, gain 2 nonlethal stress instead."
    }
  ],
  "FLUX": [
    {
      titulo: l === 'es' ? "DETENEDOR DE RELOJ" : "CLOCK STOPPER",
      reemplaza: "Steal Time",
      descripcion: l === 'es' ? "Puedes usar el poder Stop sin gastar explosiones de psique, durando un minuto completo, y no causa inestabilidad temporal. Usar el poder de esta manera 'roba tiempo' de tu esperanza de vida futura y te envejece sobrenaturalmente. Dibuja un reloj real en tu hoja, comenzando a las 12:00 del mediodía, luego avanza el tiempo en 1d3 horas. También avanza el reloj 1 hora si sufres desbordamiento de sin, o puedes avanzarlo en cualquier momento en que ganarías inestabilidad temporal (1 hora por 1 inestabilidad temporal). Este reloj no puede ser afectado de ninguna otra manera. Cada hora de 12 a 5pm te envejece 1d3 años. Cada hora de 6 a 9 te envejece alrededor de 1d6+2 años, y cada hora de 10 a 12 te envejece alrededor de 2d6+8. Esto no tiene efecto en tus habilidades. A medianoche, mueres de viejo (esto no se puede ignorar). Una vez por cacería, sin gastar una explosión de psique, puedes causar una fractura temporal al emprender cualquier curso de acción. Esta fractura termina cuando se hace una tirada de acción, cuando morirías o sufrirías desbordamiento de sin, o exactamente después de que hayan transcurrido 777 segundos en la ficción. Esta actividad tiene lugar en una línea temporal alternativa, en la que todo es exactamente igual. Cuando la fractura expira, vuelves a la línea temporal principal, deshaciendo todos los resultados, recursos gastados, daños recibidos o consecuencias, pero manteniendo cualquier conocimiento o memoria de la línea temporal alternativa. Tú o un aliado pueden tomar +1D en la siguiente tirada que aproveche esta información. Luego sigue jugando normalmente." : "You can use the Stop power without spending any psyche bursts, lasting a full minute, and it does not cause temporal instability. Using the power this way 'steals time' from your future lifespan and supernaturally ages you. Draw an actual clock on your sheet, starting at 12:00 noon, then advance time by 1d3 hours. Also advance the clock by 1 hour if you suffer sin overflow, or you may advance it any time you would gain temporal instability (1 hour for 1 temporal instability). This clock cannot be affected in any other way. Each hour from 12-5pm ages you 1d3 years. Each hour from 6-9 ages you around 1d6+2 years, and each hour from 10-12 ages you around 2d6+8. This has no effect on your abilities. At midnight, you die of old age (this cannot be ignored). Once a hunt, without spending a psyche burst, you may cause a temporal fracture when undertaking any course of action. This fracture ends when an action roll is made, when you would die or suffer sin overflow, or after exactly 777 seconds have expired in the fiction. This activity takes place in an alternate timeline, in which everything is otherwise exactly the same. When the fracture expires, you revert to the main timeline, undoing all outcomes, resources spent, harm taken, or consequences, but keeping any knowledge or memory from the alternate timeline. You or an ally may take +1D on the next roll that takes advantage of this information. Then play forward as normal."
    }
  ],
  "ARDENCE": [
    {
      titulo: l === 'es' ? "HORNO DE VACÍO" : "VOID FURNACE",
      reemplaza: "Inner Furnace",
      descripcion: l === 'es' ? "Tus poderes se enfocan en el frío al final del universo, el vacío insondable de la entropía. Palidez: Siempre estás frío al tacto y no puedes calentarte. No puedes sufrir efectos negativos o daño debido al clima frío o la temperatura (incluso frío extremo), pero aún lo sientes. Restas 1 de todas tus tiradas de descanso si el área donde estás descansando no es cálida. Afinidad al Vacío: Ningún poder que tomes puede producir calor jamás. Surgir del Abismo: Tus poderes de esta blasfemia aumentan en potencia cuanto más cerca estés de la muerte. Ganan +1 CAT en todas las capacidades si tienes una lesión, otro +1 CAT si tienes dos o más, y otro +1 CAT si otro exorcista ha muerto en esta misión. Colapso: Si mueres, tu cuerpo se congela instantáneamente y comienza a colapsar en un no-espacio. Tocarlo sin protección puede infligir daño increíble por el frío (alrededor de 3-4 de estrés). Requerirá remoción especial por CAIN, por lo tanto, tus compatriotas no pueden recuperarlo. Reemplaza Fury con MATERIA NEGRA (Instantáneo, Largo): Dispersas calor instantáneamente en un área, creando un flash freeze mortal en una ubicación en rango con un área de explosión de hasta CAT. Esto inflige daño a todo lo vivo en el área y congela instantáneamente líquidos y entornos, causando daño. Tira PSYCHE para sus efectos, y solo gasta una explosión de psique en caso de éxito. Cuando usas este poder, puedes infligir 1 de estrés irreducible pero no letal sobre ti mismo para ganar +1D en la tirada mientras tu cuerpo se congela parcialmente. Si lo haces, aumenta el estrés no letal sufrido la próxima vez que uses este poder en +1. Este efecto se acumula pero se reinicia al descansar. Reemplaza Sabre con NIHIL (Instantáneo, Cuerpo a cuerpo): Al colocar tus palmas hacia afuera, liberas una fuerza aniquiladora aterradora al alcance de la mano que afecta un área base de 1/2 CAT inmediatamente adyacente a ti. Tira PSYCHE para sus efectos, y solo gasta una explosión de psique en caso de éxito. Esta fuerza es tremenda pero lenta, lo que le da lo siguiente: Gana +2D al tirar para atravesar objetivos inmóviles (vivos o no vivos), paredes, construcciones o objetos inanimados. A menos que te prepare otro exorcista, usar este poder cuando una tirada es arriesgada siempre es difícil." : "Your powers focus on the cold at the end of the universe, the fathomless emptiness of entropy. Pallor: You are always cold to the touch and can't be warmed up. You can't suffer negative effects or harm due to cold weather or temperature (even extreme cold), but you still feel it. You subtract 1 from all your resting rolls if the area where you are resting isn't warm. Void Affinity: No power you take can ever produce heat. Rise from Abyss: Your powers from this blasphemy increase in potency increase the closer you are to death. They gain +1 CAT in all capabilities if you have an injury, a further +1 CAT if you have two or more, and a further +1 CAT if another exorcist has died this mission. Collapse: If you die, your body snap freezes and begins collapsing into a non-space. Touching it without protection can inflict incredible harm from the cold (around 3-4 stress). It will require special removal by CAIN, therefore it cannot be recovered by your compatriots. Replace Fury with BLACK MATTER (Instant Long): You instantly disperse heat in an area, creating a killing flash freeze at a location in range with a blast area up to CAT. This inflicts harm on anything living in the area and instantly freezes liquids and environments, causing damage. Roll PSYCHE for its effects, and only spend a psyche burst on success. When you use this power, you may inflict 1 nonlethal but irreducible stress on yourself to gain +1D on the roll as your body partly freezes over. If you do, increase the nonlethal stress suffered the next time you use this power by +1. This effect stacks but resets when you rest. Replace Sabre with NIHIL (Instant, Melee): By placing your palms outwards, you release a terrifying annihilative force at hand's reach affecting a base 1/2 CAT area immediately adjacent to you. Roll PSYCHE for its effects, and only spend a psyche burst on success. This force is tremendous but slow, giving it the following: It gains +2D when rolling to blast through immobile targets (living or nonliving), walls, constructions, or inanimate objects. Unless you are set up by another exorcist, using this power when a roll is risky is always hard."
    }
  ],
  "TONGUE": [
    {
      titulo: l === 'es' ? "TABÚ" : "TABOO",
      reemplaza: "The Word",
      descripcion: l === 'es' ? "Ciertas palabras están prohibidas para ti. Cuando tú, el personaje o el jugador, pronuncian esas palabras (incluso inadvertidamente) en cualquier voz más fuerte que un susurro, resuelve cualquier poder activado por tu discurso, luego inflige una onda de choque destructiva sobrenatural en todo excepto a ti en un área CAT+1 centrada en ti (tira PSYCHE para efectos, incluyendo daño, etc), y ensordece temporalmente a todos en esa área. Tu voz se apaga y tu personaje es incapaz de hablar o usar poderes de cualquier blasfemia hasta que descanses. Palabras prohibidas: Sin, Cain, el nombre de cualquier blasfemia o poder de blasfemia, incluido el tuyo, el nombre de un tipo de sin (ogro, señor, etc)." : "Certain words are banned for you. When you, the character or the player, speak those words (even inadvertently) in any voice louder than a whisper, resolve any powers triggered by your speech, then it inflicts a supernatural destructive shockwave on everything other than you in a CAT+1 area centered on you (roll PSYCHE for effects, including harm, etc), and temporarily deafens everyone in that area. Your voice is blown out and your character is unable to speak or use powers from any blasphemy until you rest. Banned words: Sin, Cain, the name of any blasphemies or blasphemy powers, including your own, the name of a sin type (ogre, lord, etc)."
    }
  ],
  "VECTOR": [
    {
      titulo: l === 'es' ? "EJE" : "AXIS",
      reemplaza: "Brake",
      descripcion: l === 'es' ? "Tus poderes dependen de la velocidad rotacional. Inscribe Eje: Los poderes Fling y Current de esta blasfemia moviendo cosas ya sea en sentido horario o antihorario alrededor de ti o un punto que elijas al alcance de la mano, en lugar de en línea recta. El rango de estas habilidades en su lugar se convierte en el radio de este camino circular. Chakra Sagrado: Puedes tirar 1d6 cuando un objeto o proyectil igual o menor que tu CAT te impactaría. Si sacas 4+, orbita inofensivamente a tu alrededor y lejos de ti, fallándote e infligiendo un máximo de 1 de estrés. Si tienes éxito, pierde el uso de esta pasiva hasta que descanses." : "Your powers rely on rotational velocity. Inscribe Axis: The Fling and Current powers from this blasphemy moving things either clockwise or counter clockwise around you or a point you choose in hand's reach, instead of in a straight line. The range of these abilities instead becomes the radius of this circular path. Holy Chakra: You may roll 1d6 when an object or projectile equal or lower than your CAT would impact you. If you roll a 4+, it instead orbits harmlessly around you and away from you, missing you and inflicting a max of 1 stress. If successful, lose the use of this passive until you rest."
    },
    {
      titulo: l === 'es' ? "RIEL" : "RAIL",
      reemplaza: "Brake",
      descripcion: l === 'es' ? "Al moverte, aumentas automáticamente tu propia velocidad. Todo tu movimiento propio (no el movimiento otorgado a otros), es +1 CAT más alto, incluyendo movimiento sin tus poderes. Puedes 'patinar' sobre una pequeña burbuja de aire vectorizado debajo de tus pies, permitiéndote moverte sobre agua o superficies resbaladizas. Sin embargo, ninguno de tus poderes funciona si eres incapaz de moverte mientras los usas." : "When moving, you automatically increase your own velocity. All your own movement (not movement granted to others), is +1 CAT higher, including movement without your powers. You can 'skate' on a small bubble of vectorized air underneath your feet, allowing you to move across water or slippery surfaces. However, none of your powers work if you are unable to move while using them."
    }
  ],
  "GATE": [
    {
      titulo: l === 'es' ? "PASEO" : "STROLL",
      reemplaza: "Pocket",
      descripcion: l === 'es' ? "Una vez por escena, sin gastar una explosión de psique, puedes intentar teletransportarte a un punto a corta distancia que puedas ver (incluso si es solo parcialmente) con suficiente espacio para llegar tirando 1d6. Con 3+, tienes éxito. Con 1-2, te teletransportas de todos modos a un punto en rango, pero el Admin te dice dónde terminas." : "Once a scene, without spending a psyche burst, you can attempt to teleport yourself to a point in short distance you can see (even just partly) with enough space for you to arrive by rolling 1d6. On a 3+, you are successful. On a 1-2, you teleport anyway to a point in range, but the Admin tells you where you end up.",
    },
    {
      titulo: l === 'es' ? "REBUSCAR" : "RUMMAGE",
      reemplaza: "Pocket",
      descripcion: l === 'es' ? "Una vez por escena, puedes gastar 1 kp para sacar un objeto aleatorio de un espacio donde se podría almacenar un objeto (ropa, bolsillo de traje, en un cajón de escritorio, etc). Esto solo funciona si no estás mirando mientras sacas el objeto. El objeto que sale puede no encajar lógicamente en el espacio, pero sale de todos modos. Tira 1d6, luego el Admin elige algo de la lista tirada." : "Once a scene, you can spend 1 kp to pull a random item out of a space that an item could be stored (clothing, suit pocket, in a desk drawer, etc). This only works if you are not looking while you're pulling the item out. The item that comes out may not necessarily logically fit the space, but comes out anyway. Roll 1d6, then the Admin picks something from the rolled list.",
    }
  ],
  "SMOTHER": [
    {
      titulo: l === 'es' ? "DÍGITO" : "DIGIT",
      reemplaza: "Absentia",
      descripcion: l === 'es' ? "Puedes perder instantánea (y limpiamente) un dedo para ganar +1D y +1 CAT a cualquier poder cuando lo usas. Desaparece como si hubiera sido cortado hace mucho tiempo. Tira 1d6 (2-3: mano izquierda, 4-5 mano derecha). Si te quedas sin dedos en una mano, pierdes automáticamente dedos en la otra. Si sacas un 1, pierdes otro dedo y tiras de nuevo (¡esto puede seguir!). Si sacas un 6, puedes elegir en qué mano pierdes el dedo. Gana -1D en cualquier tirada que requiera usar la mano afectada hasta la próxima cacería, cuando tengas tiempo para ajustarte a la discapacidad. Si no te quedan dedos, pierdes la cabeza en su lugar y sufres muerte instantánea (espantosa), que no puede ignorarse." : "You can instantly (and cleanly) lose a finger to gain +1D and +1 CAT to any power when you use it. It disappears as if it had been cut off a long time ago. Roll 1d6 (2-3: left hand, 4-5 right hand). If you run out of fingers on one hand, you automatically lose fingers on the other. If you roll a 1, you lose another finger and roll again (this can keep going!). If you roll a 6, you can choose which hand you lose a finger on. Gain -1D on any rolls that would require using the affected hand until the next hunt, when you have time to adjust to the disability. If you have no fingers left, you lose your head instead and suffer (gruesome) instant death, which cannot be ignored."
    },
    {
      titulo: l === 'es' ? "PROHIBICIÓN" : "BAN",
      reemplaza: "Absentia",
      descripcion: l === 'es' ? "Gana el poder Abstract de esta blasfemia gratis (incluso superando el límite de 5 poderes). Ahora puedes usarlo una vez por cacería para afectar a un solo humano o exorcista, dejándolo como un borrón irreconocible y evitando que tome acción. Se recuperan si reciben daño o si pasa la escena. Tira PSYCHE para efectos y solo gasta una explosión de psique en caso de éxito. Toma o otorga +1D en la siguiente acción aprovechando esto como normal." : "Gain the Abstract power from this Blasphemy for free (even the limit of 5 powers). You can now use it once a hunt to affect a single human or exorcist, leaving them an unrecognizable blur and preventing them from taking action. They recover if taking harm or if the scene passes. Roll PSYCHE for effects and only spend a psyche burst on success. Take or grant +1D on the next action taking advantage of this as normal.",
    }
  ],
  "TRACK": [
    {
      titulo: l === 'es' ? "CAPTAR VIBRA" : "CATCH VIBE",
      reemplaza: "Adds to existing passive",
      descripcion: l === 'es' ? "Tu lista de reproducción inicial es más pequeña (4 pistas). Sin embargo, puedes agregar o intercambiar cualquier pista musical (de la vida real) reproducida durante la sesión por ti, tu GM o cualquiera de los jugadores a tu lista activa por el resto de la cacería, o cualquier pista musical reproducida diegéticamente (en el juego). ¡Esto podría llevarla hasta 10 pistas!" : "Your starting playlist is smaller (4 tracks). However, you can add or swap in and out any (real life) music track played during the session by you, your GM, or any of the players into your active playlist for the remainder of the hunt, or any music track played diagetically (in the game). This could push it up to 10 tracks."
    }
  ],
  "EDIT": [
    {
      titulo: l === 'es' ? "ALTERAR" : "ALTER",
      reemplaza: "Mimic",
      descripcion: l === 'es' ? "Cuando descansas o te vas a dormir, desapareces y eres reemplazado por una versión diferente de ti mismo con recuerdos similares. Estas versiones tuyas rotan desde otra realidad donde este poder se activó. Tu apariencia cambia como si hubieras usado la pasiva Mímico. Elige una: Tienes algo pequeño pero útil (una herramienta, un arma, una llave, un mapa). Tienes recuerdos vagos de una pieza de información pertinente a la investigación actual. Haz al GM una pregunta de sí o no sobre la cacería actual y obtén una respuesta veraz. Estás ligeramente menos estresado (-1 estrés) que tu versión actual." : "When you rest or go to sleep, you disappear and are replaced by a different version of yourself with similar memories. These versions of yourself rotate in from another reality where this power activated. Your appearance changes as if you used the Mimic passive. Choose one: You are holding something small but useful (a tool, a weapon, a key, a map). You have faint memories of a piece of information pertinent to the current investigation. Ask the GM a yes or no question about the current hunt and get a truthful answer. You are slightly less stressed (-1 stress) than your current version."
    },
    {
      titulo: l === 'es' ? "ESCENOGRAFÍA" : "SCENERY",
      reemplaza: "Mimic",
      descripcion: l === 'es' ? "Una vez por escena, al usar cualquier poder de esta blasfemia, si puedes extraer algo de una obra de arte cercana, no cuesta una explosión de psique. La misma obra de arte no funciona dos veces en la misma cacería, y la calidad del resultado final depende de la calidad de la obra." : "Once a scene, when using any power from this blasphemy, if you can pull from a work of art nearby, it does not cost a psyche burst. The same work of art does not work twice in the same hunt, and the quality of the end result is dependent on the quality of the artwork."
    }
  ],
  "WHISPER": [
    {
      titulo: l === 'es' ? "¡EL FUTURO MANDA!" : "THE FUTURE RULES!",
      reemplaza: "Adds to Shadow",
      descripcion: l === 'es' ? "No puedes morir, excepto por causas que no se pueden ignorar. Si murieras, sobrevives milagrosamente de manera improbable, te desmayas y recuperas la conciencia al inicio de la siguiente escena con 1 lesión restante y la mitad de tu estrés lleno. Sin embargo, tira 1d6 al final de cada misión que completes. Con un 1, se avecina una perdición, y te vuelves seguro de que la próxima misión es la que morirás. Aumenta el rango de este número en +1 por cada misión en la que no se active. Mientras estás afectado por la perdición, pierdes tu capacidad de ignorar la muerte y sufres muerte instantánea en su lugar cada vez que sufres una lesión. Puedes desafiar este destino normalmente." : "You cannot die, except from causes which aren't ignorable. If you would die, you miraculously survive in an improbable way, pass out, and come to consciousness at the start of the next scene with 1 remaining injury and half your stress full. However, roll 1d6 at the end of each mission you complete. On a 1, foreboding doom sets in, and you become certain that the next mission is the one you die on. Increase the range of this number by +1 for each mission it doesn't trigger (so the next time would be on a roll of 1-2). While you are affected by foreboding doom, you lose your ability to ignore death and suffer instant death instead any time you suffer an injury. You can defy this fate as normal."
    }
  ],
  "BIND": [
    {
      titulo: l === 'es' ? "HUESPED DESGRACIADO" : "WRETCHED HOST",
      reemplaza: "Sin Binding",
      descripcion: l === 'es' ? "No tienes un pecado atado. En cambio, eres un antiguo huésped de pecado tipo II, donde el pecado está fusionado con tu carne y es parte de ti. Ganas el poder de blasfemia Surrender gratis, pierde la etiqueta de encantamiento, y sus efectos pueden apilarse hasta tres veces en ti. En lugar de costar explosión de Psique, siempre cuesta 1 de sin activarlo. Todos los poderes que se aplicarían a tu pecado se aplican a ti en su lugar, y te transforman físicamente." : "You don't have a bound sin. Instead, you are a former type II sin host, where the sin is fused to your flesh and is part of you. You gain the Surrender blasphemy power for free, it loses the charm tag, and its effects can stack up to three times on you. Instead of costing Psyche burst, it always costs 1 sin to activate. All powers that would apply to your sin instead apply to you, and physically transform you."
    },
    {
      titulo: l === 'es' ? "GOLPE DE PECADO" : "SIN STRIKE",
      reemplaza: "Complements Base Abilities",
      descripcion: l === 'es' ? "Instantáneo, Corto. Puedes ordenar a un pecado activo atacar gastando una explosión de psique siempre que tanto tu pecado como su objetivo estén en rango, y puedas comunicarte con él. Tira PSYCHE por sus efectos. El ataque tiene potencia sobrenatural." : "Instant, Short. You can command an active sin to attack by spending a psyche burst as long as both your sin and its target are in range, and you can communicate with it. Roll PSYCHE for its effects. The attack has supernatural potency."
    },
    {
      titulo: l === 'es' ? "EVOLUCIÓN DE PECADO" : "SIN EVOLVE",
      reemplaza: "Complements Base Abilities",
      descripcion: l === 'es' ? "Tus pecados atados aumentan en habilidad a medida que ganas categoría. CAT 2+: Tus pecados ganan la capacidad de hablar y desarrollan una inteligencia humana. Solo las personas psíquicamente sensibles pueden oírlos. CAT 3+: Tus pecados pueden tomar una forma humana, o tomar una forma animal más grande, o alternar entre estas formas. Ambas formas son estéticas y solo visibles para exorcistas y otros sins. CAT 4+: Tus pecados atados pueden aparecer visibles y audibles para los humanos. Los humanos sin gracia normalmente encuentran esto traumático (tira PSYCHE para efectos). CAT 5+: Puedes tener dos pecados activos a la vez. Cualquier acción que tomes con ellos debe aplicarse a uno o al otro. No absorber el estrés de una acción tomada por un pecado destierra a ambos." : "Your bound sins increase in ability as you gain category. CAT 2+: Your sins gain the ability to speak and develop a humanlike intelligence. Only psychically sensitive people can hear them. CAT 3+: Your sins can take on a humanlike form, or take on a larger animal-like form, or switch between these forms. Both forms are still only visible to exorcists and other sins, and are purely aesthetic. CAT 4+: Your bound sins can appear visible and audible to humans. Graceless humans typically find this traumatic (roll PSYCHE for any effects). CAT 5+: You can have two active sins out at once. Any action you take with them must apply to one or the other. Failing to absorb stress for an action taken by a sin banishes both of them."
    },
    {
      titulo: l === 'es' ? "MENAGERIE" : "MENAGERIE",
      reemplaza: "Complements Base Abilities",
      descripcion: l === 'es' ? "Cuando derrotas a un pecado durante una cacería, puedes atarlo como un nuevo pecado atado durante un descanso. Esto aplica incluso para pecados menores o enemigos con el tipo 'pecado', como Rastros. Hacerlo usualmente requiere aprobación de la Oficina de Estabilidad de Temerity (que a veces puede omitirse). Un pecado cautivo es mecánicamente idéntico a tu pecado atado original pero puede diferir en estética y personalidad. Puedes intercambiar tu pecado atado activo, incluyendo tu original, y mantener hasta seis. Los pecados inactivos se retraen a un estado latente dentro de tu semilla de pecado." : "When you defeat a sin during a hunt, you may bind it as a new bound sin during a rest. This applies even for minor sins or foes with the type 'sin', such as Traces. Doing so typically requires approval from the Temerity Office of Stability (which can sometimes be waived). A captive sin is mechanically identical to your original bound sin but may differ in aesthetics and personality. You can swap your active bound sin in and out, including your original bound sin, and keep up to six. Inactive sins retract into a dormant state inside your sin seed."
    }
  ],
  "WIRE": [
    {
      titulo: l === 'es' ? "GUSANO" : "WORM",
      reemplaza: "Main Artery",
      descripcion: l === 'es' ? "Puedes producir material de lectura ligero (novelas, revistas, etc.) a voluntad, sin costar KP, aunque se disuelve después de unos minutos de perder contacto con tu cuerpo. Además, todos los poderes de cable se aplican a los libros en lugar de a computadoras o teléfonos y pueden usarse con libros. Cuando producirías una terminal de computadora con Terminal o Deck, en su lugar produces un libro apropiado (almanaque, libro de historia, enciclopedia, cómic, etc.), incluso desde los cuerpos de las personas. Surge funciona con libros (debes haber leído o al menos estar familiarizado con el libro de destino), y Disk convierte a tu objetivo en un libro. Call crea un diario duplicado tanto en ti como en tu objetivo si este lo recoge. Escribir en el diario hace que la escritura aparezca sobrenatural e instantáneamente en el duplicado, sin importar la distancia." : "You can produce light reading material (novels, magazines, etc) at will, without costing KP, though it dissolves after a few minutes of losing contact with your body. In addition, all wire powers apply to books instead of computers or phones and can be used with books. When you'd produce a computer terminal with Terminal or Deck, you instead produce an appropriate book (almanac, history book, encyclopedia, comic book, etc), including from people's bodies. Surge works with books (you must have read or at least be familiar with the destination book), and Disk turns your target into a book. Call creates a duplicate journal on both you and your target if the target picks up. Writing in the journal causes the writing to supernaturally and instantly appear on the duplicate, regardless of distance."
    }
  ],
  "PALACE": [
    {
      titulo: l === 'es' ? "RECLUSO" : "RECLUSE",
      reemplaza: "Sanctum",
      descripcion: l === 'es' ? "Solo tú puedes entrar a tu palacio (a excepción del poder de bar, y dobles psíquicos, como desde el salón). No otorga beneficios de descanso, pero por lo demás funciona como el poder de Santuario normal. Además, puedes entrar en cualquier momento que desees concentrándote por unos momentos. Cuando entras a tu palacio, desapareces físicamente y eres reemplazado por un puerto de palacio, que es un pequeño objeto reflectante. Históricamente, han sido cosas como gemas, espejos o cuencos de agua, pero en tiempos modernos a veces se han convertido en cosas como pantallas de teléfono, laptops o consolas de videojuegos portátiles. Los observadores externos, incluidos humanos mundanos, pueden verte y hablar contigo dentro de tu palacio, aunque tu voz y apariencia pueden parecer distantes o distorsionadas. Mientras estás dentro de tu palacio, puedes usar poderes de esta blasfemia normalmente para afectar el mundo exterior. Permaneces en el palacio hasta que te vas voluntariamente. Si el objeto se daña, eres expulsado, recibes estrés como si fueras el objetivo de ese daño y no puedes volver a entrar hasta que descanses. El puerto puede ser reparado sobrenaturalmente durante un descanso sin costo." : "Only you can enter your palace (with the exception of the bar power, and psychic doubles, such as from parlor). It grants no resting benefits, but otherwise functions as the normal Sanctum power. In addition, you can enter it any time you like by concentrating for a few moments. When you enter your palace, you physically disappear and are replaced by a palace port, which is a small reflective object. Historically, these have been things like gemstones, mirrors, or basins of water, but in modern times have sometimes become things like phone screens, laptops, or portable video game consoles. Outside observers, including mundane humans can see and talk to you inside your palace, though your voice and apperance may seem distant or distorted. While inside your palace, you can use powers from this blasphemy normally to affect the outside world. You remain in the palace until you voluntarily leave. If the object is damaged, you are shunted out, take stress as if you were targeted by that damage, and you cannot re-enter until you rest. The port can be supernaturally repaired during a rest at no cost."
    },
    {
      titulo: l === 'es' ? "MÚLTIPLE" : "MANIFOLD",
      reemplaza: "Sanctum",
      descripcion: l === 'es' ? "Tu palacio funciona como el poder Santuario normal, excepto: Una vez por cacería, cuando abres cualquier puerta o cruzas cualquier umbral, puedes abrir una puerta a una sola habitación de tu elección en tu palacio, manifestándola físicamente. Hacerlo no requiere gastar una explosión de PSYCHE. Abrir cualquier puerta hacia afuera de esta habitación conecta a una puerta aleatoria cercana, determinada por el GM. El espacio dentro de tu palacio podría ser más grande de lo que es físicamente posible desde el exterior. Cuando usas cualquier poder de palacio, incluida su pasiva, debes manifestar físicamente la parte correspondiente de tu palacio como parte de ese poder, como anteriormente, aunque puedes hacerlo cualquier número de veces. Si no tienes una puerta a mano para hacer esto, no puedes activar el poder, aunque cualquier puerta calificará (puertas de auto, microondas o puertas de nevera, etc). Otros seres pueden entrar a tus habitaciones de palacio manifestadas, incluso aquellos hostiles a ti. Las habitaciones dejan de existir cuando ya no estás físicamente dentro o estás afuera y sueltas el pomo de la puerta, expulsando a cualquiera o cualquier cosa de la realidad exterior cuando colapsan de vuelta a su forma original." : "Your palace functions as the normal Sanctum power, except: Once a hunt, when you open any door or cross any threshold, you can instead open a door to a single room of your choice in your palace, physically manifesting it. Doing so does not require spending a PSYCHE burst. Opening any door out of this room opens and connects to a random door nearby, determined by the GM. The space inside your palace could be larger than is physically possible from the outside. When you use any palace power, including its passive, you must physically manifest the corresponding part of your palace as part of that power, as prior, though you can do this any number of times. If you don't have a door on hand to do this with, you can't activate the power, though any door will qualify (car doors, microwave or fridge doors, etc). Other beings can enter your manifested palace rooms, even those hostile to you. The rooms stops existing when you are no longer physically inside or are outside and let go of the door handle, and push out anyone or anything from the outside reality when they collapse back into their original form."
    }
  ],
  "JAUNT": [
    {
      titulo: l === 'es' ? "HUECO" : "HOLLOW",
      reemplaza: "Ghostwire",
      descripcion: l === 'es' ? "Te especializas en los remanentes incorpóreos de la psique. Puedes usar el poder de blasfemia Geist sin gastar una explosión de psique, una vez entre descansos. Si solo tienes un pasajero del poder Pasajero, ahora pueden usar poderes psíquicos usando tu cuerpo, y tú puedes usar poderes normalmente. Cuando usan un poder, tú recibes todos los efectos o consecuencias como si hubieras usado el poder, aunque ellos gastan los recursos (sin, explosiones, etc). Estos poderes terminan inmediatamente si tu pasajero sale." : "You specialize in the incorporeal remnants of psyche. You can use the Geist blasphemy power without spending a psyche burst, once between rests. If you have only one passenger from the Passenger power, they can now use psychic powers using your body, and you can use powers normally. When they use a power, you take any effects or consequences as if you used the power, though they spend any resources (sin, bursts, etc). These powers immediately end if your passenger exits.",
    },
    {
      titulo: l === 'es' ? "CUERPO" : "CORPUS",
      reemplaza: "Ghostwire",
      descripcion: l === 'es' ? "Te especializas en los cuerpos de los recientemente fallecidos. Una vez por escena, cuando tocas un cadáver, puedes saber exactamente hace cuánto tiempo murió y obtener visiones breves de su muerte, otorgándote +1D cuando actúes sobre las respuestas en la misma escena. Además, puedes usar el poder de posesión en cadáveres sin gastar una explosión de psique, y puedes usar el poder desecrate en humanos vivos pero inconscientes." : "You specialize in the bodies of the recently deceased. Once a scene, when you touch a corpse, you can tell exactly how long ago it died, and get brief visions of its death, granting you +1D when next you act on the answers in the same scene. Additionally, you can use the possession power on corpses without spending a psyche burst, and you can use the desecrate power on living, but unconscious humans.",
    },
    {
      titulo: l === 'es' ? "VISTA DE PLATA" : "SILVER SIGHT",
      reemplaza: "Ghostwire",
      descripcion: l === 'es' ? "Estás completamente ciego, pero te beneficias permanentemente del poder Hilos de esta blasfemia y lo ganas gratis. Puede superponerse con otros poderes. Dado que estás acostumbrado a ver de esta manera, las acciones contra seres vivos no son difíciles para ti, pero otras acciones que requieren vista lo son. Si participas en trabajo en equipo o ganas preparación, puedes ignorar esta restricción además de los beneficios normales. Además, tu extrema sensibilidad a la gracia te permite sentir inmediatamente (con cierta imprecisión) si alguien en un área CAT centrada en ti tiene alguna sensibilidad psíquica, y cuánta, o si hay seres sobrenaturales en un área similar, qué tan cerca están y qué tan fuertes son." : "You are completely blind, but permanently benefit from the Threads power from this blasphemy and gain it for free. It can overlap with other powers. Since you are used to seeing this way, actions against living things are not hard for you, but other actions that require sight are. If you participate in teamwork or gain setup, you can ignore this restriction in addition to the normal benefits of teamwork or setup. In addition, your extreme sensitivity to grace lets you immediately sense (with some imprecision) if anyone in a CAT area centered on you has any psychic sensitivity, and how much, or if there are any supernatural beings in a similar area, how close they are, and how strong they are.",
    }
  ],
  "SYMPATHY": [
    {
      titulo: l === 'es' ? "LOCUS" : "LOCUS",
      reemplaza: "Resonance",
      descripcion: l === 'es' ? "Te especializas en un objeto en particular, pero tienes aversión a otros. Elige un objeto de la lista de resonancias. Eres automáticamente resonante con ese objeto, pero encuentras difíciles por defecto las actividades que involucran cualquiera de los otros objetos de esa lista cuando los estás tocando, usando o al alcance de la mano. Puedes cambiar este enfoque al inicio de cada cacería o cuando descansas." : "You specialize in a particular object, but have aversion to others. Choose an object on the list of resonances. You are automatically resonant with that object, but find activities that involve any of the other objects on that list when you are touching, wearing, or in hand's reach of those objects. You can swap this focus around at the start of each hunt, or when you rest. Actions are also hard by default.",
    }
  ],
  "MOTHER": [
    {
      titulo: l === 'es' ? "AMOR DE MADRE" : "MOTHER'S LOVE",
      reemplaza: "Mother's Embrace",
      descripcion: l === 'es' ? "Tu cepa de madre es menos detectable y te ves más humano. Dos veces por cacería, puedes escuchar los susurros de Madre (pregúntale al GM qué está diciendo) al usar una blasfemia de este poder. Si sigues su consejo o dirección, puedes usar ese poder sin gastar una explosión de psique, gana +1D en cualquier tirada de PSYCHE, +1 CAT, y todos los costos de sin de ese poder se reducen a 1 por su duración. Sin embargo, usar el poder se vuelve arriesgado si no lo era ya, y el dado de riesgo se convierte automáticamente en '1'." : "Your strain of mother is less detectable, and you look more human. Twice a hunt, you may listen to the whispers of Mother (ask the GM what She is saying) when using a blasphemy from this power. If you follow her advice or direction, you may use that power without spending a psyche burst, it gains +1D on any PSYCHE rolls, +1 CAT, and all sin costs from that power are reduced to 1 for its duration. However, using the power becomes risky if it wasn't already, and the risk die becomes a '1' automatically.",
    }
  ]
};