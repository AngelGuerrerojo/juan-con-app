// src/utils/weaponData.js
import { obtenerIdiomaActual } from './i18n.js';

const l = obtenerIdiomaActual();

export const boundWeaponsData = [
  // --- PÁGINA 1 ---
  {
    id: "GRP_GENTLE", color: "#d3d3d3", // Gris claro
    items: [
      { id: "GENTLE_SILENCE", nombre: l === 'es' ? "Silencio Gentil" : "Gentle Silence", costo: 1, efecto: l === 'es' ? "Las tiradas para evitar detección mientras esta arma está desenvainada nunca son imposibles." : "Rolls to avoid detection while this weapon is unsheathed are never impossible." },
      { id: "MOON_WINTER", nombre: l === 'es' ? "Luna en el Invierno" : "Moon in the Winter", costo: 1, req: l === 'es' ? "Silencio Gentil" : "Gentle Silence", efecto: l === 'es' ? "Las tiradas para evitar detección ganan +1D cuando esta arma está desenvainada (Máx +4D)." : "Rolls to avoid detection gain +1D when this weapon is unsheathed (Max +4D)." }
    ]
  },
  {
    id: "GRP_HEAVY", color: "#b30000", // Rojo oscuro
    items: [
      { id: "HEAVY_SOUL", nombre: l === 'es' ? "Alma Pesada" : "Heavy Soul", costo: 2, efecto: l === 'es' ? "Esta arma es difícil de usar por defecto si su CAT es igual o superior al tuyo. Gana +1D en ataques realizados con ella para aporrear, golpear o crear un impacto pesado." : "This weapon is hard to use by default if its CAT is equal to or higher than yours. It gains +1D on attacks made with it to bludgeon, concuss, or create heavy impact." }
    ]
  },
  {
    id: "GRP_GRAVE", color: "#9370db", // Morado claro
    items: [
      { id: "GRAVE_BEARER", nombre: l === 'es' ? "Portador de Tumbas" : "Grave Bearer", costo: 1, efecto: l === 'es' ? "Esta arma gana +1D para atacar enemigos con 2 o menos segmentos restantes en su talismán." : "This weapon gains +1D to attack enemies with 2 or less segments remaining on their talisman." },
      { id: "LAST_RITES", nombre: l === 'es' ? "Últimos Ritos" : "Last Rites", costo: 1, req: l === 'es' ? "Portador de Tumbas" : "Grave Bearer", efecto: l === 'es' ? "Cuando esta arma llena los últimos cortes en un talismán de ejecución, alivias 2 de estrés." : "When this weapon fills out the last slashes on an execution talisman, you relieve 2 stress." },
      { id: "EXECUTION", nombre: l === 'es' ? "Ejecución" : "Execution", costo: 0, req: l === 'es' ? "Últimos Ritos" : "Last Rites", efecto: l === 'es' ? "Puedes reducir permanentemente tu límite de sin en 1 para añadir +2D a un ataque con esta arma y hacer que ese ataque sea sobrenatural." : "You may permanently reduce your sin cap by 1 to add +2D to an attack with this weapon and make that attack supernatural." }
    ]
  },
  {
    id: "GRP_VOID", color: "#1e90ff", // Azul
    items: [
      { id: "DEADWEIGHT", nombre: l === 'es' ? "Peso Muerto" : "Deadweight", costo: 0, efecto: l === 'es' ? "Gana el objeto de agenda: Morir." : "Gain the agenda item: Die." },
      { id: "NIHILITY", nombre: l === 'es' ? "Nihilidad" : "Nihility", costo: 1, req: l === 'es' ? "Peso Muerto" : "Deadweight", efecto: l === 'es' ? "Al inicio de cada sesión, gana 1 pathos." : "At the start of each session, gain 1 pathos." },
      { id: "CALL_VOID", nombre: l === 'es' ? "Llamada del Vacío" : "Call of the Void", costo: 1, req: l === 'es' ? "Nihilidad" : "Nihility", efecto: l === 'es' ? "Puedes recibir 1d3 de estrés y quemar 1 pathos para añadir +1D a las tiradas de ataque realizadas con esta arma." : "You may take 1d3 stress and burn 1 pathos to add +1D to attack rolls made with this weapon." }
    ]
  },
  {
    id: "GRP_ENVY", color: "#daa520", // Dorado
    items: [
      { id: "ENVY", nombre: l === 'es' ? "Envidia" : "Envy", costo: 0, efecto: l === 'es' ? "Gana el objeto de Agenda: Robar." : "Gain the Agenda item: Steal." },
      { id: "TWO_HEADED", nombre: l === 'es' ? "Serpiente de Dos Cabezas" : "Two-Headed Serpent", costo: 1, req: l === 'es' ? "Envidia" : "Envy", efecto: l === 'es' ? "Una vez por misión cuando atacas con esta arma, lanza la reserva de dados dos veces, seleccionando la que tenga el mayor número de éxitos." : "Once per mission when you attack with this weapon, roll the die pool twice, selecting the one with the highest number of successes." }
    ]
  },
  {
    id: "GRP_NULL", color: "#a9a9a9", // Gris
    items: [
      { id: "NULL_RITUAL", nombre: l === 'es' ? "Ritual de Nulificación" : "Nullification Ritual", costo: 2, efecto: l === 'es' ? "Matar a un ser mundano con esta arma evita que su cuerpo sea controlado o alterado psíquicamente después de la muerte." : "Killing a mundane being with this weapon prevents their body from being controlled or tampered with psychically after death." }
    ]
  },

  // --- PÁGINA 2 ---
  {
    id: "GRP_HUNGERING", color: "#ff4500", // Rojo/Naranja
    items: [
      { id: "HUNGERING", nombre: l === 'es' ? "Hambrienta" : "Hungering", costo: 2, efecto: l === 'es' ? "Esta arma gana +1D para cualquier acción dañina o violenta realizada con ella, ignorando el límite de dados de bonificación. Al final de la escena si no ha matado a un ser vivo, recibe 1d3+2 de estrés." : "This weapon gains +1D for any harmful or violent actions made with it, ignoring the bonus die cap. At the end of the scene if it hasn't killed a living being, take 1d3+2 stress." }
    ]
  },
  {
    id: "GRP_GLITTER", color: "#ff00ff", // Magenta
    items: [
      { id: "GLITTER", nombre: l === 'es' ? "Brillo" : "Glitter", costo: 0, efecto: l === 'es' ? "Gana la restricción: No puedes realizar acciones violentas con esta arma con sutileza." : "Gain stricture: You cannot take violent actions with this weapon with subtlety." },
      { id: "MANIA", nombre: l === 'es' ? "Manía" : "Mania", costo: 1, req: l === 'es' ? "Brillo" : "Glitter", efecto: l === 'es' ? "Gana el objeto de agenda: Haz algo arriesgado, sin importar las consecuencias." : "Gain agenda item: Do something risky, regardless of the consequences." },
      { id: "DELUXE_DEVIANT", nombre: l === 'es' ? "Monarca de la Muerte Desviado Deluxe" : "Deluxe Deviant Death Monarch", costo: 1, req: l === 'es' ? "Manía" : "Mania", efecto: l === 'es' ? "Por cada lesión que tengas, puedes recibir 1 de estrés para añadir +1D a los ataques realizados con esta arma." : "For every injury you have, you may take 1 stress to add +1D to attacks made with this weapon." }
    ]
  },
  {
    id: "GRP_GOLD_PLATED", color: "#ffd700", // Amarillo Oro
    items: [
      { id: "GOLD_PLATED", nombre: l === 'es' ? "Bañada en Oro" : "Gold-Plated", costo: 1, efecto: l === 'es' ? "Esta arma gana +1D para acciones violentas o dañinas. Cada vez que tires para atacar con esta arma debes pagar 3 scrip. Si no puedes pagar la cantidad completa, recibe 2d3+1 de estrés." : "This weapon gains +1D to violent or harmful actions. Whenever you roll to attack with this weapon you must pay 3 scrip. If you cannot pay the full amount, take 2d3+1 stress." }
    ]
  },
  {
    id: "GRP_MENACING", color: "#00ced1", // Cyan
    items: [
      { id: "MENACING", nombre: l === 'es' ? "Amenazante" : "Menacing", costo: 1, efecto: l === 'es' ? "Tu puntuación de autoridad aumenta a +1D cuando esta arma está desenvainada (Máx +4D)." : "Your authority score increases to +1D when this weapon is unsheathed (Max +4D)." },
      { id: "JUSTICAR", nombre: l === 'es' ? "Justiciero" : "Justicar", costo: 2, req: l === 'es' ? "Amenazante" : "Menacing", efecto: l === 'es' ? "Gana +1D en ataques realizados con esta arma durante la escena de ejecución. Si alguna vez perdonas a un huésped, recibe 6d6 de sin." : "Gain +1D on attacks made with this weapon during the execution scene. If you ever spare a host, take 6d6 sin." }
    ]
  },
  {
    id: "GRP_HEAVEN", color: "#ffff00", // Amarillo brillante
    items: [
      { id: "HEAVENS_TOUCH", nombre: l === 'es' ? "Toque del Cielo" : "Heaven's Touch", costo: 2, efecto: l === 'es' ? "Esta arma gana +1D para atacar a binders o aquellos que han desafiado el ethos de CAIN. Esta arma brilla cuando un binder está cerca." : "This weapon gains +1D to attack binders or those who have defied the ethos of CAIN. This weapon glows when a binder is nearby." }
    ]
  },
  {
    id: "GRP_SENSITIVE", color: "#c0c0c0", // Gris claro
    items: [
      { id: "SENSITIVE", nombre: l === 'es' ? "Sensible" : "Sensitive", costo: 1, efecto: l === 'es' ? "Gana el objeto de agenda: Permanecer intacto." : "Gain agenda item: Remain untouched." },
      { id: "SPIKED_STEEL", nombre: l === 'es' ? "Acero con Púas" : "Spiked-Steel", costo: 2, req: l === 'es' ? "Sensible" : "Sensitive", efecto: l === 'es' ? "Una vez por escena cuando recibes estrés de un enemigo adyacente, inflige 1 corte al atacante." : "Once per scene when you take stress from an adjacent foe, deal 1 slash to the attacker." },
      { id: "IRON_MAIDEN", nombre: l === 'es' ? "Dama de Hierro" : "Iron Maiden", costo: 2, req: l === 'es' ? "Acero con Púas" : "Spiked-Steel", efecto: l === 'es' ? "Mientras esta arma esté desenvainada, recibe -1 de estrés de todas las fuentes." : "While this weapon is drawn, take -1 stress from all sources." }
    ]
  },
  {
    id: "GRP_DEATH_DEFIER", color: "#808080", // Gris oscuro
    items: [
      { id: "DEATH_DEFIER", nombre: l === 'es' ? "Desafiador de la Muerte" : "Death Defier", costo: 2, efecto: l === 'es' ? "Mientras esta arma esté desenvainada recibes -1 de estrés cuando no es letal." : "While this weapon is drawn you take -1 stress when it is non-lethal." }
    ]
  },
  {
    id: "GRP_HATE", color: "#a9a9a9", // Gris
    items: [
      { id: "HATE", nombre: l === 'es' ? "Odio" : "Hate", costo: 0, efecto: l === 'es' ? "Gana el objeto de agenda: Matar innecesariamente." : "Gain agenda item: Kill needlessly." },
      { id: "VITRIOL", nombre: l === 'es' ? "Vitriolo" : "Vitriol", costo: 1, req: l === 'es' ? "Odio" : "Hate", efecto: l === 'es' ? "Los ataques realizados con esta arma se pueden hacer a rango CAT+1 y se vuelven difíciles cuando se usan de esta manera." : "Attacks made with this weapon can be made at CAT+1 range and become hard when used this way." },
      { id: "ROT_UNFURLING", nombre: l === 'es' ? "Podredumbre Desplegándose" : "Rot Unfurling", costo: 1, req: l === 'es' ? "Vitriolo" : "Vitriol", efecto: l === 'es' ? "Una vez por misión puedes recibir 1d3+1 de sin para hacer que cualquier ataque con esta arma sea sobrenatural." : "Once per mission you can take 1d3+1 sin to make any attack with this weapon supernatural." }
    ]
  },
  {
    id: "GRP_SERRATED", color: "#ff8c00", // Naranja
    items: [
      { id: "SERRATED", nombre: l === 'es' ? "Serrada" : "Serrated", costo: 1, efecto: l === 'es' ? "Esta arma es más efectiva contra la carne, y los ataques con ella contra seres mundanos con piel expuesta nunca pueden ser difíciles o imposibles." : "This weapon is more effective against flesh, and attacks with it against mundane beings with exposed skin can never be hard or impossible." },
      { id: "GLUTTONS_BLOODLETTER", nombre: l === 'es' ? "Sangradora del Glotón" : "Glutton's Bloodletter", costo: 1, req: l === 'es' ? "Serrada" : "Serrated", efecto: l === 'es' ? "Cualquier enemigo que ataques con esta arma recibe 1 corte en su talismán si la escena de conflicto termina sin que sea asesinado." : "Any foe you attack with this weapon takes 1 slash on its talisman if the conflict scene ends without it being slain." }
    ]
  },
  {
    id: "GRP_EXPLOSIVE", color: "#ff0000", // Rojo
    items: [
      { id: "EXPLOSIVE", nombre: l === 'es' ? "Explosiva" : "Explosive", costo: 2, efecto: l === 'es' ? "Puedes recibir 1d3 de estrés al atacar con esta arma para activar una explosión. Gana u otorga +1D a la siguiente acción que aproveche esto." : "You may take 1d3 stress when attacking with this weapon to trigger an explosive blast. Gain or grant +1D to the next action that takes advantage of this happening." }
    ]
  },
  {
    id: "GRP_AMORPHOUS", color: "#800080", // Púrpura
    items: [
      { id: "AMORPHOUS", nombre: l === 'es' ? "Amorfa" : "Amorphous", costo: 0, efecto: l === 'es' ? "Esta arma puede cambiar entre ser un arma cuerpo a cuerpo (melee) y un arma a distancia (close) a voluntad." : "This weapon may switch between being a melee weapon (melee) and a ranged weapon (close) at will." },
      { id: "EVOLUTION", nombre: l === 'es' ? "Evolución" : "Evolution", costo: 1, efecto: l === 'es' ? "Una vez por escena puedes ganar 1 de sin cuando transformas esta arma para ganar +1D en tu próxima acción para infligir daño o violencia con ella." : "Once per scene you may gain 1 sin when you transform this weapon to gain +1D to your next action to inflict harm or violence with it." }
    ]
  }
];