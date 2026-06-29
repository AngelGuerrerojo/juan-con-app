// src/utils/cainData.js

// ============================================================================
// 1. IMPORTACIÓN DE ASSETS (LOGOS DE BLASFEMIAS)
// ============================================================================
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


export const expansionKits = {

  // --- KITS BASE / POSESIONES ---

  "BIKER": {
    codigo: "KS3",
    titulo: "BIKER KIT",
    costo: 4,
    tags: ["Conspicuous"],
    descripcion: "Allocated with approval. You have a sturdy helmet (1 KP) and access to a motorbike on missions. The bike has a 6 talisman for harm and can fit two people comfortably. If it's totaled, you are docked 2 scrip for a replacement."
  },

  "REPAIR": {
    codigo: "K41",
    titulo: "REPAIR KIT",
    costo: 4,
    tags: ["Conspicuous", "Focus"],
    descripcion: "Standardized kit equipped with all the tools necessary for on-field repair jobs. Spend 1 KP to pull out one of the following: Adjustable wrench, plier, screwdriver set, 20 fasteners (bolts, nuts, screws, or nails), hammer, ratchet, wheel brace (2 KP)."
  },

  // --- RED MARKET KITS (LEBA) ---

  "NA_MUSES": {
    codigo: "N/A",
    titulo: "MUSES' KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: "Equipped with an echo chamber bubble to remain unheard from CAIN officials. Spend 1 KP to pull out one of the following: Electric music instrument, accoustic music instrument, tuner, speaker, audio connecting cables, DJ booth (2 KP), echo bubble (2 KP)."
  },

  "NA_TERRORIST": {
    codigo: "N/A",
    titulo: "TERRORIST KIT",
    costo: 5,
    tags: ["Conspicuous", "Focus"],
    descripcion: "High ordnance, explosives, extremely dangerous to all humans. Be careful with this. Spend 1 KP to pull out one of the following: explosive grenade, molotov, C4, M60 machine gun (2 KP), mini-gun (2 KP), full metal jacket ammunition box (2 KP), High explosive weaponry (RPG, Grenade Launcher, etc...) (2 KP)."
  },

  "NA_REPORTER": {
    codigo: "N/A",
    titulo: "REPORTER KIT",
    costo: 3,
    tags: [],
    descripcion: "To let your voice shout outwards upon the world. You have a message. Let it be known. Spend 1 KP to pull out one of the following: Propaganda poster, megaphone, speaker, voice changer, facemask, professional camera (2 KP), ink printer, ink, typewritter."
  },

  "NA_TOXIN": {
    codigo: "N/A",
    titulo: "TOXIN KIT",
    costo: 5,
    tags: [],
    descripcion: "Favors and connections allow one to gather these produce without provoking CASTLE. Spend 1 KP to pull out one of the following: Alcohol at less than 10%, Alcohol at or higher than 10% (2 KP), 1g of hard drug (Meth, LSD, etc...) (2 KP), a pack of cigarettes, Weed."
  },

  "NA_GARDEN": {
    codigo: "N/A",
    titulo: "GARDEN KIT",
    costo: 5,
    tags: [],
    descripcion: "Tools and supplies to plant your very own garden, seeds provided for 0 KP each. Spend 1 KP to pull out one of the following: A fresh produce (fruit, vegetable, etc...), shovel, hoe, watering can, bucket, shears, pruners, garden boots, handheld scycle."
  },

  "NA_CHEF": {
    codigo: "N/A",
    titulo: "CHEF KIT",
    costo: 3,
    tags: [],
    descripcion: "Array of instruments to allow one to cook anywhere they so desire, fueled by love. Spend 1 KP to pull out one of the following: Pans, pots, bowls, chopping board, wooden utensils, steel utensils, rolling pin, cookers, firecamp wood, peelers."
  },

  // --- KITS DE TRABAJO CASTLE ---

  "CLERICAL_KIT": {
    codigo: "N/A",
    titulo: "CLERICAL KIT",
    costo: 3,
    tags: [],
    descripcion: "Some items may need Focus. Official kit of exorcists performing clerical or research duties for senior CAIN staff. Spend 1 KP to pull out one of the following: Hard copy of a SEER archive almanac (2 KP), good quality eyeglasses, a few good pens, thick binder, local area history notes."
  },

  "CLEANER_KIT": {
    codigo: "N/A",
    titulo: "CLEANER KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: "Official kit of exorcists performing cleaning duties in their off-time, tasked with cleaning up the aftermath of other hunts. Odious work. Spend 1 KP to pull out one of the following: Stain and waterproof overalls, goggles, gas mask, heavy gloves, antitoxin (2 KP, 1 charge)."
  },

  "DELINQUENT_KIT": {
    codigo: "N/A",
    titulo: "DELINQUENT KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: "Unsanctioned by commissary, mostly black market. Spend 1 KP to pull out one of the following: Pocket knife, lighter, boot knife, pack of various cigarettes, hair pins, hair grease."
  },

  "DRIVER_KIT": {
    codigo: "N/A",
    titulo: "DRIVER KIT",
    costo: 6,
    tags: ["Conspicuous"],
    descripcion: "Allocated with approval. You have good quality driving gloves (1KP) and access to a car on missions. The car has a 10 talisman for harm and can fit four people comfortably. If it's totaled, you are docked 2 scrip for a replacement."
  },

  "FIELD": {
    codigo: "K5",
    titulo: "FIELD KIT",
    costo: 3,
    tags: ["Conspicuous"],
    descripcion: "Official kit of exorcists performing field monitoring work. Spend 1 KP to pull out one of the following: Waterproof notebook, all-weather cape, good boots, survival food, tent and sleeping bag (3 KP), optical scope."
  },

  "JUNK_KIT": {
    codigo: "N/A",
    titulo: "JUNK KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: "Scrounged in parts. Spend 1 KP to pull out one of the following: Rubber bands, wiring kit, good pen, chewing gum, screwdriver, tape, c-clamps, crowbar, dented toolbox."
  },

  "MONITOR": {
    codigo: "K51",
    titulo: "MONITOR KIT",
    costo: 3,
    tags: [],
    descripcion: "Official kit of exorcists working as monitors in its storage facilities. Spend 1 KP to pull out one of the following: Two way radio, heavy duty flashlight, shock baton, cap, flash bang grenade (2 KP)."
  },

  "MORGUE": {
    codigo: "K59",
    titulo: "MORGUE KIT",
    costo: 3,
    tags: [],
    descripcion: "Some items may need Focus. Official kit of exorcists performing forensic work on the classified bodies of mundane humans brought into CAIN facilities. Some have been affected by terrifying forces and require memory wipes post work. Spend 1 KP to pull out one of the following: Tweezers, compact magnifying scope, scalpel, sample collector, compact breathing mask, wet wipes."
  },

  "PORTER": {
    codigo: "K45",
    titulo: "PORTER KIT",
    costo: 2,
    tags: ["Conspicuous"],
    descripcion: "Official kit of junior exorcists working as porters in its cavernous internal facilities. Spend 1 KP to pull out one of the following: Sturdy backpack, foldable ladder, pitons, ice pick, 30ft of good quality cord for securing cargo, flashlight."
  },

  "STUDY": {
    codigo: "K36",
    titulo: "STUDY KIT",
    costo: 2,
    tags: [],
    descripcion: "Official kit of students of all ages continuing their education in school facilities while on-job. Spend 1 KP to pull out one of the following: Electronic dictionary, translation guide, local map, pencil case, notebook, textbook on a relevant subject (2 KP)."
  },

  "WARDEN": {
    codigo: "T12",
    titulo: "WARDEN KIT",
    costo: 2,
    tags: [],
    descripcion: "Official kit of junior exorcists working as door watchmen for extremely sensitive TEMERITY facilities built to contain forces beyond human comprehension. Highly vetted. Spend 1 KP to pull out one of the following: Holy text (2 KP), prayer beads, standard issue great dagger, suicide pill, scented oil, antique censer."
  }
};
  // --- QUEENBEE STORE ---
  
export const queenbeeKits = {
  "QB_01_SHOES": {
    codigo: "QB-01",
    titulo: "FANCY SHOES", // Los puse en mayúsculas para mantener la consistencia de tu diseño
    costo: 2,
    tags: ["Queenbee"],
    descripcion: "Calzado formal y elegante para ocasiones de alto nivel o fuera de servicio."
  },
  "QB_02_MAKEUP": {
    codigo: "QB-02",
    titulo: "MAKE UP OPTIONS",
    costo: 1,
    tags: ["Queenbee"],
    descripcion: "Un kit de maquillaje de alta calidad que puede aplicarse antes de cada misión."
  },
  "QB_03_UNDERGARMENTS": {
    codigo: "QB-03",
    titulo: "FANCY UNDERGARMENTS",
    costo: 1,
    tags: ["Queenbee"],
    descripcion: "Lencería, ligueros o ropa interior de diseñador para usar fuera de servicio."
  },
  "QB_04_HANDBAG": {
    codigo: "QB-04",
    titulo: "HANDBAG",
    costo: 2,
    tags: ["Queenbee"],
    descripcion: "Una bolsa de diseñador de alta gama para llevar objetos pequeños. Se puede usar cuando estás sin armadura."
  }
};


