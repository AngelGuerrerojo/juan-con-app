// src/utils/tiendaData.js
import { obtenerIdiomaActual } from './i18n.js';

const l = obtenerIdiomaActual();

export const tiendaItems = {
  "COMFORT": {
    nombre: l === 'es' ? "CONFORT / CARRERA" : "COMFORT / CAREER",
    descripcion: l === 'es' ? "Asignaciones personales conforme a los acuerdos de sindicalización de CASTLE." : "Personal allowances pursuant to CASTLE unionization agreements.",
    estilo: "comfort", color: "#ffeb3b", marca: "CASTLE",
    items: {
      "PRIVATE_BATHROOM": { 
        titulo: l === 'es' ? "Baño Privado" : "Private Bathroom", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Acceso a duchas y baños privados. Gratis para exorcistas CAT 4+. +1 KP máximo." : "Access to private showers and toilets. Free for CAT 4+ exorcists. +1 max KP." 
      },
      "PERSONAL_THERAPIST": { 
        titulo: l === 'es' ? "Terapeuta Personal" : "Personal Therapist", 
        costo: 8, tags: [], 
        desc: l === 'es' ? "Visitas mensuales autorizadas a un terapeuta personal. Durante la exfiltración, puedes limpiar 2d6 de sin en lugar de reducir a la mitad todo el sin." : "Authorized monthly visits to a personal therapist. During exfiltration, you may clear 2d6 sin instead of halving all sin." 
      },
      "DATING_RIGHTS": { 
        titulo: l === 'es' ? "Derechos de Citas CL-9" : "CL-9 Dating rights", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Noches de citas para estabilidad emocional y afecto con parejas especializadas de CASTLE. +1 al límite de desbordamiento de sin." : "Date nights for emotional stability and affection with specialized CASTLE partners. +1 sin overflow cap." 
      },
      "MOVIE_TICKET": { 
        titulo: l === 'es' ? "Boleto de Cine" : "Movie Ticket", 
        costo: 5, tags: ["Consumable"], 
        desc: l === 'es' ? "Boleto reservado para una sesión privada de 10 películas. Úsalo para limpiar un gancho a través de un flashback." : "Reserved ticket for a 10-movie run private session. Use to clear a hook through a flashback." 
      },
      "TRANSPORT": { 
        titulo: l === 'es' ? "Transporte Personal" : "Personal Transport", 
        costo: 12, tags: [], 
        desc: l === 'es' ? "Transporte personal para el equipo permitiendo un despliegue rápido. 2/Misiones, la tensión no aumenta al cambiar de ubicación." : "Personal transport for team allowing fast deployment. 2/Missions, tension does not increase when changing locations." 
      },
      "SAUNA": { 
        titulo: l === 'es' ? "Domingo de Sauna" : "Sauna sunday", 
        costo: 6, tags: [], 
        desc: l === 'es' ? "Lujosa sesión de sauna con masaje aprobado por CASTLE. Solo para CAT 4+. +1 estrés máximo." : "Luxurious sauna session with CASTLE-approved massage. Only to CAT 4+. +1 max stress." 
      },
      "SUPPRESSION_SURGERY": { 
        titulo: l === 'es' ? "Cirugía de Supresión TEMERITY" : "TEMERITY Suppression Surgery", 
        costo: 12, tags: [], 
        desc: l === 'es' ? "Solo CAT 4+. Elige una marca de pecado que tengas. Ya no modifica las tiradas de resistencia." : "CAT 4+ only. Pick a sin mark you have. It no longer modifies resistance rolls." 
      },
      "LEAVE_ABSENCE": { 
        titulo: l === 'es' ? "Permiso de Ausencia" : "Leave of Absence", 
        costo: 12, tags: [], 
        desc: l === 'es' ? "Una semana libre al año con viáticos de viaje. +1 estrés máximo, +1 KP, +1 al límite de desbordamiento de sin." : "One week off a year with travel allowances. +1 max stress, +1 KP, +1 sin overflow cap." 
      }
    }
  },
  "AESTHETICS": {
    nombre: l === 'es' ? "ESTÉTICA" : "AESTHETICS",
    descripcion: l === 'es' ? "Se espera que los exorcistas se vistan según los estándares de CASTLE y cortesía profesional. El poder otorga muchos privilegios." : "Exorcists are expected to dress according to CASTLE standards and professional courtesy. Power allows many privileges.",
    estilo: "aesthetics", color: "#e0e0e0", marca: "CASTLE",
    items: {
      "FASHIONISTA": { 
        titulo: l === 'es' ? "Uniforme Fashionista" : "Fashionista Uniform", 
        costo: 5, tags: ["Conspicuous", "CAT 4+"], 
        desc: l === 'es' ? "Moda altamente lujosa. Uso requerido para eventos especiales. No aprobado para uso en campo." : "Highly luxurious fashion. Usage required for special events. Not approved for field use." 
      },
      "WORK_OUTFIT": { 
        titulo: l === 'es' ? "Ropa de Trabajo" : "Work outfit", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Ropa especial usada por trabajadores de la construcción, fontaneros, etc. Ideal para disfraces de mantenimiento." : "Special clothing used by construction workers, plumbers, etc. Ideal for maintenance disguises." 
      },
      "DELINQUENT_WEAR": { 
        titulo: l === 'es' ? "Ropa de Delincuente" : "Delinquent Wear", 
        costo: 2, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Moda punk y desgastada. Perfecta para disfraces de pandillas callejeras." : "Punk and worn down fashion. Perfect for street gang disguises." 
      },
      "SERVICE_UNIFORM": { 
        titulo: l === 'es' ? "Uniforme de Servicio" : "Service Uniform", 
        costo: 0, tags: [], 
        desc: l === 'es' ? "Uniforme de servicio estándar gratuito, incluye faja, zapatos y hebilla. No hecho a la medida." : "Free standard issue service uniform, including sash, shoes, and buckle. Not tailored to fit." 
      },
      "SUIT": { 
        titulo: l === 'es' ? "Traje" : "Suit", 
        costo: 3, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Traje a la medida de alta calidad. Solo disponible para exorcistas CAT 2+." : "High quality tailored suit. Only available to CAT 2+ exorcists." 
      },
      "CASUAL_WEAR": { 
        titulo: l === 'es' ? "Ropa Casual" : "Casual Wear", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Ropa casual autorizada que puede evadir las restricciones de vestimenta de CAIN fuera de servicio." : "Sanctioned casual wear that can bypass CAIN dress restrictions when off-duty." 
      },
      "OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo Excelente" : "Well overcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Abrigo que cabe sobre todos los uniformes. Resistente al clima, hecho a la medida." : "Overcoat that fits over all uniforms. Weather resistant, tailored." 
      },
      "COMFORT_ANIMAL": { 
        titulo: l === 'es' ? "Animal de Confort Asignado" : "Designated Comfort Animal", 
        costo: 1, tags: ["Base use only"], 
        desc: l === 'es' ? "Artículo de confort solo para uso en la base." : "Comfort item for base use only." 
      },
      "SUMMER_LONGCOAT": { 
        titulo: l === 'es' ? "Abrigo Largo de Verano" : "Summer Longcoat", 
        costo: 2, tags: ["CAT 3+"], 
        desc: l === 'es' ? "Material más ligero y transpirable. Diseñado pensando en la facilidad de movimiento." : "Lighter, breathable material. Designed with ease of movement in mind." 
      },
      "BOOK_TOTE": { 
        titulo: l === 'es' ? "Bolsa para Libros" : "Book Tote", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Lona reforzada. Estudiantes registrados pueden pedirla prestada gratis." : "Reinforced canvas. Registered students may borrow for free." 
      },
      "VARSITY_JACKET": { 
        titulo: l === 'es' ? "Chaqueta Universitaria" : "Varsity Jacket", 
        costo: 3, tags: ["CAT 3+"], 
        desc: l === 'es' ? "Selección de logo aprobada para actividades deportivas y recreativas del campus." : "Logo selection approved for campus sports and recreation activities." 
      },
      "CONTROL_COLLAR": { 
        titulo: l === 'es' ? "Collar de Control" : "Control Collar", 
        costo: 3, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Suprime los poderes cuando se usa, limitando al máximo CAT 1. Toma un descanso quitarlo de forma segura." : "Suppresses powers when worn, limiting to max CAT 1. Takes a rest to remove safely." 
      },
      "DOWNPOUR_OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo 'Aguacero'" : "'Downpour' Overcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Versión más pesada para clima frío del clásico 'Lobo' (el modelo tiene parche de ops anti-psíquicas adherido, no incluido)." : "Heavier, cold weather version of the classic 'Wolf' (model has attached 'anti-psychic ops patch, not included)." 
      },
      "ARMAGEN_HEADPHONES": { 
        titulo: l === 'es' ? "Auriculares 'Armagen'" : "'Armagen' Headphones", 
        costo: 2, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Auriculares de excelente calidad, usualmente para el uso del personal durante pruebas de laboratorio. Reproductor de música por separado." : "Excellent quality headphones, usually for staff use during lab testing. Music player provided separately." 
      },
      "OPERATIONS_COAT": { 
        titulo: l === 'es' ? "Abrigo de Operaciones" : "Operations Coat", 
        costo: 1, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Abrigo simple y producido en masa, usualmente distribuido para misiones activas de combate anti-sin." : "Simple, mass produced coat usually disbursed for active anti-sin combat missions." 
      },
      "KIREN_FOOTWEAR": { 
        titulo: l === 'es' ? "Calzado Personalizado Kiren" : "Kiren Custom Footwear", 
        costo: 5, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Mejora y calzado ajustado del atelier de la base 'Heated Wave', tiempo de envío de alrededor de 2-3 semanas." : "Improvement and fitted footwear from the 'Heated Wave' base atelier, shipping time around 2-3 wks." 
      },
      "BLACKWELL_OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo de Cuero 'Blackwell'" : "'Blackwell' Leather Overcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Modificado por el propietario, variante del 'lobo' básico. Usado por el comité de disciplina avanzada." : "Modified by owner, variant of the basic 'wolf'. Worn by the advanced discipline committee." 
      },
      "BANNERET_LONGCOAT": { 
        titulo: l === 'es' ? "Abrigo Largo 'Banneret'" : "'Banneret' Longcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Hecho a la medida. Uniforme típico para quienes tienen permitido auditar reuniones de la Junta o empleados como seguridad para instalaciones de la Autoridad de mayor autorización." : "Tailored to fit. Typical uniform for those allowed to audit Board meetings or employed as security for higher clearance Authority facilities." 
      }
    }
  },
  "POSSESSIONS": {
    nombre: l === 'es' ? "POSESIONES" : "POSSESSIONS",
    descripcion: l === 'es' ? "Posesiones personales autorizadas. Puedes sacar artículos por 1 KP si tienes acceso." : "Sanctioned personal possessions. Can pull out items for 1 KP if you have access.",
    estilo: "possessions", color: "#4fc3f7", marca: "CAIN",
    items: {
      "CELL_PHONE": { 
        titulo: l === 'es' ? "Teléfono Celular" : "Cell Phone", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Teléfono celular personal. Paga 3 en su lugar para tener uno con navegación por internet." : "Personal cell phone. Pay 3 instead to have one with internet browsing." 
      },
      "CASH_CARD": { 
        titulo: l === 'es' ? "Tarjeta de Efectivo" : "Cash Card", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Tarjeta con fondos precargados para compras del mundo mundano. Nunca suficiente para nada importante." : "Card with pre-loaded allowance for mundane world purchases. Never enough for anything major." 
      },
      "PLUSHIE": { 
        titulo: l === 'es' ? "A01, Peluche Adorable" : "A01, Adorable Plushie", 
        costo: 2, tags: ["Consumable"], 
        desc: l === 'es' ? "Peluche absolutamente 'inútil'. Recibe un golpe por ti, ignorando una única instancia de daño <= 3 de estrés. Destruido después." : "Absolutely 'useless' plushie. Take a hit for you, ignoring a single instance of damage <= 3 stress. Destroyed after." 
      },
      "MIXER": { 
        titulo: l === 'es' ? "T98, Mezclador 'Leon'" : "T98, 'Leon' Mixer", 
        costo: 8, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Objeto maldito de TEMERITY. Puedes gastar KP para fusionar dos objetos ocultos/médicos juntos, acumulando efectos." : "Cursed item by TEMERITY. May spend KP to fuse two occult/medical items together, stacking effects." 
      }
    }
  },
  "OCCULT": {
    nombre: l === 'es' ? "OCULTO / MÉDICO" : "OCCULT / MEDICAL",
    descripcion: l === 'es' ? "Objetos cultivados por TEMERITY / LEBA Assoc. para uso en campo. REQUIERE APROBACIÓN." : "Items cultivated by TEMERITY / LEBA Assoc. for field use. APPROVAL REQUIRED.",
    estilo: "occult", color: "#00e676", marca: "TEMERITY",
    items: {
      "BLUE_HERB": { titulo: l === 'es' ? "Hierba Azul" : "Blue Herb", costo: 2, tags: ["1 KP", "Consumable", "Focus"], desc: l === 'es' ? "Consume para eliminar cualquier veneno o toxina (excepto veneno de Ciempiés)." : "Consume to remove any poison or toxin (except Centipede venom)." },
      "GREEN_HERB": { titulo: l === 'es' ? "Hierba Verde" : "Green Herb", costo: 2, tags: ["1 KP", "Consumable", "Focus"], desc: l === 'es' ? "Consume para curar 1d3 de estrés." : "Consume to heal 1d3 stress." },
      "RED_HERB": { titulo: l === 'es' ? "Hierba Roja" : "Red Herb", costo: 4, tags: ["2 KP", "Consumable", "Focus"], desc: l === 'es' ? "Consume para curar 1d3+3 de estrés." : "Consume to heal 1d3+3 stress." },
      "ST_CARMILIA": { titulo: l === 'es' ? "Lágrima de Sta. Carmilia" : "St. Carmilia's Tear", costo: 4, tags: ["2 KP", "Consumable", "Focus"], desc: l === 'es' ? "Bebe para ganar +2 al límite de desbordamiento de sin. El efecto dura hasta que termina la misión." : "Drink to gain +2 sin overflow cap. Effect lasts until mission is over." },
      "DEATH_STICK": { titulo: l === 'es' ? "Palo de la Muerte" : "Death Stick", costo: 4, tags: ["2 KP", "Conspicuous", "Consumable"], desc: l === 'es' ? "Causa Muerte Instantánea a humanos/exorcistas que lo coman si tienen 3 de estrés o menos. Los Sins reciben 1d3 cortes." : "Causes Instant Death to humans/exorcists that eats it if they have 3 stress or less. Sins take 1d3 slashes." },
      "LILYS_TRAP": { titulo: l === 'es' ? "Semilla Trampa de Lily" : "Lily's Trap Seed", costo: 3, tags: ["2 KP", "Focus"], desc: l === 'es' ? "Coloca una semilla de planta psíquica, florece en una trampa natural. Puede atrapar seres de CAT igual o menor que tú." : "Place down a psychic-plant seed, blooms into a natural trap. May entrap beings of CAT equal or lower than you." },
      "QLIPPOTH": { titulo: "Qlippoth", costo: 3, tags: ["2 KP", "Consumable"], desc: l === 'es' ? "Fruto maldito del árbol de Ymir. Aplástalo para recuperar 1d3 de explosión de psique." : "Cursed fruit of the Ymir tree. Crush to regain 1d3 psyche burst." },
      "BLACK_BODY": { titulo: l === 'es' ? "Cuerpo Negro" : "Black Body", costo: 3, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Semilla de pecado condensada de un gran sin. Se rompe para reducir el sin en 3d6 pero reduce permanentemente el límite de desbordamiento de sin en 1." : "Condensed sinseed of a large sin. Broken to lower sin by 3d6 but permanently lowers sin overflow cap by 1." }
    }
  },
  "MERCHANTS": {
    nombre: l === 'es' ? "COMERCIANTES (MALEGHAST)" : "MERCHANTS (MALEGHAST)",
    descripcion: l === 'es' ? "Bienes del Hombre Envuelto en la Luna y Graft, la Baronesa Penumbral." : "Goods from the Moon-Shrouded Man and Graft, Penumbral Baroness.",
    estilo: "merchants", color: "#ff1744", marca: "UNKNOWN",
    items: {
      "EYES_SILVER": { titulo: l === 'es' ? "Ojos de Plata" : "Eyes of Silver", costo: 1, tags: [], desc: l === 'es' ? "Elige una unidad aliada no nigromante. Este combate, sus ataques ganan +1D y todas sus habilidades ignoran línea de visión, cobertura y protección contra maldiciones. Solo se puede tomar una vez." : "Choose a non-necromancer allied unit. This combat, its attacks gain +1D and all its abilities ignores line of sight, cover and curseproof. Can only be taken once." },
      "PALE_FOG": { titulo: l === 'es' ? "Niebla Pálida" : "Pale Fog", costo: 2, tags: [], desc: l === 'es' ? "En la ronda 4 o posterior, todas las habilidades de todas las unidades ganan un alcance máximo de 2, o 2-2 si su alcance mínimo es mayor." : "At round 4 or later, all abilities of all units gain a maximum range of 2, or 2-2 if their minimum range is higher." },
      "WHISPER_CLOAK": { titulo: l === 'es' ? "Capa Fina como Susurro" : "Whisper-Thin Cloak", costo: 2, tags: [], desc: l === 'es' ? "Elige una unidad aliada no nigromante. Gana protección contra maldiciones y todos los ataques en su contra tienen -1D." : "Choose a non-necromancer allied unit. It gains curseproof and all attacks against it are at -1D." },
      "HIDE_SIN": { titulo: l === 'es' ? "Esconderse del Pecado" : "Hide from Sin", costo: 2, tags: [], desc: l === 'es' ? "Elige una unidad aliada no nigromante. Ninguna unidad puede tener línea de visión hacia ella excepto desde espacios adyacentes." : "Choose a non necromancer allied unit. Line of sight cannot be drawn to it by any unit except from adjacent spaces." },
      "VEIL_BELOW": { titulo: l === 'es' ? "Velo desde Abajo" : "Veil from Below", costo: 2, tags: [], desc: l === 'es' ? "Elige un área de 2x2 en el campo de batalla. No se puede tener línea de visión hacia adentro o hacia afuera del área." : "Choose a 2x2 area on the battlefield. Line of sight cannot be drawn in or out of the area." },
      "DOG_MEAT": { titulo: l === 'es' ? "Carne de Perro" : "Dog Meat", costo: 1, tags: [], desc: l === 'es' ? "3 bolsas de carne. Una vez por ronda, puedes gastar una bolsa al final del turno de un aliado para permitir que tu sabueso dé 3 pasos con movimiento libre." : "3 satchels of meat. Once a round, you may spend a satchel at the end of an allied turn to allow your hound to step 3 with free movement." },
      "NAIL_HOUND": { titulo: l === 'es' ? "Sabueso de Clavos" : "Nail Hound", costo: 2, tags: [], desc: l === 'es' ? "Cualquier enemigo que comience o termine su turno adyacente gana 1 de vulnerabilidad. La primera vez que desaloja un espacio, deja un peligro." : "Any foe starting or ending its turn adjacent gains 1 vulnerable. The first time it vacates a space, it leaves a hazard." },
      "TERROR_HOUND": { titulo: l === 'es' ? "Sabueso de Terror" : "Terror Hound", costo: 2, tags: [], desc: l === 'es' ? "El daño infligido a todas las unidades adyacentes gana perforación, y las habilidades que apuntan a nigromantes adyacentes no pueden ser bloqueadas por cuerpos." : "Damage dealt to all units adjacent gains pierce, and abilities targeting adjacent necromancers cannot be body blocked." }
    }
  },
  "MNEMOSYNE": {
    nombre: "MNEMOSYNE AUXILIARY",
    descripcion: l === 'es' ? "Objetos regulados y monitoreados relacionados con el programa MNEMOSYNE." : "Regulated and monitored objects relating to the MNEMOSYNE program.",
    estilo: "mnemosyne", color: "#5c7c99", marca: "MNEMOSYNE",
    items: {
      "ANTI_MEME_3X": { titulo: "Anti-Meme 3X", costo: 2, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Combate las habilidades del BOOGEYMAN. Hasta que descanses, recibes -1 de estrés de las reacciones del BOOGEYMAN y eres inmune al borrado de memoria." : "Combat BOOGEYMAN's abilities. Until you rest you take -1 stress from BOOGEYMAN's reactions and are immune to memory wiping." },
      "ANCHORED_NOTE": { titulo: l === 'es' ? "Nota y Lápiz Anclados a la Línea Temporal" : "Timeline-Anchored Note & Pencil", costo: 2, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Resiste efectos de alteración de la realidad y la memoria. La información escrita no puede ser cambiada ni eliminada de ninguna manera. Borrador no incluido." : "Resists reality and memory altering effects. Information written cannot be changed or removed in any way. Eraser not included." },
      "WEAPON_ABUTMENT": { titulo: l === 'es' ? "Soporte de Arma Anti-Meme" : "Anti-Meme Weapon Abutment", costo: 4, tags: [], desc: l === 'es' ? "Añadido a la munición o arma de servicio. Hecho de los huesos de HOPE 3. Otorga al arma +2 CAT contra amenazas marcadas." : "Added to ammunition or service weapon. Made from the bones of HOPE 3. Grants weapon +2 CAT against flagged threats." },
      "NEUROPLASTICITY": { titulo: l === 'es' ? "Cirugía Asistida por Psíquica" : "Physic-Assisted Surgery", costo: 3, tags: [], desc: l === 'es' ? "Repara el daño permanente al sistema nervioso. Elimina la aflicción 'Sistema Nervioso Cortado'. Aumenta el límite de estrés en +1 (una vez)." : "Repair permanent damage to the nervous system. Remove 'Severed Nervous System' affliction. Increases stress cap by +1 (once)." }
    }
  },
  "BLACK_MARKET": {
    nombre: l === 'es' ? "MERCADO NEGRO" : "BLACK MARKET",
    descripcion: l === 'es' ? "Artículos no regulados del Sindicato del Ojo Ciego. (1 Scrip = 50 USD$)." : "Unregulated items from the Blind Eye Syndicate. (1 Scrip = 50 USD$).",
    estilo: "blackmarket", color: "#b71c1c", marca: "SYNDICATE",
    items: {
      "LAPPEL_VIDE": { titulo: "Lappel du Vide", costo: 16, tags: ["2 KP", "800-1200 USD"], desc: l === 'es' ? "Pintura de un ogro. Da a humanos mundanos depresión/letargo intenso. Puede infligir aflicción hundida al exorcista. RSK: 2." : "Painting of an ogre. Gives mundane human intense depression/lethargy. May inflict sunken affliction on exorcist. RSK: 2." },
      "ADRENAL_PILL": { titulo: l === 'es' ? "Píldora Adrenal Bloodhound" : "Bloodhound Adrenal Pill", costo: 3, tags: ["1 KP", "Consumable", "150-250 USD"], desc: l === 'es' ? "Consume para ganar una aflicción Hound. Probabilidad de 1 en 6 de ser a elección del Admin. Se puede usar bajo presión. RSK: 1." : "Consume to gain a Hound affliction. 1 in 6 chance of being admins choice. Can be used under duress. RSK: 1." },
      "KAWAII_MASK": { titulo: l === 'es' ? "Mascarilla Súper Kawaii" : "Super Kawaii Face Mask", costo: 4, tags: ["1 KP", "Consumable", "200-300 USD"], desc: l === 'es' ? "Transforma tu rostro en el de cualquiera que hayas visto. Se desvanece después de descansar. Probabilidad de 1 en 6 de alteración permanente. RSK: 1." : "Transform your face into anyone you've seen. Wears off after rest. 1 in 6 chance of permanent alteration. RSK: 1." },
      "PURPLE_HERB": { titulo: l === 'es' ? "Hierba Púrpura" : "Purple Herb", costo: 2, tags: ["1 KP", "Consumable", "100-200 USD"], desc: l === 'es' ? "Hierba venenosa y peligrosa. Letal para mundanos. Probabilidad de 1 en 6 de convertir a un mundano en un infestado. RSK: 1." : "Dangerous poisonous herb. Lethal to mundanes. 1 in 6 chance of turning a mundane into an infested. RSK: 1." },
      "TOAD_GLOVES": { titulo: l === 'es' ? "Guantes Pegajosos Toad Depot" : "Toad Depot Sticky Gloves", costo: 5, tags: ["1 KP", "250-350 USD"], desc: l === 'es' ? "Otorga +1D en tiradas para robar/sostener. Probabilidad de 1 en 6 de infligir aflicción Toad a elección del Admin. RSK: 2." : "Grant +1D on rolls to steal/hold. 1 in 6 chance to inflict toad affliction of admin's choice. RSK: 2." },
      "DIGITAL_KINGDOM": { titulo: "Digital Kingdom.exe", costo: 6, tags: ["1 KP", "300-400 USD"], desc: l === 'es' ? "Control total sobre el software del dispositivo conectado. Puede ser asesinado por anti-hacker avanzado. Probabilidad de 1 en 6 de desarrollar conciencia. RSK: 2." : "Full control over software of plugged device. Can be killed by advanced anti-hacker. 1 in 6 chance of developing sentience. RSK: 2." },
      "MODDED_WEAPON": { titulo: l === 'es' ? "Armamento Modificado Mejorado" : "Enhanced Modded Weaponry", costo: 16, tags: ["2 KP", "800-1200 USD"], desc: l === 'es' ? "Otorga +1D dado de bonificación cuando la tirada para infligir daño es DIFÍCIL o apunta a un objetivo mundano. (máx +4D). RSK: 1." : "Grants +1D bonus die when roll to inflict harm is HARD or targeting mundane target. (max +4D). RSK: 1." },
      "LAST_SUPPER": { titulo: l === 'es' ? "La Última Cena" : "Last Supper", costo: 40, tags: ["1 KP", "Consumable", "2000+ USD"], desc: l === 'es' ? "Sufres muerte instantánea sin capacidad de desafiar el destino. Todo ser vivo olvida tu existencia. Consecuencias narrativas DRÁSTICAS. RSK: 3." : "You suffer instant death without ability to defy fate. Every living being forgets your existence. DRASTIC narrative consequences. RSK: 3." }
    }
  },
  "PATIENCE_1": {
    nombre: l === 'es' ? "PATIENCE SET 1: LA BASURA HABITUAL" : "PATIENCE SET 1: THE USUAL SLOP",
    descripcion: l === 'es' ? "Patience vende cualquier cosa que encuentra en las cacerías como artículos lujosos y especiales." : "Patience sells whatever they find in hunts as special luxurious items.",
    estilo: "patience1", color: "#00ff66", marca: "PATIENCE",
    items: {
      "QLIPPITH": { titulo: "Qlippith", costo: 1, tags: ["2 KP", "Consumable"], desc: l === 'es' ? "Indistinguible del Qlippoth normal. Fruta adulterada. Aplástala para sufrir 1d3 de Sin y tener un viaje muuuuuy malo." : "Indistinguishable from normal Qlippoth. Laced fruit. Crush to suffer 1d3 Sin and have a reeeeeaally bad trip." },
      "JOYFUL_COIN": { titulo: l === 'es' ? "Moneda Alegre" : "Joyful Coin", costo: 2, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Una vez por descanso, en lugar de tirar, lanza una moneda. Si aciertas = 6, si fallas = 1. Puede desencadenar un ataque severo." : "Once per rest, instead of rolling, flip a coin. Call it right = 6, wrong = 1. May trigger severe attack." },
      "ENTROPIC_MUZZLE": { titulo: l === 'es' ? "Bozal Entrópico" : "Entropic Muzzle", costo: 6, tags: ["2 KP", "Conspicuous"], desc: l === 'es' ? "Crea un talismán entrópico. Consume sin y energía psíquica, drenando a los psíquicos. Corta el talismán para abrir el bozal." : "Create entropic talisman. Consume sin and psychic energy, draining psychics. Slash talisman to open muzzle." },
      "EYEGLASSES": { titulo: l === 'es' ? "Anteojos Cristalizados" : "Crystalized Eyeglasses", costo: 4, tags: ["0 KP", "Conspicuous", "Extreme"], desc: l === 'es' ? "Ayudan a percibir mejor lo paranormal. Ve la gracia latente claramente, permite a humanos mundanos ver fenómenos psíquicos." : "Help perceive the paranormal better. See latent grace clearly, allows mundane humans to see psychic phenomena." }
    }
  },
  "PATIENCE_2": {
    nombre: l === 'es' ? "PATIENCE SET 2: EL SECRETO DE CAIN" : "PATIENCE SET 2: CAIN'S SECRET",
    descripcion: l === 'es' ? "El número de teléfono de Ad Dajjal no se tiene en cuenta al reabastecer." : "Ad Dajjal's Phone number is not considered when restocking.",
    estilo: "patience2", color: "#ffea00", marca: "PATIENCE",
    items: {
      "DAJJAL_PHONE": { titulo: l === 'es' ? "Número de Teléfono de Ad Dajjal" : "Ad Dajjal's Phone Number", costo: 0, tags: ["Consumable"], desc: l === 'es' ? "Resultados de la llamada: (1) explota en la cara (3 estrés), (2-3) bloqueo permanente, (4-5) no contestan, (6) buzón de voz." : "Call results: (1) explodes in face (3 stress), (2-3) permanent bricking, (4-5) no pickup, (6) voicemail." },
      "DIARY_GOD": { titulo: l === 'es' ? "Diario de Dios" : "Diary of God", costo: 8, tags: ["2 KP", "Consumable", "Focus"], desc: l === 'es' ? "Estado de trascendencia. Tira resistencia contra desbordamiento de sin, muerte instantánea si fallas. Éxito: Escribe una verdad objetiva." : "State of transcendence. Roll resistance against sin overflow, instant death if fail. Success: Write objective truth." },
      "RO_HEAD": { titulo: l === 'es' ? "Cabeza Cercenada RO" : "RO Severed Head", costo: 5, tags: ["2 KP", "Consumable", "Conspicuous"], desc: l === 'es' ? "Murmura una declaración débil de LAW que defines de antemano. La corte tiene alcance ½ CAT y sigue afectando la escena durante CAT segundos." : "Mutters a weak LAW statement you define beforehand. Court has ½ CAT range and remains affecting scene for CAT seconds." },
      "GUITAR_PICK": { titulo: l === 'es' ? "Púa de Guitarra de Griefworm" : "Griefworm's Guitar Pick", costo: 5, tags: ["1 KP"], desc: l === 'es' ? "Golpea el arma con la púa, produciendo un sonido ensordecedor que hace que humanos/exorcistas entren en frenesí. Activa el dominio de sabueso 'Irritarse contra el cielo'." : "Strike weapon with pick, producing deafening sound making humans/exorcists frenzy. Activate hound domain 'Rile against heaven'." },
      "LOOSE_TOOTH": { titulo: l === 'es' ? "Diente Suelto de Guillotine" : "Guillotine's Loose Tooth", costo: 4, tags: ["2 KP", "Focus", "Conspicuous"], desc: l === 'es' ? "Las entidades psíquicas sin mente están aterrorizadas. Amenázalas para que huyan. Se rompe si sufre estrés." : "Mindless psychic entities are terrified. Threaten them to make them run. Breaks if it suffers stress." },
      "ICE_FAMILIAR": { titulo: l === 'es' ? "Familiar de Hielo" : "Ice Familiar", costo: 2, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Invoca un familiar de hielo inmune al calor no psíquico. Aumenta la moral. La primera vez que tú o un aliado sufren sin, redúcelo en 1." : "Summon ice familiar immune to non-psychic heat. Boosts morale. First time you/ally suffer sin, reduce by 1." },
      "JADES_MASK": { titulo: l === 'es' ? "Máscara de Jade" : "Jade's Mask", costo: 6, tags: ["1 KP", "Conspicuous"], desc: l === 'es' ? "Entra en estado de desbordamiento de sin. Conviértete en una cáscara sin emociones. Te conviertes en una amenaza para tu propio grupo hasta que te la arrancan." : "Enter state of sin overflow. Become emotionless husk. You become a threat against your own group until ripped off." }
    }
  },
  "PATIENCE_3": {
    nombre: l === 'es' ? "PATIENCE SET 3: VERDUGO" : "PATIENCE SET 3: EXECUTIONER",
    descripcion: l === 'es' ? "Colección del Verdugo." : "Executioner's Collection.",
    estilo: "patience3", color: "#ff3d00", marca: "PATIENCE",
    items: {
      "POCKETS_LEASH": { titulo: l === 'es' ? "Correa de Pockets" : "Pocket's Leash", costo: 4, tags: ["2 KP", "Conspicuous", "Short"], desc: l === 'es' ? "Invoca al TOAD sin Pockets. Apunta a un objeto de hasta tamaño CAT 3. Pockets lo consume a la tesorería y se va." : "Summon TOAD sin Pockets. Target object up to CAT 3 size. Pockets consumes it to treasury and leaves." },
      "OGRE_LEASH": { titulo: l === 'es' ? "Correa del Ogro Azul" : "Blue Ogre's Leash", costo: 4, tags: ["2 KP", "Conspicuous", "Short"], desc: l === 'es' ? "Invoca al Ogro Azul (CAT 2). Atrapa a humanos/binders en patrones de puertas hostiles. Se disipa en miasma al final de la escena." : "Summon Blue Ogre (CAT 2). Traps humans/binders in hostile door patterns. Dissipates in miasma at end of scene." },
      "DULLAHAN_LEASH": { titulo: l === 'es' ? "Correa Conmemorativa de Dullahan" : "Dullahan's Memorial Leash", costo: 6, tags: ["2 KP", "Consumable", "Short"], desc: l === 'es' ? "Invoca una sola pierna de Dullahan (CAT 5). Pisa brutalmente a un solo objetivo usando un ataque de 3D, luego se disipa." : "Summon single leg of Dullahan (CAT 5). Viciously stomps single target using 3D attack, then dissipates." },
      "SWEATY_CLOTHES": { titulo: l === 'es' ? "Ropa de Gimnasio Sudada de Justice" : "Justice's Sweaty Gym Clothes", costo: 1, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Si tienes el vínculo de justicia, consume la camisa para ganar +1D a tu descanso. El precio sube en 1 por cada ficha de lealtad a Rox Adam." : "If you have justice bond, consume shirt to gain +1D to your rest. Price raises by 1 per Rox Adam loyalty token." },
      "HORMONES": { titulo: l === 'es' ? "Hormonas de Charity" : "Charity's Hormones", costo: 3, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Cambia permanentemente el género biológico, recupera el anterior, haz transición de subclase o multicambia de género." : "Permanently change biological gender, recover old one, further transition subclass, or multiclass gender." },
      "ARMBAND": { titulo: l === 'es' ? "Brazalete de Fortitude" : "Fortitude's Armband", costo: 6, tags: ["2 KP"], desc: l === 'es' ? "Al realizar una acción física, recibe 2d3+1 de estrés para aumentar las capacidades mundanas a CAT. Luchar contra lo sobrenatural con lo mundano no es difícil." : "When performing physical action, take 2d3+1 stress to increase mundane capabilities to CAT. Fighting supernatural with mundane is not hard." }
    }
  },
  "AUCTION": {
    nombre: l === 'es' ? "CASA DE SUBASTAS" : "AUCTION HOUSE",
    descripcion: l === 'es' ? "Solo artículos de subasta. Capacidad máxima de gasto de 12 SCRIP. Comienza en 3." : "Auction only items. Maximum spending capacity of 12 SCRIP. Starts at 3.",
    estilo: "auction", color: "#d500f9", marca: "AUCTION",
    items: {
      "LOCKET": { titulo: l === 'es' ? "Relicario Cubierto de Miasma" : "Miasma Covered Locket", costo: 3, tags: ["1 KP", "Focus"], desc: l === 'es' ? "Paraliza el tiempo para todos dentro de un alcance CAT 1. Quienes están dentro del rango pueden actuar en el tiempo detenido, que corre después de que pasa 1 minuto." : "Paralyze time for all within CAT 1 range. Inside range can act in stopped time, which runs after 1 min passes." },
      "MARRIAGE": { titulo: l === 'es' ? "Certificado de Matrimonio y Anillos" : "Marriage certificate & Rings", costo: 3, tags: ["Conspicuous"], desc: l === 'es' ? "Casado legalmente con otro exorcista. Cuando uno recibe sin, el otro puede recibirlo en su lugar." : "Legally married to another exorcist. When one takes sin, the other may take it in their stead." },
      "CLAWS": { titulo: l === 'es' ? "Garras del Rencor Carmesí" : "Claws of the Crimson Grudge", costo: 3, tags: ["2 KP", "Conspicuous"], desc: l === 'es' ? "Arma de servicio CAT 2. Gatea por paredes y techos siempre y cuando estés a cuatro patas empuñando las garras." : "CAT 2 Service weapon. Crawl on walls and ceilings as long as on all fours wielding the claws." },
      "FLASK": { titulo: l === 'es' ? "Frasco de veneno coalescente" : "Flask of coalescent venom", costo: 3, tags: ["1 KP", "Consumable"], desc: l === 'es' ? "Vuelve venenosos los golpes de arma. Muerte a humanos mundanos al final de la escena, un solo corte a psíquicos con un 6 en riesgo." : "Turn weapon strikes venomous. Death to mundane humans at end of scene, single slash to psychics on 6 in risk." },
      "PIERCINGS": { titulo: l === 'es' ? "Piercings de la Maldición de Midan" : "Piercings of Midan curse", costo: 3, tags: ["0 KP", "Conspicuous"], desc: l === 'es' ? "Una vez por escena, convierte temporalmente cualquier cosa que toques, o a ti mismo, en una estatua de oro sólido." : "Once a scene, turn anything touched, or themselves, into solid gold statue temporarily." },
      "CROWN": { titulo: l === 'es' ? "Gloriosa Corona de Oro" : "Glorious Crown of gold", costo: 3, tags: ["1 KP", "Conspicuous", "Short"], desc: l === 'es' ? "Los humanos mundanos asumen que eres VIP. Puede afectar a los ciudadanos del Reino de un LORD. Al final de la escena, recibe 1d3+2 de sin." : "Mundane humans assume you are VIP. May affect citizens of a LORD's Kingdom. At end of scene, take 1d3+2 sin." }
    }
  }
};