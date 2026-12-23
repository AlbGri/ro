// Correzioni per uaRO ai dati del motore, prese dalla wiki del server
// (wiki.uaro.net: Item Changes, Dimonka Headgear Quests, Scaraba Hole, patch note).
// Si caricano dopo i file dei dati e prima di inizio.js, che costruisce gli elenchi.
// Le correzioni al codice sono nei file del motore, con un commento "uaRO:" e la fonte.

// id degli oggetti aggiunti qui che il resto del motore deve riconoscere
var OLD_MITRA_UARO = 0;
var GIGANTIC_GOAT_UARO = [];
var BOITATA_HAT_UARO = 0;
var OLD_MINSTREL_HAT_UARO = 0;
var GARLING_CARD_UARO = 0;
var THE_RIPPER_UARO = 0;
var WITCHS_BROOM_UARO = 0;
var JACK_O_RUSH_UARO = 0;
var MANTEAU_FIGHTER_UARO = 0;
var MANTEAU_DEFENDER_UARO = 0;
var MANTEAU_MAGICIAN_UARO = 0;
var MANTEAU_OUTLAW_UARO = 0;
var GIANT_HELM_UARO = 0;
var GIANT_BOOTS_UARO = 0;
var SHELL_OF_RESISTANCE_UARO = 1743;
var BOOK_OF_SOYGA_UARO = 0;
// Book of Soyga: la carta che da' EXP +5% contro ogni razza, nell'ordine di RACEID (Formless,
// Undead, Brute, Plant, Insect, Fish, Demon, Demi-Human, Angel, Dragon): Grove, Wraith, Stem Worm,
// Taoist Hermit (nel gioco Cloud Hermit), Anopheles, Armeyer Dinze, Raydric Archer, Orc Archer,
// Baroness of Retribution, Dragon Egg
var CARTE_SOYGA_UARO = [418, 385, 312, 336, 412, 188, 386, 250, 416, 417];
// carte di Niflheim Dungeon, per nome
var CARTE_NIFLHEIM_UARO = {};

// Chiamata da StAllCalc (statistiche.js) dopo la somma dei bonus dell'equipaggiamento; oltre ai
// copricapi, le carte e le armi i cui bonus dipendono dal raffinamento. I bonus delle skill per
// raffinamento sono in bonusSkill (danni.js)
function applyUaroHeadgearBonuses() {
  // Mitra: MATK +10 con INT base almeno 90 (Item Changes, Dimonka)
  if (n_A_Equip[2] == 1876 && SU_INT >= 90) bonusValues[BONUSID.MATK] += 10;
  // Old Mitra: ogni 2 raffinamenti MaxHP +1%, MaxSP +1%, ATK +8, MATK +4 (Item Changes)
  if (OLD_MITRA_UARO && n_A_Equip[2] == OLD_MITRA_UARO) {
    var k = Math.floor(n_A_HEAD_REFINE / 2);
    bonusValues[BONUSID.HP_PERCENT] += k;
    bonusValues[BONUSID.SP_PERCENT] += k;
    bonusValues[BONUSID.ATK] += 8 * k;
    bonusValues[BONUSID.MATK] += 4 * k;
  }
  // Gigantic Majestic Goat (ATK e DEF): ATK + livello job * 2 / 7 (rAthena, bBaseAtk)
  if (GIGANTIC_GOAT_UARO.some((id) => id == n_A_Equip[2]))
    bonusValues[BONUSID.ATK] += Math.floor((n_A_JobLV * 2) / 7);
  // Boitata Hat: resistenza ai Brute +5% a +5 e altri +5% a +7 (screen del gioco)
  if (BOITATA_HAT_UARO && n_A_Equip[2] == BOITATA_HAT_UARO)
    bonusValues[BONUSID.RESIST_BRUTE_PERCENT] += (n_A_HEAD_REFINE >= 5 ? 5 : 0) + (n_A_HEAD_REFINE >= 7 ? 5 : 0);
  // Old Minstrel Song's Hat: danno fisico a distanza +1% ogni 2 raffinamenti (screen del gioco)
  if (OLD_MINSTREL_HAT_UARO && n_A_Equip[2] == OLD_MINSTREL_HAT_UARO)
    bonusValues[BONUSID.RANGED_ATK_PERCENT] += Math.floor(n_A_HEAD_REFINE / 2);
  // Garling Card: CRI +1 ogni 2 raffinamenti delle calzature (screen del gioco)
  if (GARLING_CARD_UARO && n_A_card[13] == GARLING_CARD_UARO)
    bonusValues[BONUSID.CRIT] += Math.floor(n_A_SHOES_REFINE / 2);
  // Armi dell'evento Halloween 2026 (screen del gioco)
  if (THE_RIPPER_UARO && n_A_Equip[0] == THE_RIPPER_UARO) {
    if (n_A_Weapon_refine >= 7) bonusValues[BONUSID.CRIT_DMG_PERCENT] += 5;
    if (n_A_Weapon_refine >= 10) bonusValues[BONUSID.ASPD] += 5;
  }
  if (WITCHS_BROOM_UARO && n_A_Equip[0] == WITCHS_BROOM_UARO) {
    if (n_A_Weapon_refine >= 7) bonusValues[BONUSID.CAST_TIME_PERCENT] -= 5;
    // 170 + razza: danno magico contro la razza (0 = Formless)
    if (n_A_Weapon_refine >= 9) bonusValues[170] += 5;
  }
  if (JACK_O_RUSH_UARO && n_A_Equip[0] == JACK_O_RUSH_UARO) {
    bonusValues[BONUSID.ATK] += 10 * Math.floor(n_A_Weapon_refine / 3);
    if (n_A_Weapon_refine >= 9) {
      bonusValues[BONUSID.DMG_UNDEAD_PERCENT] += 10;
      bonusValues[BONUSID.DMG_DEMON_PERCENT] += 10;
    }
  }
  // Niflheim Dungeon (Item Changes): mantelli a +7, Shell of Resistance a +7 e +9
  if (n_A_SHOULDER_REFINE >= 7) {
    if (n_A_Equip[7] == MANTEAU_FIGHTER_UARO) bonusValues[BONUSID.MELEE_DMG_PERCENT] += 5;
    if (n_A_Equip[7] == MANTEAU_DEFENDER_UARO) {
      bonusValues[BONUSID.RESIST_MELEE_PERCENT] += 10;
      bonusValues[BONUSID.RESIST_RANGED_PERCENT] += 10;
    }
    if (n_A_Equip[7] == MANTEAU_MAGICIAN_UARO) bonusValues[BONUSID.ACD_REDUCTION_PERCENT] += 10;
    if (n_A_Equip[7] == MANTEAU_OUTLAW_UARO) {
      bonusValues[BONUSID.MELEE_DMG_PERCENT] += 5;
      bonusValues[BONUSID.RANGED_ATK_PERCENT] += 5;
    }
  }
  // Giant Helm e Giant Boots a +7 (screen del gioco)
  if (n_A_Equip[2] == GIANT_HELM_UARO && n_A_HEAD_REFINE >= 7) bonusValues[BONUSID.HIT] += 50;
  if (n_A_Equip[8] == GIANT_BOOTS_UARO && n_A_SHOES_REFINE >= 7) {
    bonusValues[BONUSID.HP_PERCENT] += 5;
    bonusValues[BONUSID.SP_PERCENT] += 5;
    bonusValues[BONUSID.RESIST_DEMI_HUMAN_PERCENT] += 5;
  }
  // 159: resistenza a Stone Curse
  if (n_A_Equip[5] == SHELL_OF_RESISTANCE_UARO)
    bonusValues[159] += (n_A_LEFT_REFINE >= 7 ? 40 : 0) + (n_A_LEFT_REFINE >= 9 ? 50 : 0);
  bonusCarteNiflheim();
  // consumabili di Natale 2026 (wiki, Christmas Event 2026)
  if (n_A_Buf7[52]) bonusValues[BONUSID.ATK_PERCENT] += 5;
  if (n_A_Buf7[53]) bonusValues[BONUSID.MATK_PERCENT] += 5;
  if (n_A_Buf7[54]) bonusValues[BONUSID.HIT] += 15;
  if (n_A_Buf7[56]) bonusValues[BONUSID.ASPD] += 5;
  if (n_A_Buf7[57]) bonusValues[BONUSID.CRIT] += 20;
  if (n_A_Buf7[58]) bonusValues[BONUSID.CAST_TIME_PERCENT] -= 10;
  if (n_A_Buf7[59]) bonusValues[BONUSID.DMG_DEMON_PERCENT] += 5;
  if (n_A_Buf7[60]) {
    bonusValues[BONUSID.ATK] += 15;
    bonusValues[BONUSID.MATK] += 15;
  }
}

