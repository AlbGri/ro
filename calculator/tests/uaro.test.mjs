// Le correzioni per uaRO e le parti nostre del motore che le build registrate non coprono:
// ogni prova parte da un motore nuovo e sceglie i campi come una persona.
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { creaMotore } from "./motore.mjs";

// imposta un campo ed esegue il suo gestore (scegli del motore), poi ricalcola
function scegli(m, nome, valore) {
  const v = m.c[nome];
  assert.ok(v, "campo " + nome);
  m.scegli(v, v.type === "checkbox" ? valore : String(valore));
  if (v.tipo === "select") assert.equal(v.value, String(valore), `${nome}: opzione ${valore} assente`);
  m.calc();
}
const testo = (m, id) => m.testo(id);
const numero = (m, id) => Number(testo(m, id).match(/-?\d+(\.\d+)?/)[0]);
// le costanti del motore sono const: non sono proprieta' del contesto
const costante = (m, nome) => vm.runInContext(nome, m);
const id = (m, nome) => costante(m, "itemData").findIndex((o) => o.name === nome);

test("tirapugni: penalita' di taglia 100/100/75%", () => {
  const m = creaMotore();
  assert.deepEqual([...m.m_WeaponSize[13]], [1, 1, 0.75]);
});

test("Luna Bow: DEF +2, +3 da +6, +5 da +9", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 10); // Hunter
  scegli(m, "A_weapon1", 521);
  const def = (r) => (scegli(m, "A_Weapon_refine", r), m.n_A_DEF);
  const base = def(0) - 2;
  assert.deepEqual([def(5) - base, def(6) - base, def(8) - base, def(9) - base], [2, 3, 3, 5]);
});

test("Adrenaline Rush anche con una spada a una mano", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 12); // Blacksmith
  const spada = costante(m, "itemData").findIndex((o) => o.equipType == 2 && o.name === "Sword");
  scegli(m, "A_weapon1", spada);
  const i = [...Array(22).keys()].find((k) => /^A(n)?drenaline Rush/.test(testo(m, "P_Skill" + k)));
  assert.ok(i !== undefined, "Adrenaline Rush fra le skill passive");
  const senza = numero(m, "A_ASPD");
  scegli(m, "A_skill" + i, 1);
  assert.ok(numero(m, "A_ASPD") > senza, `ASPD ${senza} -> ${testo(m, "A_ASPD")}`);
});

test("Mitra: MATK +10 con INT base 90", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23); // High Priest
  scegli(m, "A_BaseLV", 99);
  scegli(m, "A_INT", 89);
  scegli(m, "A_head1", 1876);
  // la Mitra da' anche INT +1: si guarda il bonus di MATK piatto (BONUSID.MATK, 88)
  const a89 = m.bonusValues[88];
  scegli(m, "A_INT", 90);
  assert.equal(m.bonusValues[88] - a89, 10);
  scegli(m, "A_head1", m.c.A_head1.options[0].value);
  assert.equal(m.bonusValues[88], a89);
});

test("Old Mitra: ogni 2 raffinamenti MaxHP +1%", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23);
  scegli(m, "A_BaseLV", 99);
  const om = id(m, "Old Mitra (UARO)");
  assert.ok(om > 0);
  scegli(m, "A_head1", om);
  scegli(m, "A_HEAD_REFINE", 0);
  const hp0 = numero(m, "A_MaxHP");
  scegli(m, "A_HEAD_REFINE", 10);
  assert.equal(numero(m, "A_MaxHP"), Math.floor(hp0 * 1.05));
});

test("oggetti aggiunti per uaRO negli elenchi", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23);
  const elenco = (campo) => [...m.c[campo].options].map((o) => o.text);
  for (const n of ["Love Guard", "Glaris Doll Hat", "Santa Poring Hat", "Old Mitra (UARO)"]) {
    assert.ok(elenco("A_head1").some((t) => t.startsWith(n)), n);
  }
  assert.ok(elenco("A_head2").some((t) => t.startsWith("Pecopeco Wing Ears")));
  assert.ok(elenco("A_head3").some((t) => t.startsWith("Umbala Spirit")));
  assert.ok(elenco("A_head3").some((t) => t.startsWith("Antique Smoking Pipe")));
});

test("Bastion: sette incantamenti, uno uguale su copricapo e calzature conta una volta", () => {
  const m = creaMotore();
  const B = costante(m, "BASTIONENCHANTID");
  const testi = [...m.c.A_BASTION_HEAD.options].map((o) => o.text);
  for (const n of ["All Stats", "Movement Speed", "Race Resist", "MATK", "ATK", "SP Consumption", "Healing"]) {
    assert.ok(testi.some((t) => t.startsWith(n)), n);
  }
  const atk = () => m.bonusValues[costante(m, "BONUSID").ATK_PERCENT];
  const senza = atk();
  scegli(m, "A_BASTION_HEAD", B.PHYSICAL_ATTACK);
  assert.equal(atk() - senza, 5);
  scegli(m, "A_BASTION_SHOES", B.PHYSICAL_ATTACK);
  assert.equal(atk() - senza, 5);
  scegli(m, "A_BASTION_SHOES", B.MAGICAL_ATTACK);
  assert.equal(atk() - senza, 5);
});

test("Bastion Movement Speed: +20% che si somma, non si moltiplica", () => {
  const m = creaMotore();
  assert.equal(numero(m, "A_MovSPEED"), 100);
  scegli(m, "A_BASTION_SHOES", costante(m, "BASTIONENCHANTID").MOVEMENT_SPEED);
  assert.equal(numero(m, "A_MovSPEED"), 120);
  scegli(m, "A_BASTION_HEAD", costante(m, "BASTIONENCHANTID").MOVEMENT_SPEED);
  assert.equal(numero(m, "A_MovSPEED"), 120);
});

