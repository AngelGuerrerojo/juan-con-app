// src/utils/tiendaData.js

export const tiendaItems = {
  "COMFORT": {
    nombre: "COMFORT / CAREER",
    descripcion: "Personal allowances pursuant to CASTLE unionization agreements.",
    estilo: "comfort", color: "#ffeb3b", marca: "CASTLE",
    items: {
      "PRIVATE_BATHROOM": { titulo: "Private Bathroom", costo: 4, tags: [], desc: "Access to private showers and toilets. Free for CAT 4+ exorcists. +1 max KP." },
      "PERSONAL_THERAPIST": { titulo: "Personal Therapist", costo: 8, tags: [], desc: "Authorized monthly visits to a personal therapist. During exfiltration, you may clear 2d6 sin instead of halving all sin." },
      "DATING_RIGHTS": { titulo: "CL-9 Dating rights", costo: 4, tags: [], desc: "Date nights for emotional stability and affection with specialized CASTLE partners. +1 sin overflow cap." },
      "MOVIE_TICKET": { titulo: "Movie Ticket", costo: 5, tags: ["Consumable"], desc: "Reserved ticket for a 10-movie run private session. Use to clear a hook through a flashback." },
      "TRANSPORT": { titulo: "Personal Transport", costo: 12, tags: [], desc: "Personal transport for team allowing fast deployment. 2/Missions, tension does not increase when changing locations." },
      "SAUNA": { titulo: "Sauna sunday", costo: 6, tags: [], desc: "Luxurious sauna session with CASTLE-approved massage. Only to CAT 4+. +1 max stress." },
      "SUPPRESSION_SURGERY": { titulo: "TEMERITY Suppression Surgery", costo: 12, tags: [], desc: "CAT 4+ only. Pick a sin mark you have. It no longer modifies resistance rolls." },
      "LEAVE_ABSENCE": { titulo: "Leave of Absence", costo: 12, tags: [], desc: "One week off a year with travel allowances. +1 max stress, +1 KP, +1 sin overflow cap." }
    }
  },
  "AESTHETICS": {
    nombre: "AESTHETICS",
    descripcion: "Exorcists are expected to dress according to CASTLE standards and professional courtesy. Power allows many privileges.",
    estilo: "aesthetics", color: "#e0e0e0", marca: "CASTLE",
    items: {
      "FASHIONISTA": { titulo: "Fashionista Uniform", costo: 5, tags: ["Conspicuous", "CAT 4+"], desc: "Highly luxurious fashion. Usage required for special events. Not approved for field use." },
      "WORK_OUTFIT": { titulo: "Work outfit", costo: 1, tags: [], desc: "Special clothing used by construction workers, plumbers, etc. Ideal for maintenance disguises." },
      "DELINQUENT_WEAR": { titulo: "Delinquent Wear", costo: 2, tags: ["Conspicuous"], desc: "Punk and worn down fashion. Perfect for street gang disguises." },
      "SERVICE_UNIFORM": { titulo: "Service Uniform", costo: 0, tags: [], desc: "Free standard issue service uniform, including sash, shoes, and buckle. Not tailored to fit." },
      "SUIT": { titulo: "Suit", costo: 3, tags: ["CAT 2+"], desc: "High quality tailored suit. Only available to CAT 2+ exorcists." },
      "CASUAL_WEAR": { titulo: "Casual Wear", costo: 4, tags: [], desc: "Sanctioned casual wear that can bypass CAIN dress restrictions when off-duty." },
      "OVERCOAT": { titulo: "Well overcoat", costo: 4, tags: ["CAT 4+"], desc: "Overcoat that fits over all uniforms. Weather resistant, tailored." },
      "COMFORT_ANIMAL": { titulo: "Designated Comfort Animal", costo: 1, tags: ["Base use only"], desc: "Comfort item for base use only." },
      "SUMMER_LONGCOAT": { titulo: "Summer Longcoat", costo: 2, tags: ["CAT 3+"], desc: "Lighter, breathable material. Designed with ease of movement in mind." },
      "BOOK_TOTE": { titulo: "Book Tote", costo: 1, tags: [], desc: "Reinforced canvas. Registered students may borrow for free." },
      "VARSITY_JACKET": { titulo: "Varsity Jacket", costo: 3, tags: ["CAT 3+"], desc: "Logo selection approved for campus sports and recreation activities." },
      "CONTROL_COLLAR": { titulo: "Control Collar", costo: 3, tags: ["Conspicuous"], desc: "Suppresses powers when worn, limiting to max CAT 1. Takes a rest to remove safely." },
      "DOWNPOUR_OVERCOAT": { titulo: "'Downpour' Overcoat", costo: 4, tags: ["CAT 4+"], desc: "Heavier, cold weather version of the classic 'Wolf' (model has attached 'anti-psychic ops patch, not included)." },
      "ARMAGEN_HEADPHONES": { titulo: "'Armagen' Headphones", costo: 2, tags: ["CAT 2+"], desc: "Excellent quality headphones, usually for staff use during lab testing. Music player provided separately." },
      "OPERATIONS_COAT": { titulo: "Operations Coat", costo: 1, tags: ["CAT 2+"], desc: "Simple, mass produced coat usually disbursed for active anti-sin combat missions." },
      "KIREN_FOOTWEAR": { titulo: "Kiren Custom Footwear", costo: 5, tags: ["CAT 2+"], desc: "Improvement and fitted footwear from the 'Heated Wave' base atelier, shipping time around 2-3 wks." },
      "BLACKWELL_OVERCOAT": { titulo: "'Blackwell' Leather Overcoat", costo: 4, tags: ["CAT 4+"], desc: "Modified by owner, variant of the basic 'wolf'. Worn by the advanced discipline committee." },
      "BANNERET_LONGCOAT": { titulo: "'Banneret' Longcoat", costo: 4, tags: ["CAT 4+"], desc: "Tailored to fit. Typical uniform for those allowed to audit Board meetings or employed as security for higher clearance Authority facilities." }
    }
  },
  "POSSESSIONS": {
    nombre: "POSSESSIONS",
    descripcion: "Sanctioned personal possessions. Can pull out items for 1 KP if you have access.",
    estilo: "possessions", color: "#4fc3f7", marca: "CAIN",
    items: {
      "CELL_PHONE": { titulo: "Cell Phone", costo: 1, tags: [], desc: "Personal cell phone. Pay 3 instead to have one with internet browsing." },
      "CASH_CARD": { titulo: "Cash Card", costo: 1, tags: [], desc: "Card with pre-loaded allowance for mundane world purchases. Never enough for anything major." },
      "PLUSHIE": { titulo: "A01, Adorable Plushie", costo: 2, tags: ["Consumable"], desc: "Absolutely 'useless' plushie. Take a hit for you, ignoring a single instance of damage <= 3 stress. Destroyed after." },
      "MIXER": { titulo: "T98, 'Leon' Mixer", costo: 8, tags: ["Conspicuous"], desc: "Cursed item by TEMERITY. May spend KP to fuse two occult/medical items together, stacking effects." }
    }
  },
  "OCCULT": {
    nombre: "OCCULT / MEDICAL",
    descripcion: "Items cultivated by TEMERITY / LEBA Assoc. for field use. APPROVAL REQUIRED.",
    estilo: "occult", color: "#00e676", marca: "TEMERITY",
    items: {
      "BLUE_HERB": { titulo: "Blue Herb", costo: 2, tags: ["1 KP", "Consumable", "Focus"], desc: "Consume to remove any poison or toxin (except Centipede venom)." },
      "GREEN_HERB": { titulo: "Green Herb", costo: 2, tags: ["1 KP", "Consumable", "Focus"], desc: "Consume to heal 1d3 stress." },
      "RED_HERB": { titulo: "Red Herb", costo: 4, tags: ["2 KP", "Consumable", "Focus"], desc: "Consume to heal 1d3+3 stress." },
      "ST_CARMILIA": { titulo: "St. Carmilia's Tear", costo: 4, tags: ["2 KP", "Consumable", "Focus"], desc: "Drink to gain +2 sin overflow cap. Effect lasts until mission is over." },
      "DEATH_STICK": { titulo: "Death Stick", costo: 4, tags: ["2 KP", "Conspicuous", "Consumable"], desc: "Causes Instant Death to humans/exorcists that eats it if they have 3 stress or less. Sins take 1d3 slashes." },
      "LILYS_TRAP": { titulo: "Lily's Trap Seed", costo: 3, tags: ["2 KP", "Focus"], desc: "Place down a psychic-plant seed, blooms into a natural trap. May entrap beings of CAT equal or lower than you." },
      "QLIPPOTH": { titulo: "Qlippoth", costo: 3, tags: ["2 KP", "Consumable"], desc: "Cursed fruit of the Ymir tree. Crush to regain 1d3 psyche burst." },
      "BLACK_BODY": { titulo: "Black Body", costo: 3, tags: ["1 KP", "Consumable"], desc: "Condensed sinseed of a large sin. Broken to lower sin by 3d6 but permanently lowers sin overflow cap by 1." }
    }
  },
  "MERCHANTS": {
    nombre: "MERCHANTS (MALEGHAST)",
    descripcion: "Goods from the Moon-Shrouded Man and Graft, Penumbral Baroness.",
    estilo: "merchants", color: "#ff1744", marca: "UNKNOWN",
    items: {
      "EYES_SILVER": { titulo: "Eyes of Silver", costo: 1, tags: [], desc: "Choose a non-necromancer allied unit. This combat, its attacks gain +1D and all its abilities ignores line of sight, cover and curseproof. Can only be taken once." },
      "PALE_FOG": { titulo: "Pale Fog", costo: 2, tags: [], desc: "At round 4 or later, all abilities of all units gain a maximum range of 2, or 2-2 if their minimum range is higher." },
      "WHISPER_CLOAK": { titulo: "Whisper-Thin Cloak", costo: 2, tags: [], desc: "Choose a non-necromancer allied unit. It gains curseproof and all attacks against it are at -1D." },
      "HIDE_SIN": { titulo: "Hide from Sin", costo: 2, tags: [], desc: "Choose a non necromancer allied unit. Line of sight cannot be drawn to it by any unit except from adjacent spaces." },
      "VEIL_BELOW": { titulo: "Veil from Below", costo: 2, tags: [], desc: "Choose a 2x2 area on the battlefield. Line of sight cannot be drawn in or out of the area." },
      "DOG_MEAT": { titulo: "Dog Meat", costo: 1, tags: [], desc: "3 satchels of meat. Once a round, you may spend a satchel at the end of an allied turn to allow your hound to step 3 with free movement." },
      "NAIL_HOUND": { titulo: "Nail Hound", costo: 2, tags: [], desc: "Any foe starting or ending its turn adjacent gains 1 vulnerable. The first time it vacates a space, it leaves a hazard." },
      "TERROR_HOUND": { titulo: "Terror Hound", costo: 2, tags: [], desc: "Damage dealt to all units adjacent gains pierce, and abilities targeting adjacent necromancers cannot be body blocked." }
    }
  },
  "MNEMOSYNE": {
    nombre: "MNEMOSYNE AUXILIARY",
    descripcion: "Regulated and monitored objects relating to the MNEMOSYNE program.",
    estilo: "mnemosyne", color: "#5c7c99", marca: "MNEMOSYNE",
    items: {
      "ANTI_MEME_3X": { titulo: "Anti-Meme 3X", costo: 2, tags: ["1 KP", "Consumable"], desc: "Combat BOOGEYMAN's abilities. Until you rest you take -1 stress from BOOGEYMAN's reactions and are immune to memory wiping." },
      "ANCHORED_NOTE": { titulo: "Timeline-Anchored Note & Pencil", costo: 2, tags: ["1 KP", "Consumable"], desc: "Resists reality and memory altering effects. Information written cannot be changed or removed in any way. Eraser not included." },
      "WEAPON_ABUTMENT": { titulo: "Anti-Meme Weapon Abutment", costo: 4, tags: [], desc: "Added to ammunition or service weapon. Made from the bones of HOPE 3. Grants weapon +2 CAT against flagged threats." },
      "NEUROPLASTICITY": { titulo: "Physic-Assisted Surgery", costo: 3, tags: [], desc: "Repair permanent damage to the nervous system. Remove 'Severed Nervous System' affliction. Increases stress cap by +1 (once)." }
    }
  },
  "BLACK_MARKET": {
    nombre: "BLACK MARKET",
    descripcion: "Unregulated items from the Blind Eye Syndicate. (1 Scrip = 50 USD$).",
    estilo: "blackmarket", color: "#b71c1c", marca: "SYNDICATE",
    items: {
      "LAPPEL_VIDE": { titulo: "Lappel du Vide", costo: 16, tags: ["2 KP", "800-1200 USD"], desc: "Painting of an ogre. Gives mundane human intense depression/lethargy. May inflict sunken affliction on exorcist. RSK: 2." },
      "ADRENAL_PILL": { titulo: "Bloodhound Adrenal Pill", costo: 3, tags: ["1 KP", "Consumable", "150-250 USD"], desc: "Consume to gain a Hound affliction. 1 in 6 chance of being admins choice. Can be used under duress. RSK: 1." },
      "KAWAII_MASK": { titulo: "Super Kawaii Face Mask", costo: 4, tags: ["1 KP", "Consumable", "200-300 USD"], desc: "Transform your face into anyone you've seen. Wears off after rest. 1 in 6 chance of permanent alteration. RSK: 1." },
      "PURPLE_HERB": { titulo: "Purple Herb", costo: 2, tags: ["1 KP", "Consumable", "100-200 USD"], desc: "Dangerous poisonous herb. Lethal to mundanes. 1 in 6 chance of turning a mundane into an infested. RSK: 1." },
      "TOAD_GLOVES": { titulo: "Toad Depot Sticky Gloves", costo: 5, tags: ["1 KP", "250-350 USD"], desc: "Grant +1D on rolls to steal/hold. 1 in 6 chance to inflict toad affliction of admin's choice. RSK: 2." },
      "DIGITAL_KINGDOM": { titulo: "Digital Kingdom.exe", costo: 6, tags: ["1 KP", "300-400 USD"], desc: "Full control over software of plugged device. Can be killed by advanced anti-hacker. 1 in 6 chance of developing sentience. RSK: 2." },
      "MODDED_WEAPON": { titulo: "Enhanced Modded Weaponry", costo: 16, tags: ["2 KP", "800-1200 USD"], desc: "Grants +1D bonus die when roll to inflict harm is HARD or targeting mundane target. (max +4D). RSK: 1." },
      "LAST_SUPPER": { titulo: "Last Supper", costo: 40, tags: ["1 KP", "Consumable", "2000+ USD"], desc: "You suffer instant death without ability to defy fate. Every living being forgets your existence. DRASTIC narrative consequences. RSK: 3." }
    }
  },
  "PATIENCE_1": {
    nombre: "PATIENCE SET 1: THE USUAL SLOP",
    descripcion: "Patience sells whatever they find in hunts as special luxurious items.",
    estilo: "patience1", color: "#00ff66", marca: "PATIENCE",
    items: {
      "QLIPPITH": { titulo: "Qlippith", costo: 1, tags: ["2 KP", "Consumable"], desc: "Indistinguishable from normal Qlippoth. Laced fruit. Crush to suffer 1d3 Sin and have a reeeeeaally bad trip." },
      "JOYFUL_COIN": { titulo: "Joyful Coin", costo: 2, tags: ["1 KP", "Consumable"], desc: "Once per rest, instead of rolling, flip a coin. Call it right = 6, wrong = 1. May trigger severe attack." },
      "ENTROPIC_MUZZLE": { titulo: "Entropic Muzzle", costo: 6, tags: ["2 KP", "Conspicuous"], desc: "Create entropic talisman. Consume sin and psychic energy, draining psychics. Slash talisman to open muzzle." },
      "EYEGLASSES": { titulo: "Crystalized Eyeglasses", costo: 4, tags: ["0 KP", "Conspicuous", "Extreme"], desc: "Help perceive the paranormal better. See latent grace clearly, allows mundane humans to see psychic phenomena." }
    }
  },
  "PATIENCE_2": {
    nombre: "PATIENCE SET 2: CAIN'S SECRET",
    descripcion: "Ad Dajjal's Phone number is not considered when restocking.",
    estilo: "patience2", color: "#ffea00", marca: "PATIENCE",
    items: {
      "DAJJAL_PHONE": { titulo: "Ad Dajjal's Phone Number", costo: 0, tags: ["Consumable"], desc: "Call results: (1) explodes in face (3 stress), (2-3) permanent bricking, (4-5) no pickup, (6) voicemail." },
      "DIARY_GOD": { titulo: "Diary of God", costo: 8, tags: ["2 KP", "Consumable", "Focus"], desc: "State of transcendence. Roll resistance against sin overflow, instant death if fail. Success: Write objective truth." },
      "RO_HEAD": { titulo: "RO Severed Head", costo: 5, tags: ["2 KP", "Consumable", "Conspicuous"], desc: "Mutters a weak LAW statement you define beforehand. Court has ½ CAT range and remains affecting scene for CAT seconds." },
      "GUITAR_PICK": { titulo: "Griefworm's Guitar Pick", costo: 5, tags: ["1 KP"], desc: "Strike weapon with pick, producing deafening sound making humans/exorcists frenzy. Activate hound domain 'Rile against heaven'." },
      "LOOSE_TOOTH": { titulo: "Guillotine's Loose Tooth", costo: 4, tags: ["2 KP", "Focus", "Conspicuous"], desc: "Mindless psychic entities are terrified. Threaten them to make them run. Breaks if it suffers stress." },
      "ICE_FAMILIAR": { titulo: "Ice Familiar", costo: 2, tags: ["1 KP", "Consumable"], desc: "Summon ice familiar immune to non-psychic heat. Boosts morale. First time you/ally suffer sin, reduce by 1." },
      "JADES_MASK": { titulo: "Jade's Mask", costo: 6, tags: ["1 KP", "Conspicuous"], desc: "Enter state of sin overflow. Become emotionless husk. You become a threat against your own group until ripped off." }
    }
  },
  "PATIENCE_3": {
    nombre: "PATIENCE SET 3: EXECUTIONER",
    descripcion: "Executioner's Collection.",
    estilo: "patience3", color: "#ff3d00", marca: "PATIENCE",
    items: {
      "POCKETS_LEASH": { titulo: "Pocket's Leash", costo: 4, tags: ["2 KP", "Conspicuous", "Short"], desc: "Summon TOAD sin Pockets. Target object up to CAT 3 size. Pockets consumes it to treasury and leaves." },
      "OGRE_LEASH": { titulo: "Blue Ogre's Leash", costo: 4, tags: ["2 KP", "Conspicuous", "Short"], desc: "Summon Blue Ogre (CAT 2). Traps humans/binders in hostile door patterns. Dissipates in miasma at end of scene." },
      "DULLAHAN_LEASH": { titulo: "Dullahan's Memorial Leash", costo: 6, tags: ["2 KP", "Consumable", "Short"], desc: "Summon single leg of Dullahan (CAT 5). Viciously stomps single target using 3D attack, then dissipates." },
      "SWEATY_CLOTHES": { titulo: "Justice's Sweaty Gym Clothes", costo: 1, tags: ["1 KP", "Consumable"], desc: "If you have justice bond, consume shirt to gain +1D to your rest. Price raises by 1 per Rox Adam loyalty token." },
      "HORMONES": { titulo: "Charity's Hormones", costo: 3, tags: ["1 KP", "Consumable"], desc: "Permanently change biological gender, recover old one, further transition subclass, or multiclass gender." },
      "ARMBAND": { titulo: "Fortitude's Armband", costo: 6, tags: ["2 KP"], desc: "When performing physical action, take 2d3+1 stress to increase mundane capabilities to CAT. Fighting supernatural with mundane is not hard." }
    }
  },
  "AUCTION": {
    nombre: "AUCTION HOUSE",
    descripcion: "Auction only items. Maximum spending capacity of 12 SCRIP. Starts at 3.",
    estilo: "auction", color: "#d500f9", marca: "AUCTION",
    items: {
      "LOCKET": { titulo: "Miasma Covered Locket", costo: 3, tags: ["1 KP", "Focus"], desc: "Paralyze time for all within CAT 1 range. Inside range can act in stopped time, which runs after 1 min passes." },
      "MARRIAGE": { titulo: "Marriage certificate & Rings", costo: 3, tags: ["Conspicuous"], desc: "Legally married to another exorcist. When one takes sin, the other may take it in their stead." },
      "CLAWS": { titulo: "Claws of the Crimson Grudge", costo: 3, tags: ["2 KP", "Conspicuous"], desc: "CAT 2 Service weapon. Crawl on walls and ceilings as long as on all fours wielding the claws." },
      "FLASK": { titulo: "Flask of coalescent venom", costo: 3, tags: ["1 KP", "Consumable"], desc: "Turn weapon strikes venomous. Death to mundane humans at end of scene, single slash to psychics on 6 in risk." },
      "PIERCINGS": { titulo: "Piercings of Midan curse", costo: 3, tags: ["0 KP", "Conspicuous"], desc: "Once a scene, turn anything touched, or themselves, into solid gold statue temporarily." },
      "CROWN": { titulo: "Glorious Crown of gold", costo: 3, tags: ["1 KP", "Conspicuous", "Short"], desc: "Mundane humans assume you are VIP. May affect citizens of a LORD's Kingdom. At end of scene, take 1d3+2 sin." }
    }
  }
};