// Carte di Niflheim Dungeon: bonus che dipendono dal raffinamento o dalla classe (Thrice)
function bonusCarteNiflheim() {
  var carte = CARTE_NIFLHEIM_UARO;
  // 0-3 carte dell'arma destra, 4-7 della sinistra
  for (var i = 0; i <= 7; i++) {
    if ((i <= 3 ? n_A_Weapon_refine : n_A_Weapon2_refine) < 7) continue;
    if (n_A_card[i] == carte.ganCeann) bonusValues[BONUSID.LARGE_DMG_PERCENT] += 5;
    if (n_A_card[i] == carte.brutalMurderer) bonusValues[BONUSID.MEDIUM_DMG_PERCENT] += 5;
  }
  // accessori: solo Novice, High Novice e Super Novice
  if (n_A_JOB == 0 || n_A_JOB == 20)
    for (i = 14; i <= 15; i++) {
      if (n_A_card[i] == carte.ghostCube) {
        bonusValues[BONUSID.ATK_PERCENT] += 5;
        bonusValues[BONUSID.HP] += 500;
      }
      if (n_A_card[i] == carte.ludeGal) {
        bonusValues[BONUSID.MATK_PERCENT] += 5;
        bonusValues[BONUSID.SP] += 250;
      }
    }
  // copricapo alto: quello medio non si raffina
  var alto = n_A_card[8];
  if ([carte.grote, carte.pierrotzoist, carte.blueMoonLoliRuri].includes(alto))
    bonusValues[BONUSID.CAST_TIME_PERCENT] -= n_A_HEAD_REFINE;
  if (n_A_HEAD_REFINE < 7) return;
  if (alto == carte.disguiser) bonusValues[BONUSID.MELEE_DMG_PERCENT] += 5;
  if (alto == carte.grote) {
    bonusValues[BONUSID.MDEF] += 5;
    bonusValues[BONUSID.RESIST_SMALL_MAGIC_PERCENT] += 5;
  }
  if (alto == carte.pierrotzoist) bonusValues[BONUSID.GHOST_MAGIC_DMG_PERCENT] += 10;
  if (alto == carte.blueMoonLoliRuri) bonusValues[BONUSID.ALL_HEAL_PERCENT] += 5;
}