test("formato della build: i Bastion nuovi tornano uguali, le build di Thrice no", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23);
  scegli(m, "A_BASTION_HEAD", costante(m, "BASTIONENCHANTID").SP_CONSUMPTION);
  scegli(m, "A_BASTION_SHOES", costante(m, "BASTIONENCHANTID").MOVEMENT_SPEED);
  const build = String(m.scriviBuild());
  const carica = (b) => {
    const n = creaMotore();
    return [n.leggiBuild(b), n];
  };
  const [ok, n] = carica(build);
  assert.equal(ok, true);
  const c = n.c;
  assert.deepEqual([c.A_JOB.value, c.A_BASTION_HEAD.value, c.A_BASTION_SHOES.value].map(Number),
    [23, costante(m, "BASTIONENCHANTID").SP_CONSUMPTION, costante(m, "BASTIONENCHANTID").MOVEMENT_SPEED]);
  // la stessa build con la versione 18 del calcolatore di Thrice nel primo carattere
  const [okThrice, t] = carica("q" + build.slice(1));
  assert.equal(okThrice, false);
  assert.equal(Number(t.c.A_JOB.value), 0);
});

test("Back Stab: ricarica fissa di 0,333 secondi", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 14); // Rogue
  scegli(m, "A_ActiveSkill", 169);
  // la ricarica e' fissa; il ritardo mostrato e' il piu' lungo fra lei e quello dell'ASPD
  assert.equal(m.n_Delay[3], 0.333);
  assert.equal(m.n_Delay[2], 0);
});

test("El Dicastes: livelli 2 e 3 da +1/+2 (+3 sui Feral), sommabili sulla stessa statistica", () => {
  const m = creaMotore();
  const c = m.c;
  const testi = (nome) => [...c[nome].options].slice(1).map((o) => o.text);
  assert.deepEqual(testi("A_DICASTES_ACCESSORY1_STATS"), ["AGI +1", "AGI +2", "DEX +1", "DEX +2", "INT +1", "INT +2"]);
  assert.deepEqual(testi("A_DICASTES_ACCESSORY1_STATS2"), testi("A_DICASTES_ACCESSORY1_STATS"));
  assert.equal(testi("A_DICASTES_SHOES_STATS2").length, 9);
  scegli(m, "A_JOB", 7); // Knight
  scegli(m, "A_acces1", costante(m, "EQUIPID").LIGHT_OF_EL_DICASTES);
  const dex = () => numero(m, "A_DEXp");
  const senza = dex();
  scegli(m, "A_DICASTES_ACCESSORY1_STATS", 7); // DEX +2
  scegli(m, "A_DICASTES_ACCESSORY1_STATS2", 7); // DEX +2
  assert.deepEqual([c.A_DICASTES_ACCESSORY1_STATS.value, c.A_DICASTES_ACCESSORY1_STATS2.value].map(Number), [7, 7]);
  assert.equal(dex() - senza, 4);
});

test("oggetti dagli screen del gioco: Gigantic Majestic Goat, Meteor Plate, Blood Sucker", () => {
  const m = creaMotore();
  const c = m.c;
  const valori = (campo) => c[campo].elenco().map((o) => Number(o.value));
  scegli(m, "A_JOB", 7); // Knight
  assert.ok(!valori("A_body").includes(id(m, "Meteor Plate")), "Meteor Plate solo ai rinati");
  scegli(m, "A_JOB", 21); // Lord Knight
  assert.ok(valori("A_body").includes(id(m, "Meteor Plate")));
  scegli(m, "A_BaseLV", 99);
  scegli(m, "A_JobLV", 50);
  const atk = () => m.bonusValues[17]; // BONUSID.ATK
  const senza = atk();
  scegli(m, "A_head1", id(m, "Gigantic Majestic Goat (ATK)"));
  assert.equal(atk() - senza, 14); // 50 * 2 / 7
  assert.equal(m.bonusValues[37], 12); // danno contro Demihuman
  scegli(m, "A_head1", id(m, "Gigantic Majestic Goat (DEF)"));
  assert.equal(atk() - senza, 14);
  assert.equal(m.bonusValues[57], 12); // resistenza a Demihuman
  scegli(m, "A_head3", id(m, "Blood Sucker"));
  assert.deepEqual([numero(m, "A_HPR"), numero(m, "A_SPR")], [0, 0]);
});

test("menu Classe: 6 sezioni, ogni classe una volta, scelta per valore", () => {
  const m = creaMotore();
  const v = m.c.A_JOB;
  assert.equal(v.figli.filter((f) => f.figli).length, 6);
  const valori = v.elenco().map((o) => Number(o.value));
  assert.deepEqual([...valori].sort((a, b) => a - b), [...Array(46).keys()]);
  scegli(m, "A_JOB", 20); // Super Novice, fra le espanse: posizione diversa dal valore
  assert.equal(m.n_A_JOB, 20);
  assert.equal(v.elenco()[v.selectedIndex].text, "Super Novice");
});

test("Grimtooth a distanza dal livello 4; Kiel D-01 +5% solo in mischia; Baphomet MaxSP +7%", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 8); // Assassin
  scegli(m, "A_weapon1", id(m, "Jur"));
  scegli(m, "A_ActiveSkill", 84); // Grimtooth
  scegli(m, "B_Enemy", 1);
  m.Buf6SW(1);
  const danni = (pet) => {
    scegli(m, "A8_Skill0", pet);
    m.A6(1); // il pannello legge i suoi campi
    m.StAllCalc();
    return [3, 4].map((lv) => (scegli(m, "A_ActiveSkillLV", lv), [m.n_rangedAtk, m.Last_DMG_A[2]]));
  };
  const senza = danni(0);
  const kiel = danni(100);
  assert.deepEqual(senza.map((d) => d[0]), [0, 1]);
  assert.equal(kiel[0][1], Math.floor((senza[0][1] * 105) / 100));
  assert.equal(kiel[1][1], senza[1][1]);
  scegli(m, "A_Kakutyou", 14); // +% ATK based Damage Modifiers
  assert.match(testo(m, "A_KakutyouData"), /\+5%\s*melee dmg/);
  scegli(m, "A_BaseLV", 99);
  m.Buf6SW(1);
  const sp = () => (m.A6(1), m.StAllCalc(), m.n_A_MaxSP);
  scegli(m, "A8_Skill0", 0);
  const spSenza = sp();
  scegli(m, "A8_Skill0", 102); // Baphomet: MaxSP +7%, danno a distanza +5%
  assert.equal(sp(), Math.floor((spSenza * 107) / 100));
  assert.equal(m.bonusValues[25], 5);
});

