// src/utils/cainData.js

export const blasfemiasData = {
  "TENSION": {
    logo: "https://via.placeholder.com/50", // Ajusta según tu ruta de assets
    descripcionBase: "Fact: tension users are highly likely to experience 'locked in' syndrome episodes at least semi-regularly until...",
    pasiva: "TENSION FIELD: You can project a tension field of incredible strength.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SEVERANCE (Instant, Short): You can project a tension field of incredible strength...",
      "MALLEATE (Until rest, Transmute, Adjacent): You can invert and infuse a tension field...",
      "AEGIS (Instant, Short): When you or a visible ally in short range would mark stress...",
      "STASIS (1 scene, Curse, Short): With a gesture, you can lock yourself or a group...",
      "FORTRESS (Until rest, Summon, Short): Once a scene, you can create a spot tension field..."
    ]
  },
  "ARDENCE": {
    logo: "https://via.placeholder.com/50",
    descripcionBase: "Manipulate potential energy to create flashes of extreme heat or cold.",
    pasiva: "INNER FURNACE: You can take an Unstable Power hook to increase the CAT of the power.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "HELL (Until Rest, Transmute, Adjacent): Dump energy into the ground...",
      "SABRE (Instant, CAT range): Release a blast of energy in a beam...",
      "FURY (Instant, Long): Create a fierce blast of destructive energy...",
      "VOID (Instant, Short): Create a flash vacuum by burning air...",
      "STORM (Entire Hunt, Transmute, Extreme): Send energy into the atmosphere..."
    ]
  }
};

export const agendas = {
  "BEAST": {
    name: "BEAST",
    items: ["Get into a fight"],
    subitems: ["Hold Back"],
    habilidades: [
      "Insects!!!: +1D when inflicting harm against humans.",
      "I'll take you down with me: Regain 1 psyche burst when taking injury.",
      "Rule of Nature: If you roll two 6s, inflict 1 more slash.",
      "Red Muscle: Take 2 nonlethal stress to gain +1D.",
      "Bare Teeth: Mundane capabilities are at 1/2 CAT."
    ]
  }
};

export const sinMarks = {
  "Obsession": {
    subMarcas: ["Weapon", "Person", "Place"]
  },
  "Fear": {
    subMarcas: ["Darkness", "Heights", "Open Spaces"]
  }
};

