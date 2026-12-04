// src/utils/bountyData.js

export const bountyCodes = {
  "RED": "Behavior is extremely aggressive, leaving a trail of blood behind where they pave their way, being quickly classified as a serial killer by humans. Commonly found in: Dragon, Newborns, Vile.",
  "YELLOW": "Behavior is that of a thief, taking away valuable possessions off of big targets, leaving a trail of gold behind where they stealthily exit. Commonly found in: Needles, Stars, Tricksters.",
  "CYAN": "Behavior is that of an influential politician, infiltrating themselves into massive organizations. Covering up their tracks in corrupt manners. Commonly found in: Needles, Masterminds, Stars.",
  "PURPLE": "Behavior is that of a terrorist, leaving massive unmistakable spurts of civilian blood behind, destroying their environment in massive ways. Commonly found in: Dragon, Newborn, Vile.",
  "PINK": "Behavior is that of an influential celebrity, gathering many fans, preparing a red carpet where they walk. Commonly found in: Needles, Masterminds, Stars.",
  "BLUE": "Behavior is that of a reclusive stalker, leaving muddy footprints that tend to lead to long trails far, far away from human civilization. Commonly found in: Witches, Newborn, Vile.",
  "BLACK": "Behavior does not fit any of the before mentioned criteria. Good luck, you are on your own. Unpredictable. Commonly found in: Any Archetype."
};