test("manuali di uaRO: Battle Manual +50% base e job, Field Manual solo base; niente Job Manual", () => {
  const m = creaMotore();
  scegli(m, "B_Enemy", 1);
  m.Buf6SW(1);
  assert.deepEqual([...m.c.A8_Skill1.elenco()].map((o) => Number(o.value)), [0, 2, 3, 4]);
  assert.equal(m.c.A8_Skill2, undefined);
  const exp = (manuale) => {
    scegli(m, "A8_Skill1", manuale);
    m.A6(1);
    m.StAllCalc();
    m.calc();
    return [numero(m, "B_16"), numero(m, "B_17")];
  };
  const [base, job] = exp(0);
  assert.deepEqual(exp(2), [Math.floor(base * 1.5), Math.floor(job * 1.5)]);
  assert.deepEqual(exp(3), [Math.floor(base * 1.5), job]);
  assert.deepEqual(exp(4), [base * 2, job]);
});

test("limite degli slot attivo di partenza: copricapo doppio e arma a due mani", () => {
  const m = creaMotore();
  assert.equal(m.c.restrict_equipslot.checked, true);
  scegli(m, "A_JOB", 7); // Knight
  scegli(m, "A_head1", id(m, "Crown of Deceit (UARO)")); // copricapo alto e centro
  assert.equal(m.c.A_head2.disabled, true);
  assert.equal(m.c.A_head2.value, "243"); // (no middle headgear)
  scegli(m, "A_weapon1", id(m, "Two-handed Sword"));
  assert.equal(m.c.A_left.disabled, true);
  assert.equal(m.c.A_left.value, "305"); // (no shield)
});

test("riaprendo una build gli slot delle carte dell'equipaggiamento restano attivi", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_head1", id(m, "Dark Bacilium"));
  const carta = m.c.A_head1_card.elenco().find((o) => o.value != 0 && !o.disabled).value;
  scegli(m, "A_head1_card", carta);
  const m2 = creaMotore();
  m2.leggiBuild(m.scriviBuild());
  assert.equal(m2.c.A_head1_card.value, String(carta));
  assert.equal(m2.c.A_head1_card.disabled, false);
  assert.equal(m2.c.A_head2_card.disabled, true); // (no middle headgear)
});

// una carta nell'accessorio, che ne ha lo slot
function conCarta(m, nome) {
  if (m.c.A_acces1.value !== String(id(m, "Clip"))) scegli(m, "A_acces1", id(m, "Clip"));
  scegli(m, "A_acces1_card", costante(m, "m_Card").findIndex((k) => k[2] === nome));
}
const skillDate = (m) => [...m.c.A_ActiveSkill.elenco().filter((o) => o.value >= 2000).map((o) => o.text)];

test("riaprendo una build la skill data da una carta o da un oggetto resta scelta", () => {
  const carta = creaMotore();
  scegli(carta, "A_JOB", 29); // Champion
  conCarta(carta, "Marine Sphere");
  scegli(carta, "A_ActiveSkill", 3021); // Magnum Break
  const oggetto = creaMotore();
  scegli(oggetto, "A_head1", id(oggetto, "Torch Cap"));
  scegli(oggetto, "A_ActiveSkill", oggetto.c.A_ActiveSkill.elenco().find((o) => o.value >= 2000).value);
  for (const [m, attesa] of [[carta, "Magnum Break (acquired skill)"], [oggetto, "Fire Ball (acquired skill)"]]) {
    const n = creaMotore();
    n.leggiBuild(m.scriviBuild());
    const s = n.c.A_ActiveSkill;
    assert.equal(s.elenco()[s.selectedIndex].text, attesa);
    assert.equal(n.c.A_ActiveSkillLV.value, m.c.A_ActiveSkillLV.value);
  }
});

test("cambiando carta, la stessa skill prende il livello della carta nuova", () => {
  const m = creaMotore();
  conCarta(m, "Poison Spore"); // Envenom Lv 3
  assert.deepEqual(skillDate(m), ["Envenom (acquired skill)"]);
  conCarta(m, "Poison Toad"); // Envenom Lv 1
  assert.deepEqual(skillDate(m), ["Envenom (auto-casted skill)"]);
});

test("con tutte le skill in elenco, quelle delle carte tolte non restano", () => {
  const m = creaMotore();
  scegli(m, "all_dmgSkills", true);
  const voci = m.c.A_ActiveSkill.length;
  conCarta(m, "Poison Spore");
  conCarta(m, "Marine Sphere");
  assert.deepEqual(skillDate(m), ["Magnum Break (acquired skill)"]);
  scegli(m, "A_acces1_card", 0);
  assert.equal(m.c.A_ActiveSkill.length, voci);
});

test("incantamento di una statistica solo sulle armature dell'Apprentice Craftsman", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_body", id(m, "Full Plate"));
  const str = () => numero(m, "A_STRp");
  const senza = str();
  scegli(m, "A_HSE", 3); // STR +3
  assert.equal(str(), senza + 3);
  scegli(m, "A_body", id(m, "Padded Armor")); // non nell'elenco
  assert.equal(m.c.A_HSE.disabled, true);
  assert.equal(m.c.A_HSE.value, "0");
  assert.equal(str(), senza);
  assert.equal(m.c.A_HSE_HEAD1, undefined); // copricapo basso: su uaRO non c'e'
});

test("Garling Card: CRI +2, danno critico +5%, CRI +1 ogni 2 raffinamenti delle calzature", () => {
  const m = creaMotore();
  const garling = costante(m, "GARLING_CARD_UARO");
  assert.equal(costante(m, "m_Card")[garling][2], "Garling");
  assert.ok(costante(m, "m_CardSort")[6].includes(garling)); // fra le carte delle calzature
  scegli(m, "A_shoes", m.c.A_shoes.elenco()[1].value); // la prima calzatura che il Novice puo' usare
  const conCarta = (carta, raffinamento) => {
    scegli(m, "A_shoes_card", carta);
    scegli(m, "A_SHOES_REFINE", raffinamento);
    return [m.n_A_CRI, costante(m, "bonusValues")[costante(m, "BONUSID").CRIT_DMG_PERCENT]];
  };
  const [cri, danno] = conCarta(0, 0);
  assert.deepEqual(conCarta(garling, 0), [cri + 2, danno + 5]);
  assert.deepEqual(conCarta(garling, 5), [cri + 4, danno + 5]);
  assert.deepEqual(conCarta(garling, 9), [cri + 6, danno + 5]);
});

