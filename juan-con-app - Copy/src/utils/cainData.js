// src/utils/cainData.js

import { compilarDatos } from './modLoader.js';
import { obtenerIdiomaActual } from './i18n.js';
import imgBind from '../assets/imgBind.png';
import imgEdit from '../assets/imgEdit.png';
import imgFlux from '../assets/imgFlux.webp';
import imgGate from '../assets/imgGate.webp';
import imgJaunt from '../assets/imgJaunt.png';
import imgMother from '../assets/imgMother.png';
import imgPalace from '../assets/imgPalace.png';
import imgSmother from '../assets/imgSmother.webp';
import imgSympathy from '../assets/imgSympathy.webp';
import imgTension from '../assets/imgTension.png';
import imgTongue from '../assets/imgTongue.png';
import imgTrack from '../assets/imgTrack.png';
import imgVector from '../assets/imgVector.png';
import imgWire from '../assets/imgWire.png';
import imgWhisper from '../assets/imgWhisper.png'; 
import imgArdence from '../assets/imgArdence.webp'; 

const l = obtenerIdiomaActual();

let internalExpansionKits = {

  // --- KITS BASE / POSESIONES ---

  "CLERICAL_KIT": {
    codigo: "K4",
    titulo: l === 'es' ? "KIT CLERICAL" : "CLERICAL KIT",
    costo: 3,
    tags: ["Focus"],
    descripcion: l === 'es' ? "Algunos artículos pueden necesitar Enfoque. Kit oficial de exorcistas que realizan deberes clericales o de investigación para personal senior de CAIN. Gasta 1 KP para sacar uno de los siguientes: Copia física de un almanaque de archivo SEER (2 KP), anteojos de buena calidad, unos buenos bolígrafos, carpeta gruesa, notas de historia del área local" : "Some items may need Focus. Official kit of exorcists performing clerical or research duties for senior CAIN staff. Spend 1 KP to pull out one of the following: Hard copy of a SEER archive almanac (2 KP), good quality eyeglasses, a few good pens, thick binder, local area history notes"
  },

  "CLEANER_KIT": {
    codigo: "K8",
    titulo: l === 'es' ? "KIT DE LIMPIADOR" : "CLEANER KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Llamativo. Kit oficial de exorcistas que realizan deberes de limpieza en su tiempo libre, encargados de limpiar las secuelas de otras cacerías. Trabajo odioso. Gasta 1 KP para sacar uno de los siguientes: Overoles impermeables y antimanchas, gafas de protección, máscara de gas, guantes pesados, antitoxina (2 KP, 1 carga)." : "Conspicuous. Official kit of exorcists performing cleaning duties in their off-time, tasked with cleaning up the aftermath of other hunts. Odious work Spend 1 KP to pull out one of the following: Stain and waterproof overalls, goggles, gas mask, heavy gloves, antitoxin (2 KP, 1 charge)."
  },

  "DELINQUENT_KIT": {
    codigo: "N/a",
    titulo: l === 'es' ? "KIT DELINCUENTE" : "DELINQUENT KIT",
    costo: 2,
    tags: [],
    descripcion: l === 'es' ? "No autorizado por el economato, en su mayoría del mercado negro. Gasta 1 KP para sacar uno de los siguientes: Navaja de bolsillo, encendedor, cuchillo de bota, paquete de cigarrillos variados, horquillas, pomada para el cabello." : "Unsanctioned by commissary, mostly black market. Spend 1 KP to pull out one of the following: Pocket knife, lighter, boot knife, pack of various cigarettes, hair pins, hair grease."
  },

  "DRIVER_KIT": {
    codigo: "KS9",
    titulo: l === 'es' ? "KIT DE CONDUCTOR" : "DRIVER KIT",
    costo: 6,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Llamativo. Asignado con aprobación. Tienes guantes de conducción de buena calidad (1KP) y acceso a un auto en misiones. El auto tiene un talismán de 10 para daño y puede llevar a cuatro personas cómodamente. Si se destruye, se te descuentan 2 scrip para un reemplazo." : "Conspicuous. Allocated with approval You have good quality driving gloves (1KP) and access to a car on missions. The car has a 10 talisman for harm and can fit four people comfortably. If it's totaled, you are docked 2 scrip for a replacement."
  },

  "FIELD_KIT": {
    codigo: "K5",
    titulo: l === 'es' ? "KIT DE CAMPO" : "FIELD KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Llamativo. Kit oficial de exorcistas que realizan trabajo de monitoreo de campo. Gasta 1 KP para sacar uno de los siguientes: Libreta impermeable, capa para todo clima, buenas botas, comida de supervivencia, tienda de campaña y saco de dormir (3 KP), mira óptica" : "Conspicuous. Official kit of exorcists performing field monitoring work. Spend 1 KP to pull out one of the following: Waterproof notebook, all-weather cape, good boots, survival food, tent and sleeping bag (3 KP), optical scope"
  },

  "JUNK_KIT": {
    codigo: "N/a",
    titulo: l === 'es' ? "KIT DE CHATARRA" : "JUNK KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Llamativo. Hurgado en partes. Gasta 1 KP para sacar uno de los siguientes: Bandas de goma, kit de cableado, buen bolígrafo, chicle, destornillador, cinta, abrazaderas en C, palanca, caja de herramientas abollada" : "Conspicuous. Scrounged in parts. Spend 1 KP to pull out one of the following: Rubber bands, wiring kit, good pen, chewing gum, screwdriver, tape, c-clamps, crowbar, dented toolbox"
  },

  "MONITOR_KIT": {
    codigo: "K51",
    titulo: l === 'es' ? "KIT DE MONITOR" : "MONITOR KIT",
    costo: 3,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de exorcistas que trabajan como monitores en sus instalaciones de almacenamiento. Gasta 1 KP para sacar uno de los siguientes: Radio bidireccional, linterna de alta resistencia, bastón de choque, gorra, granada aturdidora (2 KP)" : "Official kit of exorcists working as monitors in its storage facilities Spend 1 KP to pull out one of the following: Two way radio, heavy duty flashlight, shock baton, cap, flash bang grenade (2 KP)"
  },

  "MORGUE_KIT": {
    codigo: "K59",
    titulo: l === 'es' ? "KIT DE MORGUE" : "MORGUE KIT",
    costo: 3,
    tags: ["Focus"],
    descripcion: l === 'es' ? "Algunos artículos pueden necesitar Enfoque. Kit oficial de exorcistas que realizan trabajo forense en los cuerpos clasificados de humanos mundanos llevados a las instalaciones de CAIN. Algunos han sido afectados por fuerzas aterradoras y requieren borrados de memoria post-trabajo. Gasta 1 KP para sacar uno de los siguientes: Pinzas, visor de aumento compacto, escalpelo, recolector de muestras, máscara de respiración compacta, toallitas húmedas." : "Some items may need Focus. Official kit of exorcists performing forensic work on the classified bodies of mundane humans brought into CAIN facilities. Some have been affected by terrifying forces and require memory wipes post work. Spend 1 KP to pull out one of the following: Tweezers, compact magnifying scope, scalpel, sample collector, compact breathing mask, wet wipes."
  },

  "PORTER_KIT": {
    codigo: "K45",
    titulo: l === 'es' ? "KIT DE PORTEADOR" : "PORTER KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: l === 'es' ? "Llamativo. Kit oficial de exorcistas junior que trabajan como porteadores en sus cavernosas instalaciones internas. Gasta 1 KP para sacar uno de los siguientes: Mochila resistente, escalera plegable, pitones, piolet, 30 pies de cuerda de buena calidad para asegurar carga, linterna" : "Conspicuous. Official kit of junior exorcists working as porters in its cavernous internal facilities Spend 1 KP to pull out one of the following: Sturdy backpack, foldable ladder, pitons, ice pick, 30ft of good quality cord for securing cargo, flashlight"
  },

  "STUDY_KIT": {
    codigo: "K36",
    titulo: l === 'es' ? "KIT DE ESTUDIO" : "STUDY KIT",
    costo: 2,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de estudiantes de todas las edades que continúan su educación en las instalaciones escolares mientras trabajan. Gasta 1 KP para sacar uno de los siguientes: Diccionario electrónico, guía de traducción, mapa local, estuche de lápices, libreta, libro de texto sobre un tema relevante (2KP)" : "Official kit of students of all ages continuing their education in school facilities while on-job. Spend 1 KP to pull out one of the following: Electronic dictionary, translation guide, local map, pencil case, notebook, textbook on a relevant subject (2KP)"
  },

  "WARDEN_KIT": {
    codigo: "T12",
    titulo: l === 'es' ? "KIT DE ALCAIDE" : "WARDEN KIT",
    costo: 2,
    tags: [],
    descripcion: l === 'es' ? "Kit oficial de exorcistas junior que trabajan como vigilantes de puertas para instalaciones de TEMERITY extremadamente sensibles construidas para contener fuerzas más allá de la comprensión humana. Altamente investigados. Gasta 1 KP para sacar uno de los siguientes: Texto sagrado (2 KP), cuentas de oración, gran daga de emisión estándar, píldora suicida, aceite perfumado, incensario antiguo." : "Official kit of junior exorcists working as door watchmen for extremely sensitive TEMERITY facilities built to contain forces beyond human comprehension. Highly vetted. Spend 1 KP to pull out one of the following: Holy text (2 KP), prayer beads, standard issue great dagger, suicide pill, scented oil, antique censer."
  }
};
// --- BLASFEMIAS ---
let internalBlasfemiasData = {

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
};