export const virtudesData = {
  "JUSTICE": {
    titulo: "THE EXECUTIONER",
    color: "#ec407a",
    strictures: ["No puedes desobedecer órdenes de un superior.", "Tira 0D en acciones que creas que romperían la ley."],
    bondAbilities: [
      "I: Ganas XP adicional si cumpliste el dogma de CAIN.",
      "II: Ganas la blasfemia LAW (1 uso/cacería).",
      "III: Si ejecutas un Sin, -1 SIN tras halving. Si fallas/perdonas, +1d3 SIN."
    ],
    highBlasphemy: "LAW: Crea una 'Corte' en un área CAT+1. Ajusta la realidad física según los términos elegidos."
  },
  "CHASTITY": {
    titulo: "THE RESTRAINT",
    color: "#e91e63",
    strictures: ["No puedes realizar actos inmodestos o indecentes."],
    bondAbilities: [
      "I: No puedes hacer contacto piel con piel (flotas a 2 pulgadas).",
      "II: Ganas la blasfemia IRON MAIDEN.",
      "III: Ganas +1 personalización para IRON MAIDEN al inicio de cada misión."
    ],
    highBlasphemy: "IRON MAIDEN: Invoca armadura psicocinética mediante entrega orbital. Requiere todos los Psyche Bursts."
  },
  "SOBRIETY": {
    titulo: "THE RESOLUTE",
    color: "#ff9800",
    strictures: ["No puedes consumir sustancias.", "Siempre tira 0D en acciones para evitar el dolor."],
    bondAbilities: [
      "I: Nunca molestas a otros al rechazar ofertas.",
      "II: Ganas la blasfemia CLARITY (1 uso/misión).",
      "III: Acceso a 'Lucidity of the Broken Mind' como pasiva permanente."
    ],
    highBlasphemy: "CLARITY: Inmunidad a daño psíquico mediante dolor extremo. Consume todos los Psyche Bursts."
  },
  "ABSOLUTION": {
    titulo: "THE MOURNER",
    color: "#f4511e",
    strictures: ["No puedes cometer actos de crueldad.", "Siempre tira 0D en acciones que pongan en peligro a inocentes."],
    bondAbilities: [
      "I: Escuchas confesiones a cualquier distancia.",
      "II: Ganas la blasfemia GUILLOTINE (1 uso/misión).",
      "III: Puedes usar GUILLOTINE sacrificando un miembro a cambio de +2D."
    ],
    highBlasphemy: "GUILLOTINE: Suma el Sin 'Guillotine' para destruir un área de espacio instantáneamente."
  },
  "FAITH": {
    titulo: "THE TIMID",
    color: "#ffffff",
    strictures: ["No puedes dañar a nadie.", "Tira 0D en acciones descorteses."],
    bondAbilities: [
      "I: Si comes dulces, alivia 1 de SIN.",
      "II: Ganas la blasfemia NULL (1 uso/cacería).",
      "III: Sin overflow solo reduce el cap en 1."
    ],
    highBlasphemy: "NULL: Inmunidad total a fenómenos psíquicos. Consume todos los Psyche Bursts."
  },
  "PRUDENCE": {
    titulo: "THE NEGOTIATOR",
    color: "#2196f3",
    strictures: ["Debes honrar todos los tratos.", "Tira 0D cuando eliges violencia sobre negociación."],
    bondAbilities: [
      "I: Los tratos sellados con apretón de manos son vinculantes bajo pena de muerte.",
      "II: Ganas la blasfemia SHAKE (1 uso/cacería).",
      "III: Tu habilidad de rango 0 se aplica también a Exorcistas y Sins."
    ],
    highBlasphemy: "SHAKE: Obliga a seguir las reglas de un juego bajo pena de muerte."
  },
  "HOPE": {
    titulo: "THE DREAMER",
    color: "#9c27b0",
    strictures: ["No puedes tomar acciones ruidosas o que atraigan atención.", "Tiras 0D en acciones de 'set up'."],
    bondAbilities: [
      "I: Una vez por misión, re-tira cualquier acción de sigilo.",
      "II: Ganas la blasfemia VEIL (1 uso/misión).",
      "III: Humanos olvidan tu presencia si no te ven por 77 segundos."
    ],
    highBlasphemy: "VEIL: Borra memorias masivas. Consume todos los Psyche Bursts."
  },
  "FORTITUDE": {
    titulo: "THE DISASTER",
    color: "#d32f2f",
    strictures: ["No puedes dejar pasar la oportunidad de pelear.", "Tira 0D cuando eliges hablar en lugar de actuar."],
    bondAbilities: [
      "I: Nunca tiras 0D para infligir daño.",
      "II: Daño infligido es fatal para humanos.",
      "III: Ganas la blasfemia STRENGTH. Puedes usarla dos veces (la segunda te mata)."
    ],
    highBlasphemy: "STRENGTH: Capacidades físicas iguales a CAT. Consume todos los Psyche Bursts."
  },
  "CHARITY": {
    titulo: "THE TWINS",
    color: "#673ab7",
    strictures: ["No puedes participar en actos inmodestos."],
    bondAbilities: [
      "I: Telepatía con exorcistas con contacto piel a piel.",
      "II: Ganas la blasfemia ENTWINE.",
      "III: Puedes usar una habilidad de agenda de otro aliado."
    ],
    highBlasphemy: "ENTWINE: Comparte mente y cuerpo con otro exorcista. Consume todos los Psyche Bursts."
  }
};