test("Garling: mostro dell'evento Halloween 2026 con i dati di @mi", () => {
  const m = creaMotore();
  const mostri = costante(m, "m_Monster");
  const garling = mostri.findIndex((x) => x[1] === "Garling");
  assert.equal(garling, mostri.length - 1);
  assert.equal(costante(m, "EnemyNum"), garling);
  assert.ok(costante(m, "v_MonsterSort").includes(garling));
  scegli(m, "B_Enemy", garling);
  assert.deepEqual(["B_6", "B_12", "B_13", "B_14", "B_16", "B_17"].map((id) => testo(m, id)), ["5800", "420", "620", "22", "2300", "1600"]);
});

test("armi di Halloween 2026: The Ripper, Witch's Broom, Jack O' Rush", () => {
  const m = creaMotore();
  const bonus = (nome) => costante(m, "bonusValues")[costante(m, "BONUSID")[nome]];
  const skill = (s) => (scegli(m, "A_ActiveSkill", s), costante(m, "bonusSkill")(s));
  const arma = (job, nome) => {
    scegli(m, "A_JOB", job);
    const i = id(m, nome);
    assert.ok(m.c.A_weapon1.elenco().some((o) => o.value == i), `${nome} fra le armi`);
    scegli(m, "A_weapon1", i);
    assert.equal(costante(m, "itemData")[i].slots, 1);
  };
  const raff = (r) => scegli(m, "A_Weapon_refine", r);

  arma(8, "The Ripper"); // Assassin
  raff(0);
  const [critico, aspd] = [bonus("CRIT_DMG_PERCENT"), bonus("ASPD")];
  assert.equal(skill(83), 0); // Sonic Blow: il +5% base e' nei bonus dell'oggetto (5083)
  raff(5);
  assert.equal(skill(83), 10);
  raff(7);
  assert.equal(bonus("CRIT_DMG_PERCENT"), critico + 5);
  raff(10);
  assert.deepEqual([skill(83), bonus("CRIT_DMG_PERCENT"), bonus("ASPD")], [20, critico + 5, aspd + 5]);

  arma(5, "Witch's Broom"); // Magician
  raff(0);
  const [lancio, formless] = [bonus("CAST_TIME_PERCENT"), costante(m, "bonusValues")[170]];
  assert.equal(formless, 5);
  raff(9);
  assert.deepEqual([bonus("CAST_TIME_PERCENT"), costante(m, "bonusValues")[170]], [lancio - 5, 10]);
  assert.match(m.descrizioneOggetto(id(m, "Witch's Broom")), /3% chance to cast \[Quagmire\] Lvl 1/);

  arma(20, "Jack O' Rush"); // Super Novice
  raff(0);
  const [atk, undead] = [bonus("ATK"), bonus("DMG_UNDEAD_PERCENT")];
  assert.equal(skill(6), 0); // Bash: il +20% base e' nei bonus dell'oggetto (5006)
  raff(6);
  assert.deepEqual([skill(6), bonus("ATK")], [10, atk + 20]);
  raff(9);
  assert.deepEqual([skill(6), bonus("ATK"), bonus("DMG_UNDEAD_PERCENT"), bonus("DMG_DEMON_PERCENT")], [30, atk + 30, undead + 10, 10]);
  arma(0, "Jack O' Rush"); // Novice
});

test("Breakthrough del Super Novice: HP +2000, SP +200, MATK +50, cure ricevute +20%, ATK +50", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 20); // Super Novice
  scegli(m, "A_BaseLV", 90);
  const i = [...Array(22).keys()].find((k) => testo(m, "P_Skill" + k) === "Breakthrough");
  assert.ok(i !== undefined, "Breakthrough fra le skill passive");
  const valori = () => [numero(m, "A_MaxHP"), numero(m, "A_MaxSP"), m.bonusValues[100], m.n_A_MATK[0],
    vm.runInContext("BattleCalc(100, 10)", m)];
  const senza = valori();
  scegli(m, "A_skill" + i, 1);
  assert.deepEqual(valori().map((v, k) => v - senza[k]), [2000, 200, 20, 50, 50]);
  const build = m.scriviBuild();
  const n = creaMotore();
  assert.ok(n.leggiBuild(build));
  assert.equal(n.c["A_skill" + i].value, "1");
});

test("El Dicastes: Light, Feral Boots, Feral Tail e Golden Trinket con e senza slot", () => {
  const m = creaMotore();
  const dati = costante(m, "itemData");
  for (const nome of ["Light of El Dicastes", "Feral Boots", "Feral Tail", "Golden Trinket"])
    assert.equal(dati[id(m, nome)].slots, "0/1", nome);
});

test("Magical Bullet: la parte magica non va sotto zero con molta MDEF", () => {
  const m = creaMotore();
  vm.runInContext(
    "n_A_ActiveSkill = SKILLID.MAGICAL_BULLET; n_A_MATK = [10, 10, 10]; n_B_MDEF2 = 500; targetData[15] = 90",
    m,
  );
  assert.ok(vm.runInContext("BattleCalc2(100)", m) >= 100);
});

// il valore di un bonus: per nome (BONUSID) o per numero
const bonus = (m, b) => costante(m, "bonusValues")[typeof b === "number" ? b : costante(m, "BONUSID")[b]];
const inElenco = (m, campo, valore) => m.c[campo].elenco().some((o) => o.value == valore);

test("Fortified Dagger: a +7 ASPD +5% e INT +5, a +9 MATK +5% e MDEF ignorata 10%, niente HP", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 44); // Ninja
  scegli(m, "A_BaseLV", 99);
  scegli(m, "A_weapon1", 1906);
  const valori = (r) => (scegli(m, "A_Weapon_refine", r), ["ASPD", "MATK_PERCENT", "HP_PERCENT", 295].map((b) => bonus(m, b)));
  const [aspd, matk, hp, mdef] = valori(6);
  assert.deepEqual(valori(7), [aspd + 5, matk, hp, mdef]);
  assert.deepEqual(valori(9), [aspd + 5, matk + 5, hp, mdef + 10]);
  // la MDEF ignorata arriva al mostro: Alligator non ha MDEF, si prende un mostro che ce l'ha
  const mostro = costante(m, "m_Monster").findIndex((x) => x[15] == 50);
  scegli(m, "A_Weapon_refine", 8);
  scegli(m, "B_Enemy", mostro);
  assert.equal(costante(m, "targetData")[15], 50);
  scegli(m, "A_Weapon_refine", 9);
  assert.equal(costante(m, "targetData")[15], 45);
});