let internalAgendas = {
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
};

let internalSinMarks = {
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

let internalVirtudesData = {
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

};

let internalQuirksData = {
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
      descripcion: l === 'es' 
        ? "Tus poderes se enfocan en el frío al final del universo, el vacío insondable de la entropía. Esto cambia lo siguiente:<br><br><b>Palidez:</b> Siempre estás frío al tacto y no puedes calentarte. No puedes sufrir efectos negativos o daño debido al clima frío o la temperatura (incluso frío extremo), pero aún lo sientes. Restas 1 de todas tus tiradas de descanso si el área donde estás descansando no es cálida.<br><br><b>Afinidad al Vacío:</b> Ningún poder que tomes puede producir calor jamás.<br><br><b>Surgir del Abismo:</b> Tus poderes de esta blasfemia aumentan en potencia cuanto más cerca estés de la muerte. Ganan +1 CAT en todas las capacidades si tienes una lesión, otro +1 CAT si tienes dos o más, y otro +1 CAT si otro exorcista ha muerto en esta misión.<br><br><b>Colapso:</b> Si mueres, tu cuerpo se congela instantáneamente y comienza a colapsar en un no-espacio. Tocarlo sin protección puede infligir daño increíble por el frío (alrededor de 3-4 de estrés). Requerirá remoción especial por CAIN, por lo tanto, tus compatriotas no pueden recuperarlo."
        : "Your powers focus on the cold at the end of the universe, the fathomless emptiness of entropy. This changes the following:<br><br><b>Pallor:</b> You are always cold to the touch and can't be warmed up. You can't suffer negative effects or harm due to cold weather or temperature (even extreme cold), but you still feel it. You subtract 1 from all your resting rolls if the area where you are resting isn't warm.<br><br><b>Void Affinity:</b> No power you take can ever produce heat.<br><br><b>Rise from Abyss:</b> Your powers from this blasphemy increase in potency increase the closer you are to death. They gain +1 CAT in all capabilities if you have an injury, a further +1 CAT if you have two or more, and a further +1 CAT if another exorcist has died this mission.<br><br><b>Collapse:</b> If you die, your body snap freezes and begins collapsing into a non-space. Touching it without protection can inflict incredible harm from the cold (around 3-4 stress). It will require special removal by CAIN, therefore it cannot be recovered by your compatriots.",
      habilidadesPermitidas: [
        l === 'es' 
          ? "BLACK MATTER (Instantáneo, Largo): Dispersas calor instantáneamente en un área, creando un flash freeze mortal en una ubicación en rango con un área de explosión de hasta 1/2 CAT. Esto inflige daño a todo lo vivo en el área y congela instantáneamente líquidos y entornos, causando daño. Tira PSYCHE para sus efectos, y solo gasta una explosión de psique en caso de éxito. Cuando usas este poder, puedes infligir 1 de estrés irreducible pero no letal sobre ti mismo para ganar +1D en la tirada mientras tu cuerpo se congela parcialmente. Si lo haces, aumenta el estrés no letal sufrido la próxima vez que uses este poder en +1. Este efecto se acumula pero se reinicia al descansar."
          : "BLACK MATTER (Instant, Long): You instantly disperse heat in an area, creating a killing flash freeze at a location in range with a blast area up to 1/2 CAT. This inflicts harm on anything living in the area and instantly freezes liquids and environments, causing damage. Roll PSYCHE for its effects, and only spend a psyche burst on success. When you use this power, you may inflict 1 nonlethal but irreducible stress on yourself to gain +1D on the roll as your body partly freezes over. If you do, increase the nonlethal stress suffered the next time you use this power by +1. This effect stacks but resets when you rest.",
        l === 'es'
          ? "NIHIL (Instantáneo, Cuerpo a cuerpo): Al colocar tus palmas hacia afuera, liberas una fuerza aniquiladora aterradora al alcance de la mano que afecta un área base de 1/2 CAT inmediatamente adyacente a ti. Tira PSYCHE para sus efectos, y solo gasta una explosión de psique en caso de éxito. Esta fuerza es tremenda pero lenta, lo que le da lo siguiente: Gana +2D al tirar para atravesar objetivos inmóviles (vivos o no vivos), paredes, construcciones o objetos inanimados. A menos que te prepare otro exorcista, usar este poder cuando una tirada es arriesgada siempre es difícil."
          : "NIHIL (Instant, Melee): By placing your palms outwards, you release a terrifying annihilative force at hand's reach affecting a base 1/2 CAT area immediately adjacent to you. Roll PSYCHE for its effects, and only spend a psyche burst on success. This force is tremendous but slow, giving it the following: It gains +2D when rolling to blast through immobile targets (living or nonliving), walls, constructions, or inanimate objects. Unless you are set up by another exorcist, using this power when a roll is risky is always hard.",
        l === 'es' 
          ? "HELL (Hasta Descansar, Transmutar, Adyacente): Vierte energía en el suelo (área CAT+2). Elige Cocer a fuego lento, Escalfar o Hervir (mortal, inflige 2 de estrés). Puede agrietar vidrio/hervir agua." 
          : "HELL (Until Rest, Transmute, Adjacent): Dump energy into the ground (CAT+2 area). Choose Simmer, Poach, or Boil (deadly, deals 2 stress). May crack glass/boil water.",
        l === 'es' 
          ? "VOID (Instantáneo, Corto): Crea un vacío repentino causando un trueno. Succiona objetos/humanos según su fuerza (Débil, Medio, Fuerte) hasta tamaño CAT. Ensordecedor." 
          : "VOID (Instant, Short): Create a flash vacuum causing a thunderclap. Sucks in objects/humans based on strength (Weak, Medium, Strong) up to CAT size. Deafening.",
        l === 'es' 
          ? "STORM (Toda la cacería, Transmutar, Extremo): Gasta explosiones de Psique para alterar el microclima (área CAT+2, máximo CAT 7). Elige Despejado, Lluvia, Frío, Niebla o Vendaval." 
          : "STORM (Entire Hunt, Transmute, Extreme): Spend Psyche bursts to alter microclimate (CAT+2 area, max CAT 7). Choose Clear, Rain, Cold, Fog, or Gale."
      ]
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

const modsActivos = JSON.parse(localStorage.getItem('juancon_expansiones') || '[]');

if (modsActivos.length > 0) {
  const dbCompilada = compilarDatos({
    expansionKits: internalExpansionKits, 
    blasfemiasData: internalBlasfemiasData, 
    agendas: internalAgendas, 
    sinMarks: internalSinMarks, 
    virtudesData: internalVirtudesData, 
    quirksData: internalQuirksData
  }, modsActivos);

  internalExpansionKits = dbCompilada.expansionKits;
  internalBlasfemiasData = dbCompilada.blasfemiasData;
  internalAgendas = dbCompilada.agendas;
  internalSinMarks = dbCompilada.sinMarks;
  internalVirtudesData = dbCompilada.virtudesData;
  internalQuirksData = dbCompilada.quirksData;
}

// 3. Exportamos las bases de datos YA COMPILADAS
export const expansionKits = internalExpansionKits;
export const blasfemiasData = internalBlasfemiasData;
export const agendas = internalAgendas;
export const sinMarks = internalSinMarks;
export const virtudesData = internalVirtudesData;
export const quirksData = internalQuirksData;