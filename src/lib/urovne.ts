/**
 * Tři úrovně editoru. Zdroj: docs/navrh-platformy/04-admin-editor.md, porovnané s kódem platformy
 * v repozitáři codecom 24. 12. 2026. Co v něm není, je v obsah/prezentace/co-umime.md v části Co připravujeme.
 * Ceny jsou orientační „od“, viz cenik.ts.
 */
import { CENY_WEBU, type KlicUrovne } from './cenik'

export interface Uroven {
  klic: KlicUrovne
  nazev: string
  princip: string
  popis: string
  proKoho: string
  uzivatele: string
  ceny: [number, number, number]
  coUdelate: string[]
  obrazovky: { nazev: string; popis: string; snimek: string }[]
  /** Pořadí obrazovky, která úroveň nejlépe vystihuje (snímek na kartě). */
  hlavni: number
  podpora: string
  /** Co z úrovně jde zatím jen vyzkoušet v ukázce administrace. */
  vUkazce?: string
}

export const UROVNE: Uroven[] = [
  {
    klic: 'zaklad',
    nazev: 'Základ',
    princip: 'Píšu obsah',
    popis:
      'Články, akce, dokumenty a vlastní podstránky jdou do pevných míst šablony. Rozvržení se nemění, takže web nejde rozbít.',
    proKoho: 'Starosta nebo účetní, který má na web jednu až dvě hodiny týdně.',
    uzivatele: '3 uživatelé',
    ceny: CENY_WEBU.zaklad,
    coUdelate: [
      'Napíšete zprávu a hned je na webu i v aplikaci.',
      'Vyvěsíte dokument na úřední desku. Zadáte den sejmutí, záznam o vyvěšení se uloží sám.',
      'Založíte až 30 vlastních podstránek: text, rozcestník nebo kontakty.',
      'Přejmenujete a přeskládáte položky hlavního menu.',
      'Zvolíte znak obce a jednu ze 3 barevných variant šablony.',
      'Vydáte krizové hlášení, ukáže se na webu i v aplikaci.',
    ],
    obrazovky: [
      { nazev: 'Přehled', popis: 'Nové závady, žádosti o rezervaci a dokumenty, kterým do 7 dnů končí vyvěšení.', snimek: '/produkt/navod-prehled.webp' },
      { nazev: 'Editor článku', popis: 'Nadpis, rubrika, úvod a text. Nic víc k aktualitě nepotřebujete.', snimek: '/produkt/navod-aktuality.webp' },
      { nazev: 'Úřední deska', popis: 'Název, číslo jednací, den vyvěšení a sejmutí. Před vyvěšením potvrdíte, že v dokumentu nejsou osobní údaje.', snimek: '/produkt/navod-deska.webp' },
    ],
    hlavni: 1,
    podpora: 'E-mail s odpovědí do 2 pracovních dnů, příručka redaktora krok za krokem. Video kurz připravujeme.',
  },
  {
    klic: 'pokrocily',
    nazev: 'Pokročilý',
    princip: 'Skládám stránky',
    popis:
      'Úvodní stránku skládáte z bloků, do menu přidáváte vlastní položky, funguje schvalování před zveřejněním a podweby organizací obce.',
    proKoho: 'Obec s administrativou, spolky a školou, kde na webu pracuje víc lidí.',
    uzivatele: '10 uživatelů',
    ceny: CENY_WEBU.pokrocily,
    coUdelate: [
      'Vše ze Základu.',
      'Poskládáte úvodní stránku z bloků: přesunete je, skryjete a přidáte vlastní odkazy nebo časté otázky.',
      'Založíte podstránek, kolik chcete. Do menu přidáte nové položky a vnoříte je do dvou úrovní.',
      'Redaktor napíše, starosta schválí a zveřejní, nebo vrátí s komentářem.',
      'Dáte škole, školce nebo hasičům vlastní podweb s jejich redaktorem (3 podweby).',
      'Nastavíte vlastní hlavní barvu. Editor hned spočítá kontrast a slabou barvu nepustí.',
    ],
    obrazovky: [
      { nazev: 'Skladatel úvodní stránky', popis: 'Blok posunete nahoru a dolů nebo ho přesunete do jiné části stránky. Náhled vpravo ukazuje, jak budou bloky za sebou.', snimek: '/produkt/navod-skladatel.webp' },
      { nazev: 'Ke schválení', popis: 'Fronta příspěvků, které čekají na schválení, s možností vrátit s komentářem.', snimek: '/produkt/navod-schvalovani.webp' },
      { nazev: 'Stránky a menu', popis: 'Název, cíl, pořadí a vnoření položek hlavního menu. Pod ním zakládáte vlastní podstránky.', snimek: '/produkt/navod-menu-pokrocily.webp' },
    ],
    hlavni: 0,
    podpora: 'E-mail a telefon s odpovědí do 1 pracovního dne, 1 hodina školení online.',
    vUkazce: 'Podweby, ankety a vlastní barvu si dnes vyzkoušíte v ukázce.',
  },
  {
    klic: 'advance',
    nazev: 'Advance',
    princip: 'Upravuji skoro vše',
    popis:
      'Bloky úvodní stránky dáte vedle sebe a změníte všechny barvy šablony, písmo a zaoblení. AI asistenta na web připravujeme.',
    proKoho: 'Město nebo obec s člověkem, který má na starosti komunikaci.',
    uzivatele: 'Neomezeně uživatelů',
    ceny: CENY_WEBU.advance,
    coUdelate: [
      'Vše z Pokročilého.',
      'Nastavíte šířku bloků na úvodní stránce, takže stojí vedle sebe, a přidáte bloky s vlastním textem.',
      'Upravíte všech 12 barev šablony, písmo a zaoblení. Kontrast se počítá živě.',
      'Připravujeme: AI asistent, který občanům odpoví z dokumentů obce a cituje je.',
      'Připravujeme: vlastní role po sekcích webu a vícestupňové schvalování.',
      'Dáte podweb každé organizaci obce, bez omezení počtu.',
    ],
    obrazovky: [
      { nazev: 'Vzhled', popis: 'Barvy, písmo a zaoblení rohů s náhledem. U každé dvojice barev vidíte kontrast, slabá barva nejde zveřejnit.', snimek: '/produkt/navod-vzhled.webp' },
      { nazev: 'Šířka bloků', popis: 'Blokům přes celou šířku nastavíte třetinu, polovinu nebo dvě třetiny. Vpravo vidíte, jak se úvodní stránka poskládá.', snimek: '/produkt/navod-skladatel-advance.webp' },
      { nazev: 'AI asistent (připravujeme)', popis: 'Zapnutí na webu, povinné představení a zkušební otázka s odpovědí a zdrojem.', snimek: '/produkt/navod-asistent.webp' },
    ],
    hlavni: 0,
    podpora: 'Vlastní kontakt s odpovědí do 4 hodin, 2 hodiny školení na místě.',
    vUkazce: 'Barvy, písmo a podweby si dnes vyzkoušíte v ukázce.',
  },
]

