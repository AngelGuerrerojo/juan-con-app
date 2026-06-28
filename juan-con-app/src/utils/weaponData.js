// src/utils/weaponData.js

export const boundWeaponsData = [
  // --- PÁGINA 1 ---
  {
    id: "GRP_GENTLE", color: "#d3d3d3", // Gris claro
    items: [
      { id: "GENTLE_SILENCE", nombre: "Gentle Silence", costo: 1, efecto: "Rolls to avoid detection while this weapon is unsheathed are never impossible." },
      { id: "MOON_WINTER", nombre: "Moon in the Winter", costo: 1, req: "Gentle Silence", efecto: "Rolls to avoid detection gain +1D when this weapon is unsheathed (Max +4D)." }
    ]
  },
  {
    id: "GRP_HEAVY", color: "#b30000", // Rojo oscuro
    items: [
      { id: "HEAVY_SOUL", nombre: "Heavy Soul", costo: 2, efecto: "This weapon is hard to use by default if its CAT is equal to or higher than yours. It gains +1D on attacks made with it to bludgeon, concuss, or create heavy impact." }
    ]
  },
  {
    id: "GRP_GRAVE", color: "#9370db", // Morado claro
    items: [
      { id: "GRAVE_BEARER", nombre: "Grave Bearer", costo: 1, efecto: "This weapon gains +1D to attack enemies with 2 or less segments remaining on their talisman." },
      { id: "LAST_RITES", nombre: "Last Rites", costo: 1, req: "Grave Bearer", efecto: "When this weapon fills out the last slashes on an execution talisman, you relieve 2 stress." },
      { id: "EXECUTION", nombre: "Execution", costo: 0, req: "Last Rites", efecto: "You may permanently reduce your sin cap by 1 to add +2D to an attack with this weapon and make that attack supernatural." }
    ]
  },
  {
    id: "GRP_VOID", color: "#1e90ff", // Azul
    items: [
      { id: "DEADWEIGHT", nombre: "Deadweight", costo: 0, efecto: "Gain the agenda item: Die." },
      { id: "NIHILITY", nombre: "Nihility", costo: 1, req: "Deadweight", efecto: "At the start of each session, gain 1 pathos." },
      { id: "CALL_VOID", nombre: "Call of the Void", costo: 1, req: "Nihility", efecto: "You may take 1d3 stress and burn 1 pathos to add +1D to attack rolls made with this weapon." }
    ]
  },
  {
    id: "GRP_ENVY", color: "#daa520", // Dorado
    items: [
      { id: "ENVY", nombre: "Envy", costo: 0, efecto: "Gain the Agenda item: Steal." },
      { id: "TWO_HEADED", nombre: "Two-Headed Serpent", costo: 1, req: "Envy", efecto: "Once per mission when you attack with this weapon, roll the die pool twice, selecting the one with the highest number of successes." }
    ]
  },
  {
    id: "GRP_NULL", color: "#a9a9a9", // Gris
    items: [
      { id: "NULL_RITUAL", nombre: "Nullification Ritual", costo: 2, efecto: "Killing a mundane being with this weapon prevents their body from being controlled or tampered with psychically after death." }
    ]
  },

  // --- PÁGINA 2 ---
  {
    id: "GRP_HUNGERING", color: "#ff4500", // Rojo/Naranja
    items: [
      { id: "HUNGERING", nombre: "Hungering", costo: 2, efecto: "This weapon gains +1D for any harmful or violent actions made with it, ignoring the bonus die cap. At the end of the scene if it hasn't killed a living being, take 1d3+2 stress." }
    ]
  },
  {
    id: "GRP_GLITTER", color: "#ff00ff", // Magenta
    items: [
      { id: "GLITTER", nombre: "Glitter", costo: 0, efecto: "Gain stricture: You cannot take violent actions with this weapon with subtlety." },
      { id: "MANIA", nombre: "Mania", costo: 1, req: "Glitter", efecto: "Gain agenda item: Do something risky, regardless of the consequences." },
      { id: "DELUXE_DEVIANT", nombre: "Deluxe Deviant Death Monarch", costo: 1, req: "Mania", efecto: "For every injury you have, you may take 1 stress to add +1D to attacks made with this weapon." }
    ]
  },
  {
    id: "GRP_GOLD_PLATED", color: "#ffd700", // Amarillo Oro
    items: [
      { id: "GOLD_PLATED", nombre: "Gold-Plated", costo: 1, efecto: "This weapon gains +1D to violent or harmful actions. Whenever you roll to attack with this weapon you must pay 3 scrip. If you cannot pay the full amount, take 2d3+1 stress." }
    ]
  },
  {
    id: "GRP_MENACING", color: "#00ced1", // Cyan
    items: [
      { id: "MENACING", nombre: "Menacing", costo: 1, efecto: "Your authority score increases to +1D when this weapon is unsheathed (Max +4D)." },
      { id: "JUSTICAR", nombre: "Justicar", costo: 2, req: "Menacing", efecto: "Gain +1D on attacks made with this weapon during the execution scene. If you ever spare a host, take 6d6 sin." }
    ]
  },
  {
    id: "GRP_HEAVEN", color: "#ffff00", // Amarillo brillante
    items: [
      { id: "HEAVENS_TOUCH", nombre: "Heaven's Touch", costo: 2, efecto: "This weapon gains +1D to attack binders or those who have defied the ethos of CAIN. This weapon glows when a binder is nearby." }
    ]
  },
  {
    id: "GRP_SENSITIVE", color: "#c0c0c0", // Gris claro
    items: [
      { id: "SENSITIVE", nombre: "Sensitive", costo: 1, efecto: "Gain agenda item: Remain untouched." },
      { id: "SPIKED_STEEL", nombre: "Spiked-Steel", costo: 2, req: "Sensitive", efecto: "Once per scene when you take stress from an adjacent foe, deal 1 slash to the attacker." },
      { id: "IRON_MAIDEN", nombre: "Iron Maiden", costo: 2, req: "Spiked-Steel", efecto: "While this weapon is drawn, take -1 stress from all sources." }
    ]
  },
  {
    id: "GRP_DEATH_DEFIER", color: "#808080", // Gris oscuro
    items: [
      { id: "DEATH_DEFIER", nombre: "Death Defier", costo: 2, efecto: "While this weapon is drawn you take -1 stress when it is non-lethal." }
    ]
  },
  {
    id: "GRP_HATE", color: "#a9a9a9", // Gris
    items: [
      { id: "HATE", nombre: "Hate", costo: 0, efecto: "Gain agenda item: Kill needlessly." },
      { id: "VITRIOL", nombre: "Vitriol", costo: 1, req: "Hate", efecto: "Attacks made with this weapon can be made at CAT+1 range and become hard when used this way." },
      { id: "ROT_UNFURLING", nombre: "Rot Unfurling", costo: 1, req: "Vitriol", efecto: "Once per mission you can take 1d3+1 sin to make any attack with this weapon supernatural." }
    ]
  },
  {
    id: "GRP_SERRATED", color: "#ff8c00", // Naranja
    items: [
      { id: "SERRATED", nombre: "Serrated", costo: 1, efecto: "This weapon is more effective against flesh, and attacks with it against mundane beings with exposed skin can never be hard or impossible." },
      { id: "GLUTTONS_BLOODLETTER", nombre: "Glutton's Bloodletter", costo: 1, req: "Serrated", efecto: "Any foe you attack with this weapon takes 1 slash on its talisman if the conflict scene ends without it being slain." }
    ]
  },
  {
    id: "GRP_EXPLOSIVE", color: "#ff0000", // Rojo
    items: [
      { id: "EXPLOSIVE", nombre: "Explosive", costo: 2, efecto: "You may take 1d3 stress when attacking with this weapon to trigger an explosive blast. Gain or grant +1D to the next action that takes advantage of this happening." }
    ]
  },
  {
    id: "GRP_AMORPHOUS", color: "#800080", // Púrpura
    items: [
      { id: "AMORPHOUS", nombre: "Amorphous", costo: 0, efecto: "This weapon may switch between being a melee weapon (melee) and a ranged weapon (close) at will." },
      { id: "EVOLUTION", nombre: "Evolution", costo: 1, efecto: "Once per scene you may gain 1 sin when you transform this weapon to gain +1D to your next action to inflict harm or violence with it." }
    ]
  }
];