export const blasfemiasData = {

  "TENSION": {
    logo: imgTension, // Recuerda importar imgTension arriba
    descripcionBase: "Project a spot psychic field of incredible density and durability. This often takes the form of a metallic shimmering surface.",
    pasiva: "IRON SOUL: When you fill your execution talisman, roll 1d6. On 4+, go to 1 stress under maximum instead, ignore excess, and lose this passive until rest.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SEVERANCE (Instant, Short): Project a tension field over any edge to cut objects/opponents cleanly. Roll PSYCHE. +1D if protecting someone.",
      "MALLEATE (Until rest, Transmute, Adjacent): Make an area of nonliving matter (size CAT) incredibly pliable. Choose Rubber, Mud, or Liquid. Grants +1D to ally taking advantage.",
      "AEGIS (Instant, Short): Intervene when an ally takes external harm. Answer Admin questions to roll d6s and reduce incoming stress (2+ reduces 1, 6 reduces 2).",
      "STASIS (1 scene, Curse, Short): Lock yourself or a CAT group in a paralyzing tension cage. Immune to all outside harm/effects, but cannot move/act.",
      "FORTRESS (Until rest, Summon, Short): Create a large flat plane of shimmering force (up to CAT size). Hard as solid object. Has a 2+CAT durability talisman."
    ]
  },

  "ARDENCE": {
    logo: imgArdence,
    descripcionBase: "Manipulate potential energy to create flashes of extreme heat or cold. The most potent and dangerous of blasphemies.",
    pasiva: "INNER FURNACE: Take an Unstable Power hook to increase the CAT of an Ardence power by up to +2. If hook fills, you gain an injury (or explode annihilating yourself).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "HELL (Until Rest, Transmute, Adjacent): Dump energy into the ground (CAT+2 area). Choose Simmer, Poach, or Boil (deadly, deals 2 stress). May crack glass/boil water.",
      "SABRE (Instant, CAT range): Release a highly dense beam of energy that pierces walls. Roll PSYCHE. Very loud. (Optional: Lift limiter to deal +1 slash but take 2 irreducible stress).",
      "FURY (Instant, Long): Blast of destructive energy. Answer Admin questions for +1D. If you accept indiscriminate harm, area is ALWAYS max CAT.",
      "VOID (Instant, Short): Create a flash vacuum causing a thunderclap. Sucks in objects/humans based on strength (Weak, Medium, Strong) up to CAT size. Deafening.",
      "STORM (Entire Hunt, Transmute, Extreme): Spend Psyche bursts to alter microclimate (CAT+2 area, max CAT 7). Choose Clear, Rain, Cold, Fog, or Gale."
    ]
  },

  "FLUX": {
    logo: imgFlux,
    descripcionBase: "Manipulate the direction and flow of time itself. This power is relatively new and barely understood.",
    pasiva: "STEAL TIME: For one rest per hunt, anyone in your group may re-roll all their resting dice, taking the second result as final (Causes déjà vu).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "RELEVANT (Instant, Adjacent): Reverse an object's (CAT size) passage through time for the last hour. Reverts damage or physically moves it.",
      "STOP (Instant, Transmute, Self): Spend up to 3 bursts to stop local time (CAT area). Roll 1d6 seconds per burst spent. You can act but cannot use psychic powers.",
      "SCHISM (1 Scene, Transmute, Adjacent): Create a bubble (CAT area) opening a window 1 day in past/future. Past objects taken out disappear; changes don't affect present.",
      "QUICKENING (Instant, Adjacent): Accelerate healing. Heal 1d3 stress (+1 if injured), or stabilize a dying CAT group of humans.",
      "STUTTER (Instant, CAT range): Briefly reverse time to re-roll a failed action roll you just saw. Taking the second result. Gain Temporal Instability hook."
    ]
  },

  "VECTOR": {
    logo: imgVector, 
    descripcionBase: "Imbue objects or living beings with sudden and sharp bursts of velocity. Has the highest fatality rate of untrained users.",
    pasiva: "BRAKE: Automatically remove velocity from all projectiles that would hit you, taking stress from them.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CURRENT (Until rest, Transmute, CAT+2 range): Creates a persistent Vector force pushing in one direction. Allies moving with it gain +1D; enemies struggle.",
      "BULLET (Instant, CAT+1 range): Creates pressurized air bullets that hit with extreme force. Gain +1D from elevated position or to disarm/disable.",
      "FLING (Instant, Adjacent): Send yourself or target flying (size + range must be CAT+2 or less). Or remove all velocity from a target to bring it to a complete stop.",
      "LIFT (1 scene, Charm, Self): Reverse gravity's effect on yourself and CAT sized group. Run on vertical surfaces, slow fall, and glide CAT range.",
      "FINESSE (Instant, CAT range): Finely manipulate threads of force for fine motor skills (opening doors, typing) at CAT range."
    ]
  },

  "GATE": {
    logo: imgGate,
    descripcionBase: "Manipulate space as a sculptor works with clay. ABUSE CAN LEAD TO EXTREME PERSONNEL LOSS.",
    pasiva: "POCKET: Fit a compressed tear in space into clothing you wear. Gain +1 KP. Stow/retrieve up to 3 KP of items in an extra dimensional safe space.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "BLOOM (1 scene, Summon, Short): Create CAT+1 controllable duplicates of your limbs/hands emerging from tears in space. You have sensation and control.",
      "MAZE (Entire Hunt, Transmute, Adjacent): Rearrange human-built structures (doors, gravity, room sizes) in CAT area. Admin may gain a copy of this power.",
      "TEAR (Until Rest, Summon, CAT range): Create a portal connecting two points you can see. Objects up to 1/2 CAT size can move through, preserving momentum.",
      "PINCH (Instant, Special range): Move an object or being you can see right next to you. Size + distance must be CAT+2 or less.",
      "TRANSMISSION (Instant, CAT+2 range): Instantly move to an area in range. Admin asks questions to determine if you arrive safely, off-target, or take stress."
    ]
  },

  "SMOTHER": {
    logo: imgSmother,
    descripcionBase: "Suppress the innate properties of the universe. Lie to God. Users are good candidates for organ transplantation.",
    pasiva: "ABSENTIA: Improve the CAT of any Smother power by +2 (Max 7). When you do, gain the Absentia Hook (Missing body parts if filled).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "ABSTRACT (1 scene, Transmute, Short): Remove recognizable properties of CAT+1 tools/objects. They can't be used for intended purpose (Guns don't shoot, doors don't open).",
      "SMOOTH (1 scene, Transmute, Short): Remove almost all friction from a CAT group or area. It becomes incredibly slippery.",
      "HOLLOW (Until Rest, Charm, Adjacent): Remove weight from a single object/human/exorcist (max CAT size), giving them a total weight of 1 lb.",
      "DARK AGE (Until Rest, Charm, Short): Disable simple human advancements (Electricity, Internet, Engines, Water pressure, etc.) in a CAT area around you.",
      "BLIND (1 scene, Transmute, Adjacent): A target or location ceases producing sound, reflecting light, or both."
    ]
  },

  "WHISPER": {
    logo: imgWhisper,
    descripcionBase: "Your shadow is animate and hungry. It knows the future. Common belief holds the shadow seen is a component of your own future death.",
    pasiva: "SHADOW: You harbor a separate being (your shadow) that follows you. It can move short distance, pass through walls, and you can talk telepathically to it (costs 1 stress).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SHIVER (1 scene, Charm, Self): Send a psychic pulse to CAT range. Feel a strong sense of cold/discomfort when your target is near to easily track them.",
      "DISSECT (Instant, CAT range): Ask your shadow questions about a target (Is lying? Main emotion? Where did they come from?). Shadow answers in max 3 words.",
      "OMEN (Instant, Self): Ask shadow what will happen if you take a simple course of action. Pre-roll the risk die before acting and decide to commit or back out.",
      "PRECOGNITION (Instant, Self): Flash back to the past to make preparations for the current moment. Mark KP if using gear. Take stress if complicated.",
      "OMNIPRESENCE (Instant, CAT+2 range): Walk in on a scene an ally is in, having already predicted it. Roll PSYCHE to choose benefits (hidden, unhurt, have useful tool)."
    ]
  },

  "EDIT": {
    logo: imgEdit, // Recuerda importar
    descripcionBase: "The way things are is not the way they had to be. Filter the threads of possibilities and invite them to meld with the real world.",
    pasiva: "MIMIC: Alter minor things about your appearance when resting (height, facial features, age). You still look faintly similar to yourself.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "UNIFORM (Until Rest, Charm, Self): Officially become part of any profession/group (5+ members). Alters reality to give you uniform, ID, and vague recognition.",
      "ABSURD (1 scene, Curse, Short): Swap a CAT group of humans/exorcists with a different version from an alternate timeline (changes clothes/appearance).",
      "UTILITY (Until Rest, Short): Cause any mundane generic object/tool to appear. Admin chooses flaws (used, belongs to someone, knockoff, missing parts).",
      "FILTER (1 scene, Transmute, Adjacent): In a small room area, make matter transparent/opaque, change lighting, pin objects in space, or safely dissect/reassemble objects.",
      "COPY (1 scene, Summon, Adjacent): Create an exact doppelgänger of a target. It follows simple 1-2 sentence instructions. Dissolves if touched by others or harmed."
    ]
  },

  "BIND": {
    logo: imgBind,
    descripcionBase: "With the will of a wielder, even Sins can be controlled, bound to specially prepared talismans in spirit form.",
    pasiva: "SIN BINDING: You have the obedient essence of a minor sin bound to you under your control. Animalistic form, invisible to humans, general capabilities CAT 0.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "FORBIDDEN SPIRIT (Instant, Self): Empower your sin for one action. It transforms, becomes CAT+1 size, and can lift/strike/throw objects. Reduces your stress cost by 1.",
      "SURRENDER (Until Rest, Charm, Self): Partially fuse with your sin's essence. Manifest a temporary sin mark and roll for its ability. May become permanent on overflow.",
      "HORDE SPIRIT (1 scene, Self): Transform your sin into a vehicle or rideable creature up to CAT size. It can go CAT speed, hold passengers, and glide.",
      "HUNTER SPIRIT (1 scene, Self): Sin can separate up to extreme range, fly, see in the dark/thermal. You can dissociate your body to use its senses.",
      "PENUMBRA (Until Rest, Summon, Adjacent): Create a circular prison (CAT+1 size). Choose a mantle (White: prevents Sins, Black: prevents humans). Has 4+CAT durability."
    ]
  },

  "PALACE": {
    logo: imgPalace, // Recuerda importar
    descripcionBase: "The contents of your mind are as solid to you as plain reality.",
    pasiva: "SANCTUM: You and allies you rest with can enter your psychic palace. Improves resting rolls by +1. You control its appearance.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CELLAR (Instant, Charm, Infinite Range): Simulate situations in your palace before acting in reality. Set up CAT allies. Roll to prep; failure costs stress to reroll.",
      "LIBRARY (Instant, Self): Access a library of information. Gain +1D on investigation rolls. Admin rolls to see if info is rare/forbidden; take stress if disturbing.",
      "FOYER (1 scene, Summon): Palace has a loyal tulpa (servant). Aid in research (+1D), or briefly manifest them in reality (CAT 0 capabilities).",
      "BAR (Instant, Self): Open any closed door to your actual physical bar. Rest in the bar to erase stress, untick hooks, or remove injuries by spending charges.",
      "PARLOR (1 scene, Investigation area): Bring the psychic shadow or consciousness of CAT targets into your palace. Can bring doubles to interact with."
    ]
  },

  "JAUNT": {
    logo: imgJaunt,
    descripcionBase: "Slice the body and soul with a carving knife. Jaunt users are the most likely to 'hollow' during sleep and leave an empty shell.",
    pasiva: "GHOSTWIRE: Join your mind telepathically with CAT willing people you touch. Talk telepathically at long distance, sense emotional states.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "POSSESSION (1 Scene, Curse, Short): Shunt perception out to possess a human/animal/corpse. Real body is defenseless. Kicked out if target takes harm.",
      "GEIST (1 scene, Self): Become pure psychic energy. Fly at CAT speed, invisible, pass through walls. Cannot interact with physical world. Destroyed by supernatural force = 1 stress.",
      "THREADS (Until Rest, Charm, Self): Close eyes to see traces of grace/souls. See living beings through walls (CAT range). Blind to non-living matter.",
      "PASSENGER (1 Scene, Curses, Extreme): Pull psychic presence of CAT willing targets into your body. They share your senses/control. You suffer harm from their actions.",
      "DESECRATE (Instant, Adjacent): Force a semblance of life into CAT corpses touching their eyes. Ask them 3 questions based on their knowledge before they died."
    ]
  },

  "SYMPATHY": {
    logo: imgSympathy,
    descripcionBase: "Humans leave impressions on everything they touch. You can do more than touch.",
    pasiva: "RESONANCE: Roll on the resonance table at the start of a mission. When using an item you are resonant with, you gain +1D bonus.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "BOND (1 Scene, Charm): Bond tightly with an item. It becomes indestructible, recalls to your hand, and can be discharged for a supernatural CAT-level strike.",
      "PSYCHOMETRY (Instant, Adjacent): Touch objects to remotely view their memories back a number of days equal to CAT. Roll PSYCHE to ask questions.",
      "AMPLIFY (1 Scene, Summon, Adjacent): Expand the mundane properties of a non-weapon object to extreme CAT levels (e.g. a car's speed, a light's brightness).",
      "DIPLOMACY (Instant, Short): Make simple requests of objects as if they were people (e.g., ask a door to open, a car to start). Objects can answer yes/no questions.",
      "ALLIANCE (1 Scene, Summon, Short): An object in range can take action to set up an ally. Fortune bends around the object to help."
    ]
  },  

    "TONGUE": {
    logo: imgTongue, // Recuerda importar tus imágenes arriba
    descripcionBase: "Your word is law. Manifesting Tongue blasphemies requires special speech therapy conditioning.",
    pasiva: "THE WORD: Your powers have no effect if you can't speak or if sound is suppressed. Using the same power more than once before resting has ramping effects (2nd time: +1 CAT, 1 stress; 3rd time: +2 CAT, deafens nearby; 4th time: Resolves at CAT 7 automatically, then suffer instant death).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "BANG (Instant, CAT range): Say 'bang' to cause a massive influx of force/pressure wave in a CAT area. Roll PSYCHE.",
      "SILENCE (1 scene, Transmute, Long): Say 'silence' to stop all noise and noise-producing mechanisms in a CAT area.",
      "NARRATE (Instant, Short): Speak a sentence about a CAT-sized group and make it true (e.g. 'He was opening the door').",
      "DIE (Instant, Curse): Say 'die' to instantly kill all mundane humans in a CAT area. If used to kill, permanently fill 1 to 1d3 sin boxes.",
      "SNAP, CLICK, POP (Instant, Short): Say one of these words to produce its effect (e.g. 'click' to open a door, 'snap' to break a weapon)."
    ]
  },

  "TRACK": {
    logo: imgTrack,
    descripcionBase: "A powerful cursed music player is the focus of your powers. You make a playlist of 6 songs at the start of each hunt.",
    pasiva: "PLAYLIST: You have a cursed music player. Some powers key off this playlist. Music can be heard diegetically. (Does not use KP)",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "VIBE (1 scene, Self, Charm): Play a track (Melancholy, Chill, or Angsty) to gain a specific bonus for the scene.",
      "SHUFFLE D-C60 (Instant, Transmute, CAT area): Swap the positions and momentum of objects/people in the area.",
      "REPLAY (Whole Mission, Charm, Short): Record a 10-second course of activity without a burst. Spend a burst to replay a physically tangible psychic double of that recording.",
      "BOOST (Instant, Short): Activate before a PSYCHE roll. Record first three digits of a track's length to gain +CAT based on matching dice rolled.",
      "STEREO TITLE (Summon, Instant, Short): Manifest a psychic construct based on any part of a playing track's title up to CAT size/magnitude."
    ]
  },

  "WIRE": {
    logo: imgWire,
    descripcionBase: "They're like veins, if you really think about it. You can even hear its heartbeat. Users develop the ability to hear phone lines and electric signals.",
    pasiva: "MAIN ARTERY: You have a cell phone with wireless internet. It doesn't take KP and can be produced/removed at will from psychic energy.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "TERMINAL (Until rest, Self, Charm): Manifest a computer terminal from your body with fast internet connection.",
      "DECK (1 Scene, Adjacent, Curse): Flip a keyboard out from any object/human. Use it to gather info on them as if they were a computer.",
      "DISK (Instant, Adjacent): Touch a willing human/exorcist/object and store them as a CD in stasis. Can read their info. Eject them later.",
      "SURGE (Instant, CAT+2 range): Transpose into psychic electricity and travel rapidly through a phone line or networked computer to a destination.",
      "CALL (Instant): Call any human, sin, or exorcist. If they pick up, a phone manifests for them. Only costs burst if they pick up."
    ]
  },

  "MOTHER": {
    logo: imgMother,
    descripcionBase: "She won't get out of my head. Beware becoming subsumed into Mother, becoming a Mother's Favorite.",
    pasiva: "MOTHER'S EMBRACE: When you sin overflow, you may gain a Mother's Mark instead of a regular sin mark (roll 2d6 pick lowest to keep control). Gives bizarre body modifications.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "UNRAVEL (Until rest, Self, Charm): Unravel into a pulsing mass. Fit through small pipes or spread out. Humans terrified.",
      "POLYP (Entire Hunt, Charm, Adjacent): Harmlessly place your eyes/mouth on another surface/person. See/speak through them.",
      "KNOT (Entire Hunt, Self): Capture stress as raised knots on your skin (up to 3). Reduce stress by 2 per knot. Burst later for effects.",
      "COLONY (Instant, Self, Ally, Short): Gain 1d3 sin, grant a fleshy shield absorbing 2 stress.",
      "COIL (Instant, Short): Limb peels apart into a flesh whip. Lash a target dealing harm or pulling them."
    ]
  },

  "HYSTERIA": {
    logo: imgHysteria,
    descripcionBase: "Release the madness that lurks in everything. Take off the mask.",
    pasiva: "DELIRIUM: When using a Hysteria power, you may affect up to CAT additional targets in range. Gain the Apostasy hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "FUGUE (Curse Close, 1 scene): Target's primary emotion causes a frenzy. Choose effects like only harming closest target or losing focus.",
      "SEETHE (Charm, Short, 1/rest): Target answers questions truthfully. They gain +burst if they act on it.",
      "HARLEQUIN (Curse, CAT range, 1 scene): Designate a Red Herring. Target is obsessed, distracted, or angry at it.",
      "INFECT (Transmute Touch, Until Rest): Instill a psychic virus. Detonate later using a Curse/Transmute power without a burst.",
      "OUTBURST (Curse, CAT Range, 1 scene): Target bursts into uncontrollable emotion, moves at a crawl, and becomes loud/obvious."
    ]
  },

  "GUILT": {
    logo: imgGuilt,
    descripcionBase: "You are used to failure. It is your greatest shame. It is your sharpest blade.",
    pasiva: "PESSIMIST: Max Pathos increases by 1/2 CAT+1. Gain Pathos when aiding an ally results in failure/injury. Use Pathos for Contrition table.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "HEAVY (Transmute, Close, Until Rest): Increase the weight of an object. Spend Pathos to increase further.",
      "COLLAPSE (Transmute, 1 Scene): Cause things to fall apart. Objects break, momentum ceases, or living beings become lethargic.",
      "CONTRITION (Active): Spend Pathos to gain +1D, negate afflictions, regain psyche bursts, or deal devastating damage.",
      "MARTYR (Instant, CAT range, (+)/scene): Redirect harmful action meant for an ally to yourself. Reduce stress taken based on Admin questions.",
      "BLAME (Instant, 1/rest): Change causality so a disaster is somehow your fault. Explain how and gain Pathos.",
      "FIZZLE (Instant, Short): Cause any action you see to fail (spend 1 Pathos instead of a burst)."
    ]
  },

  "REVULSION": {
    logo: imgRevulsion,
    descripcionBase: "An aura of disgust surrounds you. Play everyone and everything.",
    pasiva: "PUTRID: Allies cannot use Set-Up/Teamwork with you if in arm's reach. Immune to forced psychic connection. High sin repels enemies.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CONTAMINATE (Transmute, CAT range, 1 scene): Ruin a space, making it agonizingly unclean and uncomfortable for living beings.",
      "STENCH (Transmute, Instant): Imbue an object with an intolerable field of antipathy for a moment, causing routs or repelling bullets.",
      "ISOLATE (Curse, Short, Until Rest): Transfer your psychic antipathy to a target. All perceive them as disgusting and won't assist them.",
      "SPEW (Curse, Instant, Close, 1/scene): Force a target to forcibly eject contents of their stomach, a guilty memory, or worst fear.",
      "OVERWHELM (Curse, CAT Range, 1 scene): Assault two senses (Sight/Smell/Hearing/Touch/Taste), overwhelming and distorting them."
    ]
  },

  "VALENCE": {
    logo: imgValence,
    descripcionBase: "Control the bonds between everything and everyone.",
    pasiva: "ADEPT: When you use a Transmute power, you may take 2 stress to increase CAT by 1. If you do, gain the Hubris hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "FUSE (Transmute, Short, 1 Scene): Bond any two touching surfaces on a molecular level until the end of the scene.",
      "DISSOLVE (Curse, CAT+1 distance, Until Rest): Disintegrate the bonds between two people. They forget everything about each other.",
      "ALCHEMY (Transmute, Touch, 1 scene): Change the composition of an object into Gold, Glass, Salt, Iron, Oxygen, Aluminum, Water, or Mercury.",
      "CATALYZE (Instant, CAT distance, 1/scene): Jump-start or accelerate a reaction (combustion, hesitation, kinetic force, chemical).",
      "TEMPER (Transmute, Curse, 1 Scene): Make a creature's emotion or an object extremely Brittle (fragile) or Harden (dense/intense)."
    ]
  },

  "ROAR": {
    logo: imgRoar,
    descripcionBase: "Manipulate the vibrations between the air as a conductor commands an orchestra.",
    pasiva: "SENSITIVE: Hear minute details up to CAT-1 distance. Some powers grant the Tinnitus hook (deafness upon filling).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CHORUS (Charm, Long, 1 Scene): Target mimics your voice, or swap the sounds produced by two different targets.",
      "CONCUSS (Instant, 1/scene): Amplified sound blast. Shatters glass, deafens, and harms structures or living beings.",
      "TUNE (Transmute, CAT Area, 1 Scene): Alter vibrations. Silence or triple volume, cause seizing dissonance, or echo sounds on loop.",
      "RESONATE (Charm, 1 Scene): Improve hearing range and automatically focus on chosen keywords. Gain natural echolocation.",
      "RING (Transmute, CAT+1 distance, 1 Scene): Manipulate how voices travel, allowing allies to hear each other regardless of obstacles."
    ]
  },

  "WITNESS": {
    logo: imgWitness,
    descripcionBase: "Bear witness to everything. Even the things not meant to be seen.",
    pasiva: "XANTHOUS: Your memories cannot be erased or manipulated. Accurately recall everything from the last CAT months.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "TRUESIGHT (Charm, Self, 1 scene): See things for what they truly are. When someone lies, ask them why/who they protect.",
      "GLARE (Summon, Short, 1 scene): Create a blinding ethereal light. You perceive in great detail wherever the light touches.",
      "SCATHE (Instant, Short): Boiling psychic pulse. Instantly fatal to humans. Staggers and damages supernatural beings.",
      "SANCTIFY (Transmute, CAT+1 area, Until Rest): Spend 2 mins focusing. Know who/what enters, leaves, or is within the area.",
      "REDACT (Transmute, CAT+1 range, Until Rest): Seamlessly block a piece of information (name, location, death) from the minds of everyone in range."
    ]
  },

  "PHYSIC": {
    logo: imgPhysic,
    descripcionBase: "Remove the pain, the wounds, and even the scars.",
    pasiva: "BLOODHOUND: Always know where an injured allied Exorcist is in CAT+2 distance. Gain +1D tracking heavily injured enemies.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CURE (Instant, Short): Rearrange traumas. Roll PSYCHE + 1d3 to remove stress from an ally. Overheal to remove an injury (grants Necrosis hook).",
      "WOUND (Instant, Short, 1/scene): Reverse healing to create entropic wounds. Instantly kills mundane humans. Roll PSYCHE for damage.",
      "REMOVE (Curse, CAT Distance, Until Rest): Seamlessly remove a traumatic memory. Can be used to restrict a Sin's domain based on trauma.",
      "TRIAGE (Charm, CAT+1 area, 1 scene, 1/rest): Connect healing to allies. Most injured ally heals +1 from sources. Allows reverting afflictions.",
      "MEND (Transmute, Instant): Repair any broken object of CAT size or smaller, provided you knew its original form."
    ]
  },

  "SEVERED": {
    logo: imgSevered,
    descripcionBase: "Split anything into two halves of the same whole. Including yourself.",
    pasiva: "SPLIT: Spend a burst or react to cutting harm to create an exact copy of yourself. You control both bodies, share stats/inventory, take +1 stress.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "MULTIPLY (Instant, Touch): Touch a mundane object to create CAT copies of it that maintain all properties until rest.",
      "PARADE (Summon, 1 scene): Create up to CAT+3 less powerful copies of yourself. They follow 1-word commands and have a shared durability talisman.",
      "CLEAVE (Transmute, Touch, 1 scene): Harmlessly part an object or creature into pieces (up to 4). Parts maintain function and control.",
      "PASS (Instant, 1/scene): Instantly transfer an held object to your 'other' (copy), ignoring distance or obstacles. No burst cost.",
      "ABEL (Charm, Instant): Instantly kill one version of yourself harmlessly. If regenerating from cleaved/parade parts, kill the rest."
    ]
  },

  "SOMNIA": {
    logo: imgSomnia,
    descripcionBase: "Make your dreams reality. Turn reality into nothing but a dream.",
    pasiva: "HYPNOS: Immune to psychic phenomena while asleep/resting. Afflictions cannot prevent you from resting.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "HAZE (Charm, Self, 1 scene): Become intangible. Objects/creatures pass through you, but you interact with walls normally. Can make an object intangible too.",
      "SLEEPWALK (Charm, Self, 1/rest): Fall asleep but body moves in response to threats. Immune to psychic phenomena but take mundane damage.",
      "SURREAL (Transmute, CAT Area, 1 scene): Change landscape to Bliss, Terror, or Incongruence, altering surfaces, light, and appearances.",
      "MANIFEST (Summon, 1 Scene): Manifest intangible constructs (objects/animals). Spend +1 burst to make them physically tangible and block attacks.",
      "LULL (Transmute, 1 Scene): Adjust waking levels in an area. Put creatures to Sleep (lethargic/unconscious) or Wake (energetic/unable to sleep)."
    ]
  },

  "EXPIRATION": {
    logo: imgExpiration,
    descripcionBase: "Control the natural hunger that rests within the air. Accelerate oxidation to a devastating effect.",
    pasiva: "EXHALE: Control minor properties of air in a CAT area (pressure, humidity, sounds of breathing, scents).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "OXIDE (Instant, CAT+1 distance): Rapidly degrade metals/flammables. Flake (rust into dust) or Burn (instantaneous ignition).",
      "DECOMPOSE (Charm Self, 1 scene): Break down inanimate organic matter (corpses/plants/food) into a flammable dark sludge in seconds.",
      "INCENSE (Curse, CAT distance, 1/rest): Expel atmospheric vapor/smoke that drifts toward supernatural traces, structural weak points, or corpses.",
      "REPOSE (Transmute, CAT area, 1 scene): Halt decay, poisons, and delay death in the area. Burden yourself with a dying ally's stress to save them.",
      "BLOAT (Transmute, Touch, 1 scene, 1/rest): Make a living or dead being emanate highly explosive and dangerous smog/fumes."
    ]
  },

    "PUGILE": {
    logo: imgPugile, // Recuerda importar imgPugile
    descripcionBase: "Violently refine your body. Let your hands be stained.",
    pasiva: "DISGRACED: Add +1 to the final result of all rolls to resist sin overflow. Some powers gain 'Metamorphosis' effects if sin is at half or more.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "APOTHEOSIS (Self, 1 scene, 1/scene): Lower sin cap by 2, roll for a sin mark. Gain 1 more sin ability from that mark. Transforms cursed flesh.",
      "FUSILLADE (Permanent): Blast range becomes Touch. Roll 2+ 6s on a violent action -> take 1d3 sin to deal +1 slash.",
      "ACCELERATE (Charm, Self, 1 scene): Physically move up to CAT distance in less than a second. 1/scene act without hostile reactions.",
      "STAIN (Transmute, CAT+2 area, Until Rest): Trigger on kill. Warns other supernatural beings in the area; weak ones avoid you, strong ones may challenge.",
      "IMPLODE (Instant, CAT Area, 1/scene): Detonate a sinmark in a CAT area for a powerful explosion. Sinmark is temporarily destroyed and body mutilated."
    ]
  },

  "WAVE": {
    logo: imgWave,
    descripcionBase: "Control the ebb and flow of the psychic sea itself.",
    pasiva: "WELLSPRING: Raise your psyche burst max from 3 to 4. Your psychic signature is easily detectable within CAT distance to supernatural beings.",
    modificadores: { maxSin: 0, maxPsycheBurst: 1 },
    habilidades: [
      "LIGHTHOUSE (Instant, CAT+1 distance, scene): Burn grace for a highly visible flash. Summons a drifter or acts as a signal for allies.",
      "DRAIN (Transmute, CAT Area, 1 Scene, 1/mission): Massive sinkhole drains grace from drifters, traces, sins, and allies. PSYCHE rolls become hard.",
      "TIDE (Transmute, 1 Scene): Torrent of psychic energy up to CAT area. Choose Flood (pushes away like a waterfall) or Recede (pulls like a riptide).",
      "PATTERN (Instant, 1/rest): Use during a rest scene. Impose stable wave-form to predict phenomena. Ask Admin questions about future effects/movement.",
      "BREACH (Charm, Instant): Part the waves. Take 1, 2, or 4 stress to physically move through psychic phenomena (miasma, domains, impenetrable barriers)."
    ]
  },

  "ERUDITION": {
    logo: imgErudition,
    descripcionBase: "Control the flow of perceived information. All rivers run towards you.",
    pasiva: "AS ABOVE: You can see yourself from the 3rd person within short range. It is difficult to physically sneak or hide from you.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "OSMOSIS (Charm, Short, Until Rest, 1/rest): Maintain eye contact to absorb skills, knowledge, or specialized skills from a target. Gain +1D on related rolls.",
      "CODEX (Permanent): Record encountered blasphemy powers (max 1/2 CAT+2). 1/rest, use a recorded power at your CAT, then remove it.",
      "MINDWALK (Charm, Self, 1 scene, 1/rest): Force way into target's mind as a physical space. Gain CAT+1 actions to investigate, probe, or edit memories.",
      "DEDUCE (Instant, 1/mission): Break down CAT+1 pieces of information. Ask Admin yes/no questions (Admin rolls fate die to answer or refuse).",
      "CONFLUENCE (Instant, CAT area, 1/scene): Force individuals to experience a shared overlay of your understanding of a topic, skill, or situation."
    ]
  },

  "ENIGMATA": {
    logo: imgEnigmata,
    descripcionBase: "Become indecipherable. Endlessly descend into the psychic. Only down is the way forward.",
    pasiva: "SO BELOW: Gain Sanctum passive (no extra rest die). It is unnavigable, dangerous, and contains a hostile tulpa. Powers give 'Descent' hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SINK (Transmute, CAT area, 1 scene, 1/mission): Sink into a layer beneath reality. Beings have an execution talisman of 3. Tulpa hunts you here.",
      "CIPHER (Instant, Touch, 1 scene, 1/scene): Create a cognitohazard glyph (Latching, Disturbing, or Harmful). Talisman = CAT.",
      "RIDDLE (Charm, Transmute, 1 scene): Render touched information useless, jumbled, and incoherent. Can make it permanent with Descent hook.",
      "IMPRISON (Touch, 1 rest): Touch a creature to shunt both consciousnesses into your Sanctum. Tulpa hunts both while time outside slows to a stop.",
      "MNEMOS (Transmute, Close, 1/scene): Cause memories of CAT targets to fail for 11 seconds. Fate die determines consequences (death, recovery, or brain bleed)."
    ]
  },

  "BLOOM": {
    logo: imgBloom,
    descripcionBase: "Unfold potential and form like petals in spring. Leave change in your wake.",
    pasiva: "AS WITHIN: Whenever you gain sin you relieve the same amount of stress. Whenever you gain a sin mark you may choose to evolve it for free.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SCION (Charm, Touch, 1 scene, 1/rest): No burst cost. Imprint your psychic signature to grant an ally one of your blasphemy powers or sin marks.",
      "POLLEN (Charm, 1 scene): Summon scales/insects (CAT size). Can manipulate objects far away, obscure vision, or distract.",
      "FLIT (Charm, 1 scene, 1/rest): Pass through attention like wind. Up to CAT times, your action doesn't trigger notice or reactions from other beings.",
      "METASTASIZE (Instant, Touch, 1/rest): Transmute living being. Grant/transform sin mark on exorcists. Mundane humans suffer fate die (drifter, decay, or sinseed).",
      "BLOSSOM (Instant, CAT area, 1/scene): Violently grow organic matter/plants. Mundane beings develop massive tumors and age physically."
    ]
  },

  "HUSK": {
    logo: imgHusk,
    descripcionBase: "Shed presence and intent like dead skin. Leave shells in your wake.",
    pasiva: "SO WITHOUT: You do not bleed, resist mundane pain, and don't breathe. No psychic presence. Imago becomes a Shell.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "THIN (Transmute, CAT area, 1 scene): Thin the air. Humans asphyxiate, supernatural beings struggle, fires are snuffed out.",
      "DISEMBOWEL (Transmute, Short, 1/scene): Pull vital organ or memory from a human, or vital component from an object (up to CAT+1 size).",
      "CHAFF (Summon, Short): Create CAT near-identical paper-thin duplicates. First time you take stress, negate it by crumpling a husk instead.",
      "MOLT (Instant, 1/mission): Molt from your skin (cost 2 stress). Removes affliction/scars/restores limbs. Roll PSYCHE or lose an important memory.",
      "DREAD (Curse, CAT distance, 1 scene): Target and you become unable to see, perceive, or communicate with anyone else except each other."
    ]
  },

  "BONBON": {
    logo: imgBonbon,
    descripcionBase: "One for me... and one for you and one for me!",
    pasiva: "SWEET AS THE UNIVERSE: Spend 1 KP to produce a small candy. Consuming it relieves 1 stress (on a 4+). Powers inflict Overdose hook.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CRUNCH (Transmute, Short, 1 scene, 1/scene): Target (up to CAT size) becomes metaphysically edible. Biting dissolves it like sugar. Gives Overdose hook.",
      "CAPTIVATE (Transmute, Short, 1 scene): Fill a being/object with irresistible psychic energy. Mundane beings become obsessed and fight over it.",
      "ADDICTION (Curse, Short, 1 scene, 1/rest): Trigger when being consumes food/drink/drugs. They become helplessly addicted with intense withdrawals.",
      "INFLUENCE (Curse, CAT area, 1 scene): All living beings of choice become inebriated (drunk/high). Take Overdose hook to increase CAT.",
      "SPIKE (Charm, Short, Instant, 1/scene): Overload nervous system. Kills mundane humans. Allies gain +1D per Admin question and take Overdose hooks."
    ]
  },

    "MELT": {
    logo: imgMelt, // Recuerda importar imgMelt
    descripcionBase: "Weaken the world around you through corrosive psychic influence.",
    pasiva: "SO THE SOUL / CAUSTIC: Psychic influence and blood are highly corrosive. Mundane attacks piercing your skin deal -1 stress. Melt small bindings or chemically burn skin on touch.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "TOXIN (Summon, Touch): Produce a potent neurotoxin (Paralytic, Hallucinogen, or Lethal) from your skin to affect targets upon contact/consumption.",
      "SOFTEN (Curse, Touch): Mold someone's mind. Touch a mundane human to make them unable to focus on anything but you, making them susceptible to suggestions.",
      "SLIP (Charm, 1/scene): Dissolve your presence. Form a slippery psychic membrane, making you impossible to restrain and hard to perceive or focus on.",
      "CLOUD (Transmute, CAT Area, 1 scene): Spread corrosive influence in the air. Mundane objects/structures degrade and slough off; breathing is painful.",
      "CAUSTIC SPRAY (Active): Take 1d3+1 stress (reduced by injuries) to bite your mouth and spray highly corrosive blood that burns/dissolves targets."
    ]
  },

  "CONQUEST": {
    logo: imgConquest,
    descripcionBase: "Take control. It's what your kind does.",
    pasiva: "WHITE HORSE: Small objects you have ownership over or things you are holding in your hand cannot be taken away from you by any means.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "TAME (Curse, Short, 1 scene): Take control of traces (combined talisman <= CAT+1), a drifter (CAT <= yours), or mundane animals. They treat you as a friend/ally.",
      "PESTILENCE (Curse, CAT+2 area, 1/mission): Control pathogens on a target's skin to cause a severe disease that rapidly spreads to all mundane humans in the area.",
      "COMMAND (Curse, Far, 1 scene): Issue a command (Freeze, Drop, Approach, Flee) to a CAT-sized group of humans or a single supernatural being.",
      "ANCHOR (Transmute, Short, 1 scene): Create a zone of overwhelming pressure (CAT area). Targets find it difficult to move. Leaving the area costs 1d3+1 stress.",
      "TERRITORY (CAT+1 area, 1 scene, 1/rest): Designate an area as your territory. Supernatural creatures instinctively know it belongs to you; humans act in deference."
    ]
  },

  "WAR": {
    logo: imgWar,
    descripcionBase: "Wage war with overwhelming violence. It's what your kind does.",
    pasiva: "RED HORSE: All weapons you wield have a +1 bonus to their CAT score. Telekinetically pull loose weapons within close distance to your hands.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "DETONATE (Instant, CAT Distance, 1/scene): Make a point explode in a CAT+1 area (min CAT 2). Evaporates mundane objects and is instantly fatal to humans.",
      "TACTICUS (Charm, 1/rest): No burst cost. Simulate the battle in your mind to predict opponent's moves. Gain +1D or roll the risk die alongside the Admin.",
      "SPEAR (Instant, 1/scene): Propel yourself at mach speed up to CAT distance. Break through walls/creatures without taking physical damage.",
      "WEAPON (Transmute, Touch, 1 scene): Turn any mundane object into a supernatural weapon (CAT = yours, Talisman = CAT+2). Destroyed when talisman fills.",
      "BELLUM (CAT+1 Area, 1 scene, 1/rest): Fill living beings with extreme anger/violence. They attack each other and their physical CAT increases by 1."
    ]
  },

  "FAMINE": {
    logo: imgFamine,
    descripcionBase: "Starve the world of everything meaningful. It's what your kind does.",
    pasiva: "BLACK HORSE: By maintaining eye contact, instinctively know what a person desires most. Gain +1D on your next roll to take advantage of it.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "EMPTY (Curse, Short, Until rest): Cause a CAT amount of living beings to experience extreme anhedonia (lack of joy/satisfaction), making them lethargic and susceptible.",
      "AMICIDE (Curse, 1 scene, 1/rest): Induce uncontrollable cannibalism and starvation on creatures in range, making them devour each other.",
      "SCARCITY (Transmute, CAT+2 area, Until Rest, 1/mission): No burst cost. Completely drain the area of resources (ammo, food, water, electricity disappear).",
      "DESICCATE (Instant, CAT+1 area): Dry out the area's vitality. Kills plant life, removes water, and turns mundane creatures into dried husks.",
      "FLOCK (Summon, CAT distance, Instant): Call pests/crows/insects to devour a target's flesh down to the bone."
    ]
  },

  "DEATH": {
    logo: imgDeath,
    descripcionBase: "Drag everything towards its rightful end. It's what your kind does.",
    pasiva: "PALE HORSE: Control human life force to let them survive longer, or 1/rest instantly kill a touched human. React to ally death by spending all bursts to make a literal 'deal with death'.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SAP (Instant, Short): Siphon psychic life force. Deal slashes to a target's talisman and remove stress from yourself/allies equal to slashes dealt +1.",
      "ENTROPY (Transmute, CAT area, 1 scene): Accelerate time for mundane beings/objects. Humans age/expire, animals die, objects rust/malfunction.",
      "OBLITERATION (Instant, CAT distance, 1/scene): Remove a chunk of the world (up to CAT size) from existence. Erases light, heat, organic matter completely.",
      "EMPATHY (Instant, CAT area, 1/rest): Trigger when a being dies near you. Every mundane human in the area dies in the exact same way the target died."
    ]
  },

  "PANDORA": {
    logo: imgPandora,
    descripcionBase: "A bond built by shackles and mistrust. You utter a phrase in a language your buddy is fluent in.",
    pasiva: "BUDDY: You own an object with a sentient Buddy. Powers only work if carrying it. Buddy interjects; abiding by it grants +1D.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "HEX (Curse, 1 scene, 1/scene): 'When you [Action], God will make you [Curse]'. If target does the action, they suffer the curse.",
      "SENSORIAL (Instant, CAT range): Buddy helps find an entity. Answer questions (color, physiognomy, fears) to get detailed location/state info.",
      "TRANSFORM (Transmute, Self, 1 scene, 1/rest): Spend all bursts. Artifact fuses to clothes, giving you a chosen outfit and a supernatural weapon (CAT potency).",
      "REALM (Curse, 1/rest): Send yourself or CAT targets into a shadowy realm. Can propose a 50/50 game to send them instead of you.",
      "SHED (Curse, Whole Hunt, 1/hunt): Artifact animates a CAT amount of corpses. They are loyal to you (or the Buddy if present).",
      "DISLOCATE (Transmute, Self, 1 scene): Loosen tendons/bones to grow freakishly tall/long (up to CAT size) or grow roots into surfaces."
    ]
  },

  "ROT": {
    logo: imgRot,
    descripcionBase: "It doesn't matter where you would have gone, Heaven or Hell. Your grace stopped you from having freedom.",
    pasiva: "SLASHER: You are a stumbling corpse. Create a DEATH DEFIANCE talisman (segments = CAT). Slash it when you die to revive. Filling it permanently kills you.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "COSTUME (Transmute, Self, Hunt): Create a fleshy suit to hide your true nature. Protects your identity but is uncomfortable and limits certain actions.",
      "MESH (Transmute, Self): Wither into blood/sinew and rebuild yourself instantly at any point in CAT range where your blood is present.",
      "REMNANTS (Summon, CAT targets, Scene): Dig back souls as ghostly apparitions. They can reveal themselves to humans and possess objects.",
      "FEAST (Charm, Self, Until rest, 1/hunt): Shed skin/muscles to bleed a sweet addicting blood. Feeding allies clears 1 stress per person."
    ]
  },

  "ANGLER": {
    logo: imgAngler,
    descripcionBase: "Hunters work for glory; Anglers work for sustenance.",
    pasiva: "SILVER LINING: Keep multiple Summon effects active by reducing their CAT by 1. Ignoring this penalty requires a 1d6 roll (on 4-, summon a hostile drifter).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "BUBBLES (Until rest, Short): Summon CAT bubbles. They consume mundane objects on contact and float. Popped by slashes/stress.",
      "VESSEL (Summon Transmute, Touch, 1/hunt): Mold sea into an empty clay-like human vessel. Performs simple mindless tasks and repeats imbued knowledge.",
      "FOUNTAIN (1 scene, Touch, 1/rest): Carve a pillar of dark water (up to CAT+2 height). Allows safe floating and viewing/entering other psychic constructs.",
      "SHOAL (Summon, Short, Until rest): Summon a shoal of small drifters that cover up your face/identifiable features and CAT other individuals. (Execution talisman CAT).",
      "BAIT (Curse, Touch, Until rest): See through the eyes/grace of CAT targets. Feel their sensations, and you can use Angler abilities through them."
    ]
  },

  "CYCLE": {
    logo: imgCycle,
    descripcionBase: "Earth moves in cycles around the sun. You move in circles around the dead.",
    pasiva: "VALKYRIE: You have a motorized psychic vehicle (Chariot). Goes up to CAT speed. Has a CAT slashes talisman (costs all bursts or 1 rest die to fix).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "RADAR (Transmute, Extreme, Until rest): Leave an item (<1 KP) with someone to track them on GPS. Active: Chariot drives itself to the target automatically.",
      "OVERWHELM (Charm, Self/CHARIOT, 1/scene): Summon future self driving at top speed to act twice. Later, spend a burst to travel back in time and fulfill the loop.",
      "GRIP (Charm, CHARIOT, Instant): Defy gravity (drive on walls/ceilings/liquids) while moving. Active: Drive on unstable surfaces (gases, people).",
      "GEAR (Charm, CHARIOT, Scene): Shift to a special gear reaching CAT+PSYCHE speed. Crashing above CAT 7 speed is instant unavoidable death.",
      "GO BIG GO HOME (Summon, Short, Scene, 1/rest): Summon a psychic traffic sign (No Parking, Speed Limit, Dead End). Anyone defying it must roll PSYCHE to break the rule."
    ]
  },

    "LENS": {
    logo: imgLens, // Recuerda importar imgLens arriba
    descripcionBase: "Blast after blast until it is done.",
    pasiva: "GUN / WEAPON MODS: Replace Blast with GUN. Spend a burst to summon a spectral firearm (Stats scale with CAT). Has Ammo Shortage talisman. Modify guns with psychic parts (Gain a mod spot per Lens ability).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "ELIMINATE (Instant, GUN range): Erase any trace of existence from reality. Target CAT <= yours. If attack doesn't kill, suffer half slashes dealt as stress.",
      "PREDATOR EYES (Once per rest, GUN range): Freeze image of targets. Aim at 1/2 CAT targets, instantly fire and always hit inanimate objects.",
      "SIGNAL (Summon, Instant, GUN range): Link psychic presence of a willing target to a bullet. Target teleports to where bullet hits.",
      "SENTRY (Transmute, short, 1 scene): Turn summoned gun into automatic psychic turret. Keeps mods. Shoots automatically (Execution talisman CAT).",
      "MARKED (Instant, GUN range): Control exact trajectory of bullets/projectiles remotely. Bullet slows to CAT speed while controlled."
    ]
  },

  "DATA": {
    logo: imgData,
    descripcionBase: "The internet was not invented, it was discovered.",
    pasiva: "Uh Oh! :( : When using a Data ability, suffer 2 stress to increase CAT up to +1. If injured by Data blasphemy, suffer fatal system failure (unconscious for scene).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "MEMETICS X (Once a scene, Curse): Force pop-ups in CAT targets' minds. Overload with ads replacing sight, hearing, or voice. Lasts 1/2 CAT minutes.",
      "RECORD (Instant, Self, Transmute): Record information you witness. Create a video tape/CD ejected from your face. Allies can redo failed perception tests by watching it.",
      "SPYWARE (Scene, CAT range): Submerge consciousness into a technological object. Jump between connected objects. Take stress to control the object.",
      "FIREWALL (Short, Summon, 1 scene, 1/rest): Set up blockade protecting CAT individuals. React to stress by counterattacking with cybernetic attacks/electricity.",
      "CALCULUS (Charm, scene, self): Process info as data strings. Measure velocity/angles, calculate required force, process info at CAT speed."
    ]
  },

  "CARNAGE": {
    logo: imgCarnage,
    descripcionBase: "Bark and snarl at the sirens song.",
    pasiva: "BLOODLUST: Gain Berserk hook after aggressive actions (clear on rest). At 3 hooks, go Berserk (lose control, seek violence, inflict +1 slash with service weapon).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "ENGULF (Instant, short): Hate stare turns CAT-sized object to ash instantly. Higher CAT fades slowly by end of scene.",
      "BLOODY MESS (Charm, instant, self): Describe evisceration of human/trace upon execution. Triggers fight or flight. Deal +1 slash to afraid targets.",
      "EVISCERATE (Instant, 1/2 CAT area, 1/rest): Spend burst for a powerful mundane strike. Gain +1D per Admin question. Shockwave destroys area.",
      "DEVOUR (Curse, Instant, 1/rest): Intimidate a living being to obey a simple command. They become hostile afterward.",
      "SEETHE (Summon, scene, short): Irradiate purple fiery rage cloud. Psychically sensitive beings inside feel uncontrollable urge to kill."
    ]
  },

  "LEECH": {
    logo: imgLeech,
    descripcionBase: "The one talisman you need is that which consumes all.",
    pasiva: "CHAMELEON: Create Mimic Talisman (CAT segments) at start of hunt. Spend a burst to slash it and use ANY blasphemy ability seen this hunt.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "UNSEEN (Charm, self, scene): Blend in like a chameleon. Mundane humans cannot detect you if still.",
      "MOLD (Transmute, self, scene): Reshape your face like clay into the visage of any person or entity seen this hunt.",
      "STARVE (Curse, Short, 1/rest): Starve humans/psychics of emotion, rendering them completely numb and rational until end of scene.",
      "PICKPOCKET (Curse, touch, 1/rest): Rob an object/organ directly from a target. Essential organs keep working as if inside. Returns at scene end.",
      "MIRAGE (Curse, CAT range, scene): Immerse CAT people in a shared Hallucination overlaid on reality. Targets fall insensate."
    ]
  },

  "BLOOD": {
    logo: imgBlood,
    descripcionBase: "Manipulate the red veins, the sweet nectar of life eternal.",
    pasiva: "HEMOPHAGE: Drink blood to tell target's location and gain minor telepathy (potency decreases with blood age).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "CAVALRY (Instant, CAT+2 distance): Rampage in a straight line towards an allied exorcist, causing destruction but never harming the target.",
      "BLOODBAG (Summon, Adjacent, Until rest): Reanimate a corpse into a familiar (CAT talisman, 1/2 CAT capabilities). Dissolve it to heal an ally 1d3+1 stress.",
      "COAGULATE (Curse, Short, 1 Scene): Thicken blood to control motor functions. Grant 3-slash talisman to control them. Slash it for +1D for allies.",
      "BUBBLE (Instant, Self): Create a CAT-sized hovering bubble of blood. Pops on solid contact, blinding nearby. Pops early if injured.",
      "HARDENED (Transmute, Short, 1 Scene): Create hardened blood structures (CAT size, CAT+2 HP, supports 10 tons per CAT). Melts in water."
    ]
  },

  "ROTATE": {
    logo: imgRotate,
    descripcionBase: "Ride towards infinity at scales unmatched and exceeds all expectations.",
    pasiva: "PARTNERS: Spin a spherical object to exponentially increase next Rotate power CAT (up to 7) and +1D per 5 secs/1 round. Gains Infinity hook (loss of stability/precision).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "TILT (Transmute, Instant, Adjacent): Touch target up to CAT size. Change their angle of gravity for a few moments, disorienting/harming them.",
      "SPIN (Curse, Short, 1 Scene, 1/Rest): Spin CAT loose objects at high speed. Allies can step on them or destroy them to fly CAT+2 distance/defend.",
      "TWIST (Instant, Short): Throw Partner item to twist rotation of CAT limbs in disturbing directions.",
      "ROULETTE (Instant, Self): Add PSYCHE to roll instead of +1D (up to CAT-2 times). Results of '1' deal 1 irreducible stress.",
      "LOOP (Self, 1 scene, 1/rest): Create feedback loop. If a looping roll (+1D) hits triples, gain free +1D on rolls or regen psyche bursts for 9m16s."
    ]
  },

  "CUISINE": {
    logo: imgCuisine,
    descripcionBase: "Make anything a delicious buffet by opening your very own kitchen.",
    pasiva: "GRAND CHEF: +1 KP. Open kitchen during rest to spend KP on psychic dishes (1 KP: Regain KP, 2 KP: Clear sin, 3 KP: Clear affliction).",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SEASONING (Curse, Adjacent): Apply effects (Spicy/Salty/Sweet/Smoked) to targets' minds or objects literally/metaphorically.",
      "STORAGE (Instant, Self): Pull mundane ingredients/meat from kitchen (1 KP). After 3+ KP, take 1 nonlethal stress per item.",
      "CUTLERY (Instant, Short): Unleash indiscriminate, partially invisible psychic cuts. Control area/targets/visibility with successes.",
      "FRIDGE (Charm, Adjacent, Instant): Flash-freeze living matter to pause condition/injuries/hooks/afflictions for 1.5 CAT scenes.",
      "OVEN (Curse, Short, 1 Scene): Slowly cook CAT targets. Temperature rises steadily, igniting target and surroundings. Takes 1 slash per round in conflict."
    ]
  },

  "EGOISM": {
    logo: imgEgoism,
    descripcionBase: "Reveal the true self, unmask your evils.",
    pasiva: "SUPEREGO: +1 sin overflow cap. Reduce sin by 2 instead of halving. Take sin from nearby allies attempting to use it.",
    modificadores: { maxSin: 0, maxPsycheBurst: 0 },
    habilidades: [
      "SWALLOW (Instant, Adjacent): Swallow an ally's hook, affliction, or injury. If you already have the affliction, take 1d3+1 sin.",
      "IDLE (Charm, Self, 1 Scene): Put soul of CAT targets in idle tranquility. Resist mind-altering substances/illusions, but physical activities become hard.",
      "ENTANGLE (Summon, Short, 1 Scene): Ground your soul in the mortal realm. You can control it as an extension, but share stress.",
      "DISTORT (Curse, Adjacent, 1 Scene): Distort target's body to conform to their true feelings (bloat, twist). Hinders physical capabilities.",
      "PEACE (Instant, Short): Emanate aura of inner peace to stop violent intent in CAT area. Neutralize/befriend hostile targets."
    ]
  }
};