export type Hodnota = string | boolean

export interface RadekMatice {
  oblast: string
  funkce: string
  hodnoty: [Hodnota, Hodnota, Hodnota]
}

/**
 * Matice funkcí z návrhu editoru. Každá vyšší úroveň obsahuje vše z nižší.
 * Co neběží, má hodnotu „připravujeme“, nebo tu není vůbec a je v obsah/prezentace/co-umime.md v části Co připravujeme.
 * Hlídá to tests/jednotky/fotky.test.ts.
 */
export const MATICE: RadekMatice[] = [
  { oblast: 'Obsah', funkce: 'Články, akce a dokumenty', hodnoty: [true, true, true] },
  { oblast: 'Stránky', funkce: 'Úvodní stránka', hodnoty: ['obsah v pevných blocích', 'bloky přeskládáte, skryjete a přidáte', 'navíc šířka bloků a vlastní text'] },
  { oblast: 'Stránky', funkce: 'Vlastní podstránky (text, rozcestník, kontakt)', hodnoty: ['do 30', 'neomezeně', 'neomezeně'] },
  { oblast: 'Stránky', funkce: 'Úprava hlavního menu', hodnoty: ['přejmenovat a přeskládat', 'přidat a vnořit, 2 úrovně', 'navíc 3 úrovně v panelu se sloupci'] },
  { oblast: 'Vzhled', funkce: 'Znak, barvy a písmo', hodnoty: ['znak a 1 ze 3 palet', 'vlastní hlavní barva', 'všech 12 barev, písmo a zaoblení'] },
  { oblast: 'Vzhled', funkce: 'Změna šablony', hodnoty: ['jednou ročně zdarma', 'kdykoli', 'kdykoli'] },
  { oblast: 'Povinné', funkce: 'Úřední deska s archivem a záznamem o vyvěšení', hodnoty: [true, true, true] },
  { oblast: 'Povinné', funkce: 'Sejmutí z desky po posledním dni vyvěšení', hodnoty: ['samo', 'samo', 'samo'] },
  { oblast: 'Povinné', funkce: 'Povinné informace, prohlášení o přístupnosti, GDPR', hodnoty: [true, true, true] },
  { oblast: 'Povinné', funkce: 'Popis u každého obrázku', hodnoty: ['povinný', 'povinný', 'povinný'] },
  { oblast: 'Uživatelé', funkce: 'Počet uživatelů', hodnoty: ['3', '10', 'neomezeně'] },
  { oblast: 'Uživatelé', funkce: 'Role', hodnoty: ['správce, redaktor', 'a redaktor organizace, další připravujeme', 'vlastní role připravujeme'] },
  { oblast: 'Uživatelé', funkce: 'Schvalování před zveřejněním', hodnoty: [false, true, 'ano, vícestupňové připravujeme'] },
  { oblast: 'Uživatelé', funkce: 'Dvoufázové přihlášení', hodnoty: ['povinné pro správce', 'povinné pro správce', 'povinné pro správce, účet Microsoft nebo Google připravujeme'] },
  { oblast: 'Organizace', funkce: 'Podweby (škola, MŠ, knihovna, hasiči)', hodnoty: [false, '3', 'neomezeně'] },
  { oblast: 'Komunikace', funkce: 'Články a krizová hlášení v aplikaci', hodnoty: [true, true, true] },
  { oblast: 'Komunikace', funkce: 'Upozornění na telefon a e-mailem', hodnoty: ['připravujeme', 'připravujeme', 'připravujeme'] },
  { oblast: 'Komunikace', funkce: 'SMS', hodnoty: ['připravujeme', 'připravujeme', 'připravujeme, s cílením podle části obce'] },
  { oblast: 'Komunikace', funkce: 'Ankety', hodnoty: [false, true, true] },
  { oblast: 'AI', funkce: 'AI asistent na webu', hodnoty: [false, false, 'připravujeme'] },
  { oblast: 'Podpora', funkce: 'Kanály a odezva', hodnoty: ['e-mail, 2 pracovní dny', 'a telefon, 1 den', 'vlastní kontakt, 4 hodiny'] },
  { oblast: 'Podpora', funkce: 'Školení', hodnoty: ['příručka, video kurz připravujeme', 'a 1 hodina online', 'a 2 hodiny na místě'] },
]