(function () {
  function correggi(id, campi) {
    Object.assign(itemData[id], campi);
  }
  // Gli oggetti aggiunti qui hanno id fissi da 3000: gli elenchi dei dati possono crescere
  // senza cambiarli, e le build salvate restano valide (l'indirizzo arriva fino a 3843)
  var PRIMO_ID = 3000;
  if (itemData.length > PRIMO_ID) throw new Error("uaro.js: gli oggetti di item.js superano l'id " + PRIMO_ID);
  function nuovo(campi) {
    while (itemData.length < PRIMO_ID) {
      var vuoto = { id: itemData.length, equipType: -1, jobMask: 0, attackOrDefense: 0, weaponLevel: 0, slots: 0, weight: 0, requiredLevel: 0, name: "", extraInfo: 0, description: "", bonuses: [] };
      itemData.push(vuoto);
    }
    var o = Object.assign({ id: itemData.length, jobMask: 0, weaponLevel: 0, extraInfo: 0, description: "", bonuses: [] }, campi);
    itemData.push(o);
    ItemMax = itemData.length - 1;
    return o.id;
  }
  function senzaBonus(id, bonus) {
    return itemData[id].bonuses.filter(function (b) { return b.id !== bonus; });
  }

  // Tirapugni: penalita' di taglia 100/100/75% (Item Changes, "Knuckle weapons")
  m_WeaponSize[13] = [1, 1, 0.75];

  // Slot (Item Changes; Scaraba Hole, Queen Scaraba)
  correggi(1891, { slots: 2 }); // Catapult [2]
  correggi(1910, { slots: 1 }); // Dance Shoes [1]
  correggi(1900, { slots: 2 }); // Golden Wrench [2]
  correggi(1434, { slots: 2 }); // Alca Bringer [2]
  correggi(1196, { slots: 2 }); // Two-Handed Chrome Metal Sword [2]
  // El Dicastes: si trovano con e senza slot, che i gatti aggiungono per 60 Certificate (wiki,
  // El Dicastes; Alberto in gioco anche per la Light)
  for (var dicastes = 1895; dicastes <= 1898; dicastes++) correggi(dicastes, { slots: "0/1" });

  // Golden Trinket (in gioco "Sapha Wise Golden Trinket"): peso 1, screen del gioco del 24/10/2026.
  // Il MATK +1% dello screen e' un incantamento Dicastes di livello 1, non dell'oggetto
  correggi(1897, { weight: 1 });

  // Defolty Doll Hat: niente STR (Item Changes)
  correggi(891, { bonuses: senzaBonus(891, BONUSID.STR) });
  // Satanic Bone Helm: livello richiesto 1 (Item Changes)
  correggi(1417, { requiredLevel: 1 });
  // Anubis Helm: MDEF +5, livello 65 (Dimonka Headgear Quests)
  correggi(1258, {
    requiredLevel: 65,
    bonuses: itemData[1258].bonuses.concat([{ id: BONUSID.MDEF, value: 5 }]),
  });
  // Mitra (Dimonka): DEF 3, MDEF +5, livello 90, solo High Priest (123). Il MATK +10 con INT base 90
  // lo applica la modifica al codice
  correggi(1876, {
    attackOrDefense: 3,
    requiredLevel: 90,
    jobMask: 123,
    description: "Base INT at least 90: MATK +10",
    bonuses: itemData[1876].bonuses.concat([{ id: BONUSID.MDEF, value: 5 }]),
  });
  correggi(1264, { attackOrDefense: 4, weight: 50 }); // Purple Cowboy Hat (Dimonka)
  correggi(1263, { attackOrDefense: 0, weight: 5 }); // Blush of Groom (Dimonka)
  correggi(1851, { slots: 1 }); // Mercury Riser [1] (Item Changes)
  correggi(1426, { bonuses: [] }); // 3D Glasses: nessun bonus (rAthena e Thrice)

  // Dagli screen del gioco di Alberto (23/12/2026)
  // Witch's Pumpkin Hat: DEF 1, MDEF +5, non per i Novice (jobMask 1). Con la Gozarian Mask, che il
  // calcolatore non ha, ATK e MATK +5, non +30
  correggi(1560, {
    attackOrDefense: 1,
    jobMask: 1,
    bonuses: itemData[1560].bonuses.concat([{ id: BONUSID.MDEF, value: 5 }]),
  });
  correggi(1568, {
    description: "MATK +5<BR>Adds a chance to obtain [Pumpkin Pie], [Well-baked Cookie], [Candy], and [Candy Cane] items when killing a monster.",
    bonuses: [{ id: BONUSID.ATK, value: 5 }],
  });
  // il nome del gioco; Black Tail Ribbon e' quello della wiki e di Thrice
  correggi(1801, { name: "Pitch Black Ribbon", attackOrDefense: 2, requiredLevel: 10, description: "Black Tail Ribbon in the uaRO wiki." });
  correggi(1822, { jobMask: 72 }); // Curved Sword: Swordman, Merchant e Thief con le loro classi, anche non rinate
  correggi(1899, { slots: 1, bonuses: senzaBonus(1899, BONUSID.INT) }); // Valkyrie Drop [1], niente INT
  // Skull Cap con Evil Bone Wand o Thorn Staff of Darkness: MATK +1% per raffinamento dell'arma,
  // non +10 (anche wiki, Dimonka); il calcolo e' in calcolaMATK
  correggi(1493, { description: "MATK +(weapon refine)%<br><b>[Weapon Refine Rate 10]</b><br>Casting Time -10%" });

  // Sweet Candy: cure +5% (il costo in SP non si calcola)
  correggi(1049, { description: "All skills' SP cost -5% (not simulated).", bonuses: [{ id: BONUSID.ALL_HEAL_PERCENT, value: 5 }] });
  // Blue Night Cap: su uaRO e' un costume senza bonus, quindi fuori dagli elenchi. Il nome resta per
  // l'elenco dei non caricati di "Importa da esterno"
  correggi(1312, { equipType: -1, bonuses: [] });

  // bonus 100: cure ricevute, da Heal e Sanctuary
  // Love Guard (Benevolent Guardian), tolto da Thrice ma ancora usato dal codice per il +3% a
  // +7: cure ricevute +5%, cure proprie +2% (Item Changes, Dimonka)
  correggi(1768, {
    equipType: 50,
    attackOrDefense: 4,
    slots: 1,
    weight: 50,
    requiredLevel: 30,
    name: "Love Guard",
    description: "Occupies upper and middle headgear.<br>Healing received +5%.<br>Your healing skills +2%.<br><b>[Refine Rate 7~10]</b><br>Your healing skills +3%.",
    bonuses: [{ id: 200, value: 1 }, { id: 100, value: 5 }, { id: BONUSID.ALL_HEAL_PERCENT, value: 2 }],
  });
  // Santa Poring Hat, tolto da Thrice: dalla versione di Arlix, uguale alla wiki (Dimonka)
  correggi(870, {
    equipType: 50,
    attackOrDefense: 2,
    weight: 10,
    requiredLevel: 1,
    name: "Santa Poring Hat",
    description: "Physical damage against Shadow element +3%.<br>Damage from Shadow element -3%.<br>Unrefinable.",
    bonuses: [{ id: BONUSID.MDEF, value: 2 }, { id: BONUSID.DMG_SHADOW_PERCENT, value: 3 }, { id: BONUSID.RESIST_SHADOW_PERCENT, value: 3 }, { id: 193, value: 2 }],
  });

  // Copricapi di Dimonka assenti. Glaris Doll Hat: INT +2 e non raffinabile (193) dallo screen del
  // gioco del 23/12/2026
  nuovo({
    equipType: 50, attackOrDefense: 0, slots: 1, weight: 50, requiredLevel: 60, name: "Glaris Doll Hat",
    description: "Recover 50 HP when killing a monster with magic.",
    bonuses: [{ id: BONUSID.INT, value: 2 }, { id: BONUSID.RESIST_DEMI_HUMAN_PERCENT, value: 5 }, { id: 193, value: 1 }],
  });
  nuovo({
    equipType: 52, attackOrDefense: 1, slots: 0, weight: 0, requiredLevel: 1, name: "Umbala Spirit",
    description: "Meat recovery +25%; chance to drop Meat when killing a monster.",
    bonuses: [{ id: BONUSID.HP_PERCENT, value: 1 }],
  });
  nuovo({
    equipType: 52, attackOrDefense: 0, slots: 0, weight: 10, requiredLevel: 0, name: "Antique Smoking Pipe",
    bonuses: [{ id: BONUSID.RESIST_DEMI_HUMAN_PERCENT, value: 2 }],
  });
  // posto vuoto: nella 1.6 c'era Pecopeco Wing Ears, doppione di Peco Ears (805), che ora ha il nome
  // del gioco e la combinazione con il Darkness Helm
  nuovo({ equipType: -1, attackOrDefense: 0, slots: 0, weight: 0, requiredLevel: 0, name: "" });
  // Old Mitra: i bonus per raffinamento li applica la modifica al codice (Item Changes)
  OLD_MITRA_UARO = nuovo({
    equipType: 50, attackOrDefense: 0, slots: 1, weight: 10, requiredLevel: 70, name: "Old Mitra (UARO)",
    description: "For each 2 refine levels: MaxHP +1%, MaxSP +1%, ATK +8, MATK +4, [Magnus Exorcismus] damage +4%.",
    bonuses: [{ id: BONUSID.INT, value: 1 }, { id: BONUSID.MDEF, value: 5 }],
  });

  // Dagli screen del gioco di Alberto (21/10/2026), con rAthena per cio' che non dicono: la
  // formula dell'ATK delle Goat. Dove i due non coincidono vale lo screen: Meteor Plate senza
  // slot (rAthena 1), Blood Sucker 1% di assorbire il 3% (rAthena 3% il 5%)
  GIGANTIC_GOAT_UARO.push(
    nuovo({
      equipType: 50, attackOrDefense: 5, slots: 0, weight: 80, requiredLevel: 1, name: "Gigantic Majestic Goat (ATK)",
      description: "ATK + Job Level * 2 / 7.",
      bonuses: [{ id: BONUSID.DMG_DEMI_HUMAN_PERCENT, value: 12 }],
    }),
    nuovo({
      equipType: 50, attackOrDefense: 5, slots: 0, weight: 80, requiredLevel: 50, name: "Gigantic Majestic Goat (DEF)",
      description: "ATK + Job Level * 2 / 7.",
      bonuses: [{ id: BONUSID.RESIST_DEMI_HUMAN_PERCENT, value: 12 }],
    }),
  );
  // jobMask 1070: Swordman e Merchant con le loro classi, solo rinati; 151 e 152: resistenza a
  // Stun e Freeze
  nuovo({
    equipType: 60, attackOrDefense: 10, slots: 0, weight: 300, requiredLevel: 55, name: "Meteor Plate", jobMask: 1070,
    bonuses: [{ id: 151, value: 30 }, { id: 152, value: 30 }],
  });

  // Incantamento di una statistica (A_HSE) dell'Apprentice Craftsman di Prontera: solo su queste
  // armature, con o senza slot (elenco dell'NPC in gioco, Alberto 26/10/2026). Nel gioco Orleans's
  // Gown, Elite Engineer Armor, Assassin Robe e Green Operation Coat
  [
    "Mantle", "Coat", "Chain Mail", "Full Plate", "Silk Robe", "Saint's Robe", "Holy Robe", "Wooden Mail",
    "Tights", "Silver Robe", "Mage Coat", "Thief Clothes", "Legion Plate Armor", "Lucius's Fierce Armor of Volcano",
    "Saphien's Armor of Ocean", "Aebecee's Raging Typhoon Armor", "Claytos Cracking Earth Armor", "Ninja Suit",
    "Chameleon Armor", "Glorious Suit", "Glorious Popularized Suit", "Glorious Mass-Production Suit", "Mink Coat",
    "Lord's Clothes", "Glittering Jacket", "Formal Suit", "Scapulare", "Angelic Protection", "Novice Breastplate",
    "Meteor Plate", "Orlean's Gown", "Life Link", "Diabolus Robe", "Diabolus Armor", "Assaulter Plate",
    "Elite Engineer's Armor", "Assassin's Robe", "Warlock's Battle Robe", "Medic's Robe", "Elite Archer Suit",
    "Elite Shooter Suit", "Sprint Mail", "Kandura", "Armor of Naga", "Improved Tights", "Green Operation Coat (UARO)",
    "Bone Plate",
  ].forEach(function (nome) {
    var armature = itemData.filter(function (o) { return o.equipType == 60 && o.name === nome; });
    if (!armature.length) throw new Error("uaro.js: armatura " + nome + " assente");
    armature.forEach(function (o) { o.statEnchant = true; });
  });
  nuovo({
    equipType: 52, attackOrDefense: 0, slots: 0, weight: 30, requiredLevel: 40, name: "Blood Sucker",
    description: "1% chance to absorb 3% of the physical damage dealt as HP (not simulated).",
    bonuses: [{ id: BONUSID.HP_RECOVERY_PERCENT, value: -100 }, { id: BONUSID.SP_RECOVERY_PERCENT, value: -100 }],
  });

  // Dagli screen del gioco di Alberto (22/10/2026). Il danno di una skill e' il bonus 5000 + skill
  // (nomi iRO: Triple Attack = Raging Trifecta Blow 187, Chain Combo = Raging Quadruple Blow 188,
  // Combo Finish = Raging Thrust 189, Tiger Fist = Glacier Fist 289, Chain Crush Combo 290)
  correggi(805, { name: "Pecopeco Wing Ears" }); // era "Peco Ears"
  // Necktie: VIT +1 e HIT -5 (tolti nella fase 3 del refactoring perche' il motore non li leggeva)
  correggi(1182, {
    name: "Necktie",
    bonuses: itemData[1182].bonuses.concat([{ id: BONUSID.VIT, value: 1 }, { id: BONUSID.HIT, value: -5 }]),
  });
  // Blush, posto vuoto in Thrice: serve alla combinazione con la Necktie (ASPD +3%, lancio +3%).
  // Dati da rAthena (copricapo medio, peso 10, nessun bonus)
  correggi(247, { equipType: 51, attackOrDefense: 0, slots: 0, weight: 10, requiredLevel: 0, name: "Blush" });
  BOITATA_HAT_UARO = nuovo({
    equipType: 50, attackOrDefense: 5, slots: 1, weight: 30, requiredLevel: 20, name: "Boitata Hat",
    description: "When killing a Brute monster with physical attacks: SP +5.<br>When killing a monster with physical attacks: HP +100.<br><b>[Refine Rate 5~10]</b><br>Damage from Brute race -5%.<br><b>[Refine Rate 7~10]</b><br>Damage from Brute race -5%.",
    bonuses: [{ id: BONUSID.MDEF, value: 5 }],
  });
  // jobMask 150: Clown e Gypsy
  OLD_MINSTREL_HAT_UARO = nuovo({
    equipType: 50, attackOrDefense: 3, slots: 1, weight: 10, requiredLevel: 90, name: "Old Minstrel Song's Hat", jobMask: 150,
    description: "<b>For each 2 refine levels:</b><br>Ranged physical damage +1%.",
    bonuses: [{ id: BONUSID.ALL_STATS, value: 1 }, { id: 5292, value: 20 }],
  });
  nuovo({
    equipType: 52, attackOrDefense: 1, slots: 0, weight: 10, requiredLevel: 10, name: "Handkerchief in Mouth",
    bonuses: [{ id: BONUSID.RESIST_DEMI_HUMAN_PERCENT, value: 2 }, { id: BONUSID.RESIST_WIND_PERCENT, value: 5 }],
  });
  var yinYang = nuovo({
    equipType: 51, attackOrDefense: 0, slots: 0, weight: 10, requiredLevel: 70, name: "Yin Yang Earrings",
    bonuses: [{ id: 5188, value: 10 }, { id: 5187, value: 5 }, { id: 5189, value: 5 }],
  });
  // combinazione con l'Hot-Blooded Headband (357)
  combinazione("Yin Yang Earrings & Hot-Blooded Headband", [357, yinYang], [
    { id: 5187, value: 5 }, { id: 5189, value: 5 }, { id: 5289, value: 3 }, { id: 5290, value: 3 },
  ]);

  // Kraken Card (mantello): FLEE +10, resistenza a tutti gli elementi +25%, Hiding livello 1 (220,
  // 22 come la Smokie Card)
  aggiungiCarta(5, "Kraken", 0, [BONUSID.FLEE, 10, 60, 25, 61, 25, 62, 25, 63, 25, 64, 25, 65, 25, 66, 25, 67, 25, 68, 25, 69, 25, 220, 22]);

  // Garling Card (calzature, evento Halloween 2026, id 300557 nel gioco): CRI +2, danno critico
  // +5%; CRI +1 ogni 2 raffinamenti delle calzature in applyUaroHeadgearBonuses
  GARLING_CARD_UARO = aggiungiCarta(6, "Garling", "<b>For every 2 refine levels of the footgear:</b><br>CRIT +1", [BONUSID.CRIT, 2, BONUSID.CRIT_DMG_PERCENT, 5]);

  // Armi dell'evento Halloween 2026, dagli screen del gioco di Alberto (25/10/2026). In rAthena gli
  // stessi id (610044, 26140, 590112) sono armi diverse per la quarta classe. I bonus per
  // raffinamento sono in applyUaroHeadgearBonuses e in bonusSkill (danni.js); Curse e Quagmire
  // sono solo nella descrizione. 133: Curse al bersaglio (130 + v_Effect); 5083 e 5388: Sonic
  // Blow e Sonic Blow con l'anima, come gli altri oggetti del motore; 5006: Bash; 194:
  // Indestructible. jobMask 108: Assassin; 77: Mage, Acolyte e Soul Linker; 50: Novice e Super Novice
  THE_RIPPER_UARO = nuovo({
    equipType: 11, attackOrDefense: 150, weaponLevel: 4, slots: 1, weight: 110, requiredLevel: 70, name: "The Ripper", jobMask: 108,
    description: "<b>[Refine Rate 5~10]</b><br>[Sonic Blow] skill damage +10%<br><b>[Refine Rate 7~10]</b><br>Critical damage +5%<br><b>[Refine Rate 9~10]</b><br>[Sonic Blow] skill damage +10%<br><b>[Refine Rate 10]</b><br>ASPD +5%",
    bonuses: [{ id: BONUSID.STR, value: 2 }, { id: 5083, value: 5 }, { id: 5388, value: 5 }, { id: 133, value: 2 }],
  });
  // autospell: Quagmire Lv 1, 3%, quando si ricevono danni fisici (6); 0 = non si sceglie come skill
  m_AutoSpellSkill.push([m_AutoSpellSkill.length, 0, SKILLID.QUAGMIRE, 1, 3, 6]);
  WITCHS_BROOM_UARO = nuovo({
    equipType: 9, attackOrDefense: 50, weaponLevel: 3, slots: 1, weight: 40, requiredLevel: 60, name: "Witch's Broom", jobMask: 77,
    description: "<b>[Refine Rate 7~10]</b><br>Casting Time -5%<br><b>[Refine Rate 9~10]</b><br>Deal +5% MATK based damage against [Formless] race monsters.",
    bonuses: [{ id: BONUSID.INT, value: 2 }, { id: BONUSID.MATK_PERCENT, value: 15 }, { id: 170, value: 5 }, { id: 221, value: m_AutoSpellSkill.length - 1 }],
  });
  JACK_O_RUSH_UARO = nuovo({
    equipType: 8, attackOrDefense: 140, weaponLevel: 3, slots: 1, weight: 150, requiredLevel: 50, name: "Jack O' Rush", jobMask: 50,
    description: "<b>For every 3 refine levels:</b><br>ATK +10<br>[Bash] skill damage +5%<br><b>[Refine Rate 7~10]</b><br>[Bash] skill damage +15%<br><b>[Refine Rate 9~10]</b><br>Deal +10% ATK based damage against [Undead] and [Demon] race monsters.",
    bonuses: [{ id: 5006, value: 20 }, { id: 194, value: 1 }],
  });

  // Garling (evento Halloween 2026), da @mi nel gioco. EXP divisa per 5, come quella degli altri
  // mostri del motore (rAthena): @mi la mostra gia' moltiplicata per i rate del server (Alligator
  // 1379 nel motore, 6895 in @mi). Mostro normale, attacco in mischia (Range 1), senza skill note
  aggiungiMostro(["Garling", RACEID.UNDEAD, ELEMENTID.UNDEAD_1, SIZEID.SMALL, 48, 5800, 42, 38, 35, 46, 32, 420, 620, 22, 18, 2300, 1600, 0, 0, 0]);

  // Niflheim Dungeon, negozio di Casper (Item Changes; pesi da Thrice). Mantelli [0/1]: lo slot lo
  // aggiunge Endora. jobMask 4001: tutte le Trans; 155: High Priest, High Wizard, Champion,
  // Scholar, Soul Linker, Ninja. I bonus a +7 e +9 sono in applyUaroHeadgearBonuses. Manteau of
  // Outlaw, Giant Helm e Giant Boots sono piu' sotto
  MANTEAU_FIGHTER_UARO = nuovo({
    equipType: 62, attackOrDefense: 5, slots: "0/1", weight: 40, requiredLevel: 90, name: "Manteau of Fighter", jobMask: 4001,
    description: "<b>[Refine Rate 7~10]</b><br>Melee physical damage +5%",
    bonuses: resistenze(60, 10).concat([{ id: BONUSID.FLEE, value: 20 }]),
  });
  MANTEAU_DEFENDER_UARO = nuovo({
    equipType: 62, attackOrDefense: 6, slots: "0/1", weight: 40, requiredLevel: 90, name: "Manteau of Defender", jobMask: 4001,
    description: "<b>[Refine Rate 7~10]</b><br>Melee and ranged physical damage taken -10%",
    bonuses: resistenze(60, 10).concat([{ id: BONUSID.MDEF, value: 5 }]),
  });
  MANTEAU_MAGICIAN_UARO = nuovo({
    equipType: 62, attackOrDefense: 4, slots: "0/1", weight: 40, requiredLevel: 90, name: "Manteau of Magician", jobMask: 155,
    description: "<b>[Refine Rate 7~10]</b><br>All skills' After-cast Delay -10%",
    bonuses: resistenze(60, 10).concat([{ id: BONUSID.MATK_PERCENT, value: 5 }]),
  });
  // Shell of Resistance: su uaRO e' un altro oggetto, stesso id nel gioco (2132)
  correggi(SHELL_OF_RESISTANCE_UARO, {
    attackOrDefense: 4, slots: 1, weight: 150, requiredLevel: 90, name: "Shell of Resistance", jobMask: 4001,
    description: "<b>[Refine Rate 7~10]</b><br>[Stone Curse] and [Critical Wounds] resistance +40%<br><b>[Refine Rate 9~10]</b><br>[Stone Curse] and [Critical Wounds] resistance +50%",
    bonuses: resistenze(61, 15),
  });
  // Necromancer's Hood (Dimonka). 200: occupa anche il copricapo medio
  nuovo({
    equipType: 50, attackOrDefense: 2, slots: 0, weight: 10, requiredLevel: 10, name: "Necromancer's Hood",
    description: "Occupies upper and middle headgear.<br>When receiving physical damage, 5% chance to cast [Dark Strike] Lvl 5.",
    bonuses: [{ id: 200, value: 1 }],
  });

  // Natale 2026, Snow Merchant (wiki, Christmas Event 2026; peso da Thrice). Le skill lanciate da
  // sole restano nella descrizione. 152 e 154: resistenza a Freeze e Blind
  function festivo(nome, posto, difesa, bonus, descrizione) {
    return nuovo({ equipType: posto, attackOrDefense: difesa, slots: 0, weight: 10, requiredLevel: 0, name: nome, description: descrizione || "", bonuses: bonus });
  }
  var santa = [
    festivo("Festive Santa Hat", 50, 3, [{ id: BONUSID.MDEF, value: 2 }], "Small chance to cast [Blessing] Lvl 10 or [Heal] Lvl 3 on yourself when attacking."),
    festivo("Festive Santa Beard", 52, 0, [{ id: BONUSID.RESIST_BRUTE_PERCENT, value: 5 }]),
    festivo("Festive Stocking Boots", 63, 7, [
      { id: BONUSID.LUK, value: 2 }, { id: BONUSID.MDEF, value: 1 },
      { id: BONUSID.HP_RECOVERY_PERCENT, value: 10 }, { id: BONUSID.SP_RECOVERY_PERCENT, value: 10 },
    ], "Small chance to cast [Quagmire] Lvl 3 when hit."),
    festivo("Festive Musicbox", 64, 0, [], "Enables the use of [Christmas Carol] Lvl 1."),
  ];
  var rudolph = [
    festivo("Festive Rudolph Hairband", 50, 0, [], "Small chance to cast [Increase AGI] Lvl 5 on yourself when attacking."),
    festivo("Festive Rudolph Nose", 52, 0, [{ id: 154, value: 30 }], "Monsters may drop a [Cookie Bag]."),
    festivo("Festive Silver Ring", 64, 0, [{ id: BONUSID.LUK, value: 1 }]),
  ];
  var snowman = [
    festivo("Festive Snowman Hat", 50, 4, [
      { id: BONUSID.STR, value: 1 }, { id: BONUSID.INT, value: 1 }, { id: BONUSID.MDEF, value: 3 },
      { id: BONUSID.RESIST_WATER_PERCENT, value: 7 },
    ]),
    festivo("Festive Candy Cane", 52, 0, [{ id: BONUSID.SP, value: 5 }]),
    festivo("Festive Gold Ring", 64, 0, [{ id: BONUSID.LUK, value: 1 }]),
  ];
  var frost = [
    festivo("Festive Winter Hat", 50, 3, [{ id: 152, value: 10 }]),
    festivo("Festive Ice Ear Wings", 51, 0, [{ id: BONUSID.LUK, value: 1 }], "Small chance to cast [Cold Bolt] Lvl 5 when hit."),
    festivo("Snowflake Mantle", 62, 3, [{ id: BONUSID.MDEF, value: 3 }, { id: BONUSID.RESIST_WATER_PERCENT, value: 5 }]),
  ];
  combinazione("Festive Santa Hat & Festive Santa Beard", santa.slice(0, 2), [
    { id: BONUSID.HP_PERCENT, value: 3 }, { id: BONUSID.SP_PERCENT, value: 3 },
  ]);
  combinazione("Festive Santa Set", santa, [
    { id: BONUSID.HP_PERCENT, value: 4 }, { id: BONUSID.SP_PERCENT, value: 4 }, { id: BONUSID.ALL_STATS, value: 1 },
  ], "[Blessing] Lvl 3 and [Increase AGI] Lvl 3.");
  combinazione("Festive Rudolph Set", rudolph, [
    { id: BONUSID.ASPD, value: 3 }, { id: BONUSID.CRIT, value: 5 },
  ], "Carrots heal twice as much.");
  combinazione("Festive Snowman Set", snowman, [
    { id: BONUSID.MATK_PERCENT, value: 3 }, { id: BONUSID.RESIST_WATER_PERCENT, value: 10 }, { id: 152, value: 50 },
  ]);
  combinazione("Festive Frost Set", frost, [
    { id: BONUSID.HP_PERCENT, value: 5 }, { id: BONUSID.DEF, value: 3 },
    { id: BONUSID.RESIST_WATER_PERCENT, value: 10 }, { id: 152, value: 40 },
  ]);

  // Dagli screen del gioco di Alberto (23/12/2026). In fondo, per non spostare gli id di sopra.
  // Niflheim Dungeon, negozio di Casper: Manteau of Outlaw (DEF 4, la wiki dice 5) [0/1] come gli
  // altri mantelli; Giant Helm e Giant Boots, 151: resistenza a Stun. jobMask 156: Lord Knight e
  // Whitesmith; 157: Ninja e Gunslinger
  MANTEAU_OUTLAW_UARO = nuovo({
    equipType: 62, attackOrDefense: 4, slots: "0/1", weight: 40, requiredLevel: 90, name: "Manteau of Outlaw", jobMask: 157,
    description: "<b>[Refine Rate 7~10]</b><br>Melee and ranged physical damage +5%",
    bonuses: resistenze(60, 10).concat([{ id: BONUSID.MELEE_DMG_PERCENT, value: 5 }, { id: BONUSID.RANGED_ATK_PERCENT, value: 5 }]),
  });
  GIANT_HELM_UARO = nuovo({
    equipType: 50, attackOrDefense: 6, slots: 1, weight: 50, requiredLevel: 90, name: "Giant Helm", jobMask: 156,
    description: "<b>[Refine Rate 7~10]</b><br>HIT +50",
    bonuses: [{ id: BONUSID.HP, value: 500 }, { id: 151, value: 30 }],
  });
  GIANT_BOOTS_UARO = nuovo({
    equipType: 63, attackOrDefense: 5, slots: 1, weight: 50, requiredLevel: 90, name: "Giant Boots", jobMask: 156,
    description: "<b>[Refine Rate 7~10]</b><br>MaxHP +5%, MaxSP +5%<br>Damage from Demi-Human race -5%",
    bonuses: [{ id: BONUSID.HP_PERCENT, value: 5 }, { id: BONUSID.SP_PERCENT, value: 5 }, { id: BONUSID.RESIST_DEMI_HUMAN_PERCENT, value: 5 }],
  });
  // Giant Axe 1167, Gigantic Lance 1887; nel gioco Cart Termination e Spiral Pierce
  var cartTermination = { id: 5000 + SKILLID.HIGH_SPEED_CART_RAM, value: 15 };
  var spiralPierce = { id: 5000 + SKILLID.CLASHING_SPIRAL, value: 15 };
  combinazione("Giant Helm & Giant Axe", [GIANT_HELM_UARO, 1167], [cartTermination]);
  combinazione("Giant Helm & Gigantic Lance", [GIANT_HELM_UARO, 1887], [spiralPierce]);
  combinazione("Giant Helm & Giant Boots", [GIANT_HELM_UARO, GIANT_BOOTS_UARO], [cartTermination, spiralPierce]);
  // Book of Soyga: nessuno slot dallo screen, il resto dalla wiki (Dimonka); l'EXP e' in scelte.js
  BOOK_OF_SOYGA_UARO = nuovo({
    equipType: 50, attackOrDefense: 0, slots: 0, weight: 100, requiredLevel: 20, name: "Book of Soyga",
    description: "<b>EXP +5% from monsters of the race of the equipped card:</b><br>" + CARTE_SOYGA_UARO.map(function (carta, razza) {
      return m_Card[carta][2] + " Card: " + v_Race[razza];
    }).join("<br>"),
  });

  // Carte di Niflheim Dungeon, dal calcolatore di Thrice (23/12/2026). I numeri da 584 a 591 sono
  // gli stessi di Thrice: un suo link non puo' caricare una carta per un'altra. Gan Ceann, da lui
  // 583 (qui Garling), sta in fondo. 170 e 176: danno magico su Formless e Demon
  var raffinata = "<b>[Refine Rate 7~10]</b><br>";
  var lancio = "<b>For each refine level of the upper headgear:</b><br>Casting Time -1%<br>" + raffinata;
  CARTE_NIFLHEIM_UARO.brutalMurderer = aggiungiCarta(1, "Brutal Murderer", raffinata + "Deal +5% ATK based damage against [Medium] size monsters.", [BONUSID.ATK, 15, BONUSID.MEDIUM_DMG_PERCENT, 15]);
  CARTE_NIFLHEIM_UARO.ghostCube = aggiungiCarta(7, "Ghost Cube", "<b>If equipped by a [Novice] class job:</b><br>ATK +5%<br>MaxHP +500<br><b>[Lude Gal Card equipped]</b><br>Physical attacks have a 1% chance to nullify the weapon size penalty for 7 seconds (not simulated).", []);
  CARTE_NIFLHEIM_UARO.ludeGal = aggiungiCarta(7, "Lude Gal", "<b>If equipped by a [Novice] class job:</b><br>MATK +5%<br>MaxSP +250", []);
  CARTE_NIFLHEIM_UARO.disguiser = aggiungiCarta(2, "Disguiser", raffinata + "Melee physical damage +5%", [BONUSID.HIT, 10]);
  CARTE_NIFLHEIM_UARO.grote = aggiungiCarta(2, "Grote", lancio + "MDEF +5<br>MATK based damage taken from [Small] size monsters -5%", [BONUSID.CAST_TIME_PERCENT, 5]);
  CARTE_NIFLHEIM_UARO.pierrotzoist = aggiungiCarta(2, "Pierrotzoist", lancio + "[Ghost] element magic damage +10%", [BONUSID.CAST_TIME_PERCENT, 5]);
  CARTE_NIFLHEIM_UARO.blueMoonLoliRuri = aggiungiCarta(2, "Blue Moon Loli Ruri", lancio + "Your healing skills +5%", [BONUSID.CAST_TIME_PERCENT, 5]);
  CARTE_NIFLHEIM_UARO.deathWitch = aggiungiCarta(6, "Death Witch", "All skills' SP cost +50% (not simulated).", [BONUSID.MATK_PERCENT, 10, 170, 50, 176, 50]);
  CARTE_NIFLHEIM_UARO.ganCeann = aggiungiCarta(1, "Gan Ceann", raffinata + "Deal +5% ATK based damage against [Large] size monsters.", [BONUSID.ATK, 15, BONUSID.LARGE_DMG_PERCENT, 15]);

  // Resistenza agli elementi da un id di bonus (60 Neutral, 61 Water...) fino a 69, Undead
  function resistenze(da, valore) {
    for (var out = [], id = da; id <= 69; id++) out.push({ id: id, value: valore });
    return out;
  }

  // Un bonus che vale con tutti gli oggetti dati insieme, come quelli di w_SE in item.js
  function combinazione(nome, oggetti, bonus, descrizione) {
    var id = nuovo({ equipType: 100, attackOrDefense: 0, slots: 0, weight: 0, requiredLevel: 0, name: nome, description: descrizione || "", bonuses: bonus });
    w_SE.push([id].concat(oggetti, ["NULL"]));
    SE_MAXnum = w_SE.length - 1;
    oggetti.forEach(function (oggetto) {
      itemData[oggetto].bonuses.push({ id: BONUSID.GEAR_SET_ID, value: SE_MAXnum });
    });
  }

  // Un mostro nuovo in fondo a m_Monster, nei campi di monster.js dal nome (1) a quello che dice
  // se attacca a distanza (20); HIT e FLEE (21, 22) come li calcola monster.js, nessuna skill.
  // Rifa' l'ordine alfabetico dell'elenco (v_MonsterSort)
  function aggiungiMostro(campi) {
    var id = m_Monster.length;
    var riga = [id].concat(campi);
    riga[21] = 20 + riga[5] + riga[8];
    riga[22] = 75 + riga[5] + riga[10];
    riga[23] = 0;
    m_Monster.push(riga);
    EnemyNum = id;
    v_MonsterSort = m_Monster
      .map(function (mostro) { return mostro[0]; })
      .sort(function (x, y) { return m_Monster[x][1] < m_Monster[y][1] ? -1 : m_Monster[x][1] > m_Monster[y][1] ? 1 : 0; });
    return id;
  }

  // Una carta nuova in fondo a m_Card e nell'elenco del suo posto (m_CardSort[posto]) in ordine
  // alfabetico, dopo la prima voce (nessuna carta). Le carte delle armi (1) stanno anche nell'elenco
  // 0, quello del primo slot, che ha in piu' le Element Stone. Restituisce il suo id
  function aggiungiCarta(posto, nome, descrizione, bonus) {
    var id = m_Card.length;
    m_Card.push([id, posto, nome, descrizione].concat(bonus, [0]));
    (posto == 1 ? [0, 1] : [posto]).forEach(function (k) {
      var elenco = m_CardSort[k];
      var dove = elenco.findIndex(function (altro, i) {
        return i > 0 && (altro == "NULL" || m_Card[altro][2].localeCompare(nome) > 0);
      });
      elenco.splice(dove, 0, id);
    });
    return id;
  }
})();