// ============================================================================
// 3. DIRECTIVAS OPERATIVAS (AGENDAS)
// ============================================================================
export const agendas = {
  "BEAST": {
    name: "AGENDA // BEAST",
    items: ["Get into a fight."],
    subitems: ["Unleash your instinctual urges."],
    habilidades: [
      "INSECTA: Gain +1D when inflicting harm or violence against human opponents.",
      "I'LL TAKE YOU DOWN WITH ME: Regain 1 psyche burst when you take an injury, fill out a hook, or take an affliction.",
      "RULE OF NATURE: When you inflict violence, if you roll two or more 6s, inflict 1 more slash on talismans and regain 1 psyche burst.",
      "RED MUSCLE: Take 2 nonlethal stress to gain +1D on any violent or forceful roll.",
      "BARE TEETH: While you have 2+ injuries/afflictions, using mundane capabilities against supernatural forces is no longer hard, and your human physical abilities are at 1/2 CAT instead of CAT 0."
    ]
  },

  "DOOMED": {
    name: "AGENDA // DOOMED",
    items: ["Demonstrate your humanity."],
    subitems: ["Demonstrate your distance from humanity."],
    habilidades: [
      "XENOFLASH: Ignore '1's rolled for gaining Sin.",
      "HUMANITY'S LAST BREATH: Pick a sin mark you have and evolve it. It no longer modifies resistance rolls.",
      "QUICKENING: When you gain 2 or more Sin as part of an action, your action also gains +1D.",
      "SYMPATHETIC MUTATION: Take 1d3 sin to grant an ally the benefits of any sin mark ability you have for one scene. Their body mutates temporarily.",
      "METAMORPHOSIS: Between missions or when resting, gain 1 sin to re-roll the ability of one of your sin marks."
    ]
  },

  "FIREBUG": {
    name: "AGENDA // FIREBUG",
    items: ["Solve problems creatively."],
    subitems: ["Take the simple solution."],
    habilidades: [
      "JACK!: At the start of a mission, choose a skill you have at 0. Improve it to 1d for the duration of this mission only.",
      "ALWAYS A WAY: If there isn't an entrance/exit, you can find one. You get through, but Admin picks: it's dangerous, fits only one, or you leave something behind.",
      "OILFINGER: You start a mission with 1d3+1 extra Kit Points.",
      "BRUTE FORCE: Mark 1 KP for +1D on any roll that involves fixing, crafting, breaking, or modifying devices/machines.",
      "WEAK SPOT: When an ally acts forcefully, grant them +1D and +1 slash on success (1/rest, only 1 ally per roll)."
    ]
  },

  "GUARDIAN": {
    name: "AGENDA // GUARDIAN",
    items: ["Protect your people."],
    subitems: ["Leave nobody behind."],
    habilidades: [
      "IRON WALL: When you defend someone close to you, divert any consequences to yourself. The second time in a scene, take 1 nonlethal stress first.",
      "THE RECURSIVE AGONY: Erase 1 stress when pressure increases if you have more than 3.",
      "CASTLE: When any ally takes an injury, you erase 1 stress and gain +1D on your next action.",
      "COUNTERWEIGHT: When resting, allies that spend resting dice can set the results of their dice to yours instead.",
      "PAINKILLER: Your first injury taken does not reduce maximum stress."
    ]
  },

  "LONER": {
    name: "AGENDA // LONER",
    items: ["Demonstrate your superior skill."],
    subitems: ["Act alone and reject help."],
    habilidades: [
      "DUST TO DUST: Stress no longer rolls over when you take an injury (excess is lost).",
      "SILENT STRIKE: Gain +1D on forceful actions taken against targets who are unaware of your presence.",
      "I'LL DO IT MYSELF: 1/scene, when someone fails, step in to help. Take 1d3+1 nonlethal stress, roll 1D and add it to the total, potentially succeeding.",
      "ROOK: When you successfully set up an ally, take 2 nonlethal stress to set up another ally with the same action.",
      "IT'S NOTHING: Ignore taking an injury by saying 'It's Nothing'. Erase half stress and gain the 'It's Nothing' hook. If filled, you suffer instant death."
    ]
  },

  "HARDLINE": {
    name: "AGENDA // HARDLINE",
    items: ["Follow Orders."],
    subitems: ["Disobey Orders."],
    habilidades: [
      "BLACK SUIT: Gain +1D on actions to lead, intimidate, or give orders to mundane humans.",
      "MEA CULPA: The first time in a hunt you take an injury or an affliction, relieve 1d3+1 sin.",
      "ELIMINATE THE STAIN: Gain +1D and inflict +1 slash the first time you roll against sins with half or less of their execution talisman remaining.",
      "SINGLE MINDED: You can only be affected by one affliction maximum (choose which to keep).",
      "BY THE BOOK: 1/hunt, when you witness a sin's Domain, force the Admin to show you the exact rules text of that Domain."
    ]
  },

  "MACHINE": {
    name: "AGENDA // MACHINE",
    items: ["Execute the mission flawlessly."],
    subitems: ["Sacrifice your well-being for efficiency."],
    habilidades: [
      "THE WORK: Gain +1D on any roll. Take 1 stress for each time you've used this ability this mission. Resets on rest.",
      "BRAIN BURST: When investigating, take 1 nonlethal stress to re-roll one die. The re-roll is final.",
      "SECOND WIND: When pressure hits 4, erase all stress or remove an affliction.",
      "OVERTIME: Gain +1D on all investigation/analysis actions for a scene, but lose this ability and all other activities become hard until you rest.",
      "NEAT LITTLE UNIVERSE: Twice a hunt, outside conflict, adjust any talisman on your sheet or an ally's up or down by 1."
    ]
  },

  "MOTH": {
    name: "AGENDA // MOTH",
    items: ["Uncover hidden or uncomfortable truths."],
    subitems: ["Uncover an uncomfortable truth about yourself."],
    habilidades: [
      "PSYCHE JEWEL: The first time in a hunt you/ally answers a Sin's trauma question, regain 1 psyche burst, recover 1 sin, and erase 1 stress.",
      "ALIENATION: Your sin overflow cap increases by +2.",
      "RAPTURE: Erase 1 stress when you gain an affliction, injury, or hook.",
      "LARVAL: If you end a mission at 7 or higher sin, gain 1 xp. If you suffer sin overflow, gain 1 xp.",
      "UNVEIL: Ask Admin 'What is this person afraid of?'. Gain +1D when acting on the answer for the scene, then lose ability until rest."
    ]
  },

  "TORCH": {
    name: "AGENDA // TORCH",
    items: ["Lead from the front."],
    subitems: ["Let another take the lead."],
    habilidades: [
      "JOY LUCK WIND THROWER: When you roll 0d for any action, it's never hard.",
      "HOT BLOODED: Your first action in a conflict scene gains +1D and inflicts +1 more slash on talismans.",
      "FONT OF POWER: 1/hunt, gain 1d3 psyche bursts (can exceed max). You can't spend them, but allies can spend your bursts as their own.",
      "RECOLLECT: At session end, describe something an ally did that impressed you and give them 1 xp (1/ally/session).",
      "STRIVE: 1/hunt, make a complete re-roll of any action you or an ally just took, taking the second result as final."
    ]
  },

  "TEMPERANCE": {
    name: "AGENDA // TEMPERANCE",
    items: ["Put people before the mission."],
    subitems: ["Put the mission first intentionally."],
    habilidades: [
      "HEALER: The first time you rest in a hunt, gain an extra resting die.",
      "FOCUSED: 1/hunt, use a blasphemy power that affects only you or your allies without spending a burst, and it gains +1 CAT.",
      "SAVIOR COMPLEX: Gain +1D on actions to directly prevent or avoid harm to humans.",
      "CARE: 1/hunt, outside conflict, roll and apply a resting die to yourself or a nearby ally without triggering a rest scene.",
      "GENTLENESS: For one scene, take 1 less stress when you take stress. Breaks if you take a forceful/harmful action. Resets on rest."
    ]
  },

  "SHADOW": {
    name: "AGENDA // SHADOW",
    items: ["Outshine your rival."],
    subitems: ["Let your rival outshine you."],
    habilidades: [
      "CATCH UP: If your rival has less stress when pressure increases, erase 1 stress. If they have more psyche bursts, regain 1.",
      "SYNCHRONIZE: When you set up your rival, take 1 nonlethal stress and gain +1D on the action to set up.",
      "YOU CAN'T DIE NOW: 1/hunt, if rival would take an injury/instant death, take 2d3 stress to let them ignore it (they go to 1 stress under max).",
      "SHADOW SEED: Choose a blasphemy power your rival has. Use it this hunt, but only at max CAT 0.",
      "PINCER TECHNIQUE: When doing teamwork with your rival, take 1 nonlethal stress, but you can re-roll one die once (taking 2nd result)."
    ]
  },

  "SORCERER": {
    name: "AGENDA // SORCERER",
    items: ["Demonstrate flashy displays of power."],
    subitems: ["Invite catastrophe."],
    habilidades: [
      "PERFECT TECHNIQUE: Pick a blasphemy power. 1/hunt, increase its CAT by +1 for an entire scene (or 2 rounds in conflict).",
      "CANTRIP: Pick a blasphemy ability. Use it twice a hunt without spending a psyche burst, but max CAT 0.",
      "FINISHING MOVE: Pick a power. Increase its dice and CAT by +1 next time used, but you cannot use blasphemies again and all actions are hard until rest.",
      "MIMIC TECHNIQUE: Pick a power from any Blasphemy you don't have. (Doesn't change xp or sin caps).",
      "WAVE: When you use a blasphemy, increase CAT of next blasphemy used by an ally against the same target by +1 and grant +1D (1/rest)."
    ]
  },

  "SONGBIRD": {
    name: "AGENDA // SONGBIRD",
    items: ["Get someone to do your bidding."],
    subitems: ["Do something selfless."],
    habilidades: [
      "CODEPENDENCY: When someone sets you up, you can trade 1 stress around (from you to them, or vice versa).",
      "SPIRAL: You can always tell if someone is lying to you, though not the nature of the lie.",
      "STRINGS: Rest with a consenting partner; they add +1 to your resting results. Until next rest, you can force them to teamwork/set you up once.",
      "WHITE FIBER: Take 2 nonlethal stress to gain +1D on any roll to lie or manipulate someone.",
      "FASCINATION: Declare fascination with a character. When they roll 6 on risk, lose 1 stress. When 1, gain 1 nonlethal stress."
    ]
  },

  "DEMON": {
    name: "AGENDA // DEMON",
    items: ["Gain something valuable at someone else's expense."],
    subitems: ["Sacrifice something valuable for someone else."],
    habilidades: [
      "BLACK MARKET STIMS: You can spend 2 scrip a mission as a psyche burst.",
      "SUPPLIER CONNECTIONS: Gain a discount on all kit and aesthetic items by 1 scrip (min 1). Applies to all items at CAT 0.",
      "SHADY LENDER: Between missions, you can choose to gain 1d3 scrip, but start the next mission with 1 Injury.",
      "HEARTLESS: You gain +1 scrip for executing sins.",
      "SPOTLESS: 1/mission, destroy an aesthetic/kit expansion you own worth 3+ scrip instead of suffering an injury."
    ]
  },

  "SURVIVOR": {
    name: "AGENDA // SURVIVOR",
    items: ["Survive."],
    subitems: ["Give up your survival for the mission."],
    habilidades: [
      "WILL TO LIVE (Special): +1 max stress. 1 in 6 chance of ignoring instant death (roll 1d6). Cannot swap out of this agenda without spending 2 advances."
    ]
  },

  "DOLL": {
    name: "AGENDA // DOLL",
    items: ["Give up on something."],
    subitems: ["Willingly do something painful."],
    habilidades: [
      "FLOP: 1/hunt, throw yourself to the ground. Treated as dead/unconscious. Won't be targeted in conflict. Ends if you roll an action or scene ends.",
      "SOFT: Roll -1d for hard actions, but always gain +1d for straight rolls (gathering info, no risk).",
      "PINCUSHION: Exorcists in short range can take injuries/afflictions in your place (they gain 1 xp, max 1/mission).",
      "TAGALONG: When doing teamwork, the leader always takes 2 nonlethal stress, but always gains +1D.",
      "DAYDREAM: At start of conflict, erase up to 4 stress. If so, roll a max of 1d on actions for the rest of the scene."
    ]
  },

  "CRADLE": {
    name: "AGENDA // CRADLE",
    items: ["Protect your ward from the consequences of their actions."],
    subitems: ["Let your ward suffer."],
    habilidades: [
      "MATRIPHAGY: Your ward can deal 3 nonlethal irreducible stress to you in place of a psyche burst (if in short range).",
      "CODDLE: 1/conflict scene, take defend or aid action for free targeting only your ward (doesn't cost your action).",
      "FRAGILE: Gain +1 max stress, but can no longer clear stress by any means other than taking an injury.",
      "SIN EATER: 1/hunt, warm gesture to ward -> transfer any amount of stress and up to 1 affliction/hook to you (can cause injury/death).",
      "OFFERING: Gain 1d3+1 sin to prevent ward's injury, or 1d6+2 to prevent instant death (1/hunt each). Ward stays at 1 stress below max."
    ]
  },

  "BROKEN": {
    name: "AGENDA // BROKEN",
    items: ["Seek the end of your story."],
    subitems: ["Find a reason to keep going."],
    habilidades: [
      "RIPPED AT THE SEAMS (Special): After pressure increases, mark 1d3 sin boxes. On overflow, choose to keep/lose control. Retire exorcist after mission (execution/exile)."
    ]
  },

  "PARAROMANTIC": {
    name: "AGENDA // PARAROMANTIC",
    items: ["Take a chance to breach the divide."],
    subitems: ["Push them away."],
    habilidades: [
      "6TH SENSE: Always know when observed. Roll PSYCHE to determine if it is supernatural.",
      "PARAMOUR: Always deal +1 slash to the supernatural and always take stress from the supernatural.",
      "TWISTED PSYCHE: 1/rest, after encountering a sin/drifter, a power you use targeting objects may be used on mundane humans.",
      "ODDITY: Supernatural beings that can perceive you will never target you in the first round of a conflict scene.",
      "INVERTED CLARITY: With 2+ injuries in same scene as sin, ask Admin the answer to a trauma question (Admin connects dots on info you already possess)."
    ]
  },

  "NEEDLE": {
    name: "AGENDA // NEEDLE",
    items: ["Do something crazy out of desperation."],
    subitems: ["Act with cold, calculated precision."],
    habilidades: [
      "SURGICAL PRECISION: Roll +1D on actions that require fine motor skills or high mental acuity.",
      "OCKHAM'S BROADSWORD: 1/mission, ask Admin exactly where to go next to find vital information.",
      "CLEAN EXIT: Pick one to never be possible when leaving: without a trace / without being detected / with what you came for.",
      "CROW'S EYE: Take 2 non-lethal stress to gain +1D on any action to suppress or negate an incoming threat.",
      "THE THREAD: Once a mission, when you succeed, your chosen ally may immediately make an action roll and share risks/consequences with you (doesn't take their turn)."
    ]
  },

    "MENTOR": {
    name: "AGENDA // MENTOR",
    items: ["Give advice."],
    subitems: ["Let them fail."],
    habilidades: [
      "OVER THE SHOULDER: Allied exorcists gain +1D to lead, intimidate, or give orders to any if you are standing adjacent to them.",
      "EXPERIENCED: 1/mission, if you tell someone how to do something and they succeed, they gain 1 exp.",
      "MEASURED HAND: 1/mission, when you set up an ally and they succeed, both of you relieve 1d3 stress.",
      "THE LONG GAME: 1/mission, delay an ally's hook from filling up until they rest. If they forget and you remind them, you both gain +1 exp.",
      "SECOND OPINION: 1/rest, when a chosen ally fails a roll, they may re-roll but still suffer consequences from the original roll."
    ]
  },

  "MAW": {
    name: "AGENDA // MAW",
    items: ["Turn down an opportunity to satisfy yourself."],
    subitems: ["Indulge."],
    habilidades: [
      "INSATIABLE: Use two consumables as one action, lowering the overall KP cost by 1.",
      "LONG PIG: When you consume the flesh of a sentient being for the first time in a mission, regain 1 psyche burst and relieve 1 sin.",
      "GULLET: Eat without consequence. Poison, inedible objects, etc. do not harm you (outright dangerous things like explosives still hurt).",
      "THE LATE WORM: Acting last in the round of a conflict scene slashes +1 segment on any complication you deal with.",
      "THAT FLEETING TASTE: Pick 1 vice. 1/rest when you partake, relieve 1d3 stress & 1d3 sin. Admin secretly rolls 2d6; on 2-4 you lose this benefit until rolling 11-12."
    ]
  },

  "PERSECUTOR": {
    name: "AGENDA // PERSECUTOR",
    items: ["Challenge your beliefs."],
    subitems: ["Reinforce your beliefs."],
    habilidades: [
      "WITCHFINDER: You always know when something directly in front of you is supernatural or mundane.",
      "JURY, EXECUTIONER: If you reduce an execution talisman to 0, take 1 stress to deal 1 slash which cannot be reduced in any way.",
      "EXHIBIT A: Gain +1D on rolls to convince another individual if you have physical evidence pertaining to the argument.",
      "BROKEN CLOCKS TWICE A DAY: Make a specific claim at briefing. Gain +1D to prove it. If correct, lose bonus but gain 1 psyche burst.",
      "WEIGHTED JUDGMENT: 1/rest, when you publicly shame an individual, regain 1 psyche burst."
    ]
  },

  "SCUM": {
    name: "AGENDA // SCUM",
    items: ["Betray someone's trust."],
    subitems: ["Keep a promise."],
    habilidades: [
      "SCHADENFREUDE: 1/rest, witness an ally's affliction hook fill or intense suffering to relieve 1d3 stress (+1 if self-inflicted).",
      "HEART OF COPPER: 1/mission, take needless, cruel action against the innocent to relieve 1d3+1 sin.",
      "SWINDLE: Roll +1D to deceive/manipulate. If an allied exorcist benefits from this, take 1 non-lethal stress.",
      "LEECH: When an ally uses a consumable, reduce their relief by 1 to relieve the same amount from yourself instead.",
      "DESPISED: The sin must target you with its severe attack if it hasn't used it this mission."
    ]
  },

  "MORTICIAN": {
    name: "AGENDA // MORTICIAN",
    items: ["Take care of those still here."],
    subitems: ["Disrespect the dead."],
    habilidades: [
      "COLD COMFORTS: Comfort an ally after death-related trauma to relieve 1d3 stress (1/ally/mission).",
      "QUIET WORK: Handle corpses without disturbing them. Gain +1D to gain information from a dead body.",
      "MEMENTO MORI: Get the Morgue Kit for free. 1/mission, retrieve an item from this kit for 0 KP.",
      "TAG & BAG: It's always possible for you to transport/conceal a body. Gain +1D on actions to do so.",
      "PALLOR: When a living creature near you dies, delay any psychic/supernatural consequences of their death for a number of rounds/minutes."
    ]
  },

  "ORDAINED": {
    name: "AGENDA // ORDAINED",
    items: ["Preach to the choir."],
    subitems: ["Commit a sin."],
    habilidades: [
      "LAY ON HANDS: Gain +1D to heal/stabilize. 1/scene, a consumable you use on another relieves additional 1d3 stress.",
      "DELIVERANCE: When using the Nail of Abel, for every additional requirement fulfilled beyond the first, remove 1 segment from the sin's talisman.",
      "CONFESSIONAL: During resting, answer 'Have you sinned?'. If sincere, Admin may relieve 1/2/3 sin.",
      "DESTINY'S PLAYTHING: At start, Admin rolls risk die (1-4 difficult, 5-6 moderate) for your mission. Gain +1 exp if you complete it.",
      "FLAMING SWORD OF JUDGMENT: Have a service weapon upgradeable through scrip (+1 max CAT). If lost, you always find it at the end of execution scene."
    ]
  },

  "ZEALOT": {
    name: "AGENDA // ZEALOT (MONITORED)",
    items: ["Purge the unclean."],
    subitems: ["Show mercy to the wicked."],
    habilidades: [
      "ANTHROPOID: Gain +1D on actions that involve the life of mundane humans as collateral damage.",
      "DARWINISM: When a mundane human in front of you dies, gain 1d3 stress.",
      "IRON VEINS: Reduce stress taken from a mundane source by an amount equal to your injuries.",
      "WHEN HEAVEN CALLS: 1/scene, on attack rolls against the supernatural, you may spend psyche bursts to inflict more slashes.",
      "NOT YOUR SAVIOR: 1/rest, ignore a plea for help from a mundane human to erase 1 stress."
    ]
  },

  "DRUDGE": {
    name: "AGENDA // DRUDGE",
    items: ["Clean it up."],
    subitems: ["Make a mess."],
    habilidades: [
      "CLOGGING THE DRAIN: When pressure increases, gain 1 pathos. Gain +1D to set up allies with less pathos than you.",
      "BACKGROUND CHARACTER: Actions that aren't hard/risky blend in; you are unnoticeable while taking them.",
      "THANKLESS JOB: At session end, spend pathos to relieve 1 stress per pathos (Max 3). If spent, gain 1 sin.",
      "THE OTHER SHOE: At start, pick two numbers (1-7). Encounter sin while pressure matches -> gain 1 pathos & 1 psyche burst.",
      "INSURANCE PLAN: At mission end, if you received 2 or more injuries, gain 1d3 scrip."
    ]
  },

  "PIXIE": {
    name: "AGENDA // PIXIE",
    items: ["Bring light to a dark place."],
    subitems: ["Embrace the dark."],
    habilidades: [
      "KIRAKIRA!: Spend 1 KP to pull out a cute accessory. If done 3 times consecutively, the last item is explosive (like a grenade).",
      "SUGARCOAT: Always pass as harmless/non-threatening to anyone the first time they encounter you.",
      "WHIRLING CANDY: 1/scene, make a violent action while spinning/laughing. Describe action before stopping to gain +1D.",
      "PASTEL SMILE: First time you succeed on a social roll, flash a distracting smile, granting next acting ally set-up.",
      "PAPER DOLL: Feel no pain from injuries. Each time you gain an injury, the first roll afterward gains +1D."
    ]
  },

  "IDEALIST": {
    name: "AGENDA // IDEALIST",
    items: ["Hold onto your ideals."],
    subitems: ["Let reality crush your ideals."],
    habilidades: [
      "THE STARS BETWEEN YOU AND I: Select an 'inspiration' ally. They pass hard roll with 2 successes = you relieve stress. They take injury = you take 1 stress.",
      "GREENER GRASSES: Whenever you gain an affliction, every other allied exorcist may tick down their affliction hooks by 1.",
      "GLITTERING HEARTS: When everyone has 1+ injury, the first teamwork roll made this scene gains +1D.",
      "PERSEVERANCE: 1/rest, when you fail to negate a threat, take 2 non-lethal stress to reattempt.",
      "REMEMBER, AND SHE'S SMILING: 1/mission, on brink of death & > half sin boxes -> make hard PSYCHE roll. Success = remove injury."
    ]
  },

  "VICTIM": {
    name: "AGENDA // VICTIM",
    items: ["Play the victim."],
    subitems: ["Take responsibility."],
    habilidades: [
      "DEFEATIST: Pathos cap +2. With 2+ injuries, all risky rolls are hard by default.",
      "DON'T TOUCH ME: 1/rest, refuse offered aid from an ally to relieve 1 stress.",
      "NUMB: 1/mission, ignore a psychic effect that makes a roll hard.",
      "DAMSEL: Allied exorcists always gain +1D on rolls to save you from danger.",
      "PLEASE, JUST THIS ONCE...: 1/mission, add +2D to hard & risky roll. Pass = relieve 1d3 stress, 1 sin, lose ability. Fail = take 1d3+2 stress."
    ]
  },

  "QUEENBEE": {
    name: "AGENDA // QUEENBEE",
    items: ["Earn their respect."],
    subitems: ["Demand their respect."],
    habilidades: [
      "WARDROBE: Aesthetic options cost 0 scrip. Gain access to Expanded Aesthetics (Fancy Shoes, Make Up, Fancy Undergarments, Handbag).",
      "BACKHAND: 1/scene, when insulted/challenged, gain +1D on the first action to get back at them.",
      "LACKEY: Appoint a Lackey at start. They gain +1D on set-up rolls for you. If you fail the subsequent roll, both take 1d3 stress.",
      "MEAN GIRL: Actions to bully or degrade another person can never be hard or impossible for you.",
      "FLAWLESS: Roll with 3+ 6s -> relieve 1 sin. Fail a roll -> take 1 sin."
    ]
  },

  "CHEATER": {
    name: "AGENDA // CHEATER",
    items: ["Keep it above the table."],
    subitems: ["Cheat."],
    habilidades: [
      "BLEND IN: Impossible to detect in darkness until you make an aggressive action.",
      "SHOW OFF: Perform acrobatic maneuvers without hard rolls and never suffer stress from falling.",
      "YOUR NEXT LINE IS: 1/rest, induce someone to say a specific non-harmful phrase.",
      "WILL OF REBELLION: 1/hunt, use divine agony during overflow to erase sin equal to Pathos released (cannot gain pathos for rest of hunt).",
      "ERROR PATCH: 1/hunt conflict, if attacked by a roll of 1, beg them not to. They create a complication instead of dealing stress (doesn't stop severe attacks)."
    ]
  },

  "DREAMER": {
    name: "AGENDA // DREAMER",
    items: ["Take it easy."],
    subitems: ["Work through the pain."],
    habilidades: [
      "HONK SHOOO: 1/scene, yawn during a non-hostile interaction to make a human drowsy.",
      "JUST 5 MORE MINUTES: 1/rest, after suffering stress, pass out on the floor and spend 1 rest dice as if resting.",
      "MR CUDDLES: Pick a teddy bear at start. Rest alongside it to erase 1 sin.",
      "OVERTIME: Roll a 1 -> spend a rest dice to turn it into a success.",
      "BEAUTY NAP: Every rest scene, reroll your rest die by clearing 1 pathos and pick highest."
    ]
  },

  "JESTER": {
    name: "AGENDA // JESTER",
    items: ["Make light of a dark situation."],
    subitems: ["Give in to despair."],
    habilidades: [
      "UNPREDICTABLE: Humans can never understand you fully. Gain +1D to impress, surprise, or scare a human.",
      "LAUGH TRACK: When you roll a 1, all allies in CAT range erase 1 Stress.",
      "I STILL GOT IT!: At 0 bursts, pretend to spend one. If called out -> they erase 2 sin, you suffer 3 sin. If you actually have it -> gain 1 burst, inflict 2 sin.",
      "CHAOS, CHAOS!: Roll a skill at 0 -> suffer 1 sin to roll 1d3+1. Use result as your skill amount.",
      "GLAD I WASN'T THAT GUY: 1/hunt, ignore instant death. Explode into blood but reappear behind killer."
    ]
  },

  "ACE": {
    name: "AGENDA // ACE",
    items: ["Display utter perfection."],
    subitems: ["Fail."],
    habilidades: [
      "I AM BETTER THAN YOU: (Gain free). +1 CAT when setting someone up to benefit only you. +1d to a skill (can exceed 3D). If you fail/fall to death's door, lose agenda and 3 sin boxes."
    ]
  },

  "NEWBORN": {
    name: "AGENDA // NEWBORN",
    items: ["Break through the limitations of your powers."],
    subitems: ["Make the sea grow further."],
    habilidades: [
      "PREDISPOSITION: Defy fate -> clear 2 injuries. Sin overflow -> clear 1 injury. All rolls hard until rest.",
      "CRADLE OF STYGIAN WATERS: During rest, spend rest dice to grant +1 Psyche Burst to ally (up to 4).",
      "SWIMMING INSTINCTS: +1D PSYCHE investigating paranormal. During overflow, +1D in all blasphemy usages.",
      "PURPLE BLOODED: 1/rest, at 0 bursts and affected by negative psychic power, recover 1 burst and take 1 sin.",
      "STARE INTO THE ABYSS: Gain sin mark via overflow -> +1D to skill up to 3D. Cannot gain 6th mark ability."
    ]
  },

  "TRAITOR": {
    name: "AGENDA // TRAITOR",
    items: ["Take fate into your own hands."],
    subitems: ["Betray."],
    habilidades: [
      "MY NEW BEGINNING: (Gain free). At a climatic moment, reveal agenda and betray allies using Rogue Binder sheet. If you escape, become a bounty target."
    ]
  },

  "SHARK": {
    name: "AGENDA // SHARK",
    items: ["Defy authority."],
    subitems: ["Promote meaningful change."],
    habilidades: [
      "ARTISAN OF BLOODIED NOSES: Humans you fight/knock out get concussions/amnesia.",
      "PSYCHOLARS: Conflict -> play a song. 1/round hype someone up (+1D, free).",
      "BUST: Conflict -> predict consequence of an action. If correct, split consequences.",
      "REBEL BROTHERHOOD: Alternative style humans amicable towards you, police suspicious.",
      "BITE THE HAND THAT FEEDS: Clothes stay between hunts but look beaten up. CAIN docks 1 scrip."
    ]
  },

  "LEGION": {
    name: "AGENDA // LEGION",
    items: ["Hold the group together."],
    subitems: ["Separate the group forcefully."],
    habilidades: [
      "APES TOGETHER STRONG: If leader in teamwork, only you take consequences for failure.",
      "GOD RACE: Take 1d3+1 stress to set up an ally without spending your action.",
      "UNIONIZED EFFORT: Mission end -> CAIN pays min 5 scrip regardless. If fail, docked for cleanup.",
      "NO ONE LEFT BEHIND: Session end -> recount saving an exorcist to grant them 1 xp.",
      "THE HELM: Defend an allied exorcist with 1+ injuries -> roll +1D and take highest."
    ]
  },

  "YESMAN": {
    name: "AGENDA // YESMAN",
    items: ["Suck up to someone."],
    subitems: ["Stand up for yourself."],
    habilidades: [
      "PYRAMID SCHEME: Enter a room and immediately know who is in control of it.",
      "MIDDLE MAN: 1/hunt, delay an enemy's reaction after an ally's turn until after your action.",
      "PAWN: 1/scene, set up someone and take any/all consequences they would take.",
      "BLANK SEED: Pick an ally. Telepathically communicate for the duration of the hunt.",
      "LOOSE LIPS: 1/hunt, know what tension move the Admin used when tension talisman filled."
    ]
  },

  "HUMAN": {
    name: "AGENDA // HUMAN",
    items: ["Hold your ground."],
    subitems: ["Give up the fight."],
    habilidades: [
      "FIRST ROCK: 1/mission, first mundane action in conflict is not hard, but take 1d3 stress if it fails.",
      "DETERMINATION: 1/rest, when you would take an injury, gain a random affliction instead.",
      "PAIN TAKER: With 2+ injuries, reduce external stress by 1. Cleared if injuries heal.",
      "LOCKED-IN: First time dropping to brink of death -> +1D all actions this scene, use DIVINE AGONY again.",
      "RED FLASH: 1/session, risk dice rolls 6 naturally -> deal 1 slash to any talisman."
    ]
  },

  "GHOST": {
    name: "AGENDA // GHOST",
    items: ["Don't attract attention."],
    subitems: ["Attract unwanted attention."],
    habilidades: [
      "UNSEEN PRESENCE: When first noticed in a scene, cannot be recognized for one action.",
      "SMOOTH CRIMINAL: Take no stress at end of conflict -> heal 1d3 stress of an ally.",
      "SOMEBODY I USED TO KNOW: 1/mission, NPC from the past remembers you negatively. Gain +1D to reconnect.",
      "BODY DYSPHORIA: Take 1d3 sin to gain benefit of ally's sin mark ability for one scene.",
      "INVISIBLE: First time you take stress in conflict, reduce it by -2."
    ]
  }
};