export const bountyArchetypes = {
  "NEEDLE": {
    color: "#ff3333",
    directives: ["> Act graciously.", "> Bloody your hands messily."],
    abilities: [
      { titulo: "Black widow", descripcion: "The Needle is able to instantly kill human targets without psychic abilities. When the needle inflicts an injury on a target, they suffer the Blood loss affliction. Blood loss: While afflicted, any time the exorcist strains themselves by performing forceful actions, they suffer 1 stress. If they can stop the bleeding from their body, the exorcist loses this affliction." },
      { titulo: "Cross defense", descripcion: "Threat (1), twice per scene, The needle may prepare for an attack, countering it perfectly and immediately punishing the exorcist. If in that same action the exorcist chose to attack them, the needle suffers no stress, and the exorcist takes 4 stress." },
      { titulo: "Nothing personal", descripcion: "The needle is overwhelmingly fast, and keeping up with them is impossible on many different layers. The speed of the Needle is always considered to be that of CAT. The needle may disappear and reappear behind people or exorcists, although they cannot do this to dodge attacks. Outside of conflict, the needle can disappear into the air and reappear in another location in the same scene, seeming to have teleported." },
      { titulo: "Crossed blades", descripcion: "At the start of the hunt, choose an exorcist to be the needle's rival. The needle may spend a psyche burst to create a situation where only them and the rival are able to act during conflict, and outside of conflict, once a hunt, the needle may isolate the rival from the exorcist group to fight them. When the needle isolates their rival through any effect of Crossed blades, they create an isolation talisman with CAT segments. Once destroyed, the other exorcists catch up to the needle and their rival." },
      { titulo: "Sparring", descripcion: "The Needle itches for fighting, even if it may underestimate their foes. Twice a hunt, the needle may reveal itself to the exorcists, and engage in a fight with them. The needle has their execution talisman reduced in half for this encounter, and can only use one psyche burst. This fight does not reduce the needle's actual execution talisman or psyche bursts, but any divine ecstasy the needle gains from the match is kept instead of being dissipated. When defeated, the needle instead runs away in embarrassment at being defeated. Exorcists that dealt slashes against the needle during the match gain +1D on the same attacks against the needle for the remainder of the bounty." }
    ],
    afflictions: {
      "1-2": "Accelerated psyche: afflicted exorcists may suffer 1d3 sin to gain 1/2 CAT speed for a 1/2 CAT amount of actions.",
      "3-4": "Tactile mind: afflicted exorcists roll 0d in any attack that is not being set up or receiving teamwork.",
      "5-6": "Infectious dance: Permanently add to your agenda: Act Graciously."
    }
  },
  "WITCH": {
    color: "#3366ff",
    directives: ["> Mold the supernatural into your will.", "> Depend on the physical realm."],
    abilities: [
      { titulo: "Concoction", descripcion: "As a tension move, The witch finishes a concoction she had prepared since the beginning of the hunt, revealing a strange potion made with herbs and paranormal items. Black blood potion: The witch may revive any single exorcist or binder that has died this hunt by feeding them the black blood. Purple potion: the witch recovers one PSYCHE BURST. Red potion: the witch recovers 1d3 slashes to their execution talisman." },
      { titulo: "Forest curse", descripcion: "As a complication or a tension move, the witch curses the group of exorcists. While moving between scenes, the group finds themselves lost, in a liminal space seemingly neverending. Finding an exit and escaping will require playing out a scene, and the Admin can set out talismans as needed." },
      { titulo: "Mirror Image", descripcion: "The Witch, as a complication, summons a ½ CAT amount of illusory versions of themselves and rapidly moves to confuse any exorcists they are facing. The Witch may use a reaction to instead make one of the illusions take a hit for them. Exorcists that choose to attack the witch and miss instead hit one of the illusions. The illusions dissipate after being hit once. Only the original is tangible." },
      { titulo: "Circe's Blessing", descripcion: "The witch is able to talk to animals, bugs and any other living being, and also controls them. As an attack (1-2), The witch conjures a sphere of psychic energy that transforms a ½ CAT amount of targets into inoffensive animals of the target's choice. After they suffer stress, they come back to a humanoid form." },
      { titulo: "Bump in the night", descripcion: "Add the following to the witches' psyche bursts capabilities: The Witch may alternatively spend a psyche burst to temporarily turn into an embodiment of doom. Any that perceive her can only see their worst fears for themselves and are unable to act. The witch turns back to normal after using an inflict stress action." }
    ],
    afflictions: {
      "1-2": "Curse of the prey: The afflicted exorcist attracts wild animals to them, who sense them as easy prey to be hunted down.",
      "3-4": "Poisonous brew: the afflicted exorcist suffers 1 stress any time they enter a scene, performing any rolls that require physical competence is always hard for the poisoned exorcist.",
      "5-6": "Warlock pact: permanently add to your agenda: Mold the supernatural into your will."
    }
  },
  "MASTERMIND": {
    color: "#00cc66",
    directives: ["> Plan everything ahead.", "> Improvise!"],
    abilities: [
      { titulo: "He who sold the world", descripcion: "The mastermind may, once a hunt, directly involve major authorities within the country they are staying in to protect them as if they were a state leader. These authorities may choose to summon the military, secret service, etc. They will always deny involvement publicly. Exorcists that kill state agents will be considered terrorists for the remainder of the hunt." },
      { titulo: "1A! 1A! 1A!", descripcion: "While rolling for risk, The mastermind may give a long winded monologue about their motivations and why they can't allow the exorcists to win. If they do so, risk is rolled twice, picking whichever the admin whishes. This may stack with Divine ecstasy." },
      { titulo: "We aren't so different", descripcion: "The mastermind has a strong set of morals that directly mirror that of the exorcists that are fighting against them. At the start of the hunt, Add one of the players Agenda items to the mastermind's Archetype item list. Preferably, one that would be seen as morally admirable. When the mastermind performs an Archetype item that they have in common with an exorcist, afflict them with doubt. Doubt: While afflicted, the exorcist deals -1 slashes against the mastermind, and suffers 1 sin any time they attack them. The exorcist may attempt to rationalize their opposition to the mastermind's actions in order to be rid of this affliction." },
      { titulo: "Big brother", descripcion: "The mastermind always knows the Exorcist's location and what they are planning to do next through an extensive spy network. In each scene the exorcists enter, there is a spy, or a tool of some kind reporting back to the mastermind. If they destroy or kill said spy, the mastermind no longer knows what they are doing for this scene." },
      { titulo: "Magnificent Bastard", descripcion: "The mastermind has contingency plans set up for every possible scenario they may face. Once per hunt, when the exorcists perform an action, the mastermind may use a psyche burst effect without spending a psyche burst, dramatically describing their plan, while a complex mechanism triggers their trap." }
    ],
    afflictions: {
      "1-2": "Commanding voice: The afflicted exorcist may take 1d3 stress to gain +1d in any roll involving commanding mundane humans.",
      "3-4": "War against terror: The afflicted exorcist is instantly recognized by mundane humans as a threat to local communities and as a terrorist.",
      "5-6": "Pragmatism: Permanently add to your agenda: Plan everything ahead."
    }
  },
  "DRAGON": {
    color: "#ff5500",
    directives: ["> Abide to another's orders.", "> Display your own will."],
    abilities: [
      { titulo: "PASSIVE", descripcion: "The dragon has a master who they abide to, being their right hand man. Their master may or may not be hunted alongside them, but the dragon will regardless represent them and their ideals with fierce determination." },
      { titulo: "Underlings", descripcion: "The dragon has no time to spend with mere CAIN exorcists. When first faced by the exorcist group, the dragon may summon lackeys to fight them, and exit the scene. When they do so, roll fate. The lackey may have the sheet of any mundane force or even of a rogue binder. (1) four lackeys are summoned. (2-3) three lackeys are summoned. (4+) one lackey is summoned." },
      { titulo: "Psychic strength", descripcion: "The Dragon is a highly specialized fighter who has trained their psychic energy into their weapons and martial arts. The Dragon may choose to, when attacking, send the targeted exorcist back flying in ½ CAT range." },
      { titulo: "The only thing I have ever known", descripcion: "The Dragon is unwaveringly loyal to their master, to the point they would abandon their own principles for them. Permanently add to the Dragon's Archetype: Abandon yourself. Exorcists attempting to reason with the dragon find it naturally hard and risky, and affecting the Dragon's mind with any psychic power is always hard." },
      { titulo: "A sword born from malice", descripcion: "The Dragon, when defeated, may imbue whatever remaining psychic energy they have left into the weapon they are carrying, and give it safely to their master. The master of the Dragon gains access to a weapon with CAT equal to that of the dead dragon. The sword radiates psychic energy, and wielding it grants the master the Dragon's Psychic powers. The weapon is not considered mundane anymore, and attacking with it also inflicts 1 additional stress on their target." },
      { titulo: "Protection from the valkyries", descripcion: "The Dragon has a psychically enhanced armor set that greatly reduces any harm they would take. The Dragon gains ½ CAT additional segments to its execution talisman, and takes -1 slash on their execution talisman. Create the Valkyrie armor talisman. After said talisman is fully slashed, the dragon loses the protection from their armor." }
    ],
    afflictions: {
      "1-2": "All Bark: The afflicted exorcist gains +1d in any rolls to threaten other beings, but deals -1 slash on all their attacks.",
      "3-4": "Focus on symptoms: The afflicted exorcist inflicts 1 additional slash against the Dragon, but deals -1 slash against their master.",
      "5-6": "Kneel to your lord: Permanently add to your agenda: Abide to another's orders."
    }
  },
  "NEWBORN": {
    color: "#dddddd",
    directives: ["> Learn what your powers entail.", "> Stick to your old self."],
    abilities: [
      { titulo: "Purple Blood", descripcion: "The newborn has 4 psyche bursts instead of 3. Any blasphemy ability the newborn uses that spends a psyche burst is considered CAT+2." },
      { titulo: "Ego Death", descripcion: "The newborn grows a massive sin mark, wildly distorting its own body as it nears going imago. Choose one of the following: The newborn takes -1 slash to its execution talisman from psychic effects, as the sin mark swallows psychic energy. The newborn inflicts +1 stress on any psychic attack they perform, and takes -1 slash from mundane sources. The sin mark is repelled and turns back to normal if the Newborn is exposed to a specific weakness that usually must be discovered. The admin may otherwise create a talisman in order to repel the sin mark." },
      { titulo: "Mimic Masterization", descripcion: "Complication (1). The newborn learns what another exorcist has been using against them and masters it instantly, adding their blasphemy into their arsenal of stock blasphemies. The newborn cannot use that blasphemy as a psyche burst effect, and any abilities of that blasphemy are considered CAT-1 when used by the newborn." },
      { titulo: "Cradle of Stygian waters", descripcion: "The Newborn has a safe haven in the investigation area, their palace. When they are backed into a corner and need to run away, they may opt to run to their palace. If they do so, they recover 1d3 more segments to their execution talisman and recover 1 psyche burst." },
      { titulo: "My true form", descripcion: "Add the following to the newborn's psyche bursts capabilities. The newborn may spend a psyche burst to temporarily reveal their true form, becoming an imago. The newborn creates a CAT+2 segment execution talisman while in this form that if fully slashed makes them return to their normal form. Choose a sin type and one sin domain from that type to give the newborn. After the end of this round, they return to normal. The imago does not suffer stress from spending psyche bursts." }
    ],
    afflictions: {
      "1-2": "Purple blood: The afflicted exorcist suffers 1 sin any time they use a blasphemy ability, but all blasphemy abilities they use have +1 CAT.",
      "3-4": "Kindred spirits: The afflicted exorcist must reroll any '1's when rolling for gaining sin.",
      "5-6": "Psychics for dummies: Permanently add to your agenda: Learn what your powers entail."
    }
  },
  "VILE": {
    color: "#9900ff",
    directives: ["> Cause pain for fun.", "> Hold back."],
    abilities: [
      { titulo: "Easy now...!", descripcion: "Complication (1-2). Create a ½ CAT 'hostage' talisman. Once per hunt, The Vile picks an exorcist and immobilizes them, using them as a hostage. Any slashes to the vile's execution talisman are instead redirected to the hostage as stress." },
      { titulo: "Fragility of life", descripcion: "The Vile may, thrice per hunt, reveal themselves to the exorcists and attempt to kill a civilian in full view of them. If that civilian dies by the end of the scene, the Vile gains a slash to its execution talisman." },
      { titulo: "Why so serious", descripcion: "The vile masks their motivations under layers and layers of cruelty and brutality. Trying to investigate, rationalize or perform any analytical roll against the vile is automatically hard and may become impossible depending on other factors." },
      { titulo: "Ever present", descripcion: "The vile has a target on the back of all humans that know information about them. At every pressure tick, choose a human in this hunt for the vile to kill, and make a gruesome display of. During investigation scenes with one of the targets, roll 1D of fate. In 1-2, the vile is present, waiting for the opportunity to kill them." },
      { titulo: "Cruel calculus", descripcion: "Twice per conflict, when an exorcist gets no successes in their action against the vile, the vile may instead of targeting them, ask that exorcist the following question. 'Out of your friends, who do you want me to kill?' The answered exorcist suffers 4 stress." }
    ],
    afflictions: {
      "1-2": "Final Girl: The Vile always knows where the afflicted exorcist is. The afflicted exorcist cannot fall on death's door to an enemy who is not the Vile.",
      "3-4": "Deep Wounds: The next time the afflicted exorcist is attacked by the vile, they take 1 additional stress and are left with a massive open wound. At the end of the hunt, their wound heals into a cosmetic scar.",
      "5-6": "Blooming resentment: permanently add to your agenda: Cause pain for fun."
    }
  },
  "STAR": {
    color: "#ff00ff",
    directives: ["> Shine brighter than anyone else.", "> Let another take the spotlight."],
    abilities: [
      { titulo: "You're in MY world now", descripcion: "The Star has a specific place where they opt to fight, where they are guaranteed to be seen, their stadium. Any time they roll 1 in risk or spend a psyche burst in their stadium, they gain one die of divine ecstasy. The star may use their Divine ecstasy thrice while in their stadium." },
      { titulo: "Center of the universe", descripcion: "Every single human in the bounty hunt knows the Star and has a positive opinion of them. In public, it's nearly impossible to get the Star's attention, as they are flooded by paparazzi and fans wanting autographs." },
      { titulo: "Showbiz", descripcion: "The Star makes sure to be seen by as many people as humanly possible. When the Star is being watched in conflict, Thrice per hunt, they may attempt to catch the audience's gaze in a flashy display of strength, gaining +2 CAT measurements for their next action using their blasphemy." },
      { titulo: "LIGHTS! CAMERA! ACTION!", descripcion: "The Star screams for their producer (that may or may not exist) to turn on the lights, shining brightly on the center stage in a bright and blinding display. Relying on sight to perform any action against the Star becomes hard. An exorcist may ignore this by staring at the Star, which inflicts 1 stress. An exorcist that suffers an injury due to the lights is blinded for the remainder of the scene. Blind exorcists are immune to this." },
      { titulo: "THE SHOW MUST GO ON!", descripcion: "After being reduced to 0 segments on their execution talisman, the Star performs a last stand, overflowing in sin. The Star gains infinite psyche bursts on this last stand, being able to perform any single psyche burst effect at will with no penalty. The Star cannot be killed while on this last stand. After the end of the next round, the Star falls on the brink of death and can be killed." }
    ],
    afflictions: {
      "1-2": "Rockstar: suffer 1 nonlethal stress any time you participate in teamwork or setup and aren't the one being benefitted.",
      "3-4": "Overtime: You may opt to transform any stress you take into sin.",
      "5-6": "Spotlight: Permanently add to your agenda: Shine brighter than anyone else."
    }
  },
  "TRICKSTER": {
    color: "#ffcc00",
    directives: ["> Lie and cheat", "> Play fair and square"],
    abilities: [
      { titulo: "Two steps ahead", descripcion: "Any information regarding the current location of the trickster was meticulously planned ahead for the exorcists to find. The trickster always knows where the group thinks they will be." },
      { titulo: "Calling Card", descripcion: "The trickster leaves a message to the exorcists in the form of a calling card, after they deem the group to have found sufficient information. The calling card contains a guaranteed location the trickster will be, without traps or other tricks up their sleeve. If the exorcists choose to confront the trickster in the calling card's location, the trickster adds an amount of segments to their execution talisman equal to the times they have escaped the exorcists grasp this hunt." },
      { titulo: "You fell for it", descripcion: "At the start of the hunt, the Trickster starts working on a trap to keep the exorcists at bay. Up to two times when the exorcists would meet the trickster face to face, they trigger said trap. For every 3+, the trickster may inflict a slash on an exorcist, or create a talisman of ½ CAT segments rounded up." },
      { titulo: "Gentleman Thief", descripcion: "While the trickster is in the same scene as the exorcists but have not been seen yet, the trickster may assume a clever disguise to completely fool the exorcists, becoming completely unrecognizable as the bounty target." },
      { titulo: "Rationalization", descripcion: "Threat (1-2) The Trickster does nothing. Instead, they pay attention to the exorcist's actions, learning exactly how their blasphemy works on the threat being successful. If the threat is successful, affecting the Trickster with that blasphemy ability becomes hard." }
    ],
    afflictions: {
      "1-2": "Obsession: any time the Trickster runs away, the Afflicted exorcist takes 2 nonlethal stress.",
      "3-4": "Stolen goods: The afflicted exorcist loses a random item from their kit chosen by the admin.",
      "5-6": "Will of rebellion: Permanently add to your agenda: Lie and cheat."
    }
  },
  "VETERAN": {
    color: "#cccc00",
    directives: ["> PROVE THEIR WEAKNESS."],
    abilities: [
      { titulo: "KA.A", descripcion: "The Bounty villain may only become a Veteran if they have survived an encounter against the exorcist group. They gain ALL Veteran archetype abilities, and may choose a faction to align to if they didn't have one yet." },
      { titulo: "DEATH DEFIANCE", descripcion: "Once per hunt, when the Veteran would be reduced to 0 segments in their execution talisman and fall on death's door, they may instead Defy death and recover 2d3 segments to their execution talisman." },
      { titulo: "NEMESIS", descripcion: "The Bounty villain gains a blasphemy that one of the exorcists used in their fight against them. This blasphemy must be customized to the original veteran's set of powers in some way. They may force a blasphemous clash when using a psyche burst against the exorcist they took that blasphemy from, rolling an additional Die in their original 6D pool." }
    ],
    afflictions: null
  }
};