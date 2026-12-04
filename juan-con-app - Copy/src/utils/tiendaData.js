// src/utils/tiendaData.js
import { obtenerIdiomaActual } from './i18n.js';
import { compilarDatos } from './modLoader.js';

const l = obtenerIdiomaActual();

let internalTiendaItems = {
  "COMFORT": {
    nombre: l === 'es' ? "CONFORT / CARRERA" : "COMFORT / CAREER",
    descripcion: l === 'es' ? "Asignaciones personales conforme a la doctrina CASTLE c9880." : "Personal allowances pursuant to CASTLE doctrine c9880.",
    estilo: "comfort", color: "#ffeb3b", marca: "CASTLE",
    items: {
      "LIVING_QUARTERS": { 
        titulo: l === 'es' ? "Expansión de Vivienda" : "Living Quarters Expansion", 
        costo: 8, tags: [], 
        desc: l === 'es' ? "Cocineta, elección de dos muebles. Ventana. Tira un solo dado de descanso durante una misión, una vez, cuando pase una escena. Obtienes sus beneficios como si hubieras descansado." : "Kitchenette, choice of two pieces of furniture. Window. Roll a single resting die during a mission, once, when a scene passes. You gain its benefits as if you rested." 
      },
      "PRIVATE_ROOM": { 
        titulo: l === 'es' ? "Habitación Privada" : "Private Room", 
        costo: 8, tags: [], 
        desc: l === 'es' ? "Habitación disponible solo para exorcistas CAT 3+. +1 estrés máximo." : "Room available only for CAT 3+ exorcists. +1 max stress." 
      },
      "VISITATION_RIGHTS": { 
        titulo: l === 'es' ? "Derechos de Visita" : "Visitation rights", 
        costo: 15, tags: [], 
        desc: l === 'es' ? "Derechos de licencia ampliados para visitar posibles familiares o parientes, bajo observación. +1 lesión máxima." : "Expanded leave rights to visit potential family or relations, under observation. +1 max injury" 
      },
      "RELAXED_GROOMING": { 
        titulo: l === 'es' ? "Pautas de Aseo Relajadas" : "Relaxed Grooming Guidelines", 
        costo: 6, tags: [], 
        desc: l === 'es' ? "Permisos para diferentes peinados que exceden las restricciones de CASTLE y hace pequeñas concesiones para joyas o maquillaje. Solo exorcistas CAT 3+. +2 límite de desbordamiento de sin." : "Allowances for different hairstyles that exceed CASTLE restrictions and makes small allowances for jewelry or makeup. CAT 3+ exorcists only. +2 sin overflow cap" 
      },
      "IMPROVED_MEAL": { 
        titulo: l === 'es' ? "Plan de comidas mejorado" : "Improved meal plan", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Moverse al plan de comidas 'B'. +1 KP máximo." : "Move to the 'B' meal plan. +1 max KP" 
      },
      "SANCTIONED_INDULGENCES": { 
        titulo: l === 'es' ? "Indulgencias sancionadas" : "Sanctioned indulgences", 
        costo: 2, tags: ["Consumable", "1KP"], 
        desc: l === 'es' ? "Pequeñas indulgencias personales, sancionadas por CASTLE. Cigarrillos, café, dulces, chicles, dinero para gastar. Úsalo para tirar un dado de descanso extra al descansar." : "Small personal indulgences, sanctioned by CASTLE. Cigarettes, coffee, candy, chewing gum, spending money. Use to roll an extra resting die when resting." 
      },
      "LEAVE_ABSENCE": { 
        titulo: l === 'es' ? "Permiso de Ausencia" : "Leave of Absence", 
        costo: 12, tags: [], 
        desc: l === 'es' ? "Se te permite una semana libre al año con algunos viáticos de viaje. Ganas +1 estrés máximo, +1 KP, y +1 límite de desbordamiento de sin." : "You are allowed one week off a year with some travel allowances. You gain +1 max stress, +1 KP, and +1 sin overflow cap." 
      },
      "PIECES_SILVER": { 
        titulo: l === 'es' ? "Piezas de Plata" : "Pieces of Silver", 
        costo: 44, tags: [], 
        desc: l === 'es' ? "Se te permite retirarte del exorcismo. El trabajo continúa. Puedes trabajar en CAIN en una de sus muchas ramas en capacidad administrativa por el resto de tu vida, con potencial oportunidad de ascenso." : "You are permitted to retire from exorcism. The work continues. You may work at CAIN in one of its many branches in an administrative capacity for the rest of your life, with potential opportunity for advancement." 
      }
    }
  },
  "AESTHETICS": {
    nombre: l === 'es' ? "ESTÉTICA" : "AESTHETICS",
    descripcion: l === 'es' ? "La estética no tiene beneficio mecánico. Todos son 0 KP. El código de vestimenta de CAIN está estrictamente regulado (ver doctrina CASTLE c9800)" : "Aesthetics have no mechanical benefit. All are 0 KP. CAIN dress code is tightly regulated (see CASTLE doctrine c9800)",
    estilo: "aesthetics", color: "#e0e0e0", marca: "CASTLE",
    items: {
      "SERVICE_UNIFORM": { 
        titulo: l === 'es' ? "Uniforme de Servicio" : "Service Uniform", 
        costo: 0, tags: [], 
        desc: l === 'es' ? "Uniforme de servicio estándar gratuito, incluyendo faja, zapatos, y hebilla para capa opcional. No hecho a la medida. Los zapatos son reciclados." : "Free standard issue service uniform, including sash, shoes, and buckle for optional cape. Not tailored to fit. Shoes are recycled." 
      },
      "CEREMONIAL_UNIFORM": { 
        titulo: l === 'es' ? "Uniforme Ceremonial" : "Ceremonial Uniform", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Emisión de sotana o hábito. Hecho a la medida. Hecho de material muy fino, cómodo. Incluye cobertores opcionales de cabeza o rostro por modestia." : "Issue Cassock or habit. Tailored to fit. Made of very fine material, comfortable. Includes optional head or face coverings for modesty." 
      },
      "COMFORTABLE_SHOES": { 
        titulo: l === 'es' ? "Zapatos cómodos" : "Comfortable shoes", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Zapatos de tamaño a la medida. Producción basada en disponibilidad." : "Shoes sized to fit. Production based on availability." 
      },
      "SUIT": { 
        titulo: l === 'es' ? "Traje" : "Suit", 
        costo: 3, tags: [], 
        desc: l === 'es' ? "Traje a la medida de alta calidad. Solo disponible para exorcistas CAT 2+." : "High quality tailored suit. Only available to CAT 2+ exorcists." 
      },
      "CASUAL_WEAR": { 
        titulo: l === 'es' ? "Ropa Casual" : "Casual Wear", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Ropa casual autorizada que puede evadir las restricciones de vestimenta de CAIN cuando se está fuera de servicio. Estrictamente no para usar en misiones. Solo disponible para exorcistas CAT 3+." : "Sanctioned casual wear that can bypass CAIN dress restrictions when off-duty. Strictly not for mission wear. Only available to CAT 3+ exorcists." 
      },
      "FORMALWEAR": { 
        titulo: l === 'es' ? "Ropa Formal" : "Formalwear", 
        costo: 6, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Ropa formal autorizada para eventos de la organización. Finamente hecha a la medida. No aprobada para uso en campo. Incluye permisos para joyas. Solo disponible para exorcistas CAT 2+." : "Sanctioned formalwear for organization events. Finely tailored. Not approved for field use. Includes allowances for jewelry. Only available for CAT 2+ exorcists." 
      },
      "WELL_OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo 'Well'" : "“Well” overcoat", 
        costo: 4, tags: [], 
        desc: l === 'es' ? "Abrigo que cabe sobre todos los uniformes. Resistente al clima, a la medida y de calidad extremadamente alta. Algunas opciones de personalización. Disponible solo para exorcistas CAT 4+." : "Overcoat that fits over all uniforms. Weather resistant, tailored and extremely high quality. Some customization options. Available only to CAT 4+ exorcists." 
      },
      "DRESS_UNIFORM": { 
        titulo: l === 'es' ? "Uniforme de gala" : "Dress uniform", 
        costo: 3, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Uniforme formal que incluye media capa, originalmente para uso en eventos ceremoniales. Disponible solo para exorcistas CAT 3+." : "Formal uniform including half cape, originally for ceremonial event wear. Available only to CAT 3+ exorcists." 
      },
      "COMFORT_ANIMAL": { 
        titulo: l === 'es' ? "Animal de Confort Asignado" : "Designated Comfort Animal", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Artículo de confort solo para uso en la base." : "Comfort item for base use only." 
      },
      "BOOK_TOTE": { 
        titulo: l === 'es' ? "Bolsa para Libros" : "Book Tote", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Lona reforzada. Estudiantes registrados pueden pedirla prestada gratis." : "Reinforced canvas. Registered students may borrow for free." 
      },
      "CONTROL_COLLAR": { 
        titulo: l === 'es' ? "Collar de Control" : "Control Collar", 
        costo: 3, tags: ["Conspicuous"], 
        desc: l === 'es' ? "Suprime los poderes cuando se usa, limitando al máximo CAT 1. Toma un descanso quitarlo de forma segura." : "Suppresses powers when worn, limiting to max CAT 1. Takes a rest to remove safely." 
      },
      "ARMAGEN_HEADPHONES": { 
        titulo: l === 'es' ? "Auriculares 'Armagen'" : "‘Armagen” Headphones", 
        costo: 2, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Auriculares de excelente calidad, usualmente para el uso del personal durante pruebas de laboratorio. Reproductor de música provisto por separado." : "Excellent quality headphones, usually for staff use during lab testing. Music player provided separately." 
      },
      "KIREN_FOOTWEAR": { 
        titulo: l === 'es' ? "Calzado Personalizado Kiren" : "Kiren Custom Footwear", 
        costo: 5, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Mejora y calzado ajustado del atelier de la base 'Heated Wave', tiempo de envío de alrededor de 2-3 semanas." : "Improvemed and fitted footwear from the ‘Heated Wave’ base atelier, shipping time around 2-3 wks." 
      },
      "BANNERET_LONGCOAT": { 
        titulo: l === 'es' ? "Abrigo Largo 'Banneret'" : "“Banneret” Longcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Hecho a la medida. Uniforme típico para quienes tienen permitido auditar reuniones de la Junta o empleados como seguridad para instalaciones de la Autoridad de mayor autorización." : "Tailoted to fit. Typical uniform for those allowed to audit Board meetings or employed as security for higher clearance Authority facilities." 
      },
      "SUMMER_LONGCOAT": { 
        titulo: l === 'es' ? "Abrigo Largo de Verano" : "Summer Longcoat", 
        costo: 2, tags: ["CAT 3+"], 
        desc: l === 'es' ? "Material más ligero y transpirable. Diseñado pensando en la facilidad de movimiento." : "Lighter, breathable material. Designed with ease of movement in mind." 
      },
      "VARSITY_JACKET": { 
        titulo: l === 'es' ? "Chaqueta Universitaria" : "Varsity Jacket", 
        costo: 3, tags: ["CAT 3+"], 
        desc: l === 'es' ? "Selección de logo aprobada para actividades deportivas y recreativas del campus." : "Logo selection approved for campus sports and recreation activities." 
      },
      "DOWNPOUR_OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo 'Aguacero'" : "“Downpour” Overcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Versión más pesada para clima frío del clásico 'Well' (el modelo tiene parche de ops anti-psíquicas adherido, no incluido)." : "Heavier, cold weather version of the classic ‘Well’ (model has attached ‘anti-psychic ops patch, not included)." 
      },
      "OPERATIONS_COAT": { 
        titulo: l === 'es' ? "Abrigo de Operaciones" : "Operations Coat", 
        costo: 1, tags: ["CAT 2+"], 
        desc: l === 'es' ? "Abrigo simple y producido en masa, usualmente distribuido para misiones activas de combate anti-sin." : "Simple, mass produced coat usually disbursed for active anti-sin combat missions." 
      },
      "BLACKWELL_OVERCOAT": { 
        titulo: l === 'es' ? "Abrigo de Cuero 'Blackwell'" : "“Blackwell” Leather Overcoat", 
        costo: 4, tags: ["CAT 4+"], 
        desc: l === 'es' ? "Modificado por el propietario, variante del 'well' básico. Usado por el comité de disciplina avanzada." : "Modified by owner, variant of the basic ‘well’. Worn by the advanced discipline committee." 
      }
    }
  },
  "POSSESSIONS": {
    nombre: l === 'es' ? "POSESIONES" : "POSSESSIONS",
    descripcion: l === 'es' ? "Asignaciones sancionadas o no sancionadas para posesiones personales, a menudo ensambladas haciendo trabajos esporádicos fuera de servicio. Puedes gastar 1 KP para sacar cualquier cosa en una lista de kit una vez que tengas acceso a él." : "Sanctioned or unsanctioned allowances for personal possessions, often assembled doing odd jobs in off-duty work. Some items are collated in a kit. You can spend 1 KP to pull out anything on a kit list once you have access to it.",
    estilo: "possessions", color: "#4fc3f7", marca: "CAIN",
    items: {
      "CELL_PHONE": { 
        titulo: l === 'es' ? "TELÉFONO CELULAR" : "CELL PHONE", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Teléfono celular personal. Paga 3 en su lugar para tener uno con más opciones y navegación por internet disponible." : "Personal cell phone. Pay 3 instead to have one with more options and internet browsing available." 
      },
      "CASH_CARD": { 
        titulo: l === 'es' ? "TARJETA DE EFECTIVO" : "CASH CARD", 
        costo: 1, tags: [], 
        desc: l === 'es' ? "Tarjeta que funciona con la mayoría de las monedas con fondos precargados para compras del mundo mundano. Nunca suficiente para comprar nada importante." : "Card that works with most currencies with pre-loaded allowance for mundane world purchases. Never enough to buy anything major." 
      }
    }
  },
  "CONSUMABLES": {
    nombre: l === 'es' ? "CONSUMIBLES" : "CONSUMABLES",
    descripcion: l === 'es' ? "Objetos y suplementos médicos de un solo uso aprobados para el trabajo de campo." : "Single-use items and medical supplements approved for field work.",
    estilo: "occult", color: "#00e676", marca: "TEMERITY",
    items: {
      "QLIPPOTH": { 
        titulo: "Qlippoth", 
        costo: 3, 
        tags: ["2 KP", "Consumable"], 
        desc: l === 'es' ? "Fruto maldito del árbol de Ymir. Aplástalo para recuperar 1d3 de explosión de psique." : "Cursed fruit of the Ymir tree. Crush to regain 1d3 psyche burst." 
      },
      "GREEN_HERB": { 
        titulo: l === 'es' ? "Hierba Verde" : "Green Herb", 
        costo: 2, 
        tags: ["1 KP", "Consumable", "Focus"], 
        desc: l === 'es' ? "Consume para curar 1d3 de estrés." : "Consume to heal 1d3 stress." 
      },
      "RED_HERB": { 
        titulo: l === 'es' ? "Hierba Roja" : "Red Herb", 
        costo: 4, 
        tags: ["2 KP", "Consumable", "Focus"], 
        desc: l === 'es' ? "Consume para curar 1d3+3 de estrés." : "Consume to heal 1d3+3 stress." 
      },
      "ADRENAL_PILL": { 
        titulo: l === 'es' ? "Píldora Adrenal" : "Adrenal Pill", 
        costo: 3, 
        tags: ["1 KP", "Consumable"], 
        desc: l === 'es' ? "Consume para curar 2d3 de estrés, luego reduce el estrés máximo en 1 por el resto de la misión. Puede usarse bajo presión." : "Consume to heal 2d3 stress, then reduce max stress by 1 for the rest of the mission. Can be used while under duress." 
      },
      "SEED_YMIR": { 
        titulo: l === 'es' ? "Semilla del Árbol de Ymir" : "Seed of the Ymir Tree", 
        costo: 4, 
        tags: ["2 KP", "Consumable"], 
        desc: l === 'es' ? "Durante un descanso, puedes gastar dos dados de descanso para curar una lesión, eliminándola." : "During a rest, you can spend two resting dice to heal an injury, removing it." 
      },
      "BLACK_BLOOD_MEDICINE": { 
        titulo: l === 'es' ? "Medicina de Sangre Negra" : "Black Blood Medicine", 
        costo: 6, 
        tags: ["2 KP", "Consumable"], 
        desc: l === 'es' ? "Consume en un exorcista muerto que murió en la misma escena y tiene un cuerpo (relativamente) intacto para revivirlo. Vuelven con 2 lesiones y marcan permanentemente 1 caja de sin. Todas las acciones son difíciles para ellos hasta un descanso." : "Consume on a dead exorcist that died in the same scene and has a (relatively) intact body to revive them. They come back with 2 injuries and permanently mark 1 sin box. All actions are hard for them until a rest." 
      },
      "WHITE_BODY": { 
        titulo: l === 'es' ? "Cuerpo Blanco" : "White Body", 
        costo: 2, 
        tags: ["1 KP", "Consumable"], 
        desc: l === 'es' ? "Semilla de pecado condensada de un gran sin. Se puede romper para eliminar una aflicción." : "Condensed sinseed of a large sin. May break to clear an affliction." 
      },
      "BLACK_BODY": { 
        titulo: l === 'es' ? "Cuerpo Negro" : "Black Body", 
        costo: 3, 
        tags: ["1 KP", "Consumable"], 
        desc: l === 'es' ? "Semilla de pecado condensada de un gran sin. Se puede romper para reducir el sin en 3d3, pero reduce permanentemente el límite de desbordamiento de sin en 1." : "Condensed sinseed of a large sin. Can be broken to lower sin by 3d3, but permanently lowers sin overflow cap by 1." 
      },
      "CURSED_SALT": { 
        titulo: l === 'es' ? "Sal Maldita" : "Cursed Salt", 
        costo: 2, 
        tags: ["1 KP", "Consumable"], 
        desc: l === 'es' ? "Cuando se esparce sobre un área del tamaño de una habitación, evita que los humanos entren hasta que aumente la presión." : "When spread over a room sized area, prevents humans from entering until pressure increases." 
      },
      "AMBROSIA": { 
        titulo: "Ambrosia", 
        costo: 5, 
        tags: ["1 KP", "Consumable"], 
        desc: l === 'es' ? "Consume para ganar 1 explosión de psique máxima y actual. El efecto no se acumula y dura hasta que termina la misión." : "Consume to gain 1 max and current psyche burst. Effect does not stack and lasts until the mission is over." 
      }
    }
  }
};

const modsActivos = JSON.parse(localStorage.getItem('juancon_expansiones') || '[]');

if (modsActivos.length > 0) {
  const dbCompilada = compilarDatos({ tiendaItems: internalTiendaItems }, modsActivos);
  internalTiendaItems = dbCompilada.tiendaItems;
}

export const tiendaItems = internalTiendaItems;