// ============================================================================
// 8. SIN MARKS (MARCAS DE PECADO)
// ============================================================================
export const sinMarks = {
  "EYES": {
    titulo: "1. EYES",
    apariencia: "Black or altered sclera, white iris, split, slit, or duplicate pupil.",
    habilidades: {
      1: "You can see clearly up to extreme distance, as if you could 'zoom in' your vision.",
      2: "You can see through walls and nonliving matter in short distance.",
      3: "When closed, you can sense the ambient emotional state of nearby humans or exorcists. Once a hunt, gain +1D when acting on this.",
      4: "Once a hunt, you can momentarily paralyze a human by merely looking at them. The effect lasts until you break eye contact, a minute passes, or either of you suffer harm.",
      5: "You can see clearly in the dark and are unaffected by darkness, weather, or obscurement.",
      6: "Gain +1D to Surveillance or Investigation. This could put you up to 4D base."
    }
  },
  "JAW": {
    titulo: "2. JAW",
    apariencia: "Split or extended jaw, pharyngeal jaw, fangs, black tongue, viscous saliva.",
    habilidades: {
      1: "You can spit black venom up to short distance. It's a mundane ranged weapon with about the same effectiveness as a pistol.",
      2: "You can gain 1d3 sin to re-roll any roll requiring speech, taking the second result as final.",
      3: "You can whisper short messages into the wind of 6 words or less that a target of your choice can hear in their ear within long distance. The target cannot reply.",
      4: "You gain +1D when negotiating with, commanding, or convincing humans.",
      5: "Once a hunt, you can give a short, one word command to a human, who then immediately attempts to follow it to the best of their ability. Humans will not obey obviously harmful commands.",
      6: "Gain +1D to Authority, Connection, or Negotiation. This could put you up to 4D base."
    }
  },
  "BACK_OR_CHEST": {
    titulo: "3. BACK OR CHEST",
    apariencia: "Spines, lesions, skin discoloration or warping, rapid regeneration, hardened or loose skin or scales, vestigial wings, extra ribs.",
    habilidades: {
      1: "You can roll an extra resting die while resting. If you do, gain the same amount of sin.",
      2: "You no longer need to breathe. You are no longer affected by mundane toxin or poison. You cannot become intoxicated by alcohol.",
      3: "When you rest, you can gain 1d3 sin to remove an affliction or hook.",
      4: "You have a chance of ignoring any injury (roll a d6, ignore on a 6).",
      5: "Automatically erase 1 stress when pressure increases.",
      6: "Gain +1D to Conditioning. This could put you up to 4D base."
    }
  },
  "ARMS_OR_HANDS": {
    titulo: "4. ARMS OR HANDS",
    apariencia: "Claws, split hand or arm, extra arm, twisting skin or muscles, discoloration, extra fingers.",
    habilidades: {
      1: "You can gain 1d3 sin when performing a feat of physical strength to increase the CAT of that feat by +2.",
      2: "Once a hunt, you may merge any single mundane weapon or item you could hold into your flesh, able to conceal or produce it at will.",
      3: "Once a hunt, you can dissolve all non-living matter in a cube about 1/2 CAT size into a black sludge with a touch of your third (ring) finger.",
      4: "Once a hunt, you can gain 1d3 sin to morph your arm or hand into a melee weapon for a scene. It is a supernatural melee weapon of 1/2 CAT potency.",
      5: "You can re-roll any force or interfacing roll, taking the second result as final. If you do, gain 1d3 sin.",
      6: "Gain +1D to Force or Coordination. This could put you up to 4D base."
    }
  },
  "SKIN_HAIR_LEGS": {
    titulo: "5. SKIN, HAIR, OR LEGS",
    apariencia: "Major discoloration or bleaching, transparent skin, warping of gait, digitigrade or multiple legs, patchiness, change in hair color.",
    habilidades: {
      1: "You can gain 1d3 sin to leap up to an object CAT size in height without rolling. You can do this as part of an action roll.",
      2: "While touching them with your bare flesh, you can climb or walk on walls as though they were flat surfaces.",
      3: "You have +1D when running or sprinting on open ground, such as a road.",
      4: "You can gain 1 sin during an action roll to glide a long distance through the air as part of the action. You have to start at height to gain this benefit.",
      5: "You can gain 1d3 sin to go completely invisible to mundane perception for the duration of an action roll.",
      6: "Gain +1D to Covert or Interfacing. This could put you up to 4D base."
    }
  }
};

