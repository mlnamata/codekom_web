/**
 * Výběr šablon podle toho, komu web hlavně slouží. Rozdělení vychází z řádků „Pro koho“
 * a „Čím se liší“ v obsah/prezentace/ukazky.md, šablona může být ve víc skupinách.
 */
export const DRUHY_SABLON = [
  { klic: 'vesnice', nazev: 'Malá vesnice', sablony: ['naves', 'zvonice', 'lupa'] },
  { klic: 'rodiny', nazev: 'Rodiny a spolky', sablony: ['majka', 'hnizdo', 'zpravodaj'] },
  { klic: 'turiste', nazev: 'Turisté a chataři', sablony: ['studanka', 'vinice', 'hreben', 'kolonada', 'hraz'] },
  { klic: 'mesto', nazev: 'Městečko a město', sablony: ['rynek', 'radnice', 'mlyn', 'kolonada'] },
  { klic: 'vyridit', nazev: 'Rychle vyřídit', sablony: ['lipa', 'kompas', 'magistrat', 'urad', 'radnice'] },
  { klic: 'zvlastni', nazev: 'Víc jazyků nebo částí obce', sablony: ['hranice', 'mikroregion'] },
  { klic: 'vzhled', nazev: 'Výrazný vzhled', sablony: ['sklo', 'noc', 'aurora'] },
] as const

export type KlicDruhu = (typeof DRUHY_SABLON)[number]['klic']