test("Mitra: DEF 3, MDEF +5, livello 90, solo High Priest", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23); // High Priest
  scegli(m, "A_BaseLV", 99);
  const mdef = bonus(m, "MDEF");
  scegli(m, "A_head1", 1876);
  assert.equal(bonus(m, "MDEF"), mdef + 5);
  assert.deepEqual([costante(m, "itemData")[1876].attackOrDefense, costante(m, "itemData")[1876].requiredLevel], [3, 90]);
  scegli(m, "A_JOB", 25); // High Wizard
  assert.ok(!inElenco(m, "A_head1", 1876));
});

test("mantelli di Niflheim Dungeon: resistenze, classi e bonus a +7", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 25); // High Wizard
  scegli(m, "A_BaseLV", 99);
  const prova = (nome, bonusLetti, attesi) => {
    scegli(m, "A_shoulder", m.c.A_shoulder.elenco()[0].value);
    scegli(m, "A_SHOULDER_REFINE", 0);
    const base = [60, 69].concat(bonusLetti).map((b) => bonus(m, b));
    scegli(m, "A_shoulder", id(m, nome));
    const con = (r) => (scegli(m, "A_SHOULDER_REFINE", r), [60, 69].concat(bonusLetti).map((b, i) => bonus(m, b) - base[i]));
    assert.deepEqual(con(6), [10, 10].concat(attesi[0]), nome + " +6");
    assert.deepEqual(con(7), [10, 10].concat(attesi[1]), nome + " +7");
  };
  prova("Manteau of Fighter", ["FLEE", "MELEE_DMG_PERCENT"], [[20, 0], [20, 5]]);
  prova("Manteau of Defender", ["MDEF", "RESIST_MELEE_PERCENT", "RESIST_RANGED_PERCENT"], [[5, 0, 0], [5, 10, 10]]);
  prova("Manteau of Magician", ["MATK_PERCENT"], [[5], [5]]);
  // il ritardo dopo le skill dall'equipaggiamento finisce in AC_I
  const ritardo = (r) => (scegli(m, "A_SHOULDER_REFINE", r), m.AC_I);
  assert.equal(ritardo(7) - ritardo(6), 10);
  // il Magician solo a High Priest, High Wizard, Champion, Scholar, Soul Linker e Ninja
  const chi = [21, 22, 23, 24, 25, 26, 29, 32, 43, 44, 45, 11].filter((job) => (scegli(m, "A_JOB", job), inElenco(m, "A_shoulder", id(m, "Manteau of Magician"))));
  assert.deepEqual(chi, [23, 25, 29, 32, 43, 44]);
});

test("Manteau of Defender a +7: danno subito -10% da vicino e da lontano", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_BaseLV", 99);
  scegli(m, "B_Enemy", costante(m, "m_Monster").findIndex((x) => x[1] === "Raydric"));
  scegli(m, "A_shoulder", id(m, "Manteau of Defender"));
  for (const distanza of [1, 2]) { // 1 corpo a corpo, 2 a distanza
    scegli(m, "B_AtkRange", distanza);
    const danno = (r) => (scegli(m, "A_SHOULDER_REFINE", r), numero(m, "B_AveAtk"));
    const [prima, dopo] = [danno(6), danno(7)];
    // la DEF del raffinamento in piu' toglie ancora qualcosa
    assert.ok(dopo / prima < 0.91 && dopo / prima > 0.85, `distanza ${distanza}: ${prima} -> ${dopo}`);
  }
});

test("Shell of Resistance di uaRO: elementi +15% tranne Neutral, Stone Curse a +7 e +9", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_BaseLV", 99);
  scegli(m, "A_left", m.c.A_left.elenco()[0].value);
  const letti = [60, 61, 69, "REFLECT_MELEE_DMG_PERCENT", 159];
  const base = letti.map((b) => bonus(m, b));
  scegli(m, "A_left", id(m, "Shell of Resistance"));
  const con = (r) => (scegli(m, "A_LEFT_REFINE", r), letti.map((b, i) => bonus(m, b) - base[i]));
  assert.deepEqual(con(6), [0, 15, 15, 0, 0]);
  assert.deepEqual(con(7), [0, 15, 15, 0, 40]);
  assert.deepEqual(con(9), [0, 15, 15, 0, 90]);
});

test("Natale 2026: pezzi Festive e i loro set", () => {
  const m = creaMotore();
  const campi = { 50: "A_head1", 51: "A_head2", 52: "A_head3", 62: "A_shoulder", 63: "A_shoes", 64: "A_acces1" };
  const metti = (nome) => scegli(m, campi[costante(m, "itemData")[id(m, nome)].equipType], id(m, nome));
  const letti = ["HP_PERCENT", "SP_PERCENT", "ALL_STATS", "MATK_PERCENT", "ASPD", "CRIT", "DEF", "MDEF", "LUK", 61, 152];
  const prova = (nomi) => {
    for (const campo of Object.values(campi)) scegli(m, campo, m.c[campo].elenco()[0].value);
    const base = letti.map((b) => bonus(m, b));
    nomi.forEach(metti);
    return Object.fromEntries(letti.map((b, i) => [b, bonus(m, b) - base[i]]).filter(([, v]) => v));
  };
  const santa = ["Festive Santa Hat", "Festive Santa Beard", "Festive Stocking Boots", "Festive Musicbox"];
  assert.deepEqual(prova(santa.slice(0, 1)), { MDEF: 2 });
  assert.deepEqual(prova(santa.slice(0, 2)), { HP_PERCENT: 3, SP_PERCENT: 3, MDEF: 2 });
  assert.deepEqual(prova(santa), { HP_PERCENT: 7, SP_PERCENT: 7, ALL_STATS: 1, MDEF: 3, LUK: 2 });
  assert.deepEqual(prova(["Festive Rudolph Hairband", "Festive Rudolph Nose", "Festive Silver Ring"]), { ASPD: 3, CRIT: 5, LUK: 1 });
  assert.deepEqual(prova(["Festive Snowman Hat", "Festive Candy Cane", "Festive Gold Ring"]), { MATK_PERCENT: 3, MDEF: 3, LUK: 1, 61: 17, 152: 50 });
  assert.deepEqual(prova(["Festive Winter Hat", "Festive Ice Ear Wings", "Snowflake Mantle"]), { HP_PERCENT: 5, DEF: 3, MDEF: 3, LUK: 1, 61: 15, 152: 50 });
});