export const virtudesData = {
  "JUSTICE": {
    titulo: "THE EXECUTIONER",
    color: "#ec407a",
    strictures: [
      "You cannot disobey orders from a superior.",
      "Always roll 0D on actions you believe would break the law."
    ],
    bondAbilities: [
      "0: Gain an extra xp trigger: Did you uphold the dogma of CAIN?",
      "I: Gain the Law blasphemy. You can use it once a hunt.",
      "II: If you executed a sin rather than sparing it, then lower sin by 1 after halving it. If you spared a sin or failed to execute it, increase sin by 1d3 after halving it instead.",
      "III: You always gain the last effect of Law for free (make something specific less hard or risky)."
    ],
    highBlasphemy: "LAW: Create a 'Court' within a CAT+1 area. Alter physical reality according to the chosen terms."
  },

  "CHASTITY": {
    titulo: "THE RESTRAINT",
    color: "#e91e63",
    strictures: [
      "You cannot engage in immodest or indecent acts.",
      "You always roll 0D on actions involving skin-to-skin contact with another human or exorcist."
    ],
    bondAbilities: [
      "0: You can force humans to be unable to make skin contact with you, always hovering at least 2 inches away. You may do this once a mission and it lasts until rest.",
      "I: Gain the Iron Maiden blasphemy.",
      "II: Gain +1 customization for free at the start of each mission for your Iron Maiden.",
      "III: When using Iron Maiden and answering “yes” on all three questions, you summon it exactly where you want it. If using this offensively, it deals a number of slashes equal to your ½ CAT."
    ],
    highBlasphemy: "IRON MAIDEN: Summon a psychokinetic suit of armor through orbital deployment."
  },

  "SOBRIETY": {
    titulo: "THE RESOLUTE",
    color: "#ff9800",
    strictures: [
      "You cannot consume intoxicating substances.",
      "You always roll 0D on actions taken to avoid immediate pain."
    ],
    bondAbilities: [
      "0: You never upset another individual when turning them down: offers, substances, advances, or otherwise.",
      "I: Gain the Clarity power. You may use it once per mission.",
      "II: You gain the ability to borrow scrip from other exorcists. Once per mission, breaking your first stricture relieves 1 sin.",
      "III: You gain access to Lucidity of the Broken Mind. You may only activate it when you are on the brink of death and it persists afterwards as a permanent passive."
    ],
    highBlasphemy: "CLARITY: Enter a supernatural danger-response state through extreme pain."
  },

  "ABSOLUTION": {
    titulo: "THE MOURNER",
    color: "#f4511e",
    strictures: [
      "You cannot commit acts of cruelty or prolong suffering.",
      "You always roll 0D on actions that place civilians or innocents in harm's way."
    ],
    bondAbilities: [
      "0: When someone tries to confess the truth to you, you can always hear it, regardless of distance, physical, or psychic barriers.",
      "I: Gain the Guillotine power. You may use it once per mission.",
      "II: You may take 2 non-lethal stress to gain +2D on any roll to connect to, empathize with, or get closer to any other individual.",
      "III: You may use Guillotine multiple times in a mission. For every time after the first you must sacrifice an existing limb of your choice. If you have no more limbs to sacrifice, your body disappears after the blasphemy resolves. Make a new exorcist."
    ],
    highBlasphemy: "GUILLOTINE: Summon the Sin Guillotine to instantly destroy an area."
  },

  "FAITH": {
    titulo: "THE TIMID",
    color: "#ffffff",
    strictures: [
      "You cannot harm anyone.",
      "You always roll 0D on rude or discourteous actions."
    ],
    bondAbilities: [
      "0: Once a hunt, if you are able to eat sweets, you can relieve 1 sin.",
      "I: You gain the Null blasphemy. You can use it once a hunt.",
      "II: Sin overflow only reduces your sin overflow cap by 1 instead of 2.",
      "III: When you so choose, your Null Blasphemy becomes the Immaculate Defiance of Heaven. This choice is irreversible."
    ],
    highBlasphemy: "NULL: Complete immunity to psychic phenomena."
  },

  "PRUDENCE": {
    titulo: "THE NEGOTIATOR",
    color: "#2196f3",
    strictures: [
      "You must honor every agreement you make.",
      "You always roll 0D when choosing violence over negotiation."
    ],
    bondAbilities: [
      "0: When you shake hands with a willing human on a deal or promise, if someone breaks it, they suffer instant death. This applies to you, and both you and your target are aware of the effects.",
      "I: Gain the Shake blasphemy. You can use it once a hunt.",
      "II: Your rank 0 ability now applies to exorcists and sins.",
      "III: You can use Shake once again during a hunt, but if you do, the GM picks the game."
    ],
    highBlasphemy: "SHAKE: Force participants to obey the rules of a game."
  },

  "HOPE": {
    titulo: "THE DREAMER",
    color: "#9c27b0",
    strictures: [
      "You cannot draw attention to yourself.",
      "You always roll 0D on setup actions."
    ],
    bondAbilities: [
      "0: Once a mission, you can re-roll any action taken in stealth or to avoid notice, taking the second result as final.",
      "I: Gain the Veil blasphemy. You can use it once a mission.",
      "II: Mundane humans always forget you were there if you are out of sight for 77 seconds or more. You cannot turn this ability off.",
      "III: You can use Veil to erase memory for longer periods."
    ],
    highBlasphemy: "VEIL: Erase memories on a massive scale."
  },

  "FORTITUDE": {
    titulo: "THE DISASTER",
    color: "#d32f2f",
    strictures: [
      "You cannot pass up an opportunity to fight.",
      "You always roll 0D when choosing to talk instead of acting."
    ],
    bondAbilities: [
      "0: You never roll 0D for inflicting harm or violence (always roll at least 1D).",
      "I: Any amount of harm you inflict is instantly fatal to humans.",
      "II: You gain the Strength blasphemy. You can use it safely once a hunt. If you use it a second time, when the scene ends, you rip apart from the inside and suffer instant death.",
      "III: You can safely use Strength a second time."
    ],
    highBlasphemy: "STRENGTH: Gain physical abilities equal to your CAT."
  },

  "CHARITY": {
    titulo: "THE TWINS",
    color: "#673ab7",
    strictures: [
      "You cannot participate in indecent acts."
    ],
    bondAbilities: [
      "0: You can engage in telepathy with any single exorcist you have skin-to-skin contact with.",
      "I: Gain the Entwine blasphemy.",
      "II: At the start of a mission, you can pick an agenda ability from any other party member. For the rest of the mission, you can use this agenda ability as your own.",
      "III: Powers that target ‘self’ can now target any exorcist you are Entwined with."
    ],
    highBlasphemy: "ENTWINE: Share your mind and body with another exorcist."
  },

  "PATIENCE": {
    titulo: "THE CYNIC",
    color: "#00ff66",
    strictures: [
      "Never lose your cool; keep a level head.",
      "Always roll 0D whenever you take something seriously."
    ],
    bondAbilities: [
      "0: Once a scene, you may replace any skill you have 0 points in with PSYCHE. If you do so, suffer 1 sin, and if the action wasn't risky before, it is now.",
      "I: Gain the Tome blasphemy. You can create an engraving for it once a mission.",
      "II: You can create two engravings for your Tome per mission.",
      "III: When you enter sin overflow, you are able to use any engraving on your Tome once more, regardless if they have been chosen for this hunt or have already been used once."
    ],
    highBlasphemy: "TOME: Summon a psychic artifact capable of storing abilities through Engravings."
  }
};

  // ============================================================================
