#!/usr/bin/env node
/**
 * Interní příručky, grafický manuál a leták do docs/prirucky/*.pdf.
 * Texty příruček: docs/prirucky/*.md. Ukázky v manuálu používají přímo src/app/globals.css, takže se od webu neliší.
 * Ceny na letáku jsou z @codekom/cenik, kontakty z proměnných FIRMA_TELEFON a FIRMA_EMAIL (jinak řádky k vyplnění rukou).
 *
 * Spuštění: node scripts/manualy.mjs   (PW_CHROMIUM = cesta k prohlížeči, když ho Playwright nenajde)
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { marked } from 'marked'
import { ADRESA, APP, CSS, cti, esc, htmlPrirucky, nactiKapitoly, pismo, sProhlizecem } from './tisk.mjs'

const SLOZKA = join(APP, 'docs', 'prirucky')
const obrazek = (cesta, typ) => `data:image/${typ};base64,${readFileSync(join(APP, cesta)).toString('base64')}`
const logo = (soubor) => obrazek(`brand/svg/${soubor}.svg`, 'svg+xml')

/** Styly webu bez Tailwindu: proměnné z @theme jdou do :root, písmo je vložené. Okraje stránky z tisku webu ruší @page na konci stylů níže. */
const styl = readFileSync(join(APP, 'src', 'app', 'globals.css'), 'utf8')
const CSS_WEBU = `${pismo}${styl.replace(/@import 'tailwindcss';/, '').replace(/@theme \{/, ':root {').replace(/'Overpass Variable'/g, 'Overpass')}`
const promenna = (nazev) => new RegExp(`--color-${nazev}: (#[0-9a-f]{6})`).exec(styl)[1]

/** Kontrast dvou barev podle WCAG. */
const jas = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((k) => (k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const kontrast = (a, b) => ((Math.max(jas(a), jas(b)) + 0.05) / (Math.min(jas(a), jas(b)) + 0.05)).toFixed(1).replace('.', ',')

const BARVY = [
  ['noc', 'Noční modrá', 'patička, tmavé plochy, linky tabulek', '#ffffff'],
  ['smalt', 'Smaltovaná modrá', 'cedule, hlavní tlačítko, odkazy, čísla kroků', '#ffffff'],
  ['akcent', 'Žlutá směrovky', 'závěrečná výzva, zvýraznění, nikdy barva textu na bílé', '#15181d'],
  ['razitko', 'Červená razítka', 'jen chyba, konec a výstraha', '#ffffff'],
  ['cerna', 'Černá', 'nadpisy, obrys směrovky, běžný text je o stupeň světlejší', '#ffffff'],
  ['sediva', 'Šedá', 'popisky, nejmenší text 14 px', '#ffffff'],
  ['nebe', 'Nebe', 'světlý pás, okraj s nadpisy textových stránek', '#22262d'],
  ['deska', 'Zelený filc', 'nástěnka: obrazovky produktu', '#ffffff'],
  ['asfalt', 'Asfalt', 'silnice s patníky u postupu', '#ffffff'],
  ['plocha', 'Světlá plocha', 'podklad poznámek a tabulek', '#22262d'],
]

const MANUAL_CSS = `${CSS_WEBU}
html{scroll-padding:0}*{box-sizing:border-box}body{margin:0;font-size:15px;line-height:1.5}p,h1,h2,h3,ul,ol{margin:0}
.manual{zoom:1.22}.list-a4{position:relative;width:calc(297mm / 1.22);height:calc(209.6mm / 1.22);padding:14mm 16mm 12mm;overflow:hidden;break-after:page}.list-a4:last-child{break-after:auto}
.list-a4>h2{font-size:34px;margin-bottom:5mm}.list-a4 h3{font-size:18px;margin-bottom:6px}
.cislo{position:absolute;right:16mm;bottom:7mm;font-size:12px;color:var(--color-sediva)}
.sl2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12mm}.sl3{display:grid;grid-template-columns:repeat(3,1fr);gap:9mm}
.pravidla{padding:0;list-style:none}.pravidla li{padding:8px 0 6px;border-bottom:1px solid var(--color-linka)}
.barvy{display:grid;grid-template-columns:repeat(5,1fr);gap:5mm 6mm}.barva{height:26mm;padding:12px 14px;border-radius:8px;font-weight:700;font-size:16px;display:flex;flex-direction:column;justify-content:space-between}
.barva+p{margin-top:7px;font-size:13.5px;line-height:1.35}
.titul{padding:0;background:#2c3037}.titul>img{position:absolute;inset:0;width:100%;height:calc(100% - 20mm);object-fit:cover;object-position:50% 62%}.titul .sloupky{--noha:300px;position:absolute;left:14%;top:30%}.manual .titul .cedule{font-size:66px;padding:48px 76px 36px;white-space:nowrap}
.titul footer{position:absolute;inset:auto 0 0;height:20mm;padding:0 16mm;display:flex!important;align-items:center;justify-content:space-between;background:#fff;font-weight:700}
.plocha-loga{display:grid;place-items:center;height:52mm;border:1px solid var(--color-linka);border-radius:8px}.plocha-loga img{height:21mm}
.ano,.ne{padding:12px 16px 9px;border-left:6px solid var(--color-smalt);background:var(--color-plocha)}.ne{border-color:var(--color-razitko)}.ano b,.ne b{display:block;font-size:13px}
.vzorky p{border-bottom:1px solid var(--color-linka);padding:7px 0 4px;display:flex;align-items:baseline;justify-content:space-between;gap:20px}.vzorky span{font-size:13px;color:var(--color-sediva);font-weight:400;letter-spacing:0;text-align:right}.vzorky p{white-space:nowrap}.vzorky span{white-space:normal;max-width:118px}.manual .tlacitko,.manual .tlacitko-obrys{white-space:nowrap}
.prvek p{margin-top:9px;font-size:13.5px;line-height:1.4}
.manual .smerovka{--spicka:46px;grid-template-columns:1fr;padding:22px 66px 20px 26px;margin:0}.manual .cedule{padding:24px 34px 18px;font-size:32px;margin:0}.manual .desky{min-height:150px;padding:26px 24px 18px 38px}.manual .desky h2{font-size:21px}
.manual .prirucka .prosa{margin:0}.snimek{width:100%;border:1px solid var(--color-linka);border-radius:8px}
.manual .znacka-obce line{animation:none;stroke-dasharray:none}.manual .prvek .cedule{font-weight:800}.manual .znacka-obce{text-align:center}.manual .znacka-obce::before,.manual .znacka-obce::after{display:none}
.vzor{position:relative;height:36mm;border-radius:8px;overflow:hidden}
.vzor-kroky{height:100%;padding:0!important;margin:0;list-style:none;display:flex!important;gap:0!important;justify-content:space-evenly;align-items:center;background:linear-gradient(90deg,#fff 0 26px,transparent 0) 0 82%/52px 4px repeat-x}.vzor-kroky::before{display:none}.vzor-kroky>li::before{position:static!important}
.manual .vzor-papir{position:absolute;left:14%;top:16%;width:72%;padding:18px 6px 6px}.vzor-papir img{display:block;width:100%}
.manual .vzor-zed{height:36mm;margin:0;padding:0;list-style:none;grid-template-columns:1fr 1fr;gap:8px}.manual .vzor-zed>li{padding:0;display:grid;place-items:center}.manual .vzor-zed>li::before{inset:5px;border-width:2px}.manual .vzor-zed>.zed-obrys::before{inset:0}.manual .vzor-zed h3{font-size:18px;margin:4px 0 0}
.vzor-schody{display:grid;grid-template-columns:repeat(3,1fr);align-items:end;height:36mm}.vzor-schody span{padding:12px 12px 0;border-radius:8px 8px 0 0;font-weight:800;font-size:16px}
.vzor-kniha{display:grid;grid-template-columns:38% 1fr;border:1px solid var(--color-linka)}.vzor-kniha b{padding:18px 14px;background:var(--color-nebe);font-size:19px}.vzor-kniha i{margin:22px 18px;background:repeating-linear-gradient(var(--color-linka) 0 6px,transparent 6px 17px)}
.vzor-sklo img{width:100%;height:100%;object-fit:cover;object-position:50% 70%}.vzor-sklo span{position:absolute;right:12px;bottom:12px;padding:16px 18px 13px;border-radius:8px;background:rgba(10,26,58,.86);border:1px solid rgba(255,255,255,.25);color:#fff;font-weight:700}
@page{size:A4 landscape;margin:0}`

const manual = () => `<div class="manual">
<section class="list-a4 titul"><img src="${obrazek('public/fotky/uvod-cesta.webp', 'webp')}" alt=""><div class="sloupky"><h1 class="cedule">Grafický manuál</h1></div><footer><img src="${logo('znak-cerne')}" alt="CodeKom" style="height:10mm"><span>Vzhled webu, dokumentů a tiskovin CodeKom</span></footer></section>

<section class="list-a4"><h2>Vypadáme jako věci, které obec zná</h2>
<div class="sl2"><div><p style="font-size:19px;margin-bottom:6mm">CodeKom nevypadá jako technologická firma. Vypadá jako náves: smaltovaná cedule na úřadě, prosklená vývěska, patníky u silnice, žlutá směrovka. Starosta to pozná dřív, než začne číst.</p>
<h3>Podle čeho se rozhodovat</h3><ul class="pravidla"><li>Každý výrazný prvek má předlohu v obci. Když ji nemá, nepotřebujeme ho.</li><li>Na stránce je jedna výrazná věc. Zbytek je klidný text.</li><li>Ukazujeme skutečné obrazovky, ne symboly a ilustrace.</li><li>Čte to i člověk, kterému je sedmdesát. Text má aspoň 18&nbsp;px a kontrast aspoň 4,5 : 1.</li></ul></div>
<div><img class="snimek" src="${obrazek('public/produkt/sprava-deska.webp', 'webp')}" alt=""><p style="margin-top:10px;font-size:13.5px">Obrazovka z ukázky obce Javoří Lhota. Obec je smyšlená, produkt je skutečný.</p></div></div><p class="cislo">2</p></section>

<section class="list-a4"><h2>Značka</h2>
<div class="sl3"><div class="plocha-loga"><img src="${logo('logo-cerne')}" alt=""></div><div class="plocha-loga" style="background:var(--color-noc)"><img src="${logo('logo-bile')}" alt=""></div><div class="plocha-loga"><img src="${logo('znak-cerne')}" alt=""></div></div>
<div class="sl2" style="margin-top:9mm"><div><h3>Jak ji použít</h3><ul class="pravidla"><li>Jen černá na světlé, nebo bílá na tmavé.</li><li>Kolem nechte volné místo aspoň na šířku jedné čáry rámečku.</li><li>Monogram s rámečkem nejméně 24 px na výšku. Menší jen jako písmena CK.</li><li>Na webu obce je CodeKom jen v patičce. Hlavní je znak a název obce.</li></ul></div>
<div><h3>Co s ní nedělat</h3><ul class="pravidla"><li>Nepřebarvovat, nedávat do modré ani žluté.</li><li>Nenatahovat, neotáčet, nepřidávat stín ani přechod.</li><li>Nedávat na fotku. Podklad je vždy jednobarevný.</li><li>Nepřekreslovat. Soubory jsou v brand/svg.</li></ul></div></div><p class="cislo">3</p></section>

<section class="list-a4"><h2>Barvy</h2>
<div class="barvy">${BARVY.map(([klic, nazev, kde, na]) => `<div><div class="barva" style="background:${promenna(klic)};color:${na}"><span>${nazev}</span><span>${promenna(klic)}</span></div><p>${kde}<br>Kontrast s ${na === '#ffffff' ? 'bílou' : 'tmavým textem'} ${kontrast(promenna(klic), na)} : 1</p></div>`).join('')}</div>
<p style="margin-top:7mm;max-width:180mm">Stránka se skládá z pásů přes celou šířku: bílá, nebe, noční modrá a zelený filc. Žlutá směrovka na konci stránky říká, co udělat dál. Kontrast v tomhle listu počítá skript z barev, které jsou na webu.</p><p class="cislo">4</p></section>

<section class="list-a4"><h2>Písmo</h2>
<div class="sl2"><div class="vzorky"><p style="font-size:44px;font-weight:800;line-height:1.1">Úřední deska<span>cedule 44 až 60 px, na telefonu 31 px, řez 800</span></p><p style="font-size:34px;font-weight:800;line-height:1.15">Co obec dodá<span>nadpis 52 px, na telefonu 32 px</span></p><p style="font-size:22px;font-weight:800">Kdo o nákupu rozhoduje?<span>podnadpis 22 px</span></p><p style="font-size:18px">Dokument, který už visel, nejde smazat.<span>text 18 px, řez 400</span></p><p style="font-size:14px">Platí ke 4. 11. 2026<span>nejmenší text 14 px</span></p></div>
<div><h3>Overpass</h3><p style="margin-bottom:5mm">Vychází z písma na dálničních značkách, proto sedí k cedulím a dobře se čte zdálky. Je zdarma s otevřenou licencí a na webu běží z našeho serveru.</p><ul class="pravidla"><li>Jedno písmo na všechno. Rozdíl dělá velikost a řez.</li><li>Nadpis začíná velkým písmenem a pokračuje malými, nikdy celý verzálkami.</li><li>Řádek má nejvýš 75 znaků.</li><li>Ceny a čísla píšeme s pevnou mezerou: 1 490 Kč.</li></ul></div></div><p class="cislo">5</p></section>

<section class="list-a4"><h2>Prvky a jejich předlohy</h2>
<div class="sl3" style="row-gap:7mm">
<div class="prvek"><div class="cedule">Ceník</div><p><b>Smaltovaná cedule.</b> Titulek podstránky, jen název. Stojí na sloupcích v krajině, jedna na stránku.</p></div>
<div class="prvek"><div class="smerovka"><b style="font-size:21px;line-height:1.2">Napište nám</b></div><p><b>Směrovka u cesty.</b> Poslední prvek stránky, říká jeden další krok.</p></div>
<div class="prvek"><div class="znacka-obce" style="margin:0;width:100%"><span style="font-size:26px">Neznámá Lhota</span><svg viewBox="0 0 400 130" preserveAspectRatio="none"><line x1="14" y1="118" x2="386" y2="12" pathLength="1"/></svg></div><p><b>Konec obce.</b> Jen stránka 404.</p></div>
<div class="prvek"><div class="prirucka"><div class="prosa"><ol><li>V menu zvolte „Úřední deska“.</li><li>Vyplňte název.</li></ol></div></div><p><b>Číslo popisné.</b> Jen kroky, na kterých záleží v pořadí.</p></div>
<div class="prvek"><div class="desky desky-tahak"><h2>Tahák k počítači</h2><span>1 strana A4</span></div><p><b>Desky.</b> Příručka nebo dokument, který jde otevřít.</p></div>
<div class="prvek"><div class="tabulka-dveri" style="padding:22px 24px 14px"><p class="tabulka-dveri-nazev" style="margin:0;font-size:21px">CodeKom</p><ul style="padding:0;margin:0"><li><span>Úřední hodiny</span></li></ul></div><p><b>Tabulka u dveří.</b> Kontakty a kdy nás zastihnete.</p></div>
</div>
<div style="display:flex;gap:14px;align-items:center;margin-top:7mm"><span class="tlacitko">Sestavit poptávku</span><span class="tlacitko-obrys">Kontakt</span><p style="font-size:13.5px">Tlačítko říká, co se stane. Je vysoké aspoň 44 px a plné je na obrazovce jen jedno.</p></div><p class="cislo">6</p></section>

<section class="list-a4"><h2>Stránka je cesta obcí</h2>
<p style="max-width:200mm;margin-bottom:6mm">Návštěvník přijede kolem cedule, projde kolem vývěsky a na konci ho směrovka pošle dál. Každý typ obsahu má svůj prvek, proto nikde nejsou řady stejných karet.</p>
<div class="sl3" style="row-gap:6mm">
<div class="prvek"><div class="vzor" style="background:var(--color-asfalt)"><ol class="kroky vzor-kroky"><li></li><li></li><li></li></ol></div><p><b>Silnice s patníky.</b> Postup, kde záleží na pořadí: od výběru šablony ke spuštění.</p></div>
<div class="prvek"><div class="vzor pas-deska"><div class="praxe-papir vzor-papir"><img src="${obrazek('public/produkt/sprava-deska.webp', 'webp')}" alt=""></div></div><p><b>Nástěnka.</b> Obrazovka produktu připíchnutá na zeleném filcu, vedle ní telefon.</p></div>
<div class="prvek"><ul class="zed vzor-zed"><li class="zed-modra"><h3>Web</h3></li><li class="zed-bila"><h3>Úřad</h3></li><li class="zed-zluta"><h3>Budovy</h3></li><li class="zed-obrys"><h3>Příprava</h3></li></ul><p><b>Zeď s cedulemi.</b> Moduly. Co připravujeme, má jen čárkovaný obrys.</p></div>
<div class="prvek"><div class="vzor-schody"><span style="background:var(--color-nebe);height:48%">Základ</span><span style="background:var(--color-smalt);color:#fff;height:74%">Pokročilý</span><span style="background:var(--color-noc);color:#fff;height:100%">Advance</span></div><p><b>Schody.</b> Úrovně editoru. Vyšší schod umí všechno, co nižší.</p></div>
<div class="prvek"><div class="vzor vzor-kniha"><b>Kroky</b><i></i></div><p><b>Obecní kronika.</b> Textová stránka: vlevo modrý okraj s nadpisy, vpravo text.</p></div>
<div class="prvek"><div class="vzor vzor-sklo"><img src="${obrazek('public/fotky/uvod-cesta.webp', 'webp')}" alt=""><span>Text na fotce</span></div><p><b>Tmavé sklo.</b> Pod každým textem, který leží na fotce. Stejně tak záhlaví a vývěska.</p></div>
</div><p class="cislo">7</p></section>

<section class="list-a4"><h2>Obrazovky a fotky</h2>
<div class="sl2"><div><img class="snimek" src="${obrazek('public/produkt/navod-krize.webp', 'webp')}" alt=""></div><div><h3>Obrazovky produktu</h3><ul class="pravidla"><li>Světlý vzhled, čeština, smyšlená obec Javoří Lhota.</li><li>Nikdy data skutečné obce nebo skutečných lidí.</li><li>Pod obrázkem je, co na něm je a kde to najít.</li></ul><h3 style="margin-top:7mm">Fotky</h3><ul class="pravidla"><li>Snímky z umělé inteligence mají v rohu odznak AI a popis pro čtečku.</li><li>Fotka cesty je jen za cedulí: na úvodu, v titulku podstránek a na stránce 404. Jinam patří produkt.</li><li>Jakmile budou skutečné fotky z obcí, nahradí snímky z umělé inteligence.</li></ul></div></div><p class="cislo">8</p></section>

<section class="list-a4"><h2>Jak píšeme</h2>
<div class="sl2" style="gap:5mm 12mm">${[
  ['Inovativní platforma pro digitalizaci veřejné správy', 'Web, úřední deska a aplikace pro obce'],
  ['Revoluční řešení šité na míru', 'Vyberete si jednu z 23 šablon a pošlete znak obce'],
  ['Zjistit více', 'Příručka pro starostu'],
  ['Něco se pokazilo', 'Tuhle stránku jsme nenašli'],
]
  .map(([ne, ano]) => `<div class="ne"><b>Takhle ne</b>${ne}</div><div class="ano"><b>Takhle ano</b>${ano}</div>`)
  .join('')}</div>
<ul class="pravidla" style="margin-top:7mm;columns:2;column-gap:12mm"><li>Vykáme a píšeme, co má člověk udělat.</li><li>Každá cena má „od“, bez DPH a datum, ke kterému platí.</li><li>Co není hotové, je v části „Co připravujeme“.</li><li>Tvrzení o produktu má zdroj v registru tvrzení.</li></ul><p class="cislo">9</p></section>

<section class="list-a4"><h2>Čemu se vyhýbáme</h2>
<p style="max-width:180mm;margin-bottom:6mm">Tyhle věci dělají z webu šablonu, kterou už každý viděl. Když se některá objeví, hledejte místo ní předlohu z obce.</p>
<ul class="pravidla" style="columns:2;column-gap:12mm">${['Popisek verzálkami nad nadpisem', 'Číslování 01, 02, 03 tam, kde nejde o postup', 'Dlaždice s velkými čísly a malým popiskem', 'Barevné záře a text s přechodem', 'Stejné karty se stejným stínem na všechno', 'Šipky v odkazech a tlačítkách', 'Vyjíždění sekcí při posunu', 'Ikona v kroužku nad každým odstavcem', 'Zvýraznění jednoho slova v nadpisu barvou', 'Fotka z umělé inteligence jako výplň'].map((t) => `<li>${t}</li>`).join('')}</ul>
<div class="ano" style="margin-top:9mm;max-width:180mm"><b>Před zveřejněním</b>Odstraňte jednu věc, která na stránce nic neříká. Potom zkontrolujte telefon na šířku 320 px, ovládání klávesnicí a vypnuté animace.</div><p class="cislo">10</p></section>
</div>`

const cenik = cti('obsah/prezentace/cenik.md')
const tabulkaWebu = cenik.slice(cenik.indexOf('| Úroveň webu |'), cenik.indexOf('\n\n', cenik.indexOf('| Úroveň webu |')))
const udaj = (promennaProstredi) => process.env[promennaProstredi]?.trim() || null
const LETAK_CSS = `${CSS_WEBU}
*{box-sizing:border-box}body{margin:0;font-size:14.5px;line-height:1.42}p,h1,h2,ul{margin:0}
.letak{width:210mm;height:296mm;padding:11mm 15mm 10mm;overflow:hidden;display:flex;flex-direction:column;gap:5.5mm}
.letak .cedule{width:100%;font-size:38px;padding:30px 38px 21px}.letak h2{font-size:19px;margin-bottom:4px;text-wrap:nowrap}
.letak .dva{display:grid;grid-template-columns:1.75fr 1fr;gap:8mm;align-items:center}.letak img.snimek{width:100%;border:1px solid var(--color-linka);border-radius:8px}
.letak .telefon-foto{height:66mm;justify-self:center;border:5px solid #15181d;border-radius:20px}
.letak .tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7mm}
.letak table{width:100%;border-collapse:collapse;font-size:15px}.letak th,.letak td{text-align:left;padding:6px 8px 3px 0;border-bottom:1px solid var(--color-linka)}.letak thead th{border-bottom:2px solid var(--color-noc)}.letak td:not(:first-child){font-weight:700}
.letak .smerovka{--spicka:52px;margin:auto 0 0;padding:24px 78px 20px 30px;grid-template-columns:1fr 1fr;gap:26px;align-items:end}.radek{border-bottom:1.5px solid #15181d;min-height:34px;padding-top:9px;font-weight:700}.letak .drobne{font-size:12.5px;color:var(--color-sediva)}
@page{size:A4;margin:0}`
const kontakt = (nazev, hodnota) => `<p class="radek">${nazev}: ${hodnota ? esc(hodnota) : ''}</p>`
const letak = () => `<main class="letak"><h1 class="cedule">Web, úřední deska a&nbsp;aplikace pro&nbsp;vaši obec</h1>
<div class="dva"><img class="snimek" src="${obrazek('public/produkt/sprava-deska.webp', 'webp')}" alt="Vyvěšení dokumentu na úřední desku v administraci"><img class="telefon-foto" src="${obrazek('public/produkt/telefon-deska.webp', 'webp')}" alt="Úřední deska v telefonu občana"></div>
<div class="tri"><div><h2>Vyvěsíte dokument</h2><p>Vyplníte název a den sejmutí. Co na desce viselo, zůstane v záznamu.</p></div><div><h2>Občan to má v telefonu</h2><p>Dokument je hned na webu i v aplikaci. Nic nepíšete dvakrát.</p></div><div><h2>Zvládne to jeden člověk</h2><p>Úroveň Základ je navržená pro člověka, který má na web jednu až dvě hodiny týdně.</p></div></div>
<div><h2>Kolik to stojí měsíčně</h2>${marked.parse(tabulkaWebu)}<p class="drobne" style="margin-top:6px">Bez DPH, k tomu jednorázové nasazení od 4 900 Kč. Orientační cena, přesnou pošleme v nabídce. Platí ke 4. 11. 2026.</p></div>
<div class="tri"><p><b>30 dní na zkoušku.</b> Když v té době smlouvu vypovíte, vrátíme celou zaplacenou cenu.</p><p><b>Doména je vaše.</b> Vždy ji registrujeme na obec.</p><p><b>Odejít můžete kdykoli.</b> Data si stáhnete zdarma, i se záznamy o vyvěšení.</p></div>
<div class="smerovka"><div><h2 style="font-size:28px">Napište nám</h2><p>Ukázka webu, ceník s kalkulačkou a příručky:<br><b>${ADRESA.replace(/^https:\/\//, '')}</b></p></div><div>${kontakt('Telefon', udaj('FIRMA_TELEFON'))}${kontakt('E-mail', udaj('FIRMA_EMAIL'))}</div></div></main>`

const bezOkraju = { preferCSSPageSize: true, displayHeaderFooter: false, margin: { top: 0, bottom: 0, left: 0, right: 0 } }
const vysledky = await sProhlizecem((vytiskni) =>
  Promise.all([
    ...['obchodni-prirucka', 'sprava-webu'].map(async (klic) => {
      const d = nactiKapitoly(`docs/prirucky/${klic}.md`, klic)
      return { soubor: `${klic}.pdf`, ...(await vytiskni(join(SLOZKA, `${klic}.pdf`), d.nazev, htmlPrirucky(d), { css: CSS })) }
    }),
    vytiskni(join(SLOZKA, 'graficky-manual.pdf'), 'Grafický manuál', manual(), { css: MANUAL_CSS, pdf: bezOkraju }).then((v) => ({ soubor: 'graficky-manual.pdf', ...v })),
    vytiskni(join(SLOZKA, 'letak-pro-obec.pdf'), 'CodeKom pro vaši obec', letak(), { css: LETAK_CSS, pdf: bezOkraju }).then((v) => ({ soubor: 'letak-pro-obec.pdf', ...v })),
  ]),
)
console.log(vysledky.map((v) => `${v.soubor} ${v.velikostKb} kB, ${v.stran} stran`).join('\n'))