test("Natale 2026: consumabili, anche riaprendo la build", () => {
  const m = creaMotore();
  m.Buf7SW(1); // il pannello di cibi e pozioni
  const attesi = [[52, "ATK_PERCENT", 5], [53, "MATK_PERCENT", 5], [54, "HIT", 15], [56, "ASPD", 5], [57, "CRIT", 20], [58, "CAST_TIME_PERCENT", -10], [59, "DMG_DEMON_PERCENT", 5], [60, "ATK", 15], [60, "MATK", 15]];
  const base = attesi.map(([, b]) => bonus(m, b));
  const vuota = m.scriviBuild();
  for (const [campo] of attesi) scegli(m, "A7_Skill" + campo, true);
  const differenze = () => attesi.map(([, b], i) => bonus(m, b) - base[i]);
  assert.deepEqual(differenze(), attesi.map(([, , v]) => v));
  const build = m.scriviBuild();
  assert.ok(m.leggiBuild(vuota));
  m.calc();
  assert.deepEqual(differenze(), attesi.map(() => 0));
  assert.ok(m.leggiBuild(build));
  m.calc();
  assert.deepEqual(differenze(), attesi.map(([, , v]) => v));
  assert.equal(m.scriviBuild(), build);
});

test("carte di Niflheim Dungeon: bonus fissi, per raffinamento e per classe", () => {
  const m = creaMotore();
  const carte = costante(m, "CARTE_NIFLHEIM_UARO"), nomi = costante(m, "m_Card");
  // stessi numeri di Thrice, tranne Gan Ceann
  assert.deepEqual([584, 585, 586, 587, 588, 589, 590, 591].map((i) => nomi[i][2]),
    ["Brutal Murderer", "Ghost Cube", "Lude Gal", "Disguiser", "Grote", "Pierrotzoist", "Blue Moon Loli Ruri", "Death Witch"]);
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_BaseLV", 99);
  const prova = (campo, carta, raffina, livelli, letti) => {
    const leggi = (c, r) => (scegli(m, campo, c), scegli(m, raffina, r), letti.map((b) => bonus(m, b)));
    return livelli.map((r) => { const senza = leggi(0, r); return leggi(carta, r).map((v, i) => v - senza[i]); });
  };
  scegli(m, "A_weapon1", id(m, "Pike"));
  for (const slot of [1, 2]) for (const nome of ["ganCeann", "brutalMurderer"]) assert.ok(inElenco(m, "A_weapon1_card" + slot, carte[nome]), nome + ", slot " + slot);
  assert.deepEqual(prova("A_weapon1_card1", carte.ganCeann, "A_Weapon_refine", [6, 7], ["ATK", "LARGE_DMG_PERCENT"]), [[15, 15], [15, 20]]);
  assert.deepEqual(prova("A_weapon1_card1", carte.brutalMurderer, "A_Weapon_refine", [6, 7], ["ATK", "MEDIUM_DMG_PERCENT"]), [[15, 15], [15, 20]]);
  scegli(m, "A_head1", id(m, "Boitata Hat"));
  assert.deepEqual(prova("A_head1_card", carte.disguiser, "A_HEAD_REFINE", [6, 7], ["HIT", "MELEE_DMG_PERCENT"]), [[10, 0], [10, 5]]);
  assert.deepEqual(prova("A_head1_card", carte.grote, "A_HEAD_REFINE", [0, 6, 7], ["CAST_TIME_PERCENT", "MDEF", "RESIST_SMALL_MAGIC_PERCENT"]), [[5, 0, 0], [-1, 0, 0], [-2, 5, 5]]);
  assert.deepEqual(prova("A_head1_card", carte.pierrotzoist, "A_HEAD_REFINE", [6, 7], ["CAST_TIME_PERCENT", "GHOST_MAGIC_DMG_PERCENT"]), [[-1, 0], [-2, 10]]);
  assert.deepEqual(prova("A_head1_card", carte.blueMoonLoliRuri, "A_HEAD_REFINE", [6, 7], ["CAST_TIME_PERCENT", "ALL_HEAL_PERCENT"]), [[-1, 0], [-2, 5]]);
  scegli(m, "A_shoes", m.c.A_shoes.elenco().find((o) => costante(m, "itemData")[o.value]?.slots === 1).value);
  assert.deepEqual(prova("A_shoes_card", carte.deathWitch, "A_SHOES_REFINE", [0], ["MATK_PERCENT", 170, 176, 172]), [[10, 50, 50, 0]]);
  // Ghost Cube e Lude Gal: solo la famiglia Novice (0 Novice, 34 High Novice, 20 Super Novice)
  const accessori = (job) => {
    scegli(m, "A_JOB", job);
    scegli(m, "A_BaseLV", 99);
    for (const [k, carta] of [[1, "ghostCube"], [2, "ludeGal"]]) {
      scegli(m, "A_acces" + k, m.c["A_acces" + k].elenco().find((o) => costante(m, "itemData")[o.value]?.slots === 1).value);
      scegli(m, `A_acces${k}_card`, 0);
      accessori[k] = carta;
    }
    const leggi = () => ["ATK_PERCENT", "HP", "MATK_PERCENT", "SP"].map((b) => bonus(m, b));
    const senza = leggi();
    for (const k of [1, 2]) scegli(m, `A_acces${k}_card`, carte[accessori[k]]);
    return leggi().map((v, i) => v - senza[i]);
  };
  for (const job of [0, 34, 20]) assert.deepEqual(accessori(job), [5, 500, 5, 250], "classe " + job);
  assert.deepEqual(accessori(21), [0, 0, 0, 0]);
});

test("Pierrotzoist: danno magico Ghost +10%, non sugli altri elementi", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 25); // High Wizard
  scegli(m, "A_BaseLV", 99);
  scegli(m, "A_INT", 99);
  scegli(m, "B_Enemy", 1);
  scegli(m, "A_head1", id(m, "Boitata Hat"));
  scegli(m, "A_HEAD_REFINE", 7);
  const SKILLID = costante(m, "SKILLID");
  const rapporto = (skill) => {
    scegli(m, "A_ActiveSkill", skill);
    scegli(m, "A_ActiveSkillLV", 10);
    scegli(m, "A_head1_card", 0);
    const senza = m.w_DMG[1];
    scegli(m, "A_head1_card", costante(m, "CARTE_NIFLHEIM_UARO").pierrotzoist);
    return m.w_DMG[1] / senza;
  };
  assert.ok(Math.abs(rapporto(SKILLID.SOUL_STRIKE) - 1.1) < 0.02);
  assert.equal(rapporto(SKILLID.FIRE_BOLT), 1);
});