/** `stav` má role, kterou systém ještě nerozlišuje. */
export const ROLE: { role: string; coSmi: string; od: string; stav?: 'připravujeme' | 'zatím v ukázce' }[] = [
  { role: 'Správce obce', coSmi: 'vše včetně uživatelů, vzhledu a nastavení; schvaluje příspěvky', od: 'Základ' },
  { role: 'Redaktor', coSmi: 'psát a upravovat obsah; v Základu i zveřejnit', od: 'Základ' },
  { role: 'Redaktor organizace', coSmi: 'jen obsah svého podwebu (škola, hasiči)', od: 'Pokročilý', stav: 'zatím v ukázce' },
  { role: 'Schvalovatel', coSmi: 'schválit, vrátit s komentářem, zveřejnit', od: 'Pokročilý', stav: 'připravujeme' },
  { role: 'Úřední deska', coSmi: 'jen vyvěšovat a snímat dokumenty', od: 'Pokročilý', stav: 'připravujeme' },
  { role: 'Vlastní role', coSmi: 'libovolná kombinace oprávnění po sekcích', od: 'Advance', stav: 'připravujeme' },
]

/** Bloky úvodní stránky, stejné jako ve skladateli v platformě (codecom, apps/web/src/lib/skladba.ts). */
export const BLOKY: { nazev: string; k: string; od: string }[] = [
  { nazev: 'Název obce s fotkou', k: 'vždy první, přes celou šířku', od: 'Základ' },
  { nazev: 'Nejčastější úkony', k: 'odkazy na služby úřadu', od: 'Základ' },
  { nazev: 'Úřední deska', k: 'dokumenty, které právě visí', od: 'Základ' },
  { nazev: 'Úřední hodiny a kontakt', k: 'kdy je otevřeno a kam zavolat', od: 'Základ' },
  { nazev: 'Zprávy z obce', k: 'nejnovější články', od: 'Základ' },
  { nazev: 'Hlášení rozhlasu', k: 'text posledních hlášení', od: 'Základ' },
  { nazev: 'Nejbližší akce', k: 'co se v obci chystá', od: 'Základ' },
  { nazev: 'Vlastní odkazy', k: 'kam chcete lidi poslat', od: 'Pokročilý' },
  { nazev: 'Na co se lidé ptají', k: 'otázky a odpovědi', od: 'Pokročilý' },
  { nazev: 'Vlastní text', k: 'nadpis a odstavce', od: 'Advance' },
]

export const najdiUroven = (klic: string) => UROVNE.find((u) => u.klic === klic)
