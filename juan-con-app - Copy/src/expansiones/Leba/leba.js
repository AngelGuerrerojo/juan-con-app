// src/expansiones/Leba/leba.js
import { obtenerIdiomaActual } from '../../utils/i18n.js'; //[cite: 160]

import imgBlood from '../../assets/imgBlood.png'; //[cite: 160]
import imgRotate from '../../assets/imgRotate.png'; //[cite: 160]
import imgCuisine from '../../assets/imgCuisine.png'; //[cite: 160]
import imgEgoism from '../../assets/imgEgoism.png'; //[cite: 160]
import imgLeba from '../../assets/Leba.png'; //[cite: 160]

const l = obtenerIdiomaActual(); //[cite: 160]

export const lebaPack = {
  nombre: "L.E.B.A. Association", //[cite: 1, 160]
  version: "2.2", //[cite: 160]
  autor: "Deyaan Mayeur (Maboi000)", //[cite: 1, 160]
  url: "https://maboi000.itch.io/cain-leba-association", //[cite: 160]
  imagen: imgLeba, //[cite: 160]
  contenido: {

    // ==========================================
    // 1. AGENDAS
    // ==========================================
    agendas: {
      "LEGION": {
        name: l === 'es' ? "AGENDA // LEGIÓN" : "AGENDA // LEGION", //[cite: 10, 160]
        items: [l === 'es' ? "Mantén unido al grupo." : "Hold the group together."], //[cite: 10, 160]
        subitems: [l === 'es' ? "Separa al grupo a la fuerza." : "Separate the group forcefully."], //[cite: 10, 160]
        habilidades: [
          l === 'es' ? "SIMIOS FUERTES JUNTOS: Si eres el líder en un trabajo en equipo, solo tú sufres las consecuencias de una tirada fallida." : "APES TOGETHER STRONG: If you're the leader in a teamwork, only you takes consequences for a failed roll.", //[cite: 10, 160]
          l === 'es' ? "RAZA DE DIOSES: Puedes recibir 1d3+1 de estrés para preparar (setup) a un aliado sin gastar tu acción en esta ronda." : "GOD RACE: You can take 1d3+1 stress to setup an ally without spending your action this round to do so.", //[cite: 10, 160]
          l === 'es' ? "ESFUERZO SINDICALIZADO: Al final de una misión, CAIN debe pagar a todos los exorcistas un mínimo de 5 scrip sin importar si ejecutaron o perdonaron al pecado. Si fallan ambos, se descuenta scrip por limpieza." : "UNIONIZED EFFORT: At the end of a mission, CAIN must pay all exorcist a minimum of 5 scrip regardless of if they executed or have spared the sin. If you fail either, your group is still docked scrip for cleanup.", //[cite: 10, 160]
          l === 'es' ? "NADIE SE QUEDA ATRÁS: Al final de una sesión, puedes relatar cómo salvaste la vida de un compañero exorcista para otorgarle 1 xp (máx. una vez por personaje)." : "NO ONE Left BEHIND: At the end of a session, you may recount how you saved a fellow exorcist's life. If you do, grant 1 xp to said exorcist (once per character).", //[cite: 10, 160]
          l === 'es' ? "EL TIMÓN: Cuando defiendes a un exorcista aliado con 1 o más lesiones, puedes tirar +1D y quedarte con el más alto." : "THE HELM: When you defend an allied exorcist, you may roll +1D and take the highest if your target has 1 or more injuries." //[cite: 10, 160]
        ]
      },
      "YESMAN": {
        name: l === 'es' ? "AGENDA // ADULÓN" : "AGENDA // YESMAN", //[cite: 10, 160]
        items: [l === 'es' ? "Adula a alguien más." : "Suck up to someone else."], //[cite: 10, 160]
        subitems: [l === 'es' ? "Defiéndete a ti mismo." : "Stand up for yourself."], //[cite: 10, 160]
        habilidades: [
          l === 'es' ? "ESQUEMA PIRAMIDAL: Cuando entras a una habitación llena de gente, inmediatamente sabes quién tiene el control." : "PYRAMID SCHEME: When you enter a room filled with people, you immediately know who is in control of the room.", //[cite: 10, 160]
          l === 'es' ? "INTERMEDIARIO: 1/cacería, puedes retrasar la reacción de un enemigo en el turno de un aliado antes de que tire para que ocurra en tu turno después de tu acción (solo 1 reacción retrasada a la vez)." : "MIDDLE MAN: Once per hunt, you may delay an enemy's reaction when an ally takes their turn before it is rolled until your turn after your action (only one delayed at a time).", //[cite: 10, 160]
          l === 'es' ? "PEÓN: 1/escena, cuando preparas (setup) a alguien, puedes asumir todas las consecuencias que esa persona sufriría." : "PAWN: Once per scene, when you setup someone, you may take any and all consequences they would take.", //[cite: 10, 160]
          l === 'es' ? "SEMILLA EN BLANCO: Elige un aliado. Pueden comunicarse telepáticamente entre sí durante toda la cacería." : "BLANK SEED: Pick an ally. You may telepathically communicate between each other for the duration of the hunt.", //[cite: 10, 160]
          l === 'es' ? "LABIOS SUELTOS: 1/cacería, puedes saber qué movimiento de tensión usó el Admin cuando el talismán de tensión se llenó." : "LOOSE LIPS: Once per hunt, you may know what tension move the Admin used when the tension talisman filled up." //[cite: 10, 160]
        ]
      },
      "HUMAN": {
        name: l === 'es' ? "AGENDA // HUMANO" : "AGENDA // HUMAN", //[cite: 11, 160]
        items: [l === 'es' ? "Mantén tu posición." : "Hold your ground."], //[cite: 11, 160]
        subitems: [l === 'es' ? "Abandona la pelea." : "Give up the fight."], //[cite: 11, 160]
        habilidades: [
          l === 'es' ? "PRIMERA PIEDRA: 1/misión, tu primera acción mundana en conflicto no es difícil (hard), pero recibes 1d3+2 de estrés si falla." : "FIRST ROCK: Once per mission, your first mundane action in a conflict scene is not hard, but you take 1d3+2 stress if it fails.", //[cite: 11, 160]
          l === 'es' ? "DETERMINACIÓN: 1/descanso, cuando recibirías una lesión, puedes ganar una aflicción al azar en su lugar (tirada por el Admin)." : "DETERMINATION: Once per rest, when you would take an injury, you may gain a random affliction instead (rolled by the Admin).", //[cite: 11, 160]
          l === 'es' ? "RECEPTOR DE DOLOR: Con 2+ lesiones, reduces el estrés de fuerzas externas en -1. Si curas lesiones en este estado, pierdes el uso de esta habilidad hasta el final de la misión." : "PAIN TAKER: While you have 2 or more injuries, you reduce stress taken by outside forces by -1. If you clear injuries while in this state, you lose the use of this ability until the end of the mission.", //[cite: 11, 160]
          l === 'es' ? "CONCENTRADO: La primera vez que caes al borde de la muerte en la cacería, ganas +1D en todas las acciones esta escena y puedes usar AGONÍA DIVINA aunque ya se haya usado en la escena." : "LOCKED-IN: The first time you drop to the brink of death in the hunt, you gain +1D on all actions this scene, and you may use DIVINE AGONY even if it was used before in the same scene.", //[cite: 11, 160]
          l === 'es' ? "DESTELLO ROJO: 1/cacería, cuando el dado de riesgo saca un 1 natural, puedes hacer que esa reacción se redirija hacia ti." : "RED FLASH: Once a hunt, when the risk dice rolls a 1 naturally, you may cause that reaction to be redirected to yourself." //[cite: 11, 160]
        ]
      },
      "GHOST": {
        name: l === 'es' ? "AGENDA // FANTASMA (No Registrada)" : "AGENDA // GHOST (Unregistered)", //[cite: 11, 160]
        items: [l === 'es' ? "No llames la atención." : "Don't attract attention."], //[cite: 11, 160]
        subitems: [l === 'es' ? "Atrae atención no deseada." : "Attract unwanted attention."], //[cite: 11, 160]
        habilidades: [
          l === 'es' ? "PRESENCIA INVISIBLE: Cuando te notan por primera vez en una escena, no pueden reconocerte durante una acción." : "UNSEEN PRESENCE: When you would be first noticed in a scene, you cannot be recognised for one action.", //[cite: 11, 160]
          l === 'es' ? "CRIMINAL ELEGANTE: Si no has recibido estrés al final de una escena de conflicto, puedes curar 1d3 de estrés a un aliado." : "SMOOTH CRIMINAL: If you have taken no stress at the end of a conflict scene you may heal 1d3 stress of an ally.", //[cite: 11, 160]
          l === 'es' ? "ALGUIEN QUE SOLÍA CONOCER: 1/misión, puedes decir que conociste a un nuevo NPC hace tiempo; te recuerda negativamente y ganas +1D para reconectar con él." : "SOMEBODY I USED TO KNOW: 1/Mission, you may say you've met a new NPC way back when. They remember you in a negative light. You gain +1D on rolls to reconnect with them.", //[cite: 11, 160]
          l === 'es' ? "DISFORIA CORPORAL: Puedes recibir 1d3 de sin para ganar el beneficio de la habilidad de marca de pecado de un aliado por una escena." : "BODY DYSPHORIA: You may take 1d3 sin to gain the benefit of a sin mark ability of an ally for one scene.", //[cite: 11, 160]
          l === 'es' ? "INVISIBLE: La primera vez que recibirías estrés en una escena de conflicto, puedes reducirlo en 2 (puede reducirlo a 0)." : "INVISIBLE: The first time you would take stress in a conflict scene, you may reduce it by 2 stress. This may reduce stress to 0." //[cite: 11, 160]
        ]
      }
    },

    // ==========================================
    // 2. BLASFEMIAS
    // ==========================================
    blasfemiasData: {
      "BLOOD": {
        logo: imgBlood, //[cite: 160]
        descripcionBase: l === 'es' ? "Manipula las venas rojas, el dulce néctar de la vida eterna." : "Manipulate the red veins, the sweet nectar of life eternal.", //[cite: 22, 160]
        pasiva: l === 'es' ? "HEMÓFAGO: Al beber la sangre de otros, conoces su ubicación sin importar la distancia y ganas telepatía menor (la potencia disminuye con la antigüedad de la sangre)." : "HEMOPHAGE: By drinking the blood of others, you are able to tell their location no matter how far you are from them as well as minor telepathy (the older the blood the less potent).", //[cite: 22, 160]
        modificadores: { maxSin: 0, maxPsycheBurst: 0 }, //[cite: 160]
        habilidades: [
          l === 'es' ? "CAVALRY (Instantáneo, Distancia CAT+2): Tira PSYCHE (gasta explosión solo en éxito, +1D si no estás bajo coacción, si el objetivo está más allá de distancia Corta, y si el destino está concurrido). Embiste en línea recta hacia un exorcista aliado causando destrucción sin dañar al objetivo." : "CAVALRY (Instant, CAT+2 distance): Roll PSYCHE (spend burst on success, +1D if not under duress, beyond Short distance, and destination is crowded). Rampage in a straight line towards an allied exorcist causing destruction without harming the target.", //[cite: 22, 160]
          l === 'es' ? "BLOODBAG (Invocar, Adyacente, Hasta descansar): Reanima a un humano voluntario o cadáver en un familiar (talismán igual a CAT, capacidades 1/2 CAT). Disuélvelo en cualquier momento para que tú o un aliado en rango limpie 1d3+1 de estrés (destruye el cadáver)." : "BLOODBAG (Summon, Adjacent, Until rest): Reanimate a willing human or corpse into a familiar (CAT talisman, 1/2 CAT capabilities). Dissolve it at any moment to allow you or an ally in range to clear 1d3+1 stress (destroys corpse).", //[cite: 22, 160]
          l === 'es' ? "COAGULATE (Maldición, Corto, 1 Escena): Espesa la sangre para ralentizar o acelerar funciones motoras. Otorga un talismán de 3 cortes para controlar su cuerpo; córtalo 1 vez por tirada para dar +1D a un aliado." : "COAGULATE (Curse, Short, 1 Scene): Thicken blood to slow down or speed up motor functions. Grant a 3-slash talisman to control them; slash it once per action roll to grant +1D to an ally.", //[cite: 23, 160]
          l === 'es' ? "BUBBLE (Instantáneo, Personal): Crea una burbuja de sangre flotante de tamaño CAT hasta a distancia corta. Estalla al contacto sólido cegando alrededor, o antes si sufres una lesión. Gana u otorga +1D." : "BUBBLE (Instant, Self): Create a CAT-sized hovering bubble of blood up to short distance. Pops on solid contact blinding nearby, or early if you take an injury. Gain or grant +1D.", //[cite: 23, 160]
          l === 'es' ? "HARDENED (Transmutar, Corto, 1 Escena): Crea estructuras de sangre endurecida (Tamaño colectivo CAT, soporta daño CAT+2 y 10 toneladas por CAT). Se desmorona al contacto con el agua." : "HARDENED (Transmute, Short, 1 Scene): Create structures made from hardened blood (CAT collective size, takes CAT+2 damage, supports 10 tons per CAT). Crumbles on contact with water." //[cite: 23, 160]
        ]
      },
      "ROTATE": {
        logo: imgRotate, //[cite: 160]
        descripcionBase: l === 'es' ? "Viaja hacia el infinito a escalas inigualables y que superan todas las expectativas." : "Ride towards infinity at scales unmatched and exceeds all expectations.", //[cite: 24, 160]
        pasiva: l === 'es' ? "SOCIOS: Gira un objeto esférico (bola, plato, cilindro); por cada 5 seg o 1 ronda enfocándote solo en girarlo, tu próximo poder Rotate gana +2 CAT (máx. 7) y +1D, pero ganas el gancho Infinito (-1D a precisión/estabilidad por tick; al llenarse sufres 1 lesión)." : "PARTNERS: Spin a spherical object (ball, plate, cylinder); for every 5 seconds or round spent only focusing on spinning it, your next Rotate power gains +2 CAT (max 7) and +1D, but you gain the Infinity hook (-1D to precision/stability per tick; inflicts injury when full).", //[cite: 24, 25, 160]
        modificadores: { maxSin: 0, maxPsycheBurst: 0 }, //[cite: 160]
        habilidades: [
          l === 'es' ? "TILT (Transmutar, Instantáneo, Adyacente): Toca un ser vivo u objeto de hasta tamaño CAT (tira PSYCHE si no está dispuesto, gasta explosión en éxito). Cambia su ángulo de gravedad desorientándolo o infligiendo cortes iguales a los éxitos. Gana u otorga +1D." : "TILT (Transmute, Instant, Adjacent): Touch a living being or object up to CAT size (roll PSYCHE if unwilling, spend burst on success). Change their angle of gravity, disorienting or inflicting slashes equal to successes. Gain or grant +1D.", //[cite: 24, 160]
          l === 'es' ? "SPIN (Maldición, Corto, 1 Escena, 1/Descanso): Haz girar CAT objetos sueltos en el aire. Tú o tus aliados pueden pisarlos de forma segura o destruir uno para salir volando a distancia CAT+2 o beneficiarse de la acción defender." : "SPIN (Curse, Short, 1 Scene, 1/Rest): Cause CAT loose objects to spin hovering in the air. You or allies may step on them safely or destroy one to be sent flying up to CAT+2 distance or benefit from the defend action.", //[cite: 24, 160]
          l === 'es' ? "TWIST (Instantáneo, Corto): Lanza tu objeto Socio a un ser vivo para torcer la rotación de CAT extremidades en direcciones perturbadoras (tira PSYCHE si no está dispuesto, gasta explosión en éxito). Gana u otorga +1D." : "TWIST (Instant, Short): Throw your Partner item at a living being to twist the rotation of CAT limbs in disturbing directions (roll PSYCHE if unwilling, spend burst on success). Gain or grant +1D.", //[cite: 25, 160]
          l === 'es' ? "ROULETTE (Instantáneo, Personal): No gasta explosión psíquica. Al gastar una explosión para potenciar un arma de servicio compatible con Socios, suma tu PSYCHE a la tirada en lugar de +1D (hasta CAT-2 veces por descanso, mín. 1). Cada '1' en la tirada te inflige 1 de estrés irreductible." : "ROULETTE (Instant, Self): Does not consume a psyche burst. Upon spending a burst to enhance a Partners-compatible service weapon, add your PSYCHE to its roll instead of +1D (up to CAT-2 times per rest, min 1). Every '1' rolled deals 1 irreducible stress.", //[cite: 25, 160]
          l === 'es' ? "LOOP (Personal, 1 Escena, 1/Descanso): No gasta explosión psíquica. Creaturas sobrenaturales a distancia CAT te detectan. Puedes ganar el gancho Infinito para añadir +1D a cualquier tirada; si saca triples, ganas +1D gratis en tiradas y regeneras 1 explosión tras usar un poder por el resto de la ronda (o 9m16s), ganando luego 1d3 ganchos Infinito." : "LOOP (Self, 1 Scene, 1/Rest): Does not consume a psyche burst. Supernatural creatures in CAT distance sense you. Gain the Infinity hook to add +1D to any action roll; if it hits triples, gain free +1D on rolls and regenerate 1 burst after using a power for the round (or 9m16s), then gain 1d3 Infinity hooks." //[cite: 25, 160]
        ]
      },
      "CUISINE": {
        logo: imgCuisine, //[cite: 160]
        descripcionBase: l === 'es' ? "Haz de cualquier cosa un buffet delicioso abriendo tu propia cocina." : "Make anything a delicious buffet by opening your very own kitchen.", //[cite: 26, 160]
        pasiva: l === 'es' ? "GRAN CHEF: +1 KP máximo. Al descansar, abre tu cocina para gastar KP en platos psíquicos (1 vez por plato por exorcista): 1 KP 'The Mess' (Recupera 1d3 KP); 2 KP 'Sweet Tooth' (Limpia 1d3 sin); 3 KP 'Heart-Breaker' (Limpia 1 aflicción con 2+ en el d3)." : "GRAND CHEF: +1 max KP. When resting, open your kitchen to spend KP on psychic dishes (once per item per exorcist): 1 KP 'The Mess' (Regain d3 KP); 2 KP 'Sweet Tooth' (Clear d3 sin); 3 KP 'Heart-Breaker' (Clear affliction on 2+ on d3).", //[cite: 26, 160]
        modificadores: { maxSin: 0, maxPsycheBurst: 0 }, //[cite: 160]
        habilidades: [
          l === 'es' ? "SEASONING (Maldición, Adyacente): Aplica hasta 1/2 CAT efectos (Picante, Salado, Dulce, Ahumado) a objetos o mentes humanas de hasta CAT objetivos literal o metafóricamente. Gana u otorga +1D." : "SEASONING (Curse, Adjacent): Take up to 1/2 CAT effects (Spicy, Salty, Sweet, Smoked) to affect up to CAT objects or human minds literally or metaphorically. Gain or grant +1D.", //[cite: 26, 160]
          l === 'es' ? "STORAGE (Instantáneo, Personal): No gasta explosión psíquica. Gasta 1 KP para sacar cualquier órgano, carne, producto o ingrediente mundano. Tras gastar 3+ KP con este poder, recibes 1 de estrés no letal por cada objeto sacado hasta descansar." : "STORAGE (Instant, Self): Does not take a psyche burst. Spend 1 KP to pull out any mundane organ, meat, produce, or ingredient. After spending 3+ KP, take 1 nonlethal stress each time you pull out an item until you rest.", //[cite: 26, 160]
          l === 'es' ? "CUTLERY (Instantáneo, Corto): Desata cortes psíquicos indiscriminados y parcialmente invisibles que atraviesan muros y puertas. Tira PSYCHE (gasta explosión en éxito); por cada éxito ajusta: área de corte, discriminar objetivos, o visibilidad de los cortes." : "CUTLERY (Instant, Short): Unleash indiscriminate, partially invisible psychic cuts that bypass walls and doors. Roll PSYCHE (spend burst on success); for each success change: cut area, discriminate targets, or visibility.", //[cite: 27, 160]
          l === 'es' ? "FRIDGE (Encantar, Adyacente, Instantáneo): Congela materia viva deteniendo lesiones, estrés, ganchos y aflicciones (no puede moverse por sí mismo). Dura hasta 1/2 CAT escenas, o CAT rondas en una escena de conflicto (termina antes si se calienta)." : "FRIDGE (Charm, Adjacent, Instant): Flash-freeze living matter, pausing injuries, stress, hooks, and afflictions (cannot move by own actions). Lasts up to 1/2 CAT scenes, or CAT rounds in a conflict scene (ends early if heated).", //[cite: 27, 160]
          l === 'es' ? "OVEN (Maldición, Corto, 1 Escena): Elige hasta CAT objetivos y tira PSYCHE (gasta explosión en éxito). La temperatura del objetivo sube prendiéndolo en fuego a él y su entorno corto, e inflige 1 corte en su talismán al inicio de cada ronda en conflicto." : "OVEN (Curse, Short, 1 Scene): Select up to CAT targets and roll PSYCHE (spend burst on success). Target's temperature rises catching it and short surroundings on fire, taking 1 slash on execution talisman at the start of each round in conflict." //[cite: 27, 160]
        ]
      },
      "EGOISM": {
        logo: imgEgoism, //[cite: 160]
        descripcionBase: l === 'es' ? "Revela el verdadero yo, desenmascara tus males." : "Reveal the true self, unmask your evils.", //[cite: 28, 160]
        pasiva: l === 'es' ? "SUPERYÓ: +1 al límite de desbordamiento de sin. Puedes reducir el sin en 2 en lugar de reducirlo a la mitad. Cuando un aliado a distancia corta intente usar sin en vez de una explosión psíquica, puedes asumir ese sin por él." : "SUPEREGO: +1 sin overflow cap. You can reduce sin by 2 instead of halving it. When an ally in short range attempts to use sin instead of a psyche burst, you may take the resulting sin instead of them.", //[cite: 28, 160]
        modificadores: { maxSin: 1, maxPsycheBurst: 0 }, //[cite: 28, 160]
        habilidades: [
          l === 'es' ? "SWALLOW (Instantáneo, Adyacente): Toma el gancho (1 trazo a la vez), aflicción o lesión de un exorcista o humano en rango para limpiarlo (no cuenta para XP de fin de sesión). Si ya tienes esa misma aflicción, recibes 1d3+1 de sin en su lugar." : "SWALLOW (Instant, Adjacent): Remove a hook (one slash at a time), affliction, or injury from an exorcist or human in range and take it onto yourself (doesn't count for session xp). If you already have the same affliction, take 1d3+1 sin instead.", //[cite: 28, 160]
          l === 'es' ? "IDLE (Encantar, Personal, 1 Escena): Pon tu alma y la de un grupo de tamaño CAT en tranquilidad: resisten sustancias que alteran la mente e ilusiones/manipulación del alma, pero los sentidos se embotan haciendo difíciles todas las actividades físicas." : "IDLE (Charm, Self, 1 Scene): Put your soul and a CAT-sized group in idle tranquility: resist mind-altering substances and illusions/soul manipulation, but senses become dull making all physical activities hard by default.", //[cite: 28, 160]
          l === 'es' ? "ENTANGLE (Invocar, Corto, 1 Escena): Manifiesta tu alma a distancia corta. Comparte tus habilidades y capacidades generales (sin ropa ni objetos), la controlas como una extensión (intangible o no a voluntad), y recibes todo estrés que sufra. Gana u otorga +1D." : "ENTANGLE (Summon, Short, 1 Scene): Manifest your soul in short range. Shares your skills and capabilities (not clothes/items), control it like a limb (intangible or not at will), and you take any stress it takes. Gain or grant +1D.", //[cite: 29, 160]
          l === 'es' ? "DISTORT (Maldición, Adyacente, 1 Escena): Al tocar su alma, el cuerpo del objetivo se distorsiona según sus verdaderos sentimientos (hinchándose o contorsionándose), haciendo sus capacidades físicas difíciles o imposibles hasta el final de la escena." : "DISTORT (Curse, Adjacent, 1 Scene): By touching their soul, target's body distorts to conform to their true feelings (bloating, twisting, contorting), making their physical capabilities difficult or impossible until the effect ends.", //[cite: 29, 160]
          l === 'es' ? "PEACE (Instantáneo, Corto): Emana paz interior a humanos en un área CAT. Tira PSYCHE (+1D si te odian personalmente, si están armados, y si intentas comunicarte pacíficamente). En éxito, pasan de hostiles a neutrales, o de neutrales a amistosos. Gana u otorga +1D." : "PEACE (Instant, Short): Emanate inner peace to humans in a CAT area. Roll PSYCHE (+1D if they hate you personally, if armed, and if communicating peacefully). On success, hostile targets become neutral, and neutral become friendly. Gain or grant +1D." //[cite: 29, 160]
        ]
      }
    },

    // ==========================================
    // 3. QUIRKS (NUEVOS Y VANILLA)
    // ==========================================
    quirksData: {
      "BLOOD": [
        {
          titulo: l === 'es' ? "Maester" : "Maester", //[cite: 30]
          reemplaza: l === 'es' ? "Reemplaza Hemófago (Hemophage)" : "Replaces Hemophage", //[cite: 30]
          descripcion: l === 'es' ? "Ganas el poder Coagulate gratis (incluso pasando el límite de 5 poderes). Tu sangre cuenta como arma de servicio mejorable y estalla violentamente si alguien la bebe o manipula (tira PSYCHE). Sufres fobia al agua (-1 dado de descanso cerca de cuerpos de agua mayores a un balde)." : "Gain the Coagulate power for free (even past the cap of 5). Your blood counts as an upgradeable service weapon and violently bursts if someone drinks or manipulates it (roll PSYCHE). Gain a phobia of water (-1 rest die near water larger than a bucket).", //[cite: 30]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Lazos (Ties)" : "Ties", //[cite: 30, 31]
          reemplaza: l === 'es' ? "Reemplaza Hemófago (Hemophage)" : "Replaces Hemophage", //[cite: 30]
          descripcion: l === 'es' ? "Ganas Bloodbag gratis. En humanos voluntarios que te juren lealtad no gasta explosión, no mueren, conservan apariencia humana y habilidades sociales/complejas (a CAT 0). Puedes tener hasta CAT humanos atados; al final de la misión CAIN los separa de ti." : "Gain Bloodbag for free. On willing humans who swear allegiance it costs no burst, they do not die, keep human appearance and social/complex skills (at CAT 0). Up to CAT Tied humans at once; cut out by CAIN at mission end.", //[cite: 31]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Sanguíneo (Sanguine)" : "Sanguine", //[cite: 30, 31]
          reemplaza: l === 'es' ? "Reemplaza Hemófago (Hemophage)" : "Replaces Hemophage", //[cite: 30]
          descripcion: l === 'es' ? "Inmune a efectos negativos por ingerir líquidos (ej. veneno de ciempiés). Si bebiste sangre en la escena, tus poderes Blood ganan +2 CAT por el resto de la escena e infliges +1 corte en tu primera acción contra el dueño de la sangre." : "Immune to negative effects of drinking any liquid. If you drank blood during a scene, your Blood powers gain +2 CAT for the scene and you deal +1 slash with your first action affecting the blood's owner.", //[cite: 31]
          habilidadesPermitidas: []
        }
      ],
      "ROTATE": [
        {
          titulo: l === 'es' ? "Rodante (Rolling)" : "Rolling", //[cite: 31]
          reemplaza: l === 'es' ? "Se añade a Socios (Partners)" : "Adds to Partners", //[cite: 31]
          descripcion: l === 'es' ? "Tu objeto Socio es un objeto maldito que cuenta como arma de servicio mejorable (revólver, bumerán, etc.). Puede girar de vuelta a tus manos si lo pierdes, rebotar en superficies y doblar esquinas (tira PSYCHE)." : "Your Partner object is a cursed object counting as an upgradeable service weapon (revolver, boomerang, etc.). Can spin back into your hands if lost, skip over surfaces, or bend around angles (roll PSYCHE).", //[cite: 31]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Mediodía (High Noon)" : "High Noon", //[cite: 31, 32]
          reemplaza: l === 'es' ? "Reemplaza Socios (Partners) y Roulette" : "Replaces Partners and Roulette", //[cite: 31, 32]
          descripcion: l === 'es' ? "Alignment: Siempre conoces tu relación con las estrellas, el sol y el Polo Norte. Moonwalk: Al usar poderes, tú y objetivos voluntarios ignoran la gravedad. Celestial: Tu objeto Socio es un objeto espacial de tamaño CAT (satélite, meteoro) que cae a velocidad CAT 7. Reemplaza Roulette con Starwalker." : "Alignment: Always know relation to local stars, sun, and North Pole. Moonwalk: Ignore gravity during powers. Celestial: Partner item is a CAT-sized celestial object (satellite, meteor) dropping at CAT 7 speed. Replaces Roulette with Starwalker.", //[cite: 32]
          habilidadesPermitidas: [
            l === 'es' ? "STARWALKER (Encantar, Personal, 1 Escena): Vincula tu movimiento con un cuerpo celeste visible para rotar o deslizarte a velocidad CAT+2. 1/ronda en respuesta a una reacción, tira PSYCHE y reduce el estrés recibido igual al resultado (mín. 1)." : "STARWALKER (Charm, Self, 1 Scene): Link your movement with a visible celestial body to rotate or glide at CAT+2 speed. 1/round in response to a reaction, roll PSYCHE and reduce stress taken by the result (min 1)." //[cite: 32]
          ]
        },
        {
          titulo: l === 'es' ? "Adelgazado (Thinned)" : "Thinned", //[cite: 31, 32]
          reemplaza: l === 'es' ? "Reemplaza Socios (Partners)" : "Replaces Partners", //[cite: 31]
          descripcion: l === 'es' ? "Rotas tu cuerpo infinitamente en un eje para atravesar paredes/objetos y ser parcialmente invisible a humanos mundanos. Mientras estés así, toda actividad física tira 0d y recibes +1 de estrés por daño hasta descansar o gastar 1 explosión psíquica." : "Rotate your body infinitely in a single axis to pass through walls/objects and be partially invisible to mundane humans. While thinned, physical activities roll 0d and you take +1 stress from harm until rest or spending a burst.", //[cite: 32]
          habilidadesPermitidas: []
        }
      ],
      "CUISINE": [
        {
          titulo: l === 'es' ? "Exótico (Exotic)" : "Exotic", //[cite: 33]
          reemplaza: l === 'es' ? "Modifica los platos de Gran Chef (Grand Chef)" : "Modifies Grand Chef dishes", //[cite: 33]
          descripcion: l === 'es' ? "Cocinas platos de cadáveres sobrenaturales (duran 1 escena): 1 KP (Anomalía/Pecado) 'Bubble's Love' (Recupera 1 explosión psíquica, incluso sobre el máx. de 3); 2 KP (Anomalía) 'Yesh Pie' (Limpia 1d3 sin, 1/misión por XO); 3 KP (Pecado) 'Adam's Apple' (Cura 1 Lesión o elimina 1 Gancho)." : "Cook dishes from supernatural corpses (last 1 scene): 1 KP (Anomaly/Sin) 'Bubble's Love' (Recover Psyche Burst, can exceed 3); 2 KP (Anomaly) 'Yesh Pie' (Recover 1d3 sin, 1/mission per XO); 3 KP (Sin) 'Adam's Apple' (Recover Injury or remove Hook).", //[cite: 33]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Buffet" : "Buffet", //[cite: 33]
          reemplaza: l === 'es' ? "Reemplaza Gran Chef (Grand Chef)" : "Replaces Grand Chef", //[cite: 33]
          descripcion: l === 'es' ? "Tu mandíbula se abre para tragar un objetivo de hasta tamaño CAT (tira PSYCHE y gasta explosión en éxito). Mientras está en tu estómago (capacidad máx. CAT objetivos), sufre 1 corte al inicio de cada ronda en conflicto. Si uno escapa, escapan todos." : "Your jaw opens to swallow a target up to CAT size (roll PSYCHE, spend burst on success). While in your stomach (holds up to CAT targets), they take 1 slash at the start of every round in conflict. If one escapes, all escape.", //[cite: 33]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Preservado (Preserved)" : "Preserved", //[cite: 33]
          reemplaza: l === 'es' ? "Reemplaza Gran Chef (Grand Chef)" : "Replaces Grand Chef", //[cite: 33]
          descripcion: l === 'es' ? "Ganas el poder Fridge gratis. Al usar cualquiera de tus poderes, puedes reducir su CAT en tu valor de PSYCHE (mín. CAT 0) para elegir: el poder es inofensivo y no inflige cortes pero mantiene su efecto, o su rango/área/objetivos aumenta en +2 CAT." : "Gain Fridge for free. When using any power, you may reduce its CAT by your PSYCHE (min CAT 0) to choose: power deals no slashes and is harmless while keeping its effect, or its range/area/targets increases by +2 CAT.", //[cite: 33]
          habilidadesPermitidas: []
        }
      ],
      "EGOISM": [
        {
          titulo: l === 'es' ? "Ego" : "Ego", //[cite: 34]
          reemplaza: l === 'es' ? "Reemplaza Superyó (Superego)" : "Replaces Superego", //[cite: 34]
          descripcion: l === 'es' ? "Al llegar a tu límite de desbordamiento de sin, no te desbordas hasta recibir 1 punto más de sin. Sin embargo, al desbordarte sumas +1 a tu tirada de resistencia." : "When you reach your sin overflow cap, you do not sin overflow until you take 1 more sin. However, when you do sin overflow, add +1 to your resist roll.", //[cite: 34]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Yo Soy (Am)" : "Am", //[cite: 34]
          reemplaza: l === 'es' ? "Reemplaza Superyó (Superego)" : "Replaces Superego", //[cite: 34]
          descripcion: l === 'es' ? "Ganas Swallow gratis. Puedes devorar el poder de un exorcista voluntario (sufre 1d3+1 sin y lo pierde temporalmente; le da 1 XP 1/misión). Creas un talismán de Digestión de 1/2 CAT que cortas cada vez que usas ese poder hasta que se llene y regrese a su dueño." : "Gain Swallow for free. Devour a willing exorcist's power (they take 1d3+1 sin and gain 1 xp 1/mission). Set a 1/2 CAT Digestion talisman and slash it once each time you use that power until full, returning it to the owner.", //[cite: 34]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Ello (Id)" : "Id", //[cite: 34]
          reemplaza: l === 'es' ? "Reemplaza Superyó (Superego)" : "Replaces Superego", //[cite: 34]
          descripcion: l === 'es' ? "Deja que tu semilla de pecado devore tu carne para mejorar en +2 el CAT de cualquier poder de Egoism (máx. CAT 7) ganando el gancho Tainted (al llenarse sufres 1 lesión y pierdes 1 parte del cuerpo en 1d6 volviéndose intangible)." : "Let your sinseed eat your flesh to improve the CAT of any Egoism power by +2 (max CAT 7) and gain the Tainted hook (when full, take an injury and your sinseed replaces 1 body part on 1d6 with an intangible supernatural one).", //[cite: 34]
          habilidadesPermitidas: []
        }
      ],
      "TENSION": [
        {
          titulo: l === 'es' ? "Alma de Litio (Lithium Soul)" : "Lithium Soul", //[cite: 35, 36]
          reemplaza: l === 'es' ? "Reemplaza Iron Soul" : "Replaces Iron Soul", //[cite: 36]
          descripcion: l === 'es' ? "Life Battery: +1 CAT si eres el exorcista con más lesiones (+1 CAT adicional si eres el único al borde de la muerte). Lightning Rod: +1D a tu próxima acción por cada 3 de estrés recibido (máx. +3D). Discharge: Al sufrir una lesión, infliges 2 de estrés a exorcistas en área CAT y desmayas humanos. Bastion: Al defender a un aliado, puedes asumir todo el estrés externo que recibiría." : "Life Battery: +1 CAT if you have the most injuries (+1 CAT if only one on death's door). Lightning Rod: +1D to next action per 3 stress taken (max +3D). Discharge: Taking an injury deals 2 stress to exorcists in CAT area and knocks out humans. Bastion: Take all non-self-inflicted stress for an ally you defend.", //[cite: 36]
          habilidadesPermitidas: []
        }
      ],
      "ARDENCE": [
        {
          titulo: l === 'es' ? "Impactrueno (Thundershock)" : "Thundershock", //[cite: 35, 37]
          reemplaza: l === 'es' ? "Reemplaza Inner Furnace" : "Replaces Inner Furnace", //[cite: 37]
          descripcion: l === 'es' ? "Tus poderes son eléctricos. 1/misión puedes resolver una Amenaza con tus poderes sin que se active si fallas. Añade las opciones Zap (Hell) y Cloudy (Storm)." : "Your powers are electric. 1/mission resolve a Threat using your powers without making it succeed if you fail. Adds Zap (Hell) and Cloudy (Storm) options.", //[cite: 37]
          habilidadesPermitidas: [
            l === 'es' ? "ZAP (Opción de Hell): Paraliza humanos; pecados y exorcistas sufren 1 estrés (+1 estrés si permanecen más de una escena) y las máquinas explotan en chispas." : "ZAP (Hell Option): Paralyses humans; sins and exorcists take 1 stress (+1 stress if remaining longer than a scene) and machines explode in sparks.", //[cite: 37]
            l === 'es' ? "CLOUDY (Opción de Storm): El área queda sombreada por nubes con la intensidad que elijas (nublado, ennegrecido, tormenta)." : "CLOUDY (Storm Option): The area is shadowed by clouds of an intensity you choose (cloudy, blackened, thunder)." //[cite: 37]
          ]
        },
        {
          titulo: l === 'es' ? "Encendedor (Lighter)" : "Lighter", //[cite: 35, 37]
          reemplaza: l === 'es' ? "Reemplaza Inner Furnace" : "Replaces Inner Furnace", //[cite: 37]
          descripcion: l === 'es' ? "Tienes un encendedor psíquico (0 KP). Tus poderes solo se activan si tienes una llama o fuente de calor activa de donde extraer, pero siempre se resuelven a +1 CAT (y +1D a la primera tirada si usas tu encendedor)." : "You have a psychic lighter (0 KP). Your powers only activate if you have an active flame or heat source, but always resolve at +1 CAT (and +1D to the first roll if using your lighter).", //[cite: 37]
          habilidadesPermitidas: []
        }
      ],
      "FLUX": [
        {
          titulo: l === 'es' ? "Bucle (Looping)" : "Looping", //[cite: 35, 38]
          reemplaza: l === 'es' ? "Reemplaza Steal Time" : "Replaces Steal Time", //[cite: 38]
          descripcion: l === 'es' ? "Puedes rebobinar tu muerte al sufrir una lesión, morir o sufrir muerte instantánea, conservando recuerdos (tu cadáver viejo solo es visible para ti y conserva sus objetos). Usarlo más de 1 vez por cacería reduce tu límite de desbordamiento de sin en -1 permanente." : "Loop back your death when taking an injury, dying, or facing instant death, keeping memories (your old corpse is only visible to you and keeps items). Using this more than once per hunt permanently reduces sin overflow cap by -1.", //[cite: 38]
          habilidadesPermitidas: []
        }
      ],
      "TONGUE": [
        {
          titulo: l === 'es' ? "Trabalenguas (Twister)" : "Twister", //[cite: 35, 38]
          reemplaza: l === 'es' ? "Reemplaza The Word" : "Replaces The Word", //[cite: 38]
          descripcion: l === 'es' ? "Cuando un humano o exorcista dice una palabra, puedes robarla: por el resto de la escena nadie excepto tú puede decir esa palabra de ninguna forma (1 palabra a la vez; sufre 1 estrés no letal para mantenerlo la siguiente escena)." : "When a human or exorcist says a word, steal it: for the rest of the scene no one except you can say it in any way (1 word at a time; take 1 non-lethal stress to keep it for the next scene).", //[cite: 38]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "La Horquilla (The Fork)" : "The Fork", //[cite: 35, 38, 39]
          reemplaza: l === 'es' ? "Reemplaza The Word" : "Replaces The Word", //[cite: 38]
          descripcion: l === 'es' ? "Silver Tongue: Toda palabra que digas es una orden inmediata para toda entidad que te oiga en rango CAT (de CAT menor al tuyo). Slit: Tira PSYCHE para dañar; si afecta a alguien de CAT igual o mayor, sufres 1 estrés letal por objetivo por diferencia de CAT. Devil's Share: Tus poderes son siempre arriesgados (puedes excluir hasta CAT objetivos). Cat's Slip: Sabes lenguaje de señas." : "Silver Tongue: Any words you speak become an immediate command to all entities in CAT range (of lower CAT). Slit: Roll PSYCHE for harm; if affecting equal/higher CAT, take 1 lethal stress per target per CAT difference. Devil's Share: Powers are always risky (may exclude CAT targets). Cat's Slip: You know sign language.", //[cite: 39]
          habilidadesPermitidas: []
        }
      ],
      "VECTOR": [
        {
          titulo: l === 'es' ? "Flujo (Flow)" : "Flow", //[cite: 35, 40]
          reemplaza: l === 'es' ? "Reemplaza Brake" : "Replaces Brake", //[cite: 40]
          descripcion: l === 'es' ? "Ganas el poder Bullet gratis. Puedes curvar el flujo de Current o Bullet alrededor de obstáculos: Bullet rebota en superficies (+1D si el tiro es absurdo/imposible) y Current puede dividirse o doblar esquinas." : "Gain the Bullet power for free. Modify Current or Bullet to curve around obstacles: Bullet ricochets off surfaces (+1D if shot is absurd/impossible) and Current can split or twist around corners.", //[cite: 40]
          habilidadesPermitidas: []
        }
      ],
      "GATE": [
        {
          titulo: l === 'es' ? "Mancha (Spot)" : "Spot", //[cite: 35, 40]
          reemplaza: l === 'es' ? "Reemplaza Pocket" : "Replaces Pocket", //[cite: 40]
          descripcion: l === 'es' ? "Despegas manchas de tu piel como pegatinas para pegarlas en superficies y usarlas como portales Tear sin gastar explosión psíquica, pero tienen 1/2 de probabilidad de enviar la salida a tu propio cuerpo." : "Peel spots off your skin like stickers to stick onto surfaces and use as Tear portals without spending a psyche burst, but they have a 1/2 chance to send their endpoint to your own body.", //[cite: 40]
          habilidadesPermitidas: []
        }
      ],
      "SMOTHER": [
        {
          titulo: l === 'es' ? "Croar (Croak)" : "Croak", //[cite: 35, 41]
          reemplaza: l === 'es' ? "Reemplaza Absentia" : "Replaces Absentia", //[cite: 41]
          descripcion: l === 'es' ? "Al usar un poder de Smother, te envuelves en oscuridad por la escena o hasta recibir daño, reduciendo la próxima instancia de estrés externo en -1." : "When using a Smother power, imbue yourself in darkness for the scene or until taking harm, reducing the next instance of non-self-inflicted stress by -1.", //[cite: 41]
          habilidadesPermitidas: []
        }
      ],
      "TRACK": [
        {
          titulo: l === 'es' ? "Radiohead" : "Radiohead", //[cite: 35, 41]
          reemplaza: l === 'es' ? "Reemplaza Playlist" : "Replaces Playlist", //[cite: 41]
          descripcion: l === 'es' ? "Emites música diegéticamente desde una marca de pecado en tu cabeza (TV-Head, sin penalización) sintonizada a una frecuencia de radio real. Disc Jockey: 1/cacería puedes pausar el efecto de un poder tuyo para que se resuelva después de que tú u otro jugador haga una acción." : "Emit music diegetically from a sin mark on your head (TV-Head, no penalty) tuned to a real radio station frequency. Disc Jockey: 1/hunt you may hold/pause your power's effect to resolve after you or another player makes an action.", //[cite: 41]
          habilidadesPermitidas: []
        }
      ],
      "WHISPER": [
        {
          titulo: l === 'es' ? "Deja Vu" : "Deja Vu", //[cite: 35, 42]
          reemplaza: l === 'es' ? "Reemplaza Shadow" : "Replaces Shadow", //[cite: 42]
          descripcion: l === 'es' ? "En lugar de preguntar a tu sombra, tienes una visión del futuro. Si la sigues ganas +1D adicional (total +2D), pero si no la sigues sufres 2 de estrés no letal." : "Instead of asking your shadow, you have a vision of the future. Following it grants +1D in addition to the power's bonus (total +2D), but not following it deals 2 nonlethal stress.", //[cite: 42]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Murmullo (Murmur)" : "Murmur", //[cite: 35, 42]
          reemplaza: l === 'es' ? "Se añade a Shadow" : "Adds to Shadow", //[cite: 42]
          descripcion: l === 'es' ? "No puedes ver tu sombra, pero su fuerza escala con tu PSYCHE. 1/escena al usar poderes oyes murmullos contraintuitivos; si los sigues, por coincidencia regresa un exorcista separado, el entorno cambia a su favor, o cortas 1 vez un talismán a elección." : "You cannot see your shadow, but its strength scales with PSYCHE. 1/scene when using powers you hear counterintuitive murmurs; if followed, a separated exorcist returns, surroundings change to your advantage, or slash a talisman once.", //[cite: 42]
          habilidadesPermitidas: []
        }
      ],
      "EDIT": [
        {
          titulo: l === 'es' ? "Farsante (Faker)" : "Faker", //[cite: 35, 43]
          reemplaza: l === 'es' ? "Reemplaza Mimic" : "Replaces Mimic", //[cite: 43]
          descripcion: l === 'es' ? "Ganas Copy gratis y puedes copiarte a ti mismo (tira 1d6 para actuar). La primera vez que tú o tu doppelgänger sufran daño, este se disuelve en lodo pálido e ignoras ese daño." : "Gain Copy for free and may make a copy of yourself (rolls 1d6 to act). The first time you or your doppelgänger take harm, they dissolve into pale sludge and you ignore that harm.", //[cite: 43]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Espejo (Mirror)" : "Mirror", //[cite: 35, 43]
          reemplaza: l === 'es' ? "Reemplaza Mimic" : "Replaces Mimic", //[cite: 43]
          descripcion: l === 'es' ? "Al fallar una tirada de acción, puedes repetirla y tomar el resultado más alto a cambio de una deformación facial menor (pelo, ojo, labio cortado o nariz torcida). Al acumular 10+, no te reconoces y sufres desbordamiento de sin." : "When you fail an action roll, reroll it and take the highest result by picking a facial change (hair, eye, lip cut, crooked nose). At 10+ effects, you cannot recognize yourself and suffer sin overflow.", //[cite: 43]
          habilidadesPermitidas: []
        }
      ],
      "BIND": [
        {
          titulo: l === 'es' ? "Huésped Miserable+ (Wretched Host+)" : "Wretched Host+", //[cite: 35, 44]
          reemplaza: l === 'es' ? "Se añade a Wretched Host" : "Adds to Wretched Host", //[cite: 44]
          descripcion: l === 'es' ? "Otorga gratis las habilidades Unleash, Host Evolve (evolución estética y animal de CAT 2 a CAT 5) y Host Absorb (absorbe pecados derrotados como marcas de pecado únicas en descanso, hasta 6)." : "Grants free abilities Unleash, Host Evolve (aesthetic and animal/chimera evolution from CAT 2 to CAT 5), and Host Absorb (absorb defeated sins as unique sin marks during rest, up to 6).", //[cite: 44]
          habilidadesPermitidas: [
            l === 'es' ? "UNLEASH (Instantáneo, Adyacente): Ataca con tus marcas de pecado tirando PSYCHE (+1D si el objetivo desconoce tu estado de Wretched Host; +1D si tienes 3+ ubicaciones o 3+ habilidades en una marca)." : "UNLEASH (Instant, Adjacent): Attack with your sin marks rolling PSYCHE (+1D if target is unaware of your Wretched Host status; +1D if you have 3+ mark locations or 3+ abilities in one mark)." //[cite: 44]
          ]
        }
      ],
      "WIRE": [
        {
          titulo: l === 'es' ? "Latido (Heartbeat)" : "Heartbeat", //[cite: 35, 45]
          reemplaza: l === 'es' ? "Reemplaza Main Artery" : "Replaces Main Artery", //[cite: 45]
          descripcion: l === 'es' ? "Tienes un talismán de batería de CAT+3. Córtalo 1 vez al usar un poder para preparar (setup) gratis la siguiente acción que lo aproveche. Se recarga en enchufes eléctricos (1 trazo/10 seg); si llega a 0 no puedes usar poderes." : "Gain a battery talisman of CAT+3. Slash it once when using a power to setup the next action taking advantage of it for free. Recharge in electric outlets (1 slash/10s); at 0 you cannot use powers.", //[cite: 45]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Sistema Nervioso (Nervous System)" : "Nervous System", //[cite: 35, 45]
          reemplaza: l === 'es' ? "Reemplaza Main Artery" : "Replaces Main Artery", //[cite: 45]
          descripcion: l === 'es' ? "Tu cabeza fue reemplazada por tecnología: entiendes máquinas, computadoras y líneas telefónicas (+1D al aprovecharlo), pero la gente desconfía o se asusta de tu apariencia." : "Your head is replaced by technology: understand machines, computers, and phone lines (+1D when taking advantage), but people naturally distrust or fear your appearance.", //[cite: 45]
          habilidadesPermitidas: []
        }
      ],
      "JAUNT": [
        {
          titulo: l === 'es' ? "Consultante (Querent)" : "Querent", //[cite: 35, 46]
          reemplaza: l === 'es' ? "Reemplaza Ghostwire, Possession y Passenger" : "Replaces Ghostwire, Possession, and Passenger", //[cite: 46]
          descripcion: l === 'es' ? "Usas una baraja real de Tarot. Omen: saca una carta para ganar +1D en la primera acción acorde a su significado. Reemplaza Possession con Deck y Passenger con Divine." : "Use a real Tarot deck. Omen: draw a card to gain +1D to the first action matching its meaning. Replaces Possession with Deck and Passenger with Divine.", //[cite: 46]
          habilidadesPermitidas: [
            l === 'es' ? "DECK (Instantáneo, Invocar, Corto): Saca una carta para manifestar su ilustración, rotación o significado con afinidad elemental tirando PSYCHE." : "DECK (Instant, Summon, Short): Draw a card to manifest its illustration, rotation, or meaning with elemental affinity, rolling PSYCHE.", //[cite: 46]
            l === 'es' ? "DIVINE (1 Misión, Adyacente, 1/Descanso): Saca de 3 a 5 cartas para adivinar el futuro de hasta CAT objetivos; los exorcistas infligen +1 corte al primer talismán relacionado con la lectura." : "DIVINE (1 Mission, Adjacent, 1/Rest): Draw 3 to 5 cards to divine the future of up to CAT targets; exorcists deal +1 slash to the first talisman related to the reading." //[cite: 46]
          ]
        }
      ],
      "PALACE": [
        {
          titulo: l === 'es' ? "Prisión (Prison)" : "Prison", //[cite: 35, 47]
          reemplaza: l === 'es' ? "Reemplaza Sanctum" : "Replaces Sanctum", //[cite: 47]
          descripcion: l === 'es' ? "Tu palacio es una prisión mental donde puedes atrapar la mente de un objetivo (tira PSYCHE, gasta explosión en éxito). El daño o cicatrices dentro se reflejan en el mundo real, y los prisioneros son expulsados si reciben más de 4 cortes o si un exorcista sufre una lesión." : "Your palace is a mental prison where you can entrap a target's mind (roll PSYCHE, spend burst on success). Harm or scars inside reflect in the real world, and prisoners are booted out after taking more than 4 slashes or if an exorcist takes an injury.", //[cite: 47]
          habilidadesPermitidas: []
        }
      ],
      "SYMPATHY": [
        {
          titulo: l === 'es' ? "Decoro (Decorum)" : "Decorum", //[cite: 35, 48]
          reemplaza: l === 'es' ? "Reemplaza Resonance" : "Replaces Resonance", //[cite: 48]
          descripcion: l === 'es' ? "Ganas resonancia con el primer objeto de la lista que toques cada escena (límite de CAT objetos por misión) y los guardas entre misiones en 'The Gallery'. 1/escena puedes gastar 1 explosión psíquica (y su KP) para invocar un objeto desde The Gallery." : "Gain resonance with the first item on the list you touch each scene (hold up to CAT items per mission) and store them between missions in 'The Gallery'. 1/scene spend a psyche burst (and KP) to summon a resonant item from The Gallery.", //[cite: 48]
          habilidadesPermitidas: []
        },
        {
          titulo: l === 'es' ? "Aborrecer (Abhor)" : "Abhor", //[cite: 35, 48]
          reemplaza: l === 'es' ? "Reemplaza Resonance" : "Replaces Resonance", //[cite: 48]
          descripcion: l === 'es' ? "Tus golpes desarmados son resonantes y cuentan como arma de servicio mejorable, pero tienes antipatía con todos los objetos de la lista (acciones difíciles al tocarlos/usarlos). 1/escena sufre 2 de estrés para dar +2 CAT y +1D a una acción de fuerza física." : "Your unarmed strikes are resonant and count as an upgradeable service weapon, but you have antipathy with all objects on the list (actions hard when touching/wearing them). 1/scene take 2 stress to give +2 CAT and +1D to a physical strength action.", //[cite: 48]
          habilidadesPermitidas: []
        }
      ],
      "MOTHER": [
        {
          titulo: l === 'es' ? "Alabanza de Madre (Mother's Praise)" : "Mother's Praise", //[cite: 35, 49]
          reemplaza: l === 'es' ? "Reemplaza Mother's Embrace" : "Replaces Mother's Embrace", //[cite: 49]
          descripcion: l === 'es' ? "Gasta 1 explosión psíquica para invocar Mother's Treasures según tu CAT (CAT 1: Talismán 2; CAT 2: Talismán 4; CAT 3: Talismán 6; CAT 4: Dear Talismán 4; CAT 5: Favorite Talismán 8) que dan +1D y tiran PSYCHE. Tras cada acción con ellos tira 1d6: con un 1, Madre toma el control por la escena." : "Spend a psyche burst to summon Mother's Treasures based on CAT (CAT 1: Talisman 2; CAT 2: Talisman 4; CAT 3: Talisman 6; CAT 4: Dear Talisman 4; CAT 5: Favorite Talisman 8) granting +1D and rolling PSYCHE. Roll 1d6 after their actions: on a 1, Mother takes control for the scene.", //[cite: 49]
          habilidadesPermitidas: []
        }
      ]
    },

    // ==========================================
    // 4. KITS DE EXPANSIÓN
    // ==========================================
    expansionKits: {
      "NA_MUSES": {
        codigo: "N/A", //[cite: 6, 160]
        titulo: l === 'es' ? "KIT DE MUSAS" : "MUSES' KIT", //[cite: 6, 160]
        costo: 3, //[cite: 6, 160]
        tags: [l === 'es' ? "Llamativo" : "Conspicuous"], //[cite: 6, 160]
        descripcion: l === 'es' ? "Equipado con una burbuja de cámara de eco para permanecer inaudible para los oficiales de CAIN. Gasta 1 KP para sacar uno de los siguientes: Instrumento musical eléctrico, instrumento musical acústico, afinador, altavoz, cables de conexión de audio, cabina de DJ (2 KP), burbuja de eco (2 KP)." : "Equipped with an echo chamber bubble to remain unheard from CAIN officials. Spend 1 KP to pull out one of the following: Electric music instrument, accoustic music instrument, tuner, speaker, audio connecting cables, DJ booth (2 KP), echo bubble (2 KP)." //[cite: 6, 160]
      },
      "NA_TERRORIST": {
        codigo: "N/A", //[cite: 6, 160]
        titulo: l === 'es' ? "KIT TERRORISTA" : "TERRORIST KIT", //[cite: 6, 160]
        costo: 5, //[cite: 6, 160]
        tags: [l === 'es' ? "Llamativo" : "Conspicuous", "Focus"], //[cite: 6, 160]
        descripcion: l === 'es' ? "Alta artillería, explosivos, extremadamente peligroso para todos los humanos. Ten cuidado con esto. Gasta 1 KP para sacar uno de los siguientes: granada explosiva, molotov, C4, ametralladora M60 (2 KP), mini-gun (2 KP), caja de munición de camisa de metal completa (2 KP), Armamento de alto explosivo (RPG, Lanzagranadas, etc...) (2 KP)." : "High ordnance, explosives, extremely dangerous to all humans. Be careful with this. Spend 1 KP to pull out one of the following: explosive grenade, molotov, C4, M60 machine gun (2 KP), mini-gun (2 KP), full metal jacket ammunition box (2 KP), High explosive weaponry (RPG, Grenade Launcher, etc...) (2 KP)." //[cite: 6, 160]
      },
      "NA_REPORTER": {
        codigo: "N/A", //[cite: 6, 160]
        titulo: l === 'es' ? "KIT DE REPORTERO" : "REPORTER KIT", //[cite: 6, 160]
        costo: 3, //[cite: 6, 160]
        tags: [], //[cite: 6, 160]
        descripcion: l === 'es' ? "Para dejar que tu voz grite hacia el mundo. Tienes un mensaje. Haz que se sepa. Gasta 1 KP para sacar uno de los siguientes: Póster de propaganda, megáfono, altavoz, cambiador de voz, máscara facial, cámara profesional (2 KP), impresora de tinta, tinta, máquina de escribir." : "To let your voice shout outwards upon the world. You have a message. Let it be known. Spend 1 KP to pull out one of the following: Propaganda poster, megaphone, speaker, voice changer, facemask, professional camera (2 KP), ink printer, ink, typewritter." //[cite: 6, 160]
      },
      "NA_TOXIN": {
        codigo: "N/A", //[cite: 7, 160]
        titulo: l === 'es' ? "KIT DE TOXINAS" : "TOXIN KIT", //[cite: 7, 160]
        costo: 5, //[cite: 7, 160]
        tags: [], //[cite: 7, 160]
        descripcion: l === 'es' ? "Favores y conexiones le permiten a uno reunir estos productos sin provocar a CASTLE. Gasta 1 KP para sacar uno de los siguientes: Alcohol a menos del 10%, Alcohol al 10% o más (2 KP), 1g de droga dura (Metanfetamina, LSD, etc...) (2 KP), un paquete de cigarrillos, Hierba." : "Favors and connections allow one to gather these produce without provoking CASTLE. Spend 1 KP to pull out one of the following: Alcohol at less than 10%, Alcohol at or higher than 10% (2 KP), 1g of hard drug (Meth, LSD, etc...) (2 KP), a pack of cigarettes, Weed." //[cite: 7, 160]
      },
      "NA_GARDEN": {
        codigo: "N/A", //[cite: 7, 160]
        titulo: l === 'es' ? "KIT DE JARDINERÍA" : "GARDEN KIT", //[cite: 7, 160]
        costo: 5, //[cite: 7, 160]
        tags: [], //[cite: 7, 160]
        descripcion: l === 'es' ? "Herramientas y suministros para plantar tu propio jardín, semillas provistas por 0 KP cada una. Gasta 1 KP para sacar uno de los siguientes: Un producto fresco (fruta, verdura, etc...), pala, azadón, regadera, balde, cizallas, podadoras, botas de jardín, hoz de mano." : "Tools and supplies to plant your very own garden, seeds provided for 0 KP each. Spend 1 KP to pull out one of the following: A fresh produce (fruit, vegetable, etc...), shovel, hoe, watering can, bucket, shears, pruners, garden boots, handheld scycle." //[cite: 7, 160]
      },
      "NA_CHEF": {
        codigo: "N/A", //[cite: 7, 160]
        titulo: l === 'es' ? "KIT DE CHEF" : "CHEF KIT", //[cite: 7, 160]
        costo: 3, //[cite: 7, 160]
        tags: [], //[cite: 7, 160]
        descripcion: l === 'es' ? "Variedad de instrumentos para permitir que uno cocine en cualquier lugar que desee, impulsado por el amor. Gasta 1 KP para sacar uno de los siguientes: Sartenes, ollas, cuencos, tabla de picar, utensilios de madera, utensilios de acero, rodillo, hornillas, leña para fogata, peladores." : "Array of instruments to allow one to cook anywhere they so desire, fueled by love. Spend 1 KP to pull out one of the following: Pans, pots, bowls, chopping board, wooden utensils, steel utensils, rolling pin, cookers, firecamp wood, peelers." //[cite: 7, 160]
      },
      "NA_OFFSHORE_CASH": {
        codigo: "N/A", //[cite: 6, 160]
        titulo: l === 'es' ? "EFECTIVO OFF-SHORE" : "OFF-SHORE CASH", //[cite: 6, 160]
        costo: 5, //[cite: 6, 160]
        tags: [], //[cite: 6, 160]
        descripcion: l === 'es' ? "Dinero lavado, o billetes recién impresos, hasta 50¤ de la moneda local. ARRIESGADO EN EL CAMPUS. Gasta 1 KP para sacar 10¤ de moneda local, hasta un máximo de 50¤ por misión." : "Washed money, or freshly printed bills, up to 50¤ of the local currency. RISKY ON CAMPUS. Spend 1 KP to pull out 10¤ money of local currency, up to a maximum of 50¤ per mission." //[cite: 6, 160]
      },
      "NA_OFFSITE_HOUSING": {
        codigo: "N/A", //[cite: 7, 160]
        titulo: l === 'es' ? "VIVIENDA FUERA DEL SITIO" : "OFF-SITE HOUSING", //[cite: 7, 160]
        costo: 20, //[cite: 7, 160]
        tags: [], //[cite: 7, 160]
        descripcion: l === 'es' ? "Ubicación secreta, un tercer lugar lejos de los Ojos de CAIN. Restringido a Exorcistas CAT 4+. Puedes gastar KP para ganar un dado de descanso adicional para ti mismo o para un exorcista aliado, una vez por persona." : "Secretive, third location away from the Eyes of CAIN. Restricted to CAT 4+ Exorcists. May spend KP to gain an additional rest die to self or an allied exorcist, once per person." //[cite: 7, 160]
      },
      "NA_PRIVATE_BATHROOM": {
        codigo: "N/A", //[cite: 2, 160]
        titulo: l === 'es' ? "BAÑO PRIVADO" : "PRIVATE BATHROOM", //[cite: 2, 160]
        costo: 4, //[cite: 2, 160]
        tags: ["Comfort", "Career"], //[cite: 2, 160]
        descripcion: l === 'es' ? "Permisos personales conforme a los acuerdos de sindicalización de CASTLE. Acceso a duchas y baños privados. Gratis para exorcistas CAT 4+. +1 KP máximo." : "Personal allowances pursuant to CASTLE unionization agreements. Access to private showers and toilets. Free for CAT 4+ exorcists. +1 max KP." //[cite: 2, 160]
      },
      "NA_THERAPIST": {
        codigo: "N/A", //[cite: 2, 160]
        titulo: l === 'es' ? "TERAPEUTA PERSONAL" : "PERSONAL THERAPIST", //[cite: 2, 160]
        costo: 8, //[cite: 2, 160]
        tags: ["Comfort", "Career"], //[cite: 2, 160]
        descripcion: l === 'es' ? "Visitas mensuales autorizadas a un terapeuta personal para evaluaciones psicológicas. Durante la exfiltración, puedes limpiar 2d6 de sin en lugar de reducir todo el sin a la mitad." : "Authorized monthly visits to a personal therapist for psychological evaluations. During exfiltration, you may clear 2d6 sin instead of halving all sin." //[cite: 2, 160]
      },
      "NA_DATING_RIGHTS": {
        codigo: "N/A", //[cite: 2, 160]
        titulo: l === 'es' ? "DERECHOS DE CITAS CL-9" : "CL-9 DATING RIGHTS", //[cite: 2, 160]
        costo: 4, //[cite: 2, 160]
        tags: ["Comfort", "Career"], //[cite: 2, 160]
        descripcion: l === 'es' ? "Noches de citas para estabilidad emocional y afecto con parejas especializadas de CASTLE. +1 al límite de desbordamiento de sin." : "Date nights for emotional stability and affection with specialized CASTLE partners. +1 sin overflow cap." //[cite: 2, 160]
      },
      "NA_MOVIE_TICKET": {
        codigo: "N/A", //[cite: 2, 160]
        titulo: l === 'es' ? "BOLETO DE CINE" : "MOVIE TICKET", //[cite: 2, 160]
        costo: 5, //[cite: 2, 160]
        tags: [l === 'es' ? "Consumible" : "Consumable", "Comfort"], //[cite: 2, 160]
        descripcion: l === 'es' ? "Boleto reservado para una sesión privada de 10 películas a elección del exorcista. Úsalo para limpiar un gancho a través de un flashback a la sesión de cine." : "Reserved ticket for a 10-movie run private session of the exorcist's choice. Use to clear a hook through a flashback to the movie session." //[cite: 2, 160]
      },
      "NA_PERSONAL_TRANSPORT": {
        codigo: "N/A", //[cite: 3, 160]
        titulo: l === 'es' ? "TRANSPORTE PERSONAL" : "PERSONAL TRANSPORT", //[cite: 3, 160]
        costo: 12, //[cite: 3, 160]
        tags: ["Comfort", "Career"], //[cite: 3, 160]
        descripcion: l === 'es' ? "Transporte personal para el equipo del exorcista que permite despliegue y exfiltración rápidos. 2/Misiones, al cambiar de ubicación al final de una escena, la tensión no aumenta. No se acumula si múltiples exorcistas tienen esta asignación." : "Personal transport for exorcist's team allowing fast deployment and exfiltration. 2/Missions, when changing locations at the end of a scene, tension does not increase. Does not stack if multiple exorcist have this allowance." //[cite: 3, 160]
      },
      "NA_SAUNA_SUNDAY": {
        codigo: "N/A", //[cite: 3, 160]
        titulo: l === 'es' ? "DOMINGO DE SAUNA" : "SAUNA SUNDAY", //[cite: 3, 160]
        costo: 6, //[cite: 3, 160]
        tags: ["Comfort", "Career"], //[cite: 3, 160]
        descripcion: l === 'es' ? "Lujosa sesión de sauna con masaje aprobado por CASTLE. Sauna disponible solo para exorcistas CAT 4+. +1 estrés máximo." : "Luxurious sauna session with CASTLE-approved massage. Sauna available only to CAT 4+ exorcists. +1 max stress." //[cite: 3, 160]
      },
      "NA_UNION_CARD": {
        codigo: "N/A", //[cite: 3, 160]
        titulo: l === 'es' ? "TARJETA SINDICAL" : "UNION MEMBERSHIP CARD", //[cite: 3, 160]
        costo: 1, //[cite: 3, 160]
        tags: ["Comfort", "Career"], //[cite: 3, 160]
        descripcion: l === 'es' ? "Como es arriba, es abajo. Una vez por cacería, puedes reprender o protegerte contra un superior de CAIN. Esta tarjeta está imbuida de gracia, no abuses de su protección." : "As Above, So Below. Once per hunt, may reprimand or protect yourself against a CAIN superior. This card is embued with grace, do not abuse its protection." //[cite: 3, 160]
      },
      "NA_TEMERITY_SURGERY": {
        codigo: "N/A", //[cite: 3, 160]
        titulo: l === 'es' ? "CIRUGÍA DE SUPRESIÓN TEMERITY" : "TEMERITY SUPPRESSION SURGERY", //[cite: 3, 160]
        costo: 12, //[cite: 3, 160]
        tags: ["Comfort", "Career"], //[cite: 3, 160]
        descripcion: l === 'es' ? "Cirugía disponible solo para exorcistas CAT 4+ y solo una vez por exorcista. Elige una marca de pecado que tengas. Ya no modifica las tiradas de resistencia." : "Surgery available only to CAT 4+ exorcists and only once per exorcist. Pick a sin mark you have. It no longer modifies resistance rolls." //[cite: 3, 160]
      },
      "NA_REDACTED": {
        codigo: "N/A", //[cite: 3, 160]
        titulo: "[ ████████ ]", //[cite: 3, 160]
        costo: 20, //[cite: 3, 160]
        tags: ["Comfort", "Career"], //[cite: 3, 160]
        descripcion: l === 'es' ? "[ ████████ ], [ ████████ ] Disponible solo para exorcistas CAT 5+. +1 estrés máximo, +1 lesión máxima, +1 KP, +1 límite de desbordamiento de sin. Nunca puedes dejar CAIN por tu propia voluntad." : "[ ████████ ], [ ████████ ] Available only to CAT 5+ exorcists. +1 max stress, +1 max injury, +1 KP, +1 sin overflow cap. You can never leave CAIN of your own will." //[cite: 3, 160]
      },
      "KS3_BIKER_KIT": {
        codigo: "KS3", //[cite: 5, 160]
        titulo: l === 'es' ? "KIT DE MOTOCICLISTA" : "BIKER KIT", //[cite: 5, 160]
        costo: 4, //[cite: 5, 160]
        tags: [l === 'es' ? "Llamativo" : "Conspicuous"], //[cite: 5, 160]
        descripcion: l === 'es' ? "Asignado con aprobación. Tienes un casco resistente (1 KP) y acceso a una motocicleta en misiones. La moto tiene un talismán de 6 para daño y caben dos personas cómodamente. Si se destruye, se te descuentan 2 scrip para un reemplazo." : "Allocated with approval. You have a sturdy helmet (1 KP) and access to a motorbike on missions. The bike has a 6 talisman for harm and can fit two people comfortably. If it's totaled, you are docked 2 scrip for a replacement." //[cite: 5, 160]
      },
      "K41_REPAIR_KIT": {
        codigo: "K41", //[cite: 5, 160]
        titulo: l === 'es' ? "KIT DE REPARACIÓN" : "REPAIR KIT", //[cite: 5, 160]
        costo: 4, //[cite: 5, 160]
        tags: [l === 'es' ? "Llamativo" : "Conspicuous", "Focus"], //[cite: 5, 160]
        descripcion: l === 'es' ? "Kit estandarizado equipado con todas las herramientas necesarias para trabajos de reparación en el campo. Gasta 1 KP para sacar uno de los siguientes: Llave inglesa ajustable, alicate, juego de destornilladores, 20 sujetadores (pernos, tuercas, tornillos o clavos), martillo, trinquete, llave de rueda (2 KP)." : "Standardized kit equipped with all the tools necessary for on-field repair jobs. Spend 1 KP to pull out one of the following: Adjustable wrench, plier, screwdriver set, 20 fasteners (bolts, nuts, screws, or nails), hammer, ratchet, wheel brace (2 KP)." //[cite: 5, 160]
      },
      "T98_LEON_MIXER": {
        codigo: "T98", //[cite: 5, 160]
        titulo: l === 'es' ? "MEZCLADOR 'LEON' DE TEMERITY" : "TEMERITY 'LEON' MIXER", //[cite: 5, 160]
        costo: 8, //[cite: 5, 160]
        tags: [l === 'es' ? "Llamativo" : "Conspicuous"], //[cite: 5, 160]
        descripcion: l === 'es' ? "Objeto maldito creado por la rama de investigación de TEMERITY para el cultivo de objetos malditos. Puedes gastar KP para fusionar dos objetos ocultos/médicos juntos, acumulando sus efectos. El costo de la fusión equivale al valor de los dos objetos fusionados, luego se divide a la mitad redondeado hacia arriba." : "Cursed item created by TEMERITY's research branch for the cultivation of cursed items. May spend KP to fuse two occcult/medical items together, stacking their effects. The cost of the fusion equals the value of the two fused items, then halved rounded up." //[cite: 5, 160]
      },
      "S26_HEAVENS_GLASS": {
        codigo: "S26", //[cite: 11]
        titulo: l === 'es' ? "GAFAS DEL CIELO" : "HEAVEN'S GLASS", //[cite: 11]
        costo: 3, //[cite: 11]
        tags: [], //[cite: 11]
        descripcion: l === 'es' ? "Usado tanto por empleados humanos como por intocables. Un par de gafas que permiten a un humano mundano ver la gracia, el pecado y los rastros." : "Used by both human employees and untouchables. A pair of glasses that allow a mundane human to see grace, sin, and traces." //[cite: 11]
      }
    },

    // ==========================================
    // 5. TIENDA DE SUMINISTROS
    // ==========================================
    tiendaItems: {
      "AESTHETICS": {
        items: {
          "NA_FASHIONISTA": { codigo: "N/A", titulo: l === 'es' ? "UNIFORME FASHIONISTA" : "FASHIONISTA UNIFORM", costo: 5, tags: [l === 'es' ? "Llamativo" : "Conspicuous", "CAT 4+"], descripcion: l === 'es' ? "Moda altamente lujosa. Uso requerido para eventos especiales. No aprobado para uso en campo. Solo CAT 4+." : "Highly luxurious fashion. Usage required for special events. Not approved for field use. Only CAT 4+." }, //[cite: 4, 160]
          "NA_WORK_OUTFIT": { codigo: "N/A", titulo: l === 'es' ? "ATUENDO DE TRABAJO" : "WORK OUTFIT", costo: 1, tags: [], descripcion: l === 'es' ? "Ropa especial usada por trabajadores de construcción, plomeros y basureros. Ideal para disfraces en áreas rurales." : "Special clothing used by construction workers, plumbers, trash men and others. Ideal for maintenance disguises within rural areas." }, //[cite: 4, 160]
          "NA_DELINQUENT_WEAR": { codigo: "N/A", titulo: l === 'es' ? "ROPA DE DELINCUENTE" : "DELINQUENT WEAR", costo: 2, tags: [l === 'es' ? "Llamativo" : "Conspicuous"], descripcion: l === 'es' ? "Moda punk y desgastada. Perfecta para disfraces de pandillas callejeras. Incluye cadenas, botas altas, púas y máscara opcional." : "Punk and worn down fashion. Perfect for street gang disguises. Includes chains, high boots, metal spike, and optional mask." }, //[cite: 4, 160]
          "NA_GOLDEN_TICKET": { codigo: "N/A", titulo: l === 'es' ? "BOLETO DORADO" : "GOLDEN TICKET", costo: 11, tags: ["CAT 5+"], descripcion: l === 'es' ? "Permite a un exorcista usar cualquier opción estética en el campo sin aprobación previa. Solo CAT 5+." : "Allows an exorcist to wear any aesthetics option on the field without need for prior approval. Only CAT 5+." }, //[cite: 4, 160]
          "NA_WARDROBE_DISCOUNT": { codigo: "N/A", titulo: l === 'es' ? "DESCUENTO DE GUARDARROPA" : "WARDROBE DISCOUNT", costo: 1, tags: ["CAT 4+"], descripcion: l === 'es' ? "Reduce el costo de todas las opciones estéticas en 1. Solo CAT 4+." : "Reduces the cost of all aesthetics options by 1. Only CAT 4+." } //[cite: 4, 160]
        }
      },
      "POSSESSIONS": {
        items: {
          "A01_PLUSHIE": { codigo: "A01", titulo: l === 'es' ? "PELUCHE ADORABLE" : "ADORABLE PLUSHIE", costo: 2, tags: [l === 'es' ? "Consumible" : "Consumable"], descripcion: l === 'es' ? "Peluche absolutamente 'inútil'. Puedes usarlo para recibir un golpe por ti, ignorando una instancia de daño de 3 de estrés o menos (luego se destruye)." : "Absolutely 'useless' plushie. You may use this plushie to take a hit for you, ignoring a single instance of taking damage equal or below 3 stress (destroyed afterwards)." }, //[cite: 5, 160]
          "KS3_BIKER_KIT": { codigo: "KS3", titulo: l === 'es' ? "KIT DE MOTOCICLISTA" : "BIKER KIT", costo: 4, tags: [l === 'es' ? "Llamativo" : "Conspicuous"], descripcion: l === 'es' ? "Tienes un casco resistente (1 KP) y acceso a una motocicleta en misiones (talismán 6; si se destruye se descuentan 2 scrip)." : "You have a sturdy helmet (1 KP) and access to a motorbike on missions (6 talisman; docked 2 scrip if totaled)." }, //[cite: 5, 160]
          "K41_REPAIR_KIT": { codigo: "K41", titulo: l === 'es' ? "KIT DE REPARACIÓN" : "REPAIR KIT", costo: 4, tags: [l === 'es' ? "Llamativo" : "Conspicuous", "Focus"], descripcion: l === 'es' ? "Kit equipado con herramientas para trabajos de reparación en campo (1 KP por herramienta)." : "Standardized kit equipped with tools for on-field repair jobs (1 KP per tool)." }, //[cite: 5, 160]
          "T98_LEON_MIXER": { codigo: "T98", titulo: l === 'es' ? "MEZCLADOR 'LEON' DE TEMERITY" : "TEMERITY 'LEON' MIXER", costo: 8, tags: [l === 'es' ? "Llamativo" : "Conspicuous"], descripcion: l === 'es' ? "Objeto maldito para fusionar dos objetos ocultos/médicos juntos, acumulando sus efectos." : "Cursed item to fuse two occult/medical items together, stacking their effects." }, //[cite: 5, 160]
          "S26_HEAVENS_GLASS": { codigo: "S26", titulo: l === 'es' ? "GAFAS DEL CIELO" : "HEAVEN'S GLASS", costo: 3, tags: [], descripcion: l === 'es' ? "Un par de gafas que permiten a un humano mundano ver gracia, pecados y rastros." : "A pair of glasses that allow a mundane human to see grace, sin, and traces." } //[cite: 11]
        }
      },
      "OCCULT": {
        nombre: l === 'es' ? "OCULTO / MÉDICO" : "OCCULT / MEDICAL", //[cite: 8, 160]
        descripcion: l === 'es' ? "Objetos cultivados por la Asoc. LEBA para uso de campo. Requiere aprobación previa de TEMERITY." : "Items cultivated by the LEBA Assoc. for field use. Approval required from TEMERITY before purchase.", //[cite: 8, 160]
        estilo: "occult", color: "#8e24aa", marca: "LEBA", //[cite: 160]
        items: {
          "NA_BLUE_HERB": { codigo: "N/A", titulo: l === 'es' ? "HIERBA AZUL" : "BLUE HERB", costo: 2, tags: [l === 'es' ? "Consumible" : "Consumable", "Focus", "1 KP"], descripcion: l === 'es' ? "Consúmela para eliminar cualquier veneno o toxina (excepto veneno de Ciempiés)." : "Consume to remove any poison, or toxin (except Centipede venom)." }, //[cite: 8, 160]
          "NA_SOMNIUM_MORTIS": { codigo: "N/A", titulo: "SOMNIUM MORTIS", costo: 3, tags: [l === 'es' ? "Consumible" : "Consumable", "Focus", "2 KP"], descripcion: l === 'es' ? "Solo en exorcistas o binders. Puede arrojarse para neutralizar un poder específico del objetivo por la escena." : "Only on exorcists or binders. Can be thrown to neutralize a specific power of the target for the scene." }, //[cite: 8, 160]
          "NA_ST_CARMILIA_TEAR": { codigo: "N/A", titulo: l === 'es' ? "LÁGRIMA DE SANTA CARMILIA" : "ST. CARMILIA'S TEAR", costo: 4, tags: [l === 'es' ? "Consumible" : "Consumable", "Focus", "2 KP"], descripcion: l === 'es' ? "Bébela para ganar +2 al límite de desbordamiento de sin hasta que termine la misión (no se acumula)." : "Drink to gain +2 sin overflow cap until the mission is over (does not stack)." }, //[cite: 8, 160]
          "NA_LESSER_BLACK_BODY": { codigo: "N/A", titulo: l === 'es' ? "CUERPO NEGRO MENOR" : "LESSER BLACK BODY", costo: 2, tags: [l === 'es' ? "Consumible" : "Consumable", "1 KP"], descripcion: l === 'es' ? "Puede romperse para reducir el sin en 1d3, pero todas las acciones son arriesgadas hasta un descanso." : "Can be broken to lower sin by 1d3, but all actions are risky until a rest." }, //[cite: 8, 160]
          "NA_RELIGIOUS_IDOL": { codigo: "N/A", titulo: l === 'es' ? "ÍDOLO RELIGIOSO" : "RELIGIOUS IDOL", costo: 3, tags: [l === 'es' ? "Llamativo" : "Conspicuous", "2 KP"], descripcion: l === 'es' ? "Puede hacer que un pecado o rastro huya de una escena de conflicto. Inutilizable hasta el próximo descanso." : "When faced against, can make a sin or trace flee from a conflict scene. Unusable until next rest." }, //[cite: 8, 160]
          "NA_DEATH_STICK": { codigo: "N/A", titulo: l === 'es' ? "PALO DE LA MUERTE" : "DEATH STICK", costo: 4, tags: [l === 'es' ? "Llamativo" : "Conspicuous", l === 'es' ? "Consumible" : "Consumable", "2 KP"], descripcion: l === 'es' ? "Causa Muerte Instantánea a humanos, exorcistas o binders que lo coman si tienen 3 de estrés o menos (a un pecado le inflige 1d3 cortes)." : "Causes Instant Death to humans, exorcists, or binders that eat it with 3 stress or less (a sin takes 1d3 slashes instead)." }, //[cite: 9, 160]
          "NA_LILYS_TRAP_SEED": { codigo: "N/A", titulo: l === 'es' ? "SEMILLA TRAMPA DE LILY" : "LILY'S TRAP SEED", costo: 3, tags: ["Focus", "2 KP"], descripcion: l === 'es' ? "Coloca una semilla que florece en una trampa natural capaz de atrapar seres de CAT igual o menor al tuyo (replantable como acción)." : "Place down a psychic-plant seed that blooms into a natural trap to entangle beings of CAT equal or lower than you." }, //[cite: 9, 160]
          "NA_TIGERHEART_MEDICINE": { codigo: "N/A", titulo: l === 'es' ? "MEDICINA CORAZÓN DE TIGRE" : "TIGERHEART MEDICINE", costo: 4, tags: [l === 'es' ? "Consumible" : "Consumable", "2 KP"], descripcion: l === 'es' ? "Consúmela para sanar una lesión, pero reduce permanentemente el estrés máximo en 1. Usable bajo coacción." : "Consume to heal an injury, removing it, but permanently lowers max stress by 1. Can be used while under duress." }, //[cite: 9, 160]
          "NA_SEED_FORGIVING_SAINT": { codigo: "N/A", titulo: l === 'es' ? "SEMILLA DEL SANTO INDULGENTE" : "SEED OF THE FORGIVING SAINT", costo: 8, tags: [l === 'es' ? "Consumible" : "Consumable", "0 KP"], descripcion: l === 'es' ? "Limpia cualquier efecto permanente producido por consumibles. Puede usarse fuera de las misiones." : "Clears any permanent effects produced by consumables. May be used outside of missions." }, //[cite: 9, 160]
          "NA_GOGAGOG_WORM": { codigo: "N/A", titulo: l === 'es' ? "GUSANO GOGAGOG" : "GOGAGOG WORM", costo: 2, tags: [l === 'es' ? "Consumible" : "Consumable", "1 KP"], descripcion: l === 'es' ? "Ingiérelo para ver el pasado de un cadáver en la misma habitación, pero reduce permanentemente el límite de desbordamiento de sin en 1." : "Ingest to see the past of a corpse in the same room, but permanently lowers sin overflow cap by 1." } //[cite: 9, 160]
        }
      },
      "CURSED_ITEMS": {
        nombre: l === 'es' ? "OBJETOS MALDITOS" : "CURSED ITEMS", //[cite: 12]
        descripcion: l === 'es' ? "Armas especializadas creadas de restos de pecados (Elegible en CAT 2+, 3 KP, escalan con el CAT del arma de servicio). Elige 1 efecto al comprar y +1 por mejora de CAT." : "Specialized weapons created from executed sins (CAT 2+, 3 KP, scales with service weapon CAT). Choose 1 effect at purchase and +1 per upgrade.", //[cite: 12]
        estilo: "occult", color: "#c62828", marca: "TEMERITY", //[cite: 12]
        items: {
          "CI_OGRE": { codigo: "CI-01", titulo: l === 'es' ? "OBJETO MALDITO: OGRO" : "CURSED ITEM: OGRE", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: THE COLD (En ronda 3+, +1 corte en tu primera acción por ronda); DIRTY FUMES (Exhala niebla densa, +1D al aprovecharla); BULGING MASS (Dificultad reducida para derribar barreras tamaño CAT)." : "Effects: THE COLD (Round 3+, +1 slash on first action each round); DIRTY FUMES (Exhume dense fog, +1D to next roll); BULGING MASS (Reduced difficulty to break CAT-sized barriers)." }, //[cite: 12, 13]
          "CI_IDOL": { codigo: "CI-02", titulo: l === 'es' ? "OBJETO MALDITO: ÍDOLO" : "CURSED ITEM: IDOL", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: PLASTIC HEART (Modifica rostro/físico de hasta CAT personas por CAT horas); STOCKHOLM LOVE (Cautiva captor/rehén dando +1D); SWEET NOTHING (Habla a distancia CAT imitando voces oídas)." : "Effects: PLASTIC HEART (Modify up to CAT people's face/physique for CAT hours); STOCKHOLM LOVE (Captivate captor/hostage for +1D); SWEET NOTHING (Talk up to CAT distance in voices heard before)." }, //[cite: 12, 13]
          "CI_HOUND": { codigo: "CI-03", titulo: l === 'es' ? "OBJETO MALDITO: SABUESO" : "CURSED ITEM: HOUND", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: BLOODY SPIKES (Púas de sangre en área CAT, 1 corte si empala); REVENGEANCE (Dificultad reducida para perseguir/saltar a distancia CAT); SHARPEN EYE (Dispara hasta rango extremo sin ser difícil)." : "Effects: BLOODY SPIKES (Blood spikes in CAT area, 1 slash if impaling); REVENGEANCE (Reduced difficulty to pursue/jump in CAT distance); SHARPEN EYE (Fire up to extreme range without being hard)." }, //[cite: 12, 14]
          "CI_CENTIPEDE": { codigo: "CI-04", titulo: l === 'es' ? "OBJETO MALDITO: CIEMPIÉS" : "CURSED ITEM: CENTIPEDE", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: HUNDRED BITES (Dificultad reducida para restringir objetivos tamaño CAT); VENOM SACK (Usa BLAST a rango largo con proyectil de veneno); RAGING SPITE (Al fallar tirada gana +1 pathos pero sufre 1d3 estrés)." : "Effects: HUNDRED BITES (Reduced difficulty to restrain up to CAT size); VENOM SACK (Fire BLAST projectile at long range); RAGING SPITE (On failed roll gain +1 pathos but take 1d3 stress)." }, //[cite: 12, 14]
          "CI_TOAD": { codigo: "CI-05", titulo: l === 'es' ? "OBJETO MALDITO: SAPO" : "CURSED ITEM: TOAD", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: STICKY FINGER (Oculta 1 objeto de hasta 3 KP dentro); BAG OF HOLDING (1/escena saca un objeto útil al azar de hasta 3 KP); LUCKY QUARTER (Usa Agonía Divina 1 vez aunque ya se haya usado en la escena)." : "Effects: STICKY FINGER (Hide 1 item worth up to 3 KP inside); BAG OF HOLDING (1/scene pull out a random useful item up to 3 KP); LUCKY QUARTER (Use Divine Agony once even if already used this scene)." }, //[cite: 12, 15]
          "CI_LORD": { codigo: "CI-06", titulo: l === 'es' ? "OBJETO MALDITO: SEÑOR" : "CURSED ITEM: LORD", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: PLATED HEART (-1 estrés de ataques cortantes, pero -1D al ayudar a otros); DIVINE LIGHT (Destello cegador que da +1D); RIGHTFUL SCALE (Dificultad reducida para comandar un área CAT de personas)." : "Effects: PLATED HEART (-1 stress from slashing attacks, -1D to aid others); DIVINE LIGHT (Blinding flash granting +1D); RIGHTFUL SCALE (Reduced difficulty to command a CAT-sized area of people)." }, //[cite: 12, 15]
          "CI_MASS_PRODUCED": { codigo: "CI-07", titulo: l === 'es' ? "OBJETO MALDITO: PRODUCCIÓN EN MASA" : "CURSED ITEM: MASS PRODUCED", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: TYPE-A SERUM (1/cacería aumenta fuerza física en el CAT del objeto por la escena); TYPE-B SERUM (1/cacería invisible dando +1D a sigilo/asesinato por la escena); TYPE-C SERUM (1/cacería controla grupo CAT de humanos por la escena)." : "Effects: TYPE-A SERUM (1/hunt increase physical strength by item's CAT for the scene); TYPE-B SERUM (1/hunt go invisible for +1D to covert rolls for the scene); TYPE-C SERUM (1/hunt control CAT-sized group of humans for the scene)." }, //[cite: 12, 16]
          "CI_DRIFTER": { codigo: "CI-08", titulo: l === 'es' ? "OBJETO MALDITO: ERRANTE" : "CURSED ITEM: DRIFTER", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: DEJA VU GLASS (1/cacería +1D a tu acción, pero sufres 1d3+1 estrés si nunca la hiciste antes); STRAIN OF HAIR (1/cacería el Admin tira 2 dados de riesgo y elige el más alto); WORMS WORMS (1/cacería quita un gancho sufriendo estrés igual a ticks vacíos)." : "Effects: DEJA VU GLASS (1/hunt +1D to action roll, take 1d3+1 stress if never done before); STRAIN OF HAIR (1/hunt Admin rolls 2 risk dice and picks highest); WORMS WORMS (1/hunt remove a hook taking stress equal to unfilled ticks)." }, //[cite: 12, 16]
          "CI_IMAGO": { codigo: "CI-09", titulo: l === 'es' ? "OBJETO MALDITO: IMAGO" : "CURSED ITEM: IMAGO", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: ADAPTIVE SHELL (Gana 1 sin para recibir -1 estrés de pecados/rastros/anomalías); FETUS SEED (1/cacería al desbordarte sufre 1 lesión para negar 1 marca en la tirada de resistencia); MASKED BLOOM (Dificultad reducida para conectar con humanos)." : "Effects: ADAPTIVE SHELL (Gain 1 sin to take -1 stress from sins/traces/anomalies); FETUS SEED (1/hunt on sin overflow take an injury to negate a sin mark on resist roll); MASKED BLOOM (Reduced difficulty to connect to mundane humans)." }, //[cite: 12, 17]
          "CI_MOTHERS_FAVORITE": { codigo: "CI-10", titulo: l === 'es' ? "OBJETO MALDITO: FAVORITO DE MADRE" : "CURSED ITEM: MOTHER'S FAVORITE", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Cuesta 3 scrip para usuarios de Mother. Efectos: STAY AT HOME (-1 estrés de armas mundanas de CAT <= al objeto); EAT YOUR MEAL (Come cadáveres creando coral en radio CAT que da +1D); GET TO BED (En descanso con otro XO crea familiar Mother's Sugar)." : "Costs 3 scrip for Mother users. Effects: STAY AT HOME (-1 stress from mundane weapons of CAT <= item); EAT YOUR MEAL (Eat corpse to create coral field in CAT radius granting +1D); GET TO BED (Bond in rest with fellow XO to create Mother's Sugar)." }, //[cite: 12, 17]
          "CI_HUSK": { codigo: "CI-11", titulo: l === 'es' ? "OBJETO MALDITO: CÁSCARA" : "CURSED ITEM: HUSK", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: CAMOUFLAGE (Sufre 1d3 estrés para ser invisible durante una acción con el objeto); OSTEOMANCY (Sufre 1d3 estrés para aprender CAT datos de un humano cuyo nombre sepas); MIMICRY (Dificultad reducida para huir/ocultarse en multitudes)." : "Effects: CAMOUFLAGE (Take 1d3 stress to turn invisible during an action with this item); OSTEOMANCY (Take 1d3 stress to learn CAT facts about a human you know the name of); MIMICRY (Reduced difficulty to flee or hide in crowds)." }, //[cite: 12, 18]
          "CI_GARDEN": { codigo: "CI-12", titulo: l === 'es' ? "OBJETO MALDITO: JARDÍN" : "CURSED ITEM: GARDEN", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: FLOATING LEAF (Flota en el aire pero sufres +1 estrés por consecuencias); GENTLE BREEZE (En descanso suma +1 al resultado de un dado tuyo o de un aliado); ROOTED LEG (Dificultad reducida para mantener equilibrio o protegerse contra fuerza CAT)." : "Effects: FLOATING LEAF (Float in the air, take +1 stress from consequences); GENTLE BREEZE (During rest increase one of your or ally's dice result by +1); ROOTED LEG (Reduced difficulty to stay balanced or protect against CAT-sized force)." }, //[cite: 12, 18]
          "CI_HERON": { codigo: "CI-13", titulo: l === 'es' ? "OBJETO MALDITO: GARZA" : "CURSED ITEM: HERON", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: COWARDLY WING (Sufre 1 estrés no letal para volar durante tu acción y +1D para huir); MULTIPLICITY (Crea copias de esta arma por 1 KP cada una); ENVIOUS GRIN (+1D para convencer a alguien de herir, distraer o cambiar de bando fuera de conflicto)." : "Effects: COWARDLY WING (Take 1 non-lethal stress to fly during action, +1D to flee); MULTIPLICITY (Make copies of this weapon for 1 KP per copy); ENVIOUS GRIN (+1D to convince a person to hurt, distract, or switch sides outside conflict)." }, //[cite: 12, 19]
          "CI_PYRE": { codigo: "CI-14", titulo: l === 'es' ? "OBJETO MALDITO: PIRA" : "CURSED ITEM: PYRE", costo: 5, tags: ["3 KP", "CAT 2+"], descripcion: l === 'es' ? "Efectos: ANNIHILATION (1/cacería explota sufriendo 1 lesión para infligir cortes iguales a tus lesiones en radio CAT); BURNED HEART (1/escena al sufrir estrés inflige 1 corte a un talismán en la sala); SEETHING WIRE (+1 corte a talismanes con presión 3+ o al borde de la muerte)." : "Effects: ANNIHILATION (1/hunt explode by taking an injury to deal slashes equal to your injuries in CAT radius); BURNED HEART (1/scene when taking stress deal 1 slash to any talisman in the room); SEETHING WIRE (+1 slash at pressure 3+ or on Brink of death)." } //[cite: 12, 19]
        }
      }
    }
  }
};