test("dati diversi dalla wiki: Purple Cowboy Hat, Blush of Groom, Mercury Riser, 3D Glasses", () => {
  const oggetti = costante(creaMotore(), "itemData");
  const di = (nome) => oggetti.find((o) => o.name === nome);
  assert.deepEqual([di("Purple Cowboy Hat").attackOrDefense, di("Blush of Groom").attackOrDefense, di("Mercury Riser (UARO)").slots, di("3D Glasses").bonuses.length], [4, 0, 1, 0]);
});

// differenza dei bonus letti fra l'oggetto e il posto vuoto, a ogni raffinamento dato
function effetto(m, campo, oggetto, raffina, livelli, letti) {
  const leggi = (o, r) => (scegli(m, campo, o), raffina && scegli(m, raffina, r), letti.map((b) => bonus(m, b)));
  const vuoto = m.c[campo].elenco()[0].value;
  return livelli.map((r) => { const senza = leggi(vuoto, r); return leggi(oggetto, r).map((v, i) => v - senza[i]); });
}

test("Manteau of Outlaw: danno fisico da vicino e da lontano +5%, +10% a +7, solo Ninja e Gunslinger", () => {
  const m = creaMotore();
  const outlaw = id(m, "Manteau of Outlaw");
  assert.deepEqual([costante(m, "itemData")[outlaw].attackOrDefense, costante(m, "itemData")[outlaw].slots], [4, "0/1"]);
  scegli(m, "A_JOB", 45); // Gunslinger
  scegli(m, "A_BaseLV", 99);
  assert.deepEqual(effetto(m, "A_shoulder", outlaw, "A_SHOULDER_REFINE", [6, 7], [60, 69, "MELEE_DMG_PERCENT", "RANGED_ATK_PERCENT"]), [[10, 10, 5, 5], [10, 10, 10, 10]]);
  const chi = [0, 20, 21, 22, 24, 25, 26, 41, 42, 43, 44, 45].filter((job) => (scegli(m, "A_JOB", job), inElenco(m, "A_shoulder", outlaw)));
  assert.deepEqual(chi, [44, 45]);
});

test("Giant Helm e Giant Boots: bonus a +7, solo Lord Knight e Whitesmith", () => {
  const m = creaMotore();
  const [helm, boots] = [id(m, "Giant Helm"), id(m, "Giant Boots")];
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_BaseLV", 99);
  assert.deepEqual(effetto(m, "A_head1", helm, "A_HEAD_REFINE", [6, 7], ["HP", 151, "HIT"]), [[500, 30, 0], [500, 30, 50]]);
  assert.deepEqual(effetto(m, "A_shoes", boots, "A_SHOES_REFINE", [6, 7], ["HP_PERCENT", "SP_PERCENT", "RESIST_DEMI_HUMAN_PERCENT"]), [[5, 5, 5], [10, 10, 10]]);
  const chi = [1, 7, 12, 21, 22, 26, 27, 33].filter((job) => (scegli(m, "A_JOB", job), inElenco(m, "A_head1", helm) && inElenco(m, "A_shoes", boots)));
  assert.deepEqual(chi, [21, 26]);
});

test("set del Giant Helm: Cart Termination e Spiral Pierce +15% per set, sommati", () => {
  const m = creaMotore();
  const SKILLID = costante(m, "SKILLID");
  const prova = (job, arma, skill) => {
    scegli(m, "A_JOB", job);
    scegli(m, "A_BaseLV", 99);
    scegli(m, "A_STR", 90);
    scegli(m, "A_weapon1", id(m, arma));
    scegli(m, "A_ActiveSkill", skill);
    scegli(m, "A_ActiveSkillLV", 5);
    const con = (elmo, scarpe) => {
      scegli(m, "A_head1", elmo ? id(m, "Giant Helm") : m.c.A_head1.elenco()[0].value);
      scegli(m, "A_shoes", scarpe ? id(m, "Giant Boots") : m.c.A_shoes.elenco()[0].value);
      return [costante(m, "StPlusCalc2")(5000 + skill), m.w_DMG[1]];
    };
    const [nudo, soloScarpe, soloElmo, tutti] = [con(0, 0), con(0, 1), con(1, 0), con(1, 1)];
    return { bonus: [soloScarpe, soloElmo, tutti].map((x) => x[0] - nudo[0]), danno: tutti[1] / soloScarpe[1], base: nudo[0] };
  };
  // la Giant Axe da' gia' +15% da sola
  const carro = prova(26, "Giant Axe", SKILLID.HIGH_SPEED_CART_RAM); // Whitesmith
  assert.deepEqual([carro.base, carro.bonus], [15, [0, 15, 30]]);
  assert.ok(Math.abs(carro.danno - 1.45 / 1.15) < 0.02, "Cart Termination: " + carro.danno);
  const spirale = prova(21, "Gigantic Lance (UARO)", SKILLID.CLASHING_SPIRAL); // Lord Knight
  assert.deepEqual([spirale.base, spirale.bonus], [0, [0, 15, 30]]);
  assert.ok(Math.abs(spirale.danno - 1.3) < 0.02, "Spiral Pierce: " + spirale.danno);
  // con un'altra arma resta solo il set con le scarpe
  assert.deepEqual(prova(21, "Pike", SKILLID.CLASHING_SPIRAL).bonus, [0, 0, 15]);
});