// 9. QUIRKS (MODIFICADORES DE BLASFEMIAS)
// ============================================================================
export const quirksData = {
  "TENSION": [
    {
      titulo: "LEAD SOUL",
      reemplaza: "Iron Soul",
      descripcion: "Your body is suffused with tension fields that make you extremely dense, heavy, and tough.[cite: 6] Your weight is tripled and only forces 2 categories higher than your current category can move you against your will.[cite: 6] Your unarmed strikes count as service weapons (and can be upgraded).[cite: 6] In addition, you can only take a maximum of 1 stress from falling or impacts from vehicles or objects, no matter the category.[cite: 6] In return, actions that require you to move quickly are hard for you by default.[cite: 6]"
    },
    {
      titulo: "STEEL SOUL",
      reemplaza: "Iron Soul",
      descripcion: "You specialize in projecting tension fields over bladed weapons.[cite: 6] You gain the Severance power for free (even past the cap of 5 powers).[cite: 6] You always use it at +1 CAT.[cite: 6] However, you can only use it while wielding a bladed weapon in one or both hands.[cite: 6] Additionally, you can project a psychic cutting force at short range by rolling PSYCHE.[cite: 6] This doesn't cost a psyche burst but doesn't have enough force to significantly harm someone - enough to sever a strap, cord, or cause minor cuts.[cite: 6]"
    },
    {
      titulo: "SILVER SOUL",
      reemplaza: "Iron Soul",
      descripcion: "Your body is infused with psychic fields that are stronger when you follow your convictions, and weaker when you don't.[cite: 6] When you end a conflict scene, you automatically erase 1 stress if you followed any agenda item in that scene.[cite: 6] If you didn't follow any, gain 2 nonlethal stress instead.[cite: 6]"
    }
  ],
  "FLUX": [
    {
      titulo: "CLOCK STOPPER",
      reemplaza: "Steal Time",
      descripcion: "You can use the Stop power without spending any psyche bursts, lasting a full minute, and it does not cause temporal instability.[cite: 6] Using the power this way 'steals time' from your future lifespan and supernaturally ages you.[cite: 6] Draw an actual clock on your sheet, starting at 12:00 noon, then advance time by 1d3 hours.[cite: 6] Also advance the clock by 1 hour if you suffer sin overflow, or you may advance it any time you would gain temporal instability (1 hour for 1 temporal instability).[cite: 6] This clock cannot be affected in any other way.[cite: 6] Each hour from 12-5pm ages you 1d3 years.[cite: 6] Each hour from 6-9 ages you around 1d6+2 years, and each hour from 10-12 ages you around 2d6+8.[cite: 6] This has no effect on your abilities.[cite: 6] At midnight, you die of old age (this cannot be ignored).[cite: 6] Once a hunt, without spending a psyche burst, you may cause a temporal fracture when undertaking any course of action.[cite: 6] This fracture ends when an action roll is made, when you would die or suffer sin overflow, or after exactly 777 seconds have expired in the fiction.[cite: 6] This activity takes place in an alternate timeline, in which everything is otherwise exactly the same.[cite: 6] When the fracture expires, you revert to the main timeline, undoing all outcomes, resources spent, harm taken, or consequences, but keeping any knowledge or memory from the alternate timeline.[cite: 6] You or an ally may take +1D on the next roll that takes advantage of this information.[cite: 6] Then play forward as normal.[cite: 6]"
    }
  ],
  "ARDENCE": [
    {
      titulo: "VOID FURNACE",
      reemplaza: "Inner Furnace",
      descripcion: "Your powers focus on the cold at the end of the universe, the fathomless emptiness of entropy.[cite: 6] Pallor: You are always cold to the touch and can't be warmed up.[cite: 6] You can't suffer negative effects or harm due to cold weather or temperature (even extreme cold), but you still feel it.[cite: 6] You subtract 1 from all your resting rolls if the area where you are resting isn't warm.[cite: 6] Void Affinity: No power you take can ever produce heat.[cite: 6] Rise from Abyss: Your powers from this blasphemy increase in potency increase the closer you are to death.[cite: 6] They gain +1 CAT in all capabilities if you have an injury, a further +1 CAT if you have two or more, and a further +1 CAT if another exorcist has died this mission.[cite: 6] Collapse: If you die, your body snap freezes and begins collapsing into a non-space.[cite: 6] Touching it without protection can inflict incredible harm from the cold (around 3-4 stress).[cite: 6] It will require special removal by CAIN, therefore it cannot be recovered by your compatriots.[cite: 6] Replace Fury with BLACK MATTER (Instant Long): You instantly disperse heat in an area, creating a killing flash freeze at a location in range with a blast area up to CAT.[cite: 6] This inflicts harm on anything living in the area and instantly freezes liquids and environments, causing damage.[cite: 6] Roll PSYCHE for its effects, and only spend a psyche burst on success.[cite: 6] When you use this power, you may inflict 1 nonlethal but irreducible stress on yourself to gain +1D on the roll as your body partly freezes over.[cite: 6] If you do, increase the nonlethal stress suffered the next time you use this power by +1.[cite: 6] This effect stacks but resets when you rest.[cite: 6] Replace Sabre with NIHIL (Instant, Melee): By placing your palms outwards, you release a terrifying annihilative force at hand's reach affecting a base 1/2 CAT area immediately adjacent to you.[cite: 6] Roll PSYCHE for its effects, and only spend a psyche burst on success.[cite: 6] This force is tremendous but slow, giving it the following: It gains +2D when rolling to blast through immobile targets (living or nonliving), walls, constructions, or inanimate objects.[cite: 6] Unless you are set up by another exorcist, using this power when a roll is risky is always hard.[cite: 6]"
    }
  ],
  "TONGUE": [
    {
      titulo: "TABOO",
      reemplaza: "The Word",
      descripcion: "Certain words are banned for you.[cite: 6] When you, the character or the player, speak those words (even inadvertently) in any voice louder than a whisper, resolve any powers triggered by your speech, then it inflicts a supernatural destructive shockwave on everything other than you in a CAT+1 area centered on you (roll PSYCHE for effects, including harm, etc), and temporarily deafens everyone in that area.[cite: 6] Your voice is blown out and your character is unable to speak or use powers from any blasphemy until you rest.[cite: 6] Banned words: Sin, Cain, the name of any blasphemies or blasphemy powers, including your own, the name of a sin type (ogre, lord, etc).[cite: 6]"
    }
  ],
  "VECTOR": [
    {
      titulo: "AXIS",
      reemplaza: "Brake",
      descripcion: "Your powers rely on rotational velocity.[cite: 6] Inscribe Axis: The Fling and Current powers from this blasphemy moving things either clockwise or counter clockwise around you or a point you choose in hand's reach, instead of in a straight line.[cite: 6] The range of these abilities instead becomes the radius of this circular path.[cite: 6] Holy Chakra: You may roll 1d6 when an object or projectile equal or lower than your CAT would impact you.[cite: 6] If you roll a 4+, it instead orbits harmlessly around you and away from you, missing you and inflicting a max of 1 stress.[cite: 6] If successful, lose the use of this passive until you rest.[cite: 6]"
    },
    {
      titulo: "RAIL",
      reemplaza: "Brake",
      descripcion: "When moving, you automatically increase your own velocity.[cite: 6] All your own movement (not movement granted to others), is +1 CAT higher, including movement without your powers.[cite: 6] You can 'skate' on a small bubble of vectorized air underneath your feet, allowing you to move across water or slippery surfaces.[cite: 6] However, none of your powers work if you are unable to move while using them.[cite: 6]"
    }
  ],
  "GATE": [
    {
      titulo: "STROLL",
      reemplaza: "Pocket",
      descripcion: "Once a scene, without spending a psyche burst, you can attempt to teleport yourself to a point in short distance you can see (even just partly) with enough space for you to arrive by rolling 1d6.[cite: 6] On a 3+, you are successful.[cite: 6] On a 1-2, you teleport anyway to a point in range, but the Admin tells you where you end up.[cite: 6]"
    },
    {
      titulo: "RUMMAGE",
      reemplaza: "Pocket",
      descripcion: "Once a scene, you can spend 1 kp to pull a random item out of a space that an item could be stored (clothing, suit pocket, in a desk drawer, etc).[cite: 6] This only works if you are not looking while you're pulling the item out.[cite: 6] The item that comes out may not necessarily logically fit the space, but comes out anyway.[cite: 6] Roll 1d6, then the Admin picks something from the rolled list.[cite: 6]"
    }
  ],
  "SMOTHER": [
    {
      titulo: "DIGIT",
      reemplaza: "Absentia",
      descripcion: "You can instantly (and cleanly) lose a finger to gain +1D and +1 CAT to any power when you use it.[cite: 6] It disappears as if it had been cut off a long time ago.[cite: 6] Roll 1d6 (2-3: left hand, 4-5 right hand).[cite: 6] If you run out of fingers on one hand, you automatically lose fingers on the other.[cite: 6] If you roll a 1, you lose another finger and roll again (this can keep going!).[cite: 6] If you roll a 6, you can choose which hand you lose a finger on.[cite: 6] Gain -1D on any rolls that would require using the affected hand until the next hunt, when you have time to adjust to the disability.[cite: 6] If you have no fingers left, you lose your head instead and suffer (gruesome) instant death, which cannot be ignored.[cite: 6]"
    },
    {
      titulo: "BAN",
      reemplaza: "Absentia",
      descripcion: "Gain the Abstract power from this Blasphemy for free (even the limit of 5 powers).[cite: 6] You can now use it once a hunt to affect a single human or exorcist, leaving them an unrecognizable blur and preventing them from taking action.[cite: 6] They recover if taking harm or if the scene passes.[cite: 6] Roll PSYCHE for effects and only spend a psyche burst on success.[cite: 6] Take or grant +1D on the next action taking advantage of this as normal.[cite: 6]"
    }
  ],
  "TRACK": [
    {
      titulo: "CATCH VIBE",
      reemplaza: "Adds to existing passive",
      descripcion: "Your starting playlist is smaller (4 tracks).[cite: 6] However, you can add or swap in and out any (real life) music track played during the session by you, your GM, or any of the players into your active playlist for the remainder of the hunt, or any music track played diagetically (in the game).[cite: 6] This could push it up to 10 tracks.[cite: 6]"
    }
  ],
  "EDIT": [
    {
      titulo: "ALTER",
      reemplaza: "Mimic",
      descripcion: "When you rest or go to sleep, you disappear and are replaced by a different version of yourself with similar memories.[cite: 6] These versions of yourself rotate in from another reality where this power activated.[cite: 6] Your appearance changes as if you used the Mimic passive.[cite: 6] Choose one: You are holding something small but useful (a tool, a weapon, a key, a map).[cite: 6] You have faint memories of a piece of information pertinent to the current investigation.[cite: 6] Ask the GM a yes or no question about the current hunt and get a truthful answer.[cite: 6] You are slightly less stressed (-1 stress) than your current version.[cite: 6]"
    },
    {
      titulo: "SCENERY",
      reemplaza: "Mimic",
      descripcion: "Once a scene, when using any power from this blasphemy, if you can pull from a work of art nearby, it does not cost a psyche burst.[cite: 6] The same work of art does not work twice in the same hunt, and the quality of the end result is dependent on the quality of the artwork.[cite: 6]"
    }
  ],
  "WHISPER": [
    {
      titulo: "THE FUTURE RULES!",
      reemplaza: "Adds to Shadow",
      descripcion: "You cannot die, except from causes which aren't ignorable.[cite: 6] If you would die, you miraculously survive in an improbable way, pass out, and come to consciousness at the start of the next scene with 1 remaining injury and half your stress full.[cite: 6] However, roll 1d6 at the end of each mission you complete.[cite: 6] On a 1, foreboding doom sets in, and you become certain that the next mission is the one you die on.[cite: 6] Increase the range of this number by +1 for each mission it doesn't trigger (so the next time would be on a roll of 1-2).[cite: 6] While you are affected by foreboding doom, you lose your ability to ignore death and suffer instant death instead any time you suffer an injury.[cite: 6] You can defy this fate as normal.[cite: 6]"
    }
  ],
  "BIND": [
    {
      titulo: "WRETCHED HOST",
      reemplaza: "Sin Binding",
      descripcion: "You don't have a bound sin.[cite: 6] Instead, you are a former type II sin host, where the sin is fused to your flesh and is part of you.[cite: 6] You gain the Surrender blasphemy power for free, it loses the charm tag, and its effects can stack up to three times on you.[cite: 6] Instead of costing Psyche burst, it always costs 1 sin to activate.[cite: 6] All powers that would apply to your sin instead apply to you, and physically transform you.[cite: 6]"
    },
    {
      titulo: "SIN STRIKE",
      reemplaza: "Complements Base Abilities",
      descripcion: "Instant, Short. You can command an active sin to attack by spending a psyche burst as long as both your sin and its target are in range, and you can communicate with it.[cite: 6] Roll PSYCHE for its effects.[cite: 6] The attack has supernatural potency.[cite: 6]"
    },
    {
      titulo: "SIN EVOLVE",
      reemplaza: "Complements Base Abilities",
      descripcion: "Your bound sins increase in ability as you gain category.[cite: 6] CAT 2+: Your sins gain the ability to speak and develop a humanlike intelligence.[cite: 6] Only psychically sensitive people can hear them.[cite: 6] CAT 3+: Your sins can take on a humanlike form, or take on a larger animal-like form, or switch between these forms.[cite: 6] Both forms are still only visible to exorcists and other sins, and are purely aesthetic.[cite: 6] CAT 4+: Your bound sins can appear visible and audible to humans.[cite: 6] Graceless humans typically find this traumatic (roll PSYCHE for any effects).[cite: 6] CAT 5+: You can have two active sins out at once.[cite: 6] Any action you take with them must apply to one or the other.[cite: 6] Failing to absorb stress for an action taken by a sin banishes both of them.[cite: 6]"
    },
    {
      titulo: "MENAGERIE",
      reemplaza: "Complements Base Abilities",
      descripcion: "When you defeat a sin during a hunt, you may bind it as a new bound sin during a rest.[cite: 6] This applies even for minor sins or foes with the type 'sin', such as Traces.[cite: 6] Doing so typically requires approval from the Temerity Office of Stability (which can sometimes be waived).[cite: 6] A captive sin is mechanically identical to your original bound sin but may differ in aesthetics and personality.[cite: 6] You can swap your active bound sin in and out, including your original bound sin, and keep up to six.[cite: 6] Inactive sins retract into a dormant state inside your sin seed.[cite: 6]"
    }
  ],
  "WIRE": [
    {
      titulo: "WORM",
      reemplaza: "Main Artery",
      descripcion: "You can produce light reading material (novels, magazines, etc) at will, without costing KP, though it dissolves after a few minutes of losing contact with your body.[cite: 6] In addition, all wire powers apply to books instead of computers or phones and can be used with books.[cite: 6] When you'd produce a computer terminal with Terminal or Deck, you instead produce an appropriate book (almanac, history book, encyclopedia, comic book, etc), including from people's bodies.[cite: 6] Surge works with books (you must have read or at least be familiar with the destination book), and Disk turns your target into a book.[cite: 6] Call creates a duplicate journal on both you and your target if the target picks up.[cite: 6] Writing in the journal causes the writing to supernaturally and instantly appear on the duplicate, regardless of distance.[cite: 6]"
    }
  ],
  "PALACE": [
    {
      titulo: "RECLUSE",
      reemplaza: "Sanctum",
      descripcion: "Only you can enter your palace (with the exception of the bar power, and psychic doubles, such as from parlor).[cite: 6] It grants no resting benefits, but otherwise functions as the normal Sanctum power.[cite: 6] In addition, you can enter it any time you like by concentrating for a few moments.[cite: 6] When you enter your palace, you physically disappear and are replaced by a palace port, which is a small reflective object.[cite: 6] Historically, these have been things like gemstones, mirrors, or basins of water, but in modern times have sometimes become things like phone screens, laptops, or portable video game consoles.[cite: 6] Outside observers, including mundane humans can see and talk to you inside your palace, though your voice and apperance may seem distant or distorted.[cite: 6] While inside your palace, you can use powers from this blasphemy normally to affect the outside world.[cite: 6] You remain in the palace until you voluntarily leave.[cite: 6] If the object is damaged, you are shunted out, take stress as if you were targeted by that damage, and you cannot re-enter until you rest.[cite: 6] The port can be supernaturally repaired during a rest at no cost.[cite: 6]"
    },
    {
      titulo: "MANIFOLD",
      reemplaza: "Sanctum",
      descripcion: "Your palace functions as the normal Sanctum power, except: Once a hunt, when you open any door or cross any threshold, you can instead open a door to a single room of your choice in your palace, physically manifesting it.[cite: 6] Doing so does not require spending a PSYCHE burst.[cite: 6] Opening any door out of this room opens and connects to a random door nearby, determined by the GM.[cite: 6] The space inside your palace could be larger than is physically possible from the outside.[cite: 6] When you use any palace power, including its passive, you must physically manifest the corresponding part of your palace as part of that power, as prior, though you can do this any number of times.[cite: 6] If you don't have a door on hand to do this with, you can't activate the power, though any door will qualify (car doors, microwave or fridge doors, etc).[cite: 6] Other beings can enter your manifested palace rooms, even those hostile to you.[cite: 6] The rooms stops existing when you are no longer physically inside or are outside and let go of the door handle, and push out anyone or anything from the outside reality when they collapse back into their original form.[cite: 6]"
    }
  ],
  "JAUNT": [
    {
      titulo: "HOLLOW",
      reemplaza: "Ghostwire",
      descripcion: "You specialize in the incorporeal remnants of psyche.[cite: 6] You can use the Geist blasphemy power without spending a psyche burst, once between rests.[cite: 6] If you have only one passenger from the Passenger power, they can now use psychic powers using your body, and you can use powers normally.[cite: 6] When they use a power, you take any effects or consequences as if you used the power, though they spend any resources (sin, bursts, etc).[cite: 6] These powers immediately end if your passenger exits.[cite: 6]"
    },
    {
      titulo: "CORPUS",
      reemplaza: "Ghostwire",
      descripcion: "You specialize in the bodies of the recently deceased.[cite: 6] Once a scene, when you touch a corpse, you can tell exactly how long ago it died, and get brief visions of its death, granting you +1D when next you act on the answers in the same scene.[cite: 6] Additionally, you can use the possession power on corpses without spending a psyche burst, and you can use the desecrate power on living, but unconscious humans.[cite: 6]"
    },
    {
      titulo: "SILVER SIGHT",
      reemplaza: "Ghostwire",
      descripcion: "You are completely blind, but permanently benefit from the Threads power from this blasphemy and gain it for free.[cite: 6] It can overlap with other powers.[cite: 6] Since you are used to seeing this way, actions against living things are not hard for you, but other actions that require sight are.[cite: 6] If you participate in teamwork or gain setup, you can ignore this restriction in addition to the normal benefits of teamwork or setup.[cite: 6] In addition, your extreme sensitivity to grace lets you immediately sense (with some imprecision) if anyone in a CAT area centered on you has any psychic sensitivity, and how much, or if there are any supernatural beings in a similar area, how close they are, and how strong they are.[cite: 6]"
    }
  ],
  "SYMPATHY": [
    {
      titulo: "LOCUS",
      reemplaza: "Resonance",
      descripcion: "You specialize in a particular object, but have aversion to others.[cite: 6] Choose an object on the list of resonances.[cite: 6] You are automatically resonant with that object, but find activities that involve any of the other objects on that list when you are touching, wearing, or in hand's reach of those objects.[cite: 6] You can swap this focus around at the start of each hunt, or when you rest.[cite: 6] Actions are also hard by default.[cite: 6]"
    }
  ],
  "MOTHER": [
    {
      titulo: "MOTHER'S LOVE",
      reemplaza: "Mother's Embrace",
      descripcion: "Your strain of mother is less detectable, and you look more human.[cite: 6] Twice a hunt, you may listen to the whispers of Mother (ask the GM what She is saying) when using a blasphemy from this power.[cite: 6] If you follow her advice or direction, you may use that power without spending a psyche burst, it gains +1D on any PSYCHE rolls, +1 CAT, and all sin costs from that power are reduced to 1 for its duration.[cite: 6] However, using the power becomes risky if it wasn't already, and the risk die becomes a '1' automatically.[cite: 6]"
    }
  ]
};