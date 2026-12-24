---
title: "Co CodeKom umí: web, úřední deska, aplikace a úřad"
description: "Pět modulů pro obec: web s elektronickou úřední deskou, aplikace pro občany, digitální úřad, chytré budovy a AI asistent. U každého píšeme i to, co nedělá."
adresa: "/co-umime"
---

{/* Odkazy: #demo = NEXT_PUBLIC_DEMO_URL, #aplikace = NEXT_PUBLIC_APP_DEMO_URL. Bez vyplněné proměnné se odkaz nezobrazí. */}

# Co CodeKom umí

CodeKom je jeden systém pro web obce, úřední desku, aplikaci pro občany, služby úřadu a obecní budovy. Obec si vybere, které moduly chce, a další může přidat později. U každého modulu píšeme, komu pomáhá, co dělá a co nedělá.

## Web a úřední deska

Pro starostu, účetní a každého, kdo web obce spravuje.

- Web podle jedné z 23 šablon, každá ve 3 barevných variantách. Obsah píšete do míst, která k tomu šablona má, takže vzhled nejde rozbít.
- Vlastní podstránky, třeba o spolcích, škole nebo historii obce. Vyberete, jestli má být na stránce text, rozcestník nebo kontakty, a kam na webu patří. Odkaz se tam přidá sám.
- Hlavní menu, ve kterém položky přejmenujete a přeskládáte. Od úrovně Pokročilý do něj přidáte i vlastní podstránky.
- Úvodní stránka podle šablony, nebo od úrovně Pokročilý vlastní z bloků. Název obce zůstává první a úřední deska, nejčastější úkony a kontakt na úřad z ní nejdou odebrat.
- Povinně zveřejňované informace ve struktuře podle vyhlášky č. 515/2020 Sb.
- Elektronická úřední deska s evidencí vyvěšení a sejmutí. Dokument, který už na desce visel, nejde smazat a každá změna se uloží jako nová verze.
- Po posledním dni vyvěšení dokument přejde do archivu, nebo z webu zmizí, je-li označený „Po sejmutí nezveřejňovat“. To je výchozí volba.
- Přístupnost: web stavíme podle WCAG 2.2 AA, obrázek bez popisu editor neuloží a barevné varianty šablon mají ověřený kontrast. Každý web má prohlášení o přístupnosti.

Editor má tři úrovně. Základ: píšete obsah. Pokročilý: skládáte stránky. Advance: upravujete skoro vše. Podrobnosti jsou v [ceníku](/cenik).

Co nedělá: nenahrazuje spisovou službu obce. Systém lhůty na desce hlídá a upozorní na ně, za obsah dokumentů a za dodržení lhůt ale odpovídá obec.