test("Skull Cap con Evil Bone Wand o Thorn Staff of Darkness: MATK +1% per raffinamento, lancio -10% a +10", () => {
  for (const bastone of ["Evil Bone Wand", "Thorn Staff of Darkness"]) {
    const m = creaMotore();
    scegli(m, "A_JOB", 25); // High Wizard
    scegli(m, "A_BaseLV", 99);
    scegli(m, "A_INT", 99);
    scegli(m, "A_weapon1", id(m, bastone));
    // MATK massima prima dei bonus: INT + (INT / 5)^2, poi la percentuale
    const matk = (r) => {
      scegli(m, "A_Weapon_refine", r);
      const intel = costante(m, "n_A_INT"), base = intel + Math.floor(intel / 5) ** 2;
      return { atteso: (p) => Math.floor((base * (100 + bonus(m, "MATK_PERCENT") + p)) / 100), ora: Number(testo(m, "A_MATK").split("~")[1]), lancio: costante(m, "n_A_CAST") };
    };
    const senza = Object.fromEntries([9, 10].map((r) => [r, matk(r)]));
    for (const r of [9, 10]) assert.equal(senza[r].ora, senza[r].atteso(0), `${bastone} +${r} senza Skull Cap`);
    scegli(m, "A_head1", id(m, "Skull Cap"));
    for (const r of [0, 9, 10]) { const x = matk(r); assert.equal(x.ora, x.atteso(r), `${bastone} +${r}`); }
    assert.equal(matk(9).lancio, senza[9].lancio);
    assert.ok(matk(10).lancio < senza[10].lancio, "tempo di lancio a +10");
  }
});

test("Witch's Pumpkin Hat: DEF 1, MDEF +5, non per i Novice", () => {
  const m = creaMotore();
  const hat = id(m, "Witch's Pumpkin Hat");
  scegli(m, "A_JOB", 25); // High Wizard
  scegli(m, "A_BaseLV", 99);
  assert.equal(costante(m, "itemData")[hat].attackOrDefense, 1);
  assert.deepEqual(effetto(m, "A_head1", hat, null, [0], ["MDEF", "STR", "INT", 171, 176]), [[5, 2, 2, 15, 15]]);
  assert.match(m.descrizioneOggetto(hat), /ATK \+5<BR>MATK \+5<BR>/); // con la Gozarian Mask
  for (const job of [0, 20]) assert.ok(!(scegli(m, "A_JOB", job), inElenco(m, "A_head1", hat)), "classe " + job);
});

test("Glaris Doll Hat INT +2, Valkyrie Drop [1] senza INT, Pitch Black Ribbon DEF 2", () => {
  const m = creaMotore();
  const oggetti = costante(m, "itemData");
  scegli(m, "A_JOB", 23); // High Priest
  scegli(m, "A_BaseLV", 99);
  assert.deepEqual(effetto(m, "A_head1", id(m, "Glaris Doll Hat"), null, [0], ["INT", "RESIST_DEMI_HUMAN_PERCENT"]), [[2, 5]]);
  assert.match(m.descrizioneOggetto(id(m, "Glaris Doll Hat")), /Unrefinable/);
  assert.deepEqual(effetto(m, "A_acces1", id(m, "Valkyrie Drop (UARO)"), null, [0], ["INT", "CAST_TIME_PERCENT"]), [[0, -5]]);
  scegli(m, "A_acces1", id(m, "Valkyrie Drop (UARO)"));
  scegli(m, "A_acces1_card", 188); // Armeyer Dinze Card: lo slot c'e'
  const nastro = oggetti[id(m, "Pitch Black Ribbon")];
  assert.deepEqual([nastro.id, nastro.attackOrDefense, nastro.requiredLevel, nastro.slots], [1801, 2, 10, 1]);
});

test("Sweet Candy: cure +5%; Blue Night Cap, un costume, non c'e'", () => {
  const m = creaMotore();
  scegli(m, "A_JOB", 23); // High Priest
  scegli(m, "A_BaseLV", 99);
  assert.deepEqual(effetto(m, "A_head3", id(m, "Sweet Candy"), null, [0], ["ALL_HEAL_PERCENT"]), [[5]]);
  assert.ok(!inElenco(m, "A_head1", id(m, "Blue Night Cap")));
});

test("Curved Sword: Swordman, Merchant e Thief con le loro classi, anche non rinate", () => {
  const m = creaMotore();
  const spada = id(m, "Curved Sword");
  const chi = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 21, 22, 23, 26, 44].filter((job) => (scegli(m, "A_JOB", job), inElenco(m, "A_weapon1", spada)));
  assert.deepEqual(chi, [1, 2, 6, 7, 8, 12, 21, 22, 26]);
});

test("Book of Soyga: EXP +5% con la carta della razza del mostro, una volta sola", () => {
  const m = creaMotore();
  const mostri = costante(m, "m_Monster"), carte = costante(m, "CARTE_SOYGA_UARO"), nomi = costante(m, "m_Card");
  assert.deepEqual(Array.from(carte, (k) => nomi[k][2]), ["Grove", "Wraith", "Stem Worm", "Taoist Hermit", "Anopheles", "Armeyer Dinze", "Raydric Archer", "Orc Archer", "Baroness of Retribution", "Dragon Egg"]);
  scegli(m, "A_JOB", 21); // Lord Knight
  scegli(m, "A_BaseLV", 99);
  for (const k of [1, 2]) scegli(m, "A_acces" + k, m.c["A_acces" + k].elenco().find((o) => costante(m, "itemData")[o.value]?.slots === 1).value);
  const libro = id(m, "Book of Soyga"), vuoto = m.c.A_head1.elenco()[0].value;
  const esp = () => [costante(m, "targetData")[16], costante(m, "targetData")[17]];
  for (const [razza, carta] of carte.entries()) {
    const mostro = mostri.findIndex((x) => x[2] == razza && x[16] > 1000 && x[17] > 1000);
    const altro = mostri.findIndex((x) => x[2] == (razza + 1) % 10 && x[16] > 1000);
    const piu5 = [16, 17].map((i) => Math.floor((mostri[mostro][i] * 105) / 100));
    const base = [16, 17].map((i) => mostri[mostro][i]);
    scegli(m, "B_Enemy", mostro);
    scegli(m, "A_head1", libro);
    scegli(m, "A_acces1_card", 0);
    scegli(m, "A_acces2_card", 0);
    assert.deepEqual(esp(), base, nomi[carta][2] + ": senza carta");
    scegli(m, "A_acces1_card", carta);
    assert.deepEqual(esp(), piu5, nomi[carta][2]);
    scegli(m, "A_acces2_card", carta);
    assert.deepEqual(esp(), piu5, nomi[carta][2] + ": due carte uguali");
    scegli(m, "A_head1", vuoto);
    assert.deepEqual(esp(), base, nomi[carta][2] + ": senza libro");
    scegli(m, "A_head1", libro);
    scegli(m, "B_Enemy", altro);
    assert.equal(esp()[0], mostri[altro][16], nomi[carta][2] + ": altra razza");
  }
});
