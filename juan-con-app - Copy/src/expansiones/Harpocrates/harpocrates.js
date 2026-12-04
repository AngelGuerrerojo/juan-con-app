// src/expansiones/harpocrates.js
import { obtenerIdiomaActual } from '../../utils/i18n.js';
import imgHarpocrates from '../../assets/imgHarpocrates.png';

const l = obtenerIdiomaActual();

export const harpocratesPack = {
  nombre: "The Harpocrates Dossier",
  version: "3.0",
  autor: "Dillon Nguyen / SvelteSnorlax",
  url: "https://sveltesnorlax.itch.io/cain-the-harpocrates-dossier",
  imagen: imgHarpocrates,
  contenido: {

    // ==========================================
    // 1. AGENDAS PARA EXORCISTAS (21 AGENDAS)
    // ==========================================
    agendas: {
      "PARAROMANTIC": {
        name: l === 'es' ? "AGENDA // PARAROMÁNTICO" : "AGENDA // PARAROMANTIC",
        items: [l === 'es' ? "Intima con lo sobrenatural." : "Get intimate with the supernatural."],
        subitems: [l === 'es' ? "Rechaza la oportunidad de cruzar el velo." : "Turn away chance to breach the veil."],
        habilidades: [
          l === 'es' ? "6TO SENTIDO: Siempre sabes cuándo te observan. Tira PSYCHE para saber si es sobrenatural." : "6TH SENSE: Always know when observed. Roll PSYCHE to know if supernatural.",
          l === 'es' ? "AMANTE: Sufres -2 de estrés de reacciones si tomas acciones arriesgadas para observar un ser sobrenatural sin dañarlo." : "PARAMOUR: Take -2 stress from reactions when taking risky actions to observe supernatural without harming it.",
          l === 'es' ? "PSIQUIS RETORCIDA: 1/descanso, un poder que apunte a objetos puede usarse en humanos mundanos." : "TWISTED PSYCHE: 1/rest, a power targeting objects can target mundane humans.",
          l === 'es' ? "RAREZA: Los seres sobrenaturales nunca te elegirán como objetivo en la primera ronda." : "ODDITY: Supernatural beings will never target you in the first round.",
          l === 'es' ? "CLARIDAD INVERTIDA: Con 2+ heridas frente al Pecado, pide al Admin la respuesta a una pregunta de trauma (usando información previa)." : "INVERTED CLARITY: With 2+ injuries facing Sin, ask Admin for a trauma answer (using existing info)."
        ]
      },
      "NEEDLE": {
        name: l === 'es' ? "AGENDA // AGUJA" : "AGENDA // NEEDLE",
        items: [l === 'es' ? "Completa una tarea con delicadeza y precisión." : "Complete a task with finesse and precision."],
        subitems: [l === 'es' ? "Haz algo desordenado por desesperación." : "Do something messy out of desperation."],
        habilidades: [
          l === 'es' ? "PRECISIÓN QUIRÚRGICA: +1D en acciones de motricidad fina o alta agudeza mental." : "SURGICAL PRECISION: +1D on actions relying on fine motor skills or high mental acuity.",
          l === 'es' ? "ESPADA DE OCKHAM: 1/misión, pregunta al Admin exactamente a dónde ir para obtener info vital." : "OCKHAM'S BROADSWORD: 1/mission, ask Admin exactly where to go for vital information.",
          l === 'es' ? "SALIDA LIMPIA: Nunca es imposible salir: sin dejar rastro, sin ser detectado, o con lo que viniste." : "CLEAN EXIT: Never impossible to leave: without a trace, undetected, or with what you came for.",
          l === 'es' ? "OJO DE CUERVO: Sufre 2 de estrés no letal para ganar +1D para negar una amenaza." : "CROW'S EYE: Take 2 non-lethal stress for +1D to negate a threat.",
          l === 'es' ? "EL HILO: Selecciona un aliado al inicio. 1/misión, cuando tengas éxito, él puede actuar inmediatamente compartiendo riesgos." : "THE THREAD: Select ally at start. 1/mission on your success, they can act immediately sharing risks."
        ]
      },
      "MENTOR": {
        name: l === 'es' ? "AGENDA // MENTOR" : "AGENDA // MENTOR",
        items: [l === 'es' ? "Guía a un aliado hacia el éxito." : "Guide an ally to success."],
        subitems: [l === 'es' ? "Pasa la antorcha a alguien nuevo (+1 EXP a aliados al morir/retirarte)." : "Pass the torch to someone new (+1 EXP to allies on death/retirement)."],
        habilidades: [
          l === 'es' ? "SOBRE EL HOMBRO: Aliados ganan +1D para liderar/intimidar si estás adyacente a ellos." : "OVER THE SHOULDER: Allies gain +1D to lead/intimidate if you are adjacent.",
          l === 'es' ? "EXPERIMENTADO: 1/misión, si le dices a alguien cómo hacer algo y tiene éxito, ambos ganan 1 EXP." : "EXPERIENCED: 1/mission, tell someone how to do something and on success both gain 1 EXP.",
          l === 'es' ? "MANO MEDIDA: 1/misión, cuando usas Set-Up/Teamwork en un aliado con éxito, ambos alivian 1d3 estrés." : "MEASURED HAND: 1/mission, on successful Set-Up/Teamwork on ally, both relieve 1d3 stress.",
          l === 'es' ? "A LARGO PLAZO: 1/misión, retrasa el llenado de un hook aliado hasta descansar (ambos ganan 1 EXP si lo recuerdas)." : "THE LONG GAME: 1/mission, delay ally's hook fill until rest (both gain 1 EXP if you remind Admin).",
          l === 'es' ? "SEGUNDA OPINIÓN: 1/descanso, cuando un aliado falla, puede repetir con +1D (sufre consecuencias del fallo original)." : "SECOND OPINION: 1/rest, when ally fails, they reroll with +1D (suffer original failure consequences)."
        ]
      },
      "MAW": {
        name: l === 'es' ? "AGENDA // FAUCES" : "AGENDA // MAW",
        items: [l === 'es' ? "Actúa según tu hambre." : "Act upon your hunger."],
        subitems: [l === 'es' ? "Rechaza la oportunidad de satisfacerte." : "Turn down chance to satisfy yourself."],
        habilidades: [
          l === 'es' ? "INSACIABLE: Usa dos consumibles a la vez en una acción reduciendo su costo total en 1 KP." : "INSATIABLE: Use two consumables at once reducing total KP cost by 1.",
          l === 'es' ? "CERDO LARGO: Al consumir carne sintiente (1/misión), recuperas 1 burst y alivias 1 de pecado." : "LONG PIG: Consume sentient flesh (1/mission) to regain 1 burst and relieve 1 sin.",
          l === 'es' ? "GULLET: Comes casi cualquier cosa sin consecuencias (venenos no dañan; explosivos sí)." : "GULLET: Eat almost anything without consequence (poisons don't harm; explosives do).",
          l === 'es' ? "GUSANO TARDÍO: Actuar de último en conflicto traza +1 segmento en cualquier complicación que enfrentes." : "THE LATE WORM: Acting last in conflict slashes +1 segment on any complication you face.",
          l === 'es' ? "SABOR FUGAZ: Participa en un vicio para repetir hasta 2 dados de descanso (El Admin tira en secreto si mantienes el efecto)." : "THAT FLEETING TASTE: Partake in a vice to reroll up to 2 rest dice (Admin secretly rolls to keep effect)."
        ]
      },
      "PERSECUTOR": {
        name: l === 'es' ? "AGENDA // PERSECUTOR" : "AGENDA // PERSECUTOR",
        items: [l === 'es' ? "Procesa con prejuicio extremo." : "Prosecute with extreme prejudice."],
        subitems: [l === 'es' ? "Desafía tus creencias." : "Challenge your beliefs."],
        habilidades: [
          l === 'es' ? "YO, CAZADOR DE BRUJAS: Siempre sabes si algo directamente frente a ti es sobrenatural o mundano." : "I, WITCHFINDER: Always know if something directly in front of you is supernatural or mundane.",
          l === 'es' ? "JURADO Y VERDUGO: Si reduces un talismán de ejecución a 1, sufre 2 de estrés para infligir +1 trazo irreductible." : "JURY, EXECUTIONER: If execution talisman is 1, take 2 stress to deal +1 irreducible slash.",
          l === 'es' ? "EVIDENCIA A: +2D para convencer a alguien si tienes evidencia física de tu argumento." : "EXHIBIT A: +2D to convince someone if you have physical evidence.",
          l === 'es' ? "RELOJ ROTO: Haz 1 afirmación al inicio. 1/escena +1D para demostrarla. Si es correcta, pierdes el bono y ganas 1 burst." : "BROKEN CLOCKS: Make 1 claim at start. 1/scene +1D to prove it. If correct, lose bonus and gain 1 burst.",
          l === 'es' ? "JUICIO PESADO: 1/descanso, al acusar públicamente a alguien gravemente, recuperas 1 burst." : "WEIGHTED JUDGMENT: 1/rest, when you publicly accuse someone seriously, regain 1 burst."
        ]
      },
      "SCUM": {
        name: l === 'es' ? "AGENDA // ESCORIA" : "AGENDA // SCUM",
        items: [l === 'es' ? "Demuestra por qué eres lo peor." : "Demonstrate why you're the worst."],
        subitems: [l === 'es' ? "Arrastra a alguien a tu nivel." : "Drag someone down to your level."],
        habilidades: [
          l === 'es' ? "SCHADENFREUDE: 1/descanso, al ver llenarse un hook aliado o su sufrimiento, alivia 1d3 estrés (+1 si autoinfligido)." : "SCHADENFREUDE: 1/rest, witness ally's hook fill or suffering to relieve 1d3 stress (+1 if self-inflicted).",
          l === 'es' ? "CORAZÓN DE COBRE: +1D en acciones no violentas con consecuencias negativas claras para un aliado o inocente." : "HEART OF COPPER: +1D on non-violent actions with clear negative consequences for ally/innocent.",
          l === 'es' ? "ESTAFA: +1D para engañar/manipular. Si un aliado se beneficia, sufres 3 de estrés no letal." : "SWINDLE: +1D to deceive/manipulate. If ally benefits, take 3 non-lethal stress.",
          l === 'es' ? "SANGUIJUELA: Cuando un aliado alivia pecado/estrés con un ítem, redúcelo en 1 para aliviarte 1 (o 2) a ti mismo." : "LEECH: When ally uses item to relieve sin/stress, reduce by 1 to relieve 1 (or 2) from yourself.",
          l === 'es' ? "DESPRECIADO: Si sacas 1 en riesgo contra el Pecado, este usará su ataque severo en ti si no lo ha usado." : "DESPISED: If risk die is 1 against Sin, it must target you with severe attack if unused."
        ]
      },
      "MORTICIAN": {
        name: l === 'es' ? "AGENDA // SEPULTURERO" : "AGENDA // MORTICIAN",
        items: [l === 'es' ? "Respeta a los muertos más que a los vivos." : "Respect the dead more than the living."],
        subitems: [l === 'es' ? "Cuida de los que aún están aquí." : "Take care of the ones still here."],
        habilidades: [
          l === 'es' ? "CONSUELO FRÍO: Consuela a un aliado tras un trauma de muerte para aliviar 1d3 estrés (1/aliado/misión)." : "COLD COMFORT: Comfort ally after death trauma to relieve 1d3 stress (1/ally/mission).",
          l === 'es' ? "TRABAJO SILENCIOSO: Manipulas cadáveres sin alterar su estado. +1D para obtener información de ellos." : "QUIET WORK: Handle corpses without disturbing them. +1D to get information from them.",
          l === 'es' ? "MEMENTO MORI: Morgue Kit gratis. 1/misión, saca un ítem por 0 KP." : "MEMENTO MORI: Free Morgue Kit. 1/mission, pull item for 0 KP.",
          l === 'es' ? "TAG & BAG: Nunca es imposible transportar u ocultar cuerpos. +1D para ello." : "TAG & BAG: Never impossible to transport/conceal bodies. +1D to do so.",
          l === 'es' ? "PALLOR: Al morir un ser cercano, retrasa sus consecuencias sobrenaturales por [CAT] turnos." : "PALLOR: When someone close dies, delay supernatural consequences for [CAT] turns."
        ]
      },
      "ORDAINED": {
        name: l === 'es' ? "AGENDA // ORDENADO" : "AGENDA // ORDAINED",
        items: [l === 'es' ? "Reverencia a un poder superior." : "Revere a higher power."],
        subitems: [l === 'es' ? "Muestra a todos por qué fuiste elegido." : "Show everyone why you were chosen."],
        habilidades: [
          l === 'es' ? "NÚMEROS DE ÁNGEL: Elige 3 números (1-6). Si enfrentas al objetivo en esa presión, ganas 1 pathos y 1 burst." : "ANGEL NUMBERS: Pick 3 numbers (1-6). If facing target at that pressure, gain 1 pathos and 1 burst.",
          l === 'es' ? "LIBERACIÓN: 1/misión, con Nail of Abel, elimina 1 segmento del Pecado por cada requisito extra cumplido." : "DELIVERANCE: 1/mission, with Nail of Abel, remove 1 segment of Sin for each extra requirement met.",
          l === 'es' ? "CONFESIONARIO: En descanso, responde '¿Cómo has pecado?'; si eres sincero el Admin alivia 1-3 de pecado." : "CONFESSIONAL: During rest, answer 'How have you sinned?'; if sincere Admin relieves 1-3 sin.",
          l === 'es' ? "JUGUETE DEL DESTINO: Al inicio el Admin tira riesgo asignando una tarea divina. Complétala para 1 burst y 1 EXP." : "DESTINY'S PLAYTHING: At start Admin rolls risk for a divine task. Complete for 1 burst and 1 EXP.",
          l === 'es' ? "ESPADA FLAMEANTE: Un arma tuya gana +1 CAT y reaparece si se pierde, pero atacar con otras armas es difícil y sin bonos." : "FLAMING SWORD: One weapon gains +1 CAT and respawns, but attacking with others is hard/no bonuses."
        ]
      },
      "ZEALOT": {
        name: l === 'es' ? "AGENDA // FANÁTICO" : "AGENDA // ZEALOT",
        items: [l === 'es' ? "Demuestra la superioridad de los exorcistas." : "Demonstrate exorcists superiority."],
        subitems: [l === 'es' ? "Mata a todos los simios." : "Kill All Apes."],
        habilidades: [
          l === 'es' ? "ANTROPOIDE: +1D si la vida de humanos mundanos es daño colateral." : "ANTHROPOID: +1D on actions involving mundane humans as collateral damage.",
          l === 'es' ? "DARWINISMO: 1/descanso, al morir un humano por lo sobrenatural frente a ti, alivias 1d3 estrés." : "DARWINISM: 1/rest, when human dies to supernatural in front of you, relieve 1d3 stress.",
          l === 'es' ? "VENAS DE HIERRO: 1/escena, reduce estrés mundano igual a tu número actual de heridas." : "IRON VEINS: 1/scene, reduce mundane stress equal to your current injuries.",
          l === 'es' ? "CUANDO EL CIELO ARDE: -1D en ataques mundanos a lo sobrenatural. Sufre 1 estrés para +1D en poderes psíquicos violentos." : "WHEN HEAVEN BURNS: -1D mundane attacks vs supernatural. Take 1 stress for +1D on violent psychic powers.",
          l === 'es' ? "NO SOY TU SALVADOR: 1/descanso, ignorar a un civil necesitado alivia 1 de pecado." : "NOT YOUR SAVIOR: 1/rest, ignoring civilian in need relieves 1 sin."
        ]
      },
      "DRUDGE": {
        name: l === 'es' ? "AGENDA // OBRERO" : "AGENDA // DRUDGE",
        items: [l === 'es' ? "Trabaja sin glamour." : "Work unglamorously."],
        subitems: [l === 'es' ? "Limpia el desastre de alguien más." : "Clean up someone else's mess."],
        habilidades: [
          l === 'es' ? "OBSTRUYENDO EL DRENAJE: +1D para preparar (set-up) a aliados con menos pathos que tú." : "CLOGGING THE DRAIN: +1D to set up allies with less pathos than you.",
          l === 'es' ? "PERSONAJE DE FONDO: Las acciones que no son difíciles ni arriesgadas pasan desapercibidas." : "BACKGROUND CHARACTER: Actions not hard or risky go unnoticed by others.",
          l === 'es' ? "TRABAJO INGRATO: Al final de sesión, gasta pathos para aliviar 1 estrés por pathos (gana 1 sin si lo haces)." : "THANKLESS JOB: End of session, spend pathos to relieve 1 stress each (gain 1 sin if used).",
          l === 'es' ? "SALIDA DEL RELOJ: Al acabar el conflicto, gasta bursts para aliviar 1d3 pecado por burst." : "CLOCK OUT: Conflict ends, spend bursts to relieve 1d3 sin per burst.",
          l === 'es' ? "INDIFERENCIA: Ganas +4 scrip al terminar la misión sin importar si el pecado fue ejecutado o perdonado." : "INDIFFERENCE: Gain +4 scrip at mission end regardless of execution/spare."
        ]
      },
      "PIXIE": {
        name: l === 'es' ? "AGENDA // PIXIE" : "AGENDA // PIXIE",
        items: [l === 'es' ? "Convierte tu inocencia en un arma." : "Weaponize your innocence."],
        subitems: [l === 'es' ? "¡Matar! ¡Matar! ¡Matar!" : "Kill! Kill! Kill!"],
        habilidades: [
          l === 'es' ? "KIRAKIRA!: 1 KP para un accesorio lindo. El tercer uso consecutivo es explosivo (granada)." : "KIRAKIRA!: 1 KP for cute accessory. 3rd consecutive use is explosive (grenade).",
          l === 'es' ? "SUGARCOAT: Pasas como inofensivo ante cualquiera la primera vez que te ve." : "SUGARCOAT: Pass as harmless to anyone the first time they see you.",
          l === 'es' ? "WHIRLING CANDY: 1/escena, gira 1d6 al hacer una acción vistosa. Si la describes antes de que pare, +1D." : "WHIRLING CANDY: 1/scene, spin 1d6 on flashy action. Describe before it stops for +1D.",
          l === 'es' ? "SONRISA PASTEL: Primer éxito social, otorga Set-Up gratis al siguiente aliado que actúe." : "PASTEL SMILE: First social success, grant Set-Up to next acting ally.",
          l === 'es' ? "PAPER DOLL: No sientes dolor al herirte. Tras ganar una herida, tu primera tirada gana +1D." : "PAPER DOLL: Feel no pain on injury. Next roll after injury gains +1D."
        ]
      },
      "IDEALIST": {
        name: l === 'es' ? "AGENDA // IDEALISTA" : "AGENDA // IDEALIST",
        items: [l === 'es' ? "Supera un desafío con optimismo abrumador." : "Overcome a challenge with overwhelming optimism."],
        subitems: [l === 'es' ? "Sé realista." : "Get real."],
        habilidades: [
          l === 'es' ? "LAS ESTRELLAS ENTRE TÚ Y YO: Elige una 'Inspiración' aliada; si sufre herida, tus teamworks con él ganan +1D." : "STARS BETWEEN YOU AND I: Pick allied 'Inspiration'; if injured, teamworks with them gain +1D.",
          l === 'es' ? "CORAZONES BRILLANTES: 1/escena, si sacas 0 éxitos en teamwork, puedes repetirlo." : "GLITTERING HEARTS: 1/scene, if teamwork rolls 0 successes, you may reroll.",
          l === 'es' ? "IGUALES BAJO EL CIELO: +1 EXP si el host vive y el pecado es perdonado (+2 si convenciste a un aliado pro-ejecución)." : "EQUAL UNDER HEAVEN: +1 EXP if host lives & sin spared (+2 if you convinced pro-execution ally).",
          l === 'es' ? "PACIFISTA: +1D para convencer a alguien de no pelear." : "PACIFIST: +1D to convince someone to stop/avoid fighting.",
          l === 'es' ? "LO RECUERDO Y SONRÍE: 1/misión, al borde de la muerte y con >50% pecado, pasa tirada PSYCHE difícil para curar 1 herida." : "I REMEMBER AND SHE'S SMILING: 1/mission, at brink of death & >50% sin, pass hard PSYCHE to heal injury."
        ]
      },
      "VICTIM": {
        name: l === 'es' ? "AGENDA // VÍCTIMA" : "AGENDA // VICTIM",
        items: [l === 'es' ? "Deja que algo malo te suceda." : "Let something bad happen to you."],
        subitems: [l === 'es' ? "Sé tu propio salvador." : "Be your own savior."],
        habilidades: [
          l === 'es' ? "DERROTISTA: Cuando la presión sube, tu pathos sube en 1." : "DEFEATIST: When pressure increases, increase pathos by 1.",
          l === 'es' ? "INEVITABLE: 1/descanso, puedes elegir llenar por completo un hook de aflicción nuevo para ganar +1 dado de descanso." : "INEVITABLE: 1/rest, fully slash a new affliction hook to gain +1 rest die.",
          l === 'es' ? "ENTUMECIDO: 1/descanso, puedes ignorar un efecto psíquico que vuelva tu tirada difícil (hard)." : "NUMB: 1/rest, ignore a psychic effect making a roll hard.",
          l === 'es' ? "DAMISELA: Exorcistas aliados siempre ganan +1D para rescatarte." : "DAMSEL: Allied exorcists always gain +1D to rescue you.",
          l === 'es' ? "SOLO POR ESTA VEZ: 1/misión, añade +2D a una tirada difícil y arriesgada. Si aciertas curas estrés/pecado y pierdes la habilidad." : "PLEASE, JUST THIS ONCE: 1/mission, +2D to hard/risky roll. Pass: relieve stress/sin & lose ability. Fail: take stress."
        ]
      },
      "QUEENBEE": {
        name: l === 'es' ? "AGENDA // ABEJA REINA" : "AGENDA // QUEENBEE",
        items: [l === 'es' ? "Gana su atención." : "Win their attention."],
        subitems: [l === 'es' ? "Gana su respeto." : "Earn their respect."],
        habilidades: [
          l === 'es' ? "GUARDARROPA: Estéticas cuestan -1 scrip. Acceso a Estéticas Expandidas." : "WARDROBE: Aesthetics cost -1 scrip. Access to Expanded Aesthetics.",
          l === 'es' ? "REVÉS: 1/escena, cuando alguien te insulta, ganas +1D en tu venganza." : "BACKHAND: 1/scene, when insulted, +1D on revenge action.",
          l === 'es' ? "LACAYO: Asigna un aliado como lacayo. Él gana +1D para prepararte, pero si fallas la tirada, ambos sufren estrés." : "LACKEY: Assign ally lackey. They get +1D to set you up, if you fail, both take stress.",
          l === 'es' ? "CHICA MALA: Tiradas para intimidar o degradar nunca son difíciles ni imposibles." : "MEAN GIRL: Rolls to bully/degrade are never hard/impossible.",
          l === 'es' ? "PERFECTA: Con 3+ éxitos, alivias 1 de pecado. Si fallas una tirada, ganas 1 de pecado." : "FLAWLESS: 3+ successes relieves 1 sin. Failing a roll gains 1 sin."
        ]
      },
      "SHREW": {
        name: l === 'es' ? "AGENDA // ARPÍA" : "AGENDA // SHREW",
        items: [l === 'es' ? "Causa fricción innecesaria." : "Cause unnecessary friction."],
        subitems: [l === 'es' ? "Acuerda estar en desacuerdo." : "Agree to disagree."],
        habilidades: [
          l === 'es' ? "VENENOSA: +1D para intimidar a personajes que ya hayas intimidado antes." : "VENOMOUS: +1D to intimidate characters you've intimidated before.",
          l === 'es' ? "CRÍTICA: Señalar los errores o defectos de aliados cuenta como Set-Up si es relevante." : "CRITICAL: Calling out allies' mistakes counts as Set-Up if relevant.",
          l === 'es' ? "DIRECTA: 1/descanso, alivias 1 de pecado al hablar honestamente hiriendo los sentimientos de alguien." : "BLUNT: 1/rest, relieve 1 sin when speaking honestly to hurt someone's feelings.",
          l === 'es' ? "ANIMAL ACORRALADO: +1D para atacar cuando eres el único PJ en la escena." : "CORNERED ANIMAL: +1D to attack when you're the only PC in a scene.",
          l === 'es' ? "INSATISFECHA: Con solo 1 éxito, sufre 2 de estrés para repetir la tirada." : "UNSATISFIED: With only 1 success, take 2 stress to reroll (must keep 2nd result)."
        ]
      },
      "OPHELIA": {
        name: l === 'es' ? "AGENDA // OFELIA" : "AGENDA // OPHELIA",
        items: [l === 'es' ? "Mantente a la deriva durante algo horrible." : "Stay unmoored through something awful."],
        subitems: [l === 'es' ? "Recobra el sentido." : "Come to your senses."],
        habilidades: [
          l === 'es' ? "A LA DERIVA: 1/descanso, al tomar una ruta alternativa al grupo que cause problemas, ganas 1 burst y alivias 1 estrés." : "DRIFTING: 1/rest, taking alternate route causing problems grants 1 burst and relieves 1 stress.",
          l === 'es' ? "AHOGÁNDOSE: -1 estrés del daño sobrenatural puramente mental." : "DROWNING: -1 stress from purely mental supernatural harm.",
          l === 'es' ? "NIDO DE URRACA: +5 KP, pero el Admin decide qué ítem sacas del kit." : "MAGPIE'S NEST: +5 KP, but Admin decides what item you pull.",
          l === 'es' ? "JARDÍN PÁLIDO: 1/descanso, si un aliado cuestiona tu cordura, ambos repiten 1 dado de descanso y se quedan el mayor." : "PALE GARDEN: 1/rest, if ally questions sanity, both reroll 1 rest die taking highest.",
          l === 'es' ? "EXTREMO PROFUNDO: Al ganar una aflicción, alivia 1 estrés (+1 extra si quedas con 2+ aflicciones)." : "DEEP END: Gain affliction -> relieve 1 stress (+1 extra if leaving with 2+ afflictions)."
        ]
      },
      "GUMSHOE": {
        name: l === 'es' ? "AGENDA // SABUESO" : "AGENDA // GUMSHOE",
        items: [l === 'es' ? "Arrastra la verdad hacia la luz." : "Drag the truth into the light."],
        subitems: [l === 'es' ? "Protege a alguien de la verdad." : "Protect someone from the truth."],
        habilidades: [
          l === 'es' ? "EL GRAN CALOR: Complicaciones policiales/criminales se reducen en 1 segmento." : "THE BIG HEAT: Law enforcement/crime complications reduced by 1 segment.",
          l === 'es' ? "SOLO UNA COSA MÁS...: Si interrogas con éxito, puedes tener éxito automático al salir de la escena." : "JUST ONE MORE THING: Success on interrogate gives auto-success on exit.",
          l === 'es' ? "EL LARGO ADIÓS: Una vez, puedes ignorar muerte instantánea para curar herida (mueres al final de la misión inevitablemente)." : "THE LONG GOODBYE: Once, ignore instant death to heal injury (die at mission end).",
          l === 'es' ? "JUNGLA DE ASFALTO: Al conocer a alguien mencionado por otro NPC, +1D para conectar con él." : "ASPHALT JUNGLE: Meeting mentioned NPC gives +1D to connect.",
          l === 'es' ? "HALCÓN MALTÉS: Las acciones para pasarte por investigador privado nunca son difíciles." : "MALTESE FALCON: Private investigator disguise actions are never hard."
        ]
      },
      "PURITAN": {
        name: l === 'es' ? "AGENDA // PURITANO" : "AGENDA // PURITAN",
        items: [l === 'es' ? "Mantente libre de pecado." : "Be free of sin."],
        subitems: [l === 'es' ? "Ensúciate las manos." : "Dirty your hands."],
        habilidades: [
          l === 'es' ? "ANTIÉSTETICO: Tus marcas de pecado están ocultas y no pueden ser reveladas." : "UNSIGHTLY: Sin marks covered/concealed and cannot be revealed.",
          l === 'es' ? "MOTOR DE CASTIGO: Si ganas 1 sin teniendo 0, sufre 2 de estrés no letal para no ganar pecado." : "PUNISHMENT ENGINE: Gain exactly 1 sin at 0 -> take 2 non-lethal stress to gain no sin.",
          l === 'es' ? "DESTRUCTOR DE INMUNDICIA: +1D para dañar trazas o drifters que te hayan afligido." : "FILTH DESTROYER: +1D to harm traces/drifters that dealt you an affliction.",
          l === 'es' ? "PROSELITIZAR: Asigna tu directiva no negrita a un aliado; si él la cumple, tú alivias 1 de pecado." : "PROSELYTIZE: Give unbolded agenda to ally; when they fulfill it, you relieve 1 sin.",
          l === 'es' ? "VALLE DE LA MUERTE: Puedes añadir -2 a resistir overflow; si lo haces, reduce tu límite de estrés en 1." : "VALLEY OF DEATH: Add -2 to resist roll; permanently reduce stress cap by 1."
        ]
      },
      // === AGENDAS ESPECIALES ===
      "WRONGED": {
        name: l === 'es' ? "AGENDA // AGRAVIADO (Special)" : "AGENDA // WRONGED (Special)",
        items: [l === 'es' ? "Obtén Venganza." : "Get Revenge."],
        subitems: [l === 'es' ? "(Requiere muerte/imago de aliado. Cuesta 2 avances cambiarla)." : "(Requires ally death/imago. Costs 2 advances to swap out)."],
        habilidades: [
          l === 'es' ? "EL FUEGO QUE QUEDA: 1 en 6 de probabilidad de ignorar sin overflow. Alivia 1d3 de pecado en éxito." : "THE FIRE THAT REMAINS: 1 in 6 chance to ignore sin overflow. Relieve 1d3 sin on success."
        ]
      },
      "PHANTOM": {
        name: l === 'es' ? "AGENDA // FANTASMA (Special)" : "AGENDA // PHANTOM (Special)",
        items: [l === 'es' ? "Muéstrales lo que dejaron atrás." : "Show them what they left behind."],
        subitems: [l === 'es' ? "(Para exorcistas sin recuperar. Al final de sesión si recuerdas quién eres puedes cambiar)." : "(For unrecovered exos. End of session if you discover who you are, swap for free)."],
        habilidades: [
          l === 'es' ? "OLOR A MUERTE: No sufres muerte instantánea; quedas inconsciente. No ganas scrip." : "LINGERING SCENT OF DEATH: Cannot suffer instant death; fall unconscious. No scrip."
        ]
      },
      "HARBINGER": {
        name: l === 'es' ? "AGENDA // PRESAGIO (Special)" : "AGENDA // HARBINGER (Special)",
        items: [l === 'es' ? "Cambia el futuro." : "Change the future."],
        subitems: [l === 'es' ? "(Otorgada por el Admin por presenciar un futuro terrible)." : "(Granted by Admin upon witnessing a terrible future)."],
        habilidades: [
          l === 'es' ? "ALBATROS: 1/misión al actuar para salvar la vida de alguien, tira dos veces. Quita 1 trazo del Talismán XK." : "ALBATROSS: 1/mission when acting to save life, roll twice. Removes 1 slash from XK-talisman."
        ]
      }
    },

    // ==========================================
    // 2. BLASFEMIAS NUEVAS (25 BLASFEMIAS)
    // ==========================================
    blasfemiasData: {
      // --- UNTEMPERED BLASPHEMIES ---
      "HYSTERIA": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Libera la locura que acecha en todo. Quítate la máscara." : "[Untempered] Release the madness that lurks in everything. Take off the mask.",
        pasiva: l === 'es' ? "DELIRIUM: Tus poderes Curse no terminan al usar otros. 1+1/2 CAT/descanso esparce poderes Curse a un nuevo objetivo visible tirando PSYCHE (+1 sin y Hook Apostasy)." : "DELIRIUM: Curse powers don't end. Spread powers to visible target by rolling PSYCHE (+1 sin & Apostasy Hook).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "HARLEQUIN (Maldición, Corto): Convierte a alguien/algo en tu Distracción (lo hallan gracioso, odioso o aterrador). +1D." : "HARLEQUIN (Curse, Short): Make target a Red Herring (hilarious, hateful, or fearful to others). +1D.",
          l === 'es' ? "FUGUE (Maldición, Largo): Rompe inhibiciones de un ser; por la escena baila incontrolable, no siente dolor y pierde foco." : "FUGUE (Curse, Long): Rip inhibitions; target dances uncontrollably, feels no pain, loses focus.",
          l === 'es' ? "INFECT (Transmutar, Adyacente): Virus psíquico. Sabes dónde está el objetivo. Detona con un poder Curse a todos los infectados a cualquier distancia." : "INFECT (Transmute, Adj): Psychic virus. Track target. Detonate with Curse power on all infected regardless of distance.",
          l === 'es' ? "DELUDE (Maldición, Corto): Inserta una idea ('Tu __ es __'). Al subir la presión actúan irracional." : "DELUDE (Curse, Short): Insert idea ('Your __ is __'). Target acts irrationally as pressure rises.",
          l === 'es' ? "OUTBURST (Maldición, Corto): Estallido incontrolable; no puede moverse rápido ni ser sigiloso." : "OUTBURST (Curse, Short): Uncontrollable emotional cry; target is loud and crawls slowly."
        ]
      },
      "GUILT": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] El fracaso es tu espada." : "[Untempered] Failure is your sharpest blade.",
        pasiva: l === 'es' ? "BURDEN: Al usar un poder Guilt, puedes limpiar tu pathos para potenciarlo (1=efecto Burden, 2=+1D, 3=+1 CAT). Sin Divine Agony." : "BURDEN: Clear pathos to empower Guilt power (1=Burden effect, 2=+1D, 3=+1 CAT). No Divine Agony.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "HEAVY (Transmutar, Corto): Aumenta peso de objeto como si fuera +1 CAT. Burden: +1 CAT extra por cada pathos gastado." : "HEAVY (Transmute, Short): Increase object weight by +1 CAT. Burden: +1 CAT per pathos spent.",
          l === 'es' ? "COLLAPSE (Transmutar, Área CAT): Reacción a fallo. Rompe objetos, dobla densidad de seres o deprime humanos mundanos." : "COLLAPSE (Transmute, CAT Area): Reaction to failure. Breaks objects, doubles density, or depresses mundane humans.",
          l === 'es' ? "FIZZLE (Maldición, Área CAT): Sabotea acciones mundanas (no pueden ganar o destacar). Burden: Fuerza fracaso espectacular." : "FIZZLE (Curse, CAT Area): Sabotage mundane actions. Burden: Force spectacular failure in specific target.",
          l === 'es' ? "MARTYR (Instantáneo, Rango CAT): Redirige daño inminente a ti. Sufres -1 estrés por éxito. Burden: Estrés es no letal." : "MARTYR (Instant, CAT Range): Redirect impending harm to you (-1 stress per success). Burden: Stress is non-lethal.",
          l === 'es' ? "BLAME (Instantáneo, 1/descanso): Alguien comete error y tú tomas la culpa (sobrenaturalmente). Burden: +1 segmento a complicación, pero tú ganas +1D." : "BLAME (Instant, 1/rest): Take fault for someone else's error. Burden: Complication +1 segment, you gain +1D."
        ]
      },
      "REVULSION": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Un aura de asco te rodea." : "[Untempered] An aura of disgust surrounds you.",
        pasiva: l === 'es' ? "PUTRID: Respuesta instintiva de evitación. Aliados no pueden hacer Teamwork contigo si los tocas. Pecados te evitan si estás a mitad de salud." : "PUTRID: Instinctive avoidance. Allies can't Teamwork if touching. Sins avoid close range if half health.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "ISOLATE (Maldición, Corto): Transfiere Putrid temporalmente a otro objetivo. Todos lo perciben asqueroso." : "ISOLATE (Curse, Short): Transfer Putrid temporarily to target. Everyone perceives them as disgusting.",
          l === 'es' ? "SPEW (Instantáneo, Corto): Fuerza a vomitar cosas físicas o mentales (secretos, miedos)." : "SPEW (Instant, Short): Force target to vomit physical/mental contents (secrets, fears).",
          l === 'es' ? "CONTAMINATE (Transmutar, Largo): Arruina la santidad de un área CAT+1; seres vivos dudan en tocar o entrar." : "CONTAMINATE (Transmute, Long): Ruin sanctity of CAT+1 area; living beings hesitant to enter/touch.",
          l === 'es' ? "REPEL (Encantar, Personal): Empuja a todos en área CAT. Difícil o imposible acercarse a ti." : "REPEL (Charm, Self): Push everyone away in CAT area. Difficult/impossible to approach you.",
          l === 'es' ? "OVERWHELM (Maldición, Rango CAT): Sobrecarga dos sentidos de un objetivo volviéndolos inútiles temporalmente." : "OVERWHELM (Curse, CAT Range): Overwhelm two senses making them useless temporarily."
        ]
      },
      "VALENCE": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Controla los enlaces moleculares y emocionales." : "[Untempered] Control the bonds between everything.",
        pasiva: l === 'es' ? "ADEPT: Sufre 2 estrés para dar +1 CAT a poderes Transmute. Gana Hook Hubris (Admin elige objetivo o anula el poder al usar Transmute/Valence)." : "ADEPT: Take 2 stress to +1 CAT on Transmute. Gain Hubris hook (Admin alters/cancels next Transmute).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "CATALYZE (Instantáneo, Distancia CAT): Acelera reacción (explosión, fuego, duda emocional o adrenalina)." : "CATALYZE (Instant, CAT distance): Accelerate reaction (explosion, fire, emotional hesitation).",
          l === 'es' ? "DISSOLVE (Maldición, Distancia CAT): Dos objetivos se olvidan entre sí. Rompe conexiones psíquicas temporales." : "DISSOLVE (Curse, CAT distance): Two targets forget each other. Pauses psychic connections.",
          l === 'es' ? "ALCHEMY (Transmutar, Toque): Convierte 1 material de objeto a oro, vidrio, agua, etc. Gana Hubris." : "ALCHEMY (Transmute, Touch): Change 1 material to gold, glass, water, etc. Gain Hubris.",
          l === 'es' ? "TEMPER (Transmutar, Maldición): Vuelve emociones/objetos quebradizos (Brittle) o más fuertes (Harden)." : "TEMPER (Transmute, Curse): Make emotions/objects brittle or harder.",
          l === 'es' ? "FUSE (Transmutar, Corto): Fusiona el punto de contacto entre 2 objetos o seres. Difícil de separar." : "FUSE (Transmute, Short): Fuse point of contact between 2 objects/beings."
        ]
      },
      "ROAR": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Manipula las vibraciones del aire." : "[Untempered] Manipulate vibrations between the air.",
        pasiva: l === 'es' ? "SENSITIVE: Oído amplificado (latidos/pasos). Ganar Hook Tinnitus (quedarse sordo, cancelar poderes Roar)." : "SENSITIVE: Amplified hearing (heartbeats). Gain Tinnitus Hook (go deaf, cancel Roar powers).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "CHORUS (Maldición, Largo): Cambia el origen del sonido (armonizar voz en objetos, o intercambiar sonidos)." : "CHORUS (Curse, Long): Change sound origin (harmonize voice to objects, swap sounds).",
          l === 'es' ? "RESONATE (Encantar): Rango de pasiva a CAT+1; ecolocalización perfecta." : "RESONATE (Charm): Passive range to CAT+1; perfect echolocation.",
          l === 'es' ? "CONCUSS (Instantáneo, Rango CAT): Explosión sónica. +1D si usas altavoces o buena acústica." : "CONCUSS (Instant, CAT Range): Sonic blast. +1D if using speakers/acoustics.",
          l === 'es' ? "RING (Transmutar, CAT+1): Todos en rango escuchan tu voz ignorando distancia física/obstáculos." : "RING (Transmute, CAT+1): Everyone hears your voice ignoring physical obstacles.",
          l === 'es' ? "TUNE (Transmutar, Área CAT): Ajusta volumen, causa disonancia para sacudir objetos, o crea eco constante." : "TUNE (Transmute, CAT Area): Adjust volume, shake objects (dissonance), or create constant echo."
        ]
      },
      "WITNESS": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Sé testigo de todo." : "[Untempered] Bear witness to everything.",
        pasiva: l === 'es' ? "XANTHOUS: Recuerdos inmunes a borrado. 'Recuerda' ubicaciones previas ganando Hook Cognito (sangrado craneal, heridas y dificultad)." : "XANTHOUS: Memories immune to erase. 'Recall' locations gaining Cognito Hook (cranial bleeding, injuries).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "CONFESSIONAL (Corto, 1/escena): Interrogas verdades; los fallos permiten al objetivo preguntarte." : "CONFESSIONAL (Short, 1/scene): Interrogate truths; failures let target ask you.",
          l === 'es' ? "SANCTIFY (1/misión): Santifica edificio para saber quién entra/sale. 1/escena mira su entorno susurrando su nombre real." : "SANCTIFY (1/mission): Sanctify building to know who enters/leaves. 1/scene whisper real name to see surroundings.",
          l === 'es' ? "CHANT (Maldición, Área CAT): Susurra conocimiento inquietante a pecados y mentes; causa desorientación severa." : "CHANT (Curse, CAT Area): Whisper unnerving knowledge to sins/minds; severe disorientation.",
          l === 'es' ? "GLARE (Instantáneo, Corto): Luz cegadora en rango CAT. La ubicación puede recordarse sin Hook Cognito." : "GLARE (Instant, Short): Blinding light in CAT range. Location can be recalled without Cognito Hook.",
          l === 'es' ? "REDACT (Transmutar, CAT+1): Borra un dato simple (nombre, muerte) temporalmente de las mentes en rango." : "REDACT (Transmute, CAT+1): Erase a simple fact (name, death) temporarily from minds in range."
        ]
      },
      "PHYSIC": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Elimina el dolor y las heridas." : "[Untempered] Remove the pain and the wounds.",
        pasiva: l === 'es' ? "BLOODHOUND: Sabes dónde está un aliado herido en CAT+2. Hook Necrosis (heridas pasadas se abren, riesgo de muerte)." : "BLOODHOUND: Know where injured ally is in CAT+2. Necrosis Hook (old wounds open, death risk).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "MEND (Transmutar, Instantáneo): Repara objeto roto como si nunca hubiera pasado." : "MEND (Transmute, Instant): Repair broken object as if it never happened.",
          l === 'es' ? "REMOVE (Maldición, Distancia CAT): Borra trauma mental temporal, o 1/cacería neutraliza dominio del Pecado borrando su trauma." : "REMOVE (Curse, CAT Distance): Erase mental trauma, or 1/hunt neutralize Sin domain by erasing its trauma.",
          l === 'es' ? "CURE (Instantáneo, Corto): Cura aliados (sobrecura quita herida dando Necrosis), sana masa de humanos, o daña seres sobrenaturales." : "CURE (Instant, Short): Cure allies (overheal removes injury giving Necrosis), heal humans, or harm supernaturals.",
          l === 'es' ? "WOUND (Instantáneo, Corto): Causa muerte a humanos; deteriora físicamente a lo sobrenatural (tira PSYCHE)." : "WOUND (Instant, Short): Fatal to humans; physically deteriorates supernaturals (roll PSYCHE).",
          l === 'es' ? "SYNCHRONIZE (Maldición, Largo): Conecta sensaciones físicas (dolor) entre 2 objetivos que hayas tocado." : "SYNCHRONIZE (Curse, Long): Connect physical sensations (pain) between 2 touched targets."
        ]
      },
      "SEVERED": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Divide cualquier cosa en dos." : "[Untempered] Split anything into two halves.",
        pasiva: l === 'es' ? "SPLIT: Gasta burst (o reacciona al daño cortante para -2 estrés) para crear clon físico. Controlas ambos cuerpos y comparten vida/ítems." : "SPLIT: Spend burst (or react to cut harm for -2 stress) to create physical clone. Control both, share life/items.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "MULTIPLY (Instantáneo, Adyacente): Crea CAT copias de un objeto pequeño. Al descansar decides cuál es el original." : "MULTIPLY (Instant, Adjacent): Create CAT copies of small object. Keep one at rest.",
          l === 'es' ? "PARADE (Invocar, Corto): Estando entero, crea 1/2 CAT+3 copias menores con escudo de vida combinado. Desaparecen al final de escena." : "PARADE (Summon, Short): When whole, create 1/2 CAT+3 lesser copies with combined HP shield.",
          l === 'es' ? "CLEAVE (Transmutar, Adyacente): Divide un objeto/criatura inofensivamente en 4 piezas que mantienen integridad." : "CLEAVE (Transmute, Adjacent): Harmlessly part object/creature into 4 pieces maintaining integrity.",
          l === 'es' ? "PASS (Instantáneo): No consume burst. Estando dividido, transfiere un objeto de tus manos a las del clon al instante." : "PASS (Instant): No burst. When split, transfer held item to clone instantly.",
          l === 'es' ? "ABEL (Encantar, Instantáneo): Mata instantáneamente a tu clon inofensivamente, regenerándote en uno u otro." : "ABEL (Charm, Instant): Harmlessly kill your clone, regenerating in one or the other."
        ]
      },
      "SOMNIA": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Haz tus sueños realidad." : "[Untempered] Make your dreams reality.",
        pasiva: l === 'es' ? "HYPNOS: Inmune a psíquica durmiendo. Almacena sueños de 66s para usarlos con poderes (máx 1/2 CAT sueños)." : "HYPNOS: Immune to psychic sleeping. Store 66s dreams for power use (max 1/2 CAT dreams).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SURREAL (Transmutar, Área CAT): Cambia terreno a Bliss (suave), Terror (afilado) o Incongruence (warp)." : "SURREAL (Transmute, CAT Area): Change terrain to Bliss (soft), Terror (sharp), or Incongruence (warp).",
          l === 'es' ? "HAZE (Encantar, Personal): Te vuelves intangible (no invisible) y puedes dar esta cualidad a un objeto." : "HAZE (Charm, Self): Become intangible (not invisible), can give this quality to an object.",
          l === 'es' ? "MANIFEST (Invocar, Corto): Materializa sueños como construcciones intangibles (o tangibles gastando burst extra)." : "MANIFEST (Summon, Short): Materialize dreams as intangible (or tangible with extra burst) constructs.",
          l === 'es' ? "LULL (Maldición, Área CAT): Controla el sueño: duerme (letrasgia) o despierta forzosamente a los objetivos en rango." : "LULL (Curse, CAT Area): Control sleep: forcefully put to sleep (lethargy) or wake targets.",
          l === 'es' ? "DAYDREAM (Instantáneo): Parpadea y esconde objetos/personas en tus sueños por 66s. Regresan al final." : "DAYDREAM (Instant): Blink and hide objects/people in your dreams for 66s. They return at end."
        ]
      },
      "EXPIRATION": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Controla la putrefacción y el aire." : "[Untempered] Control decay and air.",
        pasiva: l === 'es' ? "EXHALE: Control menor sobre el aire. Hook DEAD AIR: Al usar poderes, atrae al drifter Dead Air si fallas tirada destino." : "EXHALE: Minor control over air. DEAD AIR Hook: Using powers summons Dead Air drifter on failed fate roll.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "OXIDE (Instantáneo, Distancia CAT+1): Degrada área a óxido (Flake) o combustión instantánea (Burn)." : "OXIDE (Instant, CAT+1 distance): Degrade area to rust (Flake) or instant combustion (Burn).",
          l === 'es' ? "DECOMPOSE (Encantar, Personal): Descompone materia orgánica muerta en lodo oscuro inflamable." : "DECOMPOSE (Charm, Self): Break down dead organic matter into flammable sludge.",
          l === 'es' ? "INCENSE (Invocar, Distancia CAT): No gasta burst. Humo rastreador hacia cadáveres, fallas estructurales o trazas." : "INCENSE (Summon, CAT distance): No burst. Tracking smoke to corpses, structural flaws, or traces.",
          l === 'es' ? "REPOSE (Transmutar, Área CAT): Pausa descomposición y muerte (sostiene caídos); tú tomas daño por ellos." : "REPOSE (Transmute, CAT area): Pause decay and death (sustain fallen); you take damage for them.",
          l === 'es' ? "BLOAT (Transmutar, Toque): Cuerpo emite gases explosivos opacos/transparentes (+1 CAT por burst)." : "BLOAT (Transmute, Touch): Body emits explosive opaque/clear gases (+1 CAT per burst)."
        ]
      },
      "PUGILE": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Refina violentamente tu cuerpo." : "[Untempered] Violently refine your body.",
        pasiva: l === 'es' ? "DISGRACED: +1 dificultad resistiendo sin overflow. Poderes tienen efectos Metamorphosis cuando tienes mucho pecado." : "DISGRACED: +1 difficulty resisting sin overflow. Powers have Metamorphosis effects when at high sin.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "IMPLODE (Instantáneo, Área 1/2 CAT): Detona una marca de pecado (no la puedes usar hasta el descanso). Metamorphosis: +1D por habilidad." : "IMPLODE (Instant, 1/2 CAT Area): Detonate a sin mark (unusable until rest). Metamorphosis: +1D per ability.",
          l === 'es' ? "APOTHEOSIS (Personal, 1 escena): Obtén 1 habilidad de una marca de pecado. Metamorphosis: Obtén TODAS las de esa marca." : "APOTHEOSIS (Self, 1 scene): Gain 1 ability from a sin mark. Metamorphosis: Gain ALL abilities from that mark.",
          l === 'es' ? "FUSILLADE (Pasiva Permanente): Blast es rango Adyacente (+1 slash con '6'). Metamorphosis: Ráfaga de puños imparable; destruye talismanes de complicación." : "FUSILLADE (Permanent Passive): Blast is Adjacent (+1 slash on '6'). Metamorphosis: Flurry of blows; destroy complication talismans.",
          l === 'es' ? "ACCELERATE (Encantar, Personal): Movimiento mach a 1/2 CAT. Metamorphosis: Acción sin reacción enemiga (+1D a costo de pecado/imago)." : "ACCELERATE (Charm, Self): Mach movement to 1/2 CAT. Metamorphosis: Action without enemy reaction.",
          l === 'es' ? "STAIN (Área CAT+1, Misión entera): No gasta burst. Matar avisa a todos los seres psíquicos cercanos. Metamorphosis: Humanos huyen aterrados." : "STAIN (CAT+1 area, Entire Mission): No burst. Killing alerts all psychic beings. Metamorphosis: Humans flee in terror."
        ]
      },
      "WAVE": {
        logo: null,
        descripcionBase: l === 'es' ? "[Untempered] Controla el flujo y reflujo del mar psíquico." : "[Untempered] Control the ebb and flow of the psychic sea.",
        pasiva: l === 'es' ? "WELLSPRING: +1 Burst Máximo. Firma psíquica muy obvia en 1/2 CAT (atrae drifters); supresible gastando estrés." : "WELLSPRING: +1 Max Burst. Highly visible psychic signature in 1/2 CAT (attracts drifters); suppressible with stress.",
        modificadores: { maxSin: 0, maxPsycheBurst: 1 },
        habilidades: [
          l === 'es' ? "PRESSURE (Transmutar, Corto): Fuerza abrumadora (su fuerza escala con la presión de cacería: masiva a abrumadora)." : "PRESSURE (Transmute, Short): Overwhelming force (scales with hunt pressure: massive to overwhelming).",
          l === 'es' ? "BREACH (Encantar, Personal): Ignora miasmas, clima psíquico y paredes psíquicas por 33 segundos." : "BREACH (Charm, Self): Ignore miasmas, psychic weather, and psychic barriers for 33 seconds.",
          l === 'es' ? "LIGHTHOUSE (Instantáneo, Distancia CAT+1): Destello para guiar aliados; atrae inmediatamente un drifter." : "LIGHTHOUSE (Instant, CAT+1 distance): Flash to guide allies; immediately attracts a drifter.",
          l === 'es' ? "DRAIN (Transmutar, Área CAT): Sumidero psíquico. Aleja a los entes psíquicos y encarece todos los poderes." : "DRAIN (Transmute, CAT Area): Psychic sinkhole. Banishes psychic beings and makes all powers hard.",
          l === 'es' ? "PATTERN (Instantáneo, 1/descanso): Tira PSYCHE; pregunta al Admin sobre el próximo movimiento del pecado." : "PATTERN (Instant, 1/rest): Roll PSYCHE; ask Admin about the sin's next move."
        ]
      },

      // --- LVL 4 CLEARANCE BLASPHEMIES ---
      "ERUDITION": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Enigmata] Todos los ríos de información corren hacia ti." : "[LVL 4 Clearance - Mutual Excl: Enigmata] All rivers of information run towards you.",
        pasiva: l === 'es' ? "AS ABOVE: Conectas con cámaras de seguridad (o satélites en CAT 4+) en área CAT manteniendo los ojos cerrados." : "AS ABOVE: Connect to security cameras (or satellites at CAT 4+) in CAT area keeping eyes closed.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "CONFLUENCE (Instantáneo, Área CAT): Proyecta tu conocimiento en las mentes de otros; o roba habilidades de un objetivo visible." : "CONFLUENCE (Instant, CAT area): Project knowledge into others' minds; or steal skills from visible target.",
          l === 'es' ? "CODEX (Pasiva Permanente): Registra hasta 1/2 CAT+2 poderes que presencies. Puedes usarlos 1/descanso (se borra al usar y ganas 1d3 sin)." : "CODEX (Permanent Passive): Record up to 1/2 CAT+2 powers witnessed. Use them 1/rest (erased upon use, gain 1d3 sin).",
          l === 'es' ? "DEDUCE (Instantáneo, 1/misión): Haz preguntas de sí/no al Admin sobre pistas (ej. '¿Están conectados?')." : "DEDUCE (Instant, 1/mission): Ask Admin yes/no questions about clues (e.g. 'Are they connected?').",
          l === 'es' ? "RUMOR (Misión Entera, 1/descanso): Suelta un rumor. Tira destino para ver qué tan viral se volvió en la zona." : "RUMOR (Entire Hunt, 1/rest): Start a rumor. Roll fate to see how viral it got in the zone.",
          l === 'es' ? "MINDWALK (Instantáneo, Largo): Invade la mente de un objetivo simulando un Palacio temporal para investigar." : "MINDWALK (Instant, Long): Invade target's mind simulating temporary Palace to investigate."
        ]
      },
      "ENIGMATA": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Erudition] Desciende interminablemente en el mar psíquico." : "[LVL 4 Clearance - Mutual Excl: Erudition] Endlessly descend into the psychic sea.",
        pasiva: l === 'es' ? "SO BELOW: Tienes el poder SINK y un Tulpa aterrador en The Basement. Entrar traza Hook DESCENT (si se llena hablas raro y el Admin controla un poder)." : "SO BELOW: Have SINK power and terrifying Tulpa in The Basement. Entering slashes DESCENT Hook (fills: talk weird, Admin controls power).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SINK (1/descanso - Gratis): Usa una puerta como portal al Basement y sal por otra puerta (traza Descent por cada pasajero)." : "SINK (1/rest - Free): Use doorway as portal to Basement and exit another (slash Descent per passenger).",
          l === 'es' ? "CIPHER (Invocar, Toque): Glifo cognitopeligroso. Tira efecto o traza Descent para elegir: rastreable, evitable, dañino a la vista." : "CIPHER (Summon, Touch): Cognitohazardous glyph. Roll effect or slash Descent to pick: trackable, avoidable, harmful to sight.",
          l === 'es' ? "LEAK (Maldición, Toque): Falsos recuerdos. Tira efecto o traza Descent para elegir: tragedia, alegría o miedo extremo." : "LEAK (Curse, Touch): False memories. Roll effect or slash Descent to pick: tragedy, joy, or extreme fear.",
          l === 'es' ? "RIDDLE (Transmutar, Toque): Vuelve información digital/escrita incomprensible (o traza Descent para afectar base de datos entera)." : "RIDDLE (Transmute, Touch): Makes digital/written info incomprehensible (slash Descent to affect entire database).",
          l === 'es' ? "MNEMOS (Transmutar, Área CAT): Borra temporalmente cómo caminar, respirar, pelear o usar máquinas." : "MNEMOS (Transmute, CAT area): Temporarily erase how to walk, breathe, fight, or use machines."
        ]
      },
      "BLOOM": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Husk] Despliega potencial y florece." : "[LVL 4 Clearance - Mutual Excl: Husk] Unfold potential and bloom.",
        pasiva: l === 'es' ? "AS WITHIN: 1/2 CAT/escena: ganar sin cura 1 estrés. Evolucionas marcas gratis. Manten control si te vuelves Imago." : "AS WITHIN: 1/2 CAT/scene: gaining sin heals 1 stress. Evolve marks free. Keep control if Imago.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SCION (Encantar, Toque): Otorga 1 de tus poderes a un aliado voluntario por la escena." : "SCION (Charm, Touch): Grant 1 of your powers to willing ally for the scene.",
          l === 'es' ? "POLLEN (Encantar, 1/escena): Nube de insectos/pétalos. Extiende tu alcance a corto o disipa para anular reacciones." : "POLLEN (Charm, 1/scene): Insect/petal cloud. Extends reach to short or dissipates to cancel reactions.",
          l === 'es' ? "BOUQUET (Encantar, 1/escena): Multiplica un órgano en el objetivo 1d6 veces (con 1, explota dañando)." : "BOUQUET (Charm, 1/scene): Multiply target organ 1d6 times (on 1, explodes dealing damage).",
          l === 'es' ? "METASTASIZE (Instantáneo, Toque): Transmuta y potencia temporalmente una marca de pecado tuya/aliada; o muta un humano mundano." : "METASTASIZE (Instant, Touch): Transmute and temporarily empower yours/ally's sin mark; or mutate mundane human.",
          l === 'es' ? "BLOSSOM (Instantáneo, Área CAT): Crecimiento violento de tumores y flora; altera drásticamente la escena." : "BLOSSOM (Instant, CAT area): Violent growth of tumors and flora; drastically alters scene."
        ]
      },
      "HUSK": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Bloom] Despréndete como piel muerta." : "[LVL 4 Clearance - Mutual Excl: Bloom] Shed presence like dead skin.",
        pasiva: l === 'es' ? "SO WITHOUT: Eres vacío. Sin sangre ni respiración. Indetectable psíquicamente. Al hacer imago te vuelves un Caparazón." : "SO WITHOUT: You are empty. No blood/breath. Undetectable psychically. Imago makes you a Shell.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "THIN (Transmutar, Área CAT): Elimina oxígeno. Ahoga humanos, frena combustión, daña entes sobrenaturales." : "THIN (Transmute, CAT area): Removes oxygen. Chokes humans, stops combustion, harms supernatural beings.",
          l === 'es' ? "DISEMBOWEL (Transmutar, Corto): Saca físicamente un órgano vital o concepto de la mente de un humano (o piezas de maquinaria)." : "DISEMBOWEL (Transmute, Short): Physically pull vital organ or concept from human mind (or machine parts).",
          l === 'es' ? "CHAFF (Invocar, Corto): Crea 1/2 CAT clones de papel. Nega daño usando el clon como señuelo." : "CHAFF (Summon, Short): Create 1/2 CAT paper clones. Negate harm using clone as decoy.",
          l === 'es' ? "MOLT (Instantáneo, 1/misión): Muda tu piel al sufrir daño para curar aflicciones y extremidades perdidas (riesgo de borrar un recuerdo)." : "MOLT (Instant, 1/mission): Shed skin on taking damage to heal afflictions/lost limbs (risk erasing memory).",
          l === 'es' ? "DREAD (Maldición, Distancia CAT): Aísla visualmente a un objetivo y a ti de todos los demás seres." : "DREAD (Curse, CAT distance): Visually isolate target and yourself from all other beings."
        ]
      },
      "BONBON": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Melt] Uno para mí... y uno para ti..." : "[LVL 4 Clearance - Mutual Excl: Melt] One for me... and one for you...",
        pasiva: l === 'es' ? "AS THE UNIVERSE: 1 KP por un dulce curativo. Hook OVERDOSE: (Adicción química, tiradas de pensar se vuelven difíciles)." : "AS THE UNIVERSE: 1 KP for healing candy. OVERDOSE Hook: (Chemical addiction, thinking rolls become hard).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "ADDICTION (Maldición, Corto): Vuelve a alguien adicto y desesperado por la sustancia que acaba de consumir." : "ADDICTION (Curse, Short): Make someone addicted and desperate for substance they just consumed.",
          l === 'es' ? "CRONCH (Transmutar, Corto): Vuelve objetivo metafísicamente comestible como el azúcar. Causa daños severos si es mordido." : "CRONCH (Transmute, Short): Make target metaphysically edible like sugar. Severe damage if bitten.",
          l === 'es' ? "INFLUENCE (Maldición, Área CAT): Todo ser vivo se vuelve ebrio o drogado, perdiendo control motor." : "INFLUENCE (Curse, CAT area): Every living being becomes inebriated/high, losing motor control.",
          l === 'es' ? "CAPTIVATE (Transmutar, Corto): Humanos se obsesionan y pelean a muerte por obtener el objetivo elegido." : "CAPTIVATE (Transmute, Short): Humans obsess and fight to the death to obtain chosen target.",
          l === 'es' ? "SPIKE (Encantar, Corto): Enzimas letales a humanos. Da a aliados un boost físico brutal (pueden trazar Overdose para repetir)." : "SPIKE (Charm, Short): Lethal enzymes to humans. Gives allies brutal physical boost (can slash Overdose to reroll)."
        ]
      },
      "MELT": {
        logo: null,
        descripcionBase: l === 'es' ? "[LVL 4 Clearance - Mutual Excl: Bonbon] Derrite y corroe el mundo." : "[LVL 4 Clearance - Mutual Excl: Bonbon] Melt and corrode the world.",
        pasiva: l === 'es' ? "SO THE SOUL: Corrosión pasiva en ataduras. CAUSTIC (Pasiva/Activa): Sangre es ácido (-1 estrés de balas/armas y puedes escupirla)." : "SO THE SOUL: Passive corrosion on bindings. CAUSTIC (Pass/Act): Blood is acid (-1 stress from bullets/weapons, can spit it).",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SLIP (Encantar, 1/escena): Te vuelves físicamente resbaladizo e indetectable en la consciencia ajena." : "SLIP (Charm, 1/scene): Become physically slippery and undetectable in others' consciousness.",
          l === 'es' ? "SOFTEN (Maldición, Toque): Mente como masilla. Los mundanos hacen cualquier sugerencia no suicida mientras los tocas." : "SOFTEN (Curse, Touch): Mind like putty. Mundanes follow any non-suicidal suggestion while touched.",
          l === 'es' ? "TOXIN (Invocar, Toque): Neurotoxina paralizante, alucinógena o letal al contacto con mundanos (efecto medio en seres psíquicos)." : "TOXIN (Summon, Touch): Paralytic, hallucinogenic, or lethal neurotoxin on contact with mundanes (half effect on psychics).",
          l === 'es' ? "CORRODE (Transmutar, Área CAT): Corroe metal, estructuras y objetos mundanos; doloroso al respirar." : "CORRODE (Transmute, CAT Area): Corrodes metal, structures, mundane objects; painful to breathe."
        ]
      },

      // --- XK-CLASS BLASPHEMIES ---
      "CONQUEST": {
        logo: null,
        descripcionBase: l === 'es' ? "[XK-Class] Toma el control. Es lo que tu clase hace." : "[XK-Class] Take control. It's what your kind does.",
        pasiva: l === 'es' ? "WHITE HORSE: (Requiere Aprob. Admin). 1/misión el Admin activa un poder gratis. No pueden arrebatarte lo que sostienes." : "WHITE HORSE: (Req. Admin Approval). 1/mission Admin uses your power free. Cannot take what you hold.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "TAME (Maldición, Corto): Amansa animales, trazas y drifters haciéndolos amistosos hasta ser dañados." : "TAME (Curse, Short): Tame animals, traces, and drifters making them friendly until harmed.",
          l === 'es' ? "PESTILENCE (Maldición, Área CAT+2): Enfermedad letal de rápida propagación en todos los humanos de la zona." : "PESTILENCE (Curse, CAT+2 area): Rapidly spreading lethal disease in all humans in zone.",
          l === 'es' ? "COMMAND (Maldición, Largo): Congelar (Freeze), Soltar (Drop), Acercarse (Approach) o Huir (Flee)." : "COMMAND (Curse, Long): Freeze, Drop, Approach, or Flee.",
          l === 'es' ? "ANCHOR (Transmutar, Corto): Área pesada; salir de ella cuesta estrés/lesiones graves." : "ANCHOR (Transmute, Short): Heavy area; leaving costs severe stress/injuries.",
          l === 'es' ? "TERRITORY (Área CAT+1): Todos saben instintivamente que el área y sus estructuras te pertenecen." : "TERRITORY (CAT+1 area): Everyone instinctively knows area and structures belong to you."
        ]
      },
      "WAR": {
        logo: null,
        descripcionBase: l === 'es' ? "[XK-Class] Haz la guerra con violencia abrumadora." : "[XK-Class] Wage war with overwhelming violence.",
        pasiva: l === 'es' ? "RED HORSE: (Requiere Aprob. Admin). Todas tus armas tienen +1 CAT. Atrae armas a tus manos telequinéticamente." : "RED HORSE: (Req. Admin Approval). All weapons are +1 CAT. Telekinetically pull weapons to hands.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "DETONATE (Instantáneo, Distancia CAT): Explosión de daño masivo en un área (mín CAT 2). Fatal para humanos, rompe estructuras." : "DETONATE (Instant, CAT Distance): Massive explosion (min CAT 2). Fatal to humans, breaks structures.",
          l === 'es' ? "TACTICUS (Encantar, 1/descanso): Pregunta '¿Puedo ganar esto?' si es sí, +1D en daño. Puedes tirar riesgo 2 veces." : "TACTICUS (Charm, 1/rest): Ask 'Can I win?' if yes, +1D harm. May roll risk twice.",
          l === 'es' ? "STAR (Instantáneo): Te propulsas como ariete a velocidad mach a través de muros y criaturas." : "STAR (Instant): Propel like battering ram at mach speed through walls/creatures.",
          l === 'es' ? "WEAPON (Transmutar, Toque): Convierte un objeto mundano en un arma divina destructiva que no usa dados de equipo." : "WEAPON (Transmute, Touch): Turn mundane object into destructive divine weapon (no team dice).",
          l === 'es' ? "BELLUM (Área CAT+1): Furia incontrolable que hace a todos matarse entre sí con su CAT físico +1." : "BELLUM (CAT+1 Area): Uncontrollable rage makes everyone kill each other with physical CAT +1."
        ]
      },
      "FAMINE": {
        logo: null,
        descripcionBase: l === 'es' ? "[XK-Class] Priva al mundo de todo." : "[XK-Class] Starve the world of everything.",
        pasiva: l === 'es' ? "BLACK HORSE: (Requiere Aprob. Admin). Si miras a alguien, sabes instintivamente qué es lo que más desea." : "BLACK HORSE: (Req. Admin Approval). Look at someone to instinctively know what they desire most.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SCARCITY (Transmutar, Área CAT+2): Sin costo de burst. Drena todos los recursos, armas y servicios de la zona gradualmente." : "SCARCITY (Transmute, CAT+2 area): No burst cost. Gradually drains all resources/weapons/services from zone.",
          l === 'es' ? "DESICCATE (Instantáneo, Área CAT+1): Deseca plantas, mata cuerpos de agua y convierte humanos en cáscaras secas." : "DESICCATE (Instant, CAT+1 area): Dries plants, kills water bodies, turns humans to dry husks.",
          l === 'es' ? "EMPTY (Maldición, Corto): Anhedonia extrema. Quita todas las emociones a un objetivo dejándolo susceptible a la influencia ajena." : "EMPTY (Curse, Short): Extreme anhedonia. Removes all emotions making target susceptible to influence.",
          l === 'es' ? "AMICIDE (Maldición, Largo): Induce hambre y canibalismo. Seres en rango se devoran entre sí al instante." : "AMICIDE (Curse, Long): Induces hunger and cannibalism. Beings in range devour each other instantly.",
          l === 'es' ? "FLOCK (Invocar, Distancia CAT): Convoca cuervos o ratas para que devoren hasta el hueso a un objetivo herido." : "FLOCK (Summon, CAT distance): Call crows or rats to devour wounded target to the bone."
        ]
      },
      "DEATH": {
        logo: null,
        descripcionBase: l === 'es' ? "[XK-Class] Arrastra todo hacia su fin." : "[XK-Class] Drag everything towards its end.",
        pasiva: l === 'es' ? "PALE HORSE: (Requiere Aprob. Admin). 1/descanso mata un humano al instante con tocarlo. O prolonga su vida artificialmente." : "PALE HORSE: (Req. Admin Approval). 1/rest kill human instantly by touching. Or prolong life artificially.",
        modificadores: { maxSin: 0, maxPsycheBurst: 0 },
        habilidades: [
          l === 'es' ? "SAP (Instantáneo, Corto): Roba fuerza vital a un enemigo (haciendo trazos a su HP) para curarte a ti y a aliados." : "SAP (Instant, Short): Steal life force from enemy (slashes HP) to heal you and allies.",
          l === 'es' ? "OBLITERATION (Instantáneo, Distancia CAT): Borra de la existencia luz, calor y vida en un área. Como si nunca hubiera estado." : "OBLITERATION (Instant, CAT distance): Erase light, heat, life in area. As if it never existed.",
          l === 'es' ? "FATE (Instantáneo, Largo): Reacción a morir. Gasta todos los bursts. Admin ofrece un trato a cambio de vivir." : "FATE (Instant, Long): Reaction to dying. Spend all bursts. Admin offers a deal to survive.",
          l === 'es' ? "ENTROPY (Transmutar, Área CAT): Envejece objetos y humanos en el área a polvo y muerte." : "ENTROPY (Transmute, CAT area): Ages objects and humans in area to dust and death.",
          l === 'es' ? "EMPATHY (Instantáneo, Área CAT): Al morir alguien cerca, hace que TODOS en rango mueran de forma idéntica." : "EMPATHY (Instant, CAT area): When someone dies nearby, makes EVERYONE in range die identically."
        ]
      }
    },

    // ==========================================
    // 3. VIRTUDES NUEVAS (SECCIÓN VIRTUDES)
    // ==========================================
    virtudesData: {
      "CHASTITY": {
        titulo: l === 'es' ? "LA RESTRICCIÓN" : "THE RESTRAINT",
        color: "#00bcd4",
        strictures: [
          l === 'es' ? "No puedes participar en actos inmodestos o indecentes." : "You cannot engage in immodest or indecent acts.",
          l === 'es' ? "Siempre tiras 0D en acciones que te hagan tocar la piel de otro exorcista o humano." : "You always roll 0D on actions that would cause you to touch skin with another exorcist or human."
        ],
        bondAbilities: [
          l === 'es' ? "0: Puedes forzar a los humanos a no poder hacer contacto físico con tu piel (siempre flotan a 2 pulgadas de distancia). Puedes hacer esto una vez por misión y dura hasta descansar." : "0: You can force humans to be unable to make skin contact with you, always hovering at least 2 inches away. You may do this once a mission and it lasts until rest.",
          l === 'es' ? "I: Ganas la blasfemia Iron Maiden." : "I: Gain the Iron Maiden blasphemy.",
          l === 'es' ? "II: Ganas +1 personalización (customization) gratis al inicio de cada misión para tu Iron Maiden." : "II: Gain +1 customization for free at the start of each mission for your Iron Maiden.",
          l === 'es' ? "III: Al usar Iron Maiden y responder 'sí' a las tres preguntas, lo invocas exactamente donde quieres. Si usas esto ofensivamente, inflige una cantidad de cortes igual a 1/2 CAT." : "III: When using Iron Maiden and answering 'yes' on all three questions, you summon it exactly where you want it. If using this offensively, it deals a number of slashes equal to your 1/2 CAT."
        ],
        highBlasphemy: l === 'es' 
          ? "IRON MAIDEN (Instantáneo): Gasta todos tus psyche bursts (mín 1) y KP restantes para invocar tu armadura vía SERAPH. Soporta 4 + 1/2 CAT de estrés antes de romperse, absorbe todo el daño/efectos por ti, es inmune a hooks/aflicciones y elige 1/2 CAT módulos al inicio de la misión (ATLAS, BISHAMONTEN, SLEIPNIR, HEPHAESTUS, HOU YI, CERBERUS, ESHU)." 
          : "IRON MAIDEN (Instant): Spend all remaining psyche bursts (min 1) and KP to summon your armor via SERAPH. Takes 4 + 1/2 CAT stress before breaking, absorbs all harm/effects for you, cannot gain hooks/afflictions, and picks 1/2 CAT customizations at mission start (ATLAS, BISHAMONTEN, SLEIPNIR, HEPHAESTUS, HOU YI, CERBERUS, ESHU)."
      },
      "SOBRIETY": {
        titulo: l === 'es' ? "EL RESUELTO" : "THE RESOLUTE",
        color: "#ff9800",
        strictures: [
          l === 'es' ? "No puedes consumir sustancias como cigarrillos, alcohol u otros embriagantes." : "You cannot consume substances such as cigarettes, alcohol, or other inebriants.",
          l === 'es' ? "Siempre tiras 0D en acciones hechas para evitar el dolor inmediato." : "You always roll 0D on actions done out of avoiding immediate pain."
        ],
        bondAbilities: [
          l === 'es' ? "0: Nunca molestas a otro individuo al rechazarlo: ofertas, sustancias, avances u otros." : "0: You never upset another individual when turning them down: offers, substances, advances, or otherwise.",
          l === 'es' ? "I: Ganas el poder Clarity. Puedes usarlo una vez por misión." : "I: Gain the Clarity power. You may use it once per mission.",
          l === 'es' ? "II: Ganas la habilidad de pedir scrip prestado a otros exorcistas. Una vez por misión, romper tu primera restricción alivia 1 de sin." : "II: You gain the ability to borrow scrip from other exorcists. Once per mission, breaking your first stricture relieves 1 sin.",
          l === 'es' ? "III: Ganas acceso a Lucidity of the Broken Mind (Al borde de la muerte sufres -3 estrés de toda fuente pero ganas 1 sin al reducir daño hostil; además Clarity otorga el talismán Foresight para reducir en 3 el daño a ti o un aliado)." : "III: Gain access to Lucidity of the Broken Mind (On brink of death take -3 stress from all sources, gaining 1 sin when reducing hostile harm; Clarity also grants Foresight talisman to reduce harm by 3)."
        ],
        highBlasphemy: l === 'es' 
          ? "CLARITY (Encantar, 1 escena): Solo usable con 2+ lesiones y sobrio. Usa TODOS tus psyche bursts (mín 1). Por el resto de la escena: tiras un dado de riesgo extra y tomas el más alto; +1D para evitar, defenderte o reaccionar al peligro; éxito automático al huir. Al terminar, todas tus acciones son difíciles hasta descansar, pero ganas +1D de descanso." 
          : "CLARITY (Charm, 1 scene): Only usable with 2+ injuries and sober. Use ALL remaining psyche bursts (min 1). For the scene: roll an extra risk die taking highest; +1D to avoid, defend, or react to danger; auto-succeed to flee. When it ends, all actions are hard until rest, but gain +1D resting die."
      },
      "ABSOLUTION": {
        titulo: l === 'es' ? "EL DOLIENTE" : "THE MOURNER",
        color: "#795548",
        strictures: [
          l === 'es' ? "No puedes cometer actos de crueldad ni prolongar el sufrimiento." : "You cannot commit acts of cruelty or prolong suffering.",
          l === 'es' ? "Siempre tiras 0D en acciones que pongan en peligro a civiles o inocentes." : "You always roll 0D on actions that put civilians or innocents in harm's way."
        ],
        bondAbilities: [
          l === 'es' ? "0: Cuando alguien intenta confesarte la verdad, siempre puedes escucharla sin importar la distancia ni las barreras físicas o psíquicas." : "0: When someone tries to confess the truth to you, you can always hear it, regardless of distance, physical, or psychic barriers.",
          l === 'es' ? "I: Ganas el poder Guillotine. Puedes usarlo una vez por misión." : "I: Gain the Guillotine power. You may use it once per mission.",
          l === 'es' ? "II: Puedes sufrir 2 de estrés no letal para ganar +2D en cualquier tirada para conectar, empatizar o acercarte a otro individuo." : "II: You may take 2 non-lethal stress to gain +2D on any roll to connect to, empathize with, or get closer to any other individual.",
          l === 'es' ? "III: Puedes usar Guillotine múltiples veces en una misión. Por cada vez después de la primera debes sacrificar una extremidad existente a elección (si no te quedan extremidades, tu cuerpo desaparece)." : "III: You may use Guillotine multiple times in a mission. For every time after the first you must sacrifice an existing limb of choice (if no limbs left, your body disappears)."
        ],
        highBlasphemy: l === 'es' 
          ? "GUILLOTINE (Instantáneo, Rango CAT): Usa TODOS tus psyche bursts (mín 1). Invoca al Hound CAT 5 Guillotine destruyendo un área de 1/2 CAT (aliados sufren 2d3 estrés, enemigos 1 corte). Tira PSYCHE para daño severo sumando +1D por cada pregunta de empatía/ejecución respondida con 'sí' (sufres 1 estrés por cada 'sí', 2 por cada 'no', y pierdes un dedo por cada lesión que esto te cause)." 
          : "GUILLOTINE (Instant, CAT Range): Use ALL remaining psyche bursts (min 1). Summon the CAT 5 Hound Guillotine destroying a 1/2 CAT area (allies take 2d3 stress, foes take 1 slash). Roll PSYCHE for severe damage adding +1D per 'yes' to empathy/execution questions (take 1 stress per 'yes', 2 per 'no', and lose a digit for every injury this inflicts)."
      }
    },

    // ==========================================
    // 4. KITS DE EXPANSIÓN
    // ==========================================
    expansionKits: {
      "BOUND_WEAPON": {
        titulo: l === 'es' ? "ARMA VINCULADA (Grace-Binding)" : "BOUND WEAPON (Grace-Binding)",
        costo: 2,
        tags: [],
        descripcion: l === 'es' ? "Responde pregunta de trauma y sacrifica parte de ti. Gana 1d3+X pecado al sacarla por 1ra vez. Primer ataque tira PSYCHE." : "Answer trauma question & sacrifice part of yourself. Gain 1d3+X sin on first draw. First attack rolls PSYCHE."
      },
      "AUXILIARY_WEAPON": {
        titulo: l === 'es' ? "ARMA AUXILIAR" : "AUXILIARY WEAPON",
        costo: 1,
        tags: [],
        descripcion: l === 'es' ? "Flexibilidad: Recupera SOLO arma de servicio melee O a distancia. Bloquea el kit de 2 KP del arma doble." : "Flex: Retrieve ONLY melee OR ranged service weapon. Locks the 2 KP dual weapon kit."
      }
    },

    // ==========================================
    // 5. ÍTEMS DE TIENDA (RED DE SUMINISTROS)
    // ==========================================
    tiendaItems: {
      "EXPANDED_AESTHETICS": {
        nombre: l === 'es' ? "ESTÉTICAS EXPANDIDAS" : "EXPANDED AESTHETICS",
        items: {
          "FANCY_SHOES": { nombre: l === 'es' ? "Zapatos Elegantes" : "Fancy Shoes", costo: 2, descripcion: l === 'es' ? "Calzado formal, tacones, oxfords, etc." : "Formal footwear, heels, oxfords, etc." },
          "MAKEUP": { nombre: l === 'es' ? "Maquillaje" : "Make Up Options", costo: 2, descripcion: l === 'es' ? "Kit aplicable antes del despliegue." : "Kit applicable before deployment." },
          "LINGERIE": { nombre: l === 'es' ? "Lencería/Ropa Interior Fina" : "Fancy Undergarments", costo: 3, descripcion: l === 'es' ? "Ligueros o ropa de lujo fuera de servicio." : "Garter belts or luxury off-duty wear." },
          "HANDBAG": { nombre: l === 'es' ? "Bolso de Diseñador" : "Handbag", costo: 4, descripcion: l === 'es' ? "Bolso de diseñador para guardar cosas pequeñas en misiones." : "Designer bag to hold small items on missions." }
        }
      },
      "POST_MORTEM": {
        nombre: l === 'es' ? "SERVICIOS POST-MORTEM" : "POST-MORTEM SERVICES",
        items: {
          "CREMATION": { nombre: l === 'es' ? "Cremación" : "Cremation", costo: 0, descripcion: l === 'es' ? "Súbito. Gratis por CAIN." : "Sudden. Free by CAIN." },
          "VIEWING": { nombre: l === 'es' ? "Visita de Cremación" : "Cremation Viewing", costo: 1, descripcion: l === 'es' ? "Visualiza la cremación de tu compañero por 10 min." : "Watch ally's cremation for 10 min." },
          "WILL": { nombre: l === 'es' ? "Testamento Notariado" : "Notarized Will", costo: 3, descripcion: l === 'es' ? "Traspasa tus ítems o expansiones a otros tras morir." : "Transfer items/expansions to others post-mortem." },
          "BURIAL": { nombre: l === 'es' ? "Entierro" : "Burial", costo: 2, descripcion: l === 'es' ? "Parcela en CAIN." : "CAIN Plot." },
          "TRAVEL": { nombre: l === 'es' ? "Pase de 1-Hora" : "Travel & 1-Hour Pass", costo: 5, descripcion: l === 'es' ? "Viaje a locación CAIN para esparcir cenizas." : "Travel to CAIN location to spread ashes." }
        }
      },
      "MNEMOSYNE": {
        nombre: l === 'es' ? "DIVISIÓN MNEMOSYNE" : "MNEMOSYNE DIVISION",
        items: {
          "ANTIMEME_3X": { nombre: "Anti-Meme 3X", costo: 2, descripcion: l === 'es' ? "Droga para no olvidar y mitigar daño de Kingkiller." : "Drug to avoid memory loss and mitigate Kingkiller damage." },
          "ANCHORED_NOTE": { nombre: "Timeline-Anchored Note & Pencil", costo: 2, descripcion: l === 'es' ? "Papel inalterable ante manipulación mental o temporal." : "Paper unalterable by mental/temporal manipulation." },
          "WEAPON_ABUTMENT": { nombre: "Anti-Meme Weapon Abutment", costo: 4, descripcion: l === 'es' ? "Mejora de huesos de HOPE; da +2 CAT contra entidades antimeméticas." : "HOPE bone upgrade; gives +2 CAT against antimemetic entities." }
        }
      },
      "CARDINAL_VIRTUOSO": {
        nombre: l === 'es' ? "REGALOS A VIRTUDES" : "CARDINAL VIRTUOSO GIFTS",
        items: {
          "HEARTFELT": { nombre: "Heartfelt Note", costo: 2, descripcion: l === 'es' ? "Aumenta Vínculo/Afinidad." : "Increase Bond/Affinity." },
          "APOLOGY": { nombre: "Apology Note", costo: 2, descripcion: l === 'es' ? "Evita perder puntos de afinidad." : "Avoid losing affinity points." },
          "PASS": { nombre: "5-Hour Deployment Pass", costo: 16, descripcion: l === 'es' ? "Saca a pasear a una Virtud. Otorga +12 Afinidad." : "Take a Virtue out. Grants +12 Affinity." }
        }
      },
      "BLIND_EYE": {
        nombre: l === 'es' ? "SINDICATO BLIND EYE" : "BLIND EYE SYNDICATE",
        items: {
          "APPEL_VIDE": { nombre: "L'appel du Vide", costo: 2, descripcion: l === 'es' ? "Cuadro que causa depresión. Gasta KP." : "Painting causing depression. Costs KP." },
          "FACE_MASK": { nombre: "Super Kawaii Face Mask", costo: 6, descripcion: l === 'es' ? "Cambia tu rostro al de cualquier otra persona." : "Change face to anyone else's." },
          "LAST_SUPPER": { nombre: "The Last Supper", costo: 8, descripcion: l === 'es' ? "Te mata y borra de la existencia y memoria de todos." : "Kills you and erases you from existence/memory." }
        }
      },
      "BOUND_WEAPON_ENHANCEMENTS": {
        nombre: l === 'es' ? "MEJORAS DE ARMA VINCULADA" : "BOUND WEAPON ENHANCEMENTS",
        items: {
          "IGNITION": { nombre: "Ignition (R:1)", costo: 1, descripcion: l === 'es' ? "Los ataques liberan chispas y fuego." : "Attacks release sparks and fire." },
          "EXPLOSIVE": { nombre: "Explosive (R:1 - Ev: Ignition)", costo: 1, descripcion: l === 'es' ? "Toma 1d3+1 estrés para explotar en el ataque. +1D a continuación." : "Take 1d3+1 stress to explode on attack. +1D next." },
          "ABOVE_HEAVEN": { nombre: "Above Heaven (R:2)", costo: 2, descripcion: l === 'es' ? "+2D en choques psíquicos directos." : "+2D in direct psychic clashes." },
          "LAST_WORDS": { nombre: "Last Words (R:0)", costo: 0, descripcion: l === 'es' ? "Rechaza el imago sacrificándote si sacas un 7 al resistir." : "Reject imago by sacrificing yourself on a 7 resist roll." },
          "NIHILITY": { nombre: "Nihility (R:2)", costo: 2, descripcion: l === 'es' ? "+1D en ataques violentos cuando pathos está al máximo." : "+1D on violent attacks when pathos is maxed." }
        }
      }
    }
  }
};