[Prohlédnout živou ukázku Javoří Lhoty](#demo)

## Aplikace pro občany

Pro občany a chalupáře, kteří chtějí vědět, co se v obci děje, a pro starostu, který potřebuje rychle předat zprávu.

- Jedna aplikace CodeKom s rolemi občan a úřad. Občan si vybere svou obec, úředník se přihlásí účtem z administrace.
- Hlášení obce do mobilu: oznámení a hlášení rozhlasu napsané textem, i pro jednotlivé části obce.
- Krizová hlášení: vždy jen jedno, to nejzávažnější. Úroveň je napsaná slovem a krizovou situaci nejde v aplikaci zavřít.
- Krizové hlášení vydává jen správce obce. Redaktor může připravit koncept.
- Obsah obce a krizová hlášení si přečtete i bez účtu. Závadu nahlásíte taky bez účtu.

Upozornění na zamčenou obrazovku telefonu a účet občana připravujeme.

Co nedělá: nenahrazuje varovný systém IZS, sirény ani obecní rozhlas. Oznámení nemusí dojít, například při vypnutém telefonu nebo výpadku sítě, proto má obec vždy i jiný kanál.

[Vyzkoušet aplikaci](#aplikace)

## Digitální úřad

Pro občany, kteří chtějí věci vyřídit bez cesty na úřad, a pro úřad, který nechce přepisovat papíry.

- Místní poplatky, například za odpad a ze psů, s QR platbou.
- Rezervace sálu a dalších prostor se schválením obcí.
- Hlášení závad s fotkou a popisem místa. Občan dostane číslo a sleduje, jak se hlášení řeší.
- Průvodce životními situacemi: co vyřídíte online, kdy musíte na úřad a co proběhne samo.
- Peníze občanů jdou přímo na účet obce. CodeKom peníze nikdy nedrží.

Každá online služba má na stránce i cestu přes úřad: telefon, úřední hodiny a adresu.

Co nedělá: nenahrazuje spisovou službu ani účetnictví obce, napojení na ně připravujeme. Hlášení závady není úřední podání podle správního řádu. Přihlášení Identitou občana připravujeme, podmínky napojení ještě ověřujeme.

## Chytré budovy

Připravujeme. Modul ještě neběží, tady je, co bude umět. Zatím přijímáme zájem obcí, objednat ho nejde.

Pro obec, která předává klíče od sálu osobně a nechce topit v prázdných budovách, a pro správce budov.

- Topení po místnostech podle týdenního plánu a podle rezervací. Sál se před akcí předtopí.
- Zámek s časově omezeným kódem pro nájemce a záznam vstupů.
- Upozornění na mráz v budově, únik vody, otevřené okno a slabou baterii.
- Přehled spotřeby elektřiny po budovách.

Brána v budově řídí topení a čidla i bez internetu. U zámků to záleží na zařízení, v katalogu je u každého uvedeno, zda funguje bez internetu. Ochrana proti mrazu nezávisí na cloudu. Zámek jde vždy otevřít klíčem.

Úsporu energie chceme měřit. Kolik obec ušetří, napíšeme až z vlastních naměřených dat z budov.

Co nedělá: nenahrazuje certifikované požární a zabezpečovací systémy. Zařízení do budov a jejich montáž nejsou součástí měsíční ceny. Ruční zálohu, tedy klíč a ovládání topení na místě, zajišťuje obec. Aplikace budovy v první verzi jen zobrazuje, ovládání na dálku přibude později a bude vyžadovat zvláštní oprávnění.

## AI asistent

Připravujeme. Asistent zatím neodpovídá v žádné obci. Než ho pustíme, budou platit tahle pravidla.

Pro občany, kteří se ptají i mimo úřední hodiny, a pro úřad, který odpovídá pořád na stejné otázky.

- Asistent vždy řekne, že je umělá inteligence. Vyžaduje to čl. 50 nařízení o umělé inteligenci (AI Act), který platí od 2. 8. 2026.
- Odpovídá jen z dokumentů obce a u odpovědi uvede, odkud ji má.
- Dotazy neukládá k jménu ani k účtu a netrénuje se na nich.
- Poběží na serveru v České republice.

Asistent bude součástí úrovně Advance.

Co nedělá: není úředník. Jeho odpověď není právní rada, rozhodnutí obce ani závazný slib. Může se splést, proto u důležitých věcí odkáže na úřad.

## Co připravujeme

Kromě Chytrých budov a AI asistenta chystáme i tyhle věci, hotové zatím nejsou. Napište, která by se vám hodila, v nabídce uvedeme, jestli a kdy ji dodáme.

### Editor webu

- Naplánované zveřejnění: článek se v daný den ukáže a po termínu sám skryje.
- Obnovení starší verze stránky.
- Návrhy textu od umělé inteligence: zkrácení článku, verze v prostém jazyce, popis obrázku a oprava pravopisu.
- Vlastní kód na stránce, oddělený tak, aby nerozbil zbytek webu.
- Fotogalerie z akcí a další bloky, například formulář, tabulka, časová osa nebo odpočet.
- Opakované bloky, třeba kontakt na úřad na více stránkách najednou.
- Jazykové verze webu.
- Kontrola přístupnosti celé stránky před zveřejněním. Dnes editor hlídá popis obrázků a kontrast barev.
- Role schvalovatel a úřední deska, vlastní role po sekcích webu a vícestupňové schvalování.
- Video kurz pro redaktory.

### Rozpočet a účetnictví

- Rozpočet obce načtený z účetního programu.
- Upozornění na termíny rozpočtu a závěrečného účtu.
- Participativní rozpočet: občané navrhují a vybírají, co se v obci postaví.
- Napojení na spisovou službu a účetnictví.

### Čidla a doprava

- Hladina potoka, kvalita ovzduší, teplota vozovky a vlhkost půdy z čidel v obci (sítě LoRaWAN a NB-IoT).
- Sypače a traktory na mapě: občan vidí, které ulice jsou protažené.
- Volná místa na parkovištích a stav nabíjecích stanic.
- Odjezdy autobusů a vlaků se zpožděním.

### Sousedé

- Půjčovna obecního nářadí: štípačka, elektrocentrála, party stan nebo pivní set.
- Bazar a darovna pro přebytky ze zahrady a věci za odvoz.
- Spolujízda do práce a do školy.
- Brigády: obec nebo spolek napíše, kde potřebuje pomoc, a lidé se přihlásí.
- Body za nahlášenou závadu, včas zaplacený poplatek nebo brigádu, například na vstup na koupaliště.

### Obecní majetek

- Obecní byty: pořadník, žádosti a parcely k prodeji.
- Výroba elektřiny z obecní fotovoltaiky pro energetické společenství.
- Pasport hřbitova s upozorněním na konec nájmu hrobu.

### Bezpečí a zastupitelé

- Webkamery na obecních budovách. Obličeje a registrační značky se před zveřejněním rozmažou. Zařízení jsou v [katalogu](/katalog).
- Mapa defibrilátorů (AED) i s tím, jestli je budova zrovna otevřená.
- Ztráty a nálezy včetně odchycených zvířat.
- Neveřejná část pro zastupitele: podklady k jednání, diskuze a historie hlasování.
- Otevřená data obce přes API pro vývojáře.

## Co neděláme s daty obce

Dokumenty a osobní údaje obce nepoužíváme pro vlastní účely, neprodáváme je a netrénujeme na nich obecné modely umělé inteligence. Podrobnosti jsou na stránce [Bezpečnost a právo](/bezpecnost-a-pravo).
