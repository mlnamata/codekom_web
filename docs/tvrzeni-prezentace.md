# Registr tvrzení prezentačního webu

Vygenerováno skriptem `scripts/tvrzeni-z-obsahu.mjs` z `obsah/prezentace/tvrzeni.md`. Ručně needitujte, upravte zdroj a spusťte skript znovu.

Stavy:

- `overeno`: údaj odpovídá zdroji, který jsme k uvedenému dni přečetli (text předpisu, vzorová smlouva, záznam rozhodnutí, data ukázky).
- `orientacni`: cena z návrhu platformy. Na webu stojí vždy se štítkem „orientační cena, přesnou pošleme v nabídce“ a s datem, ke kterému platí.
- `hypoteza`: vlastnost produktu podle návrhu, která ještě není postavená nebo změřená, nebo obecná zkušenost bez zdroje. Na webu je popsaná jako to, jak CodeKom navrhujeme.
- `neovereno`: zdroj jsme nepřečetli nebo údaj chybí. V textu je označený `[OVĚŘIT]`.

Zkratky zdrojů: A, B, D = části `docs/pravni-dokumenty.md` (návrhy ke kontrole advokátem). ZPL = konsolidované znění na zakonyprolidi.cz, přečtené 4. 11. 2026; před nasazením nahradit odkazem na e-Sbírku.

## Ceny

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| Web Základ od 590 / 990 / 1 690 Kč měsíčně bez DPH (do 500 / 500–2 000 / 2 000–10 000 obyvatel) | cenik, uvod, faq | docs/navrh-platformy/04-admin-editor.md, 01-navrh-platformy.md | 2026-11-04 | orientacni |
| Web Pokročilý od 890 / 1 490 / 2 490 Kč měsíčně bez DPH | cenik | docs/navrh-platformy/04-admin-editor.md, 01-navrh-platformy.md | 2026-11-04 | orientacni |
| Web Advance od 1 490 / 2 290 / 3 790 Kč měsíčně bez DPH | cenik | docs/navrh-platformy/04-admin-editor.md, 01-navrh-platformy.md | 2026-11-04 | orientacni |
| Digitální úřad od 600 / 1 000 / 2 000 Kč měsíčně bez DPH | cenik | docs/navrh-platformy/01-navrh-platformy.md | 2026-11-04 | orientacni |
| Chytré budovy od 390 Kč měsíčně za budovu | cenik | docs/navrh-platformy/01-navrh-platformy.md | 2026-11-04 | orientacni |
| AI hlasový bot na telefonní lince za 0,15 Kč za sekundu hovoru bez paušálu, účtuje se po sekundách | cenik | docs/odhad-hlasovy-bot.md (odhad nákladů, [OVĚŘIT] proti ceníkům dodavatelů) | 2026-11-04 | orientacni |
| Paušály hlasového bota: Malý 490 Kč / 6 000 s / další 0,12 Kč, Střední 1 290 Kč / 18 000 s / další 0,10 Kč, Velký 2 990 Kč / 48 000 s / další 0,08 Kč, měsíčně bez DPH | cenik | docs/odhad-hlasovy-bot.md (odhad nákladů, [OVĚŘIT] proti ceníkům dodavatelů) | 2026-11-04 | orientacni |
| Hlasový bot na začátku hovoru ohlásí, že je AI, odpovídá jen z dokumentů obce, přepojí na úřad, mimo úřední hodiny řekne úřední hodiny a telefon | cenik | CLAUDE.md codecom, pravidla 4 a 6; čl. 50 AI Actu; zadání 4. 11. 2026 | 2026-11-04 | orientacni |
| Kalkulačka počítá jednorázově nasazení a hodiny experta za 750 Kč, u hlasového bota ukáže předběžnou cenu nejlevnější varianty mimo součet | cenik | src/lib/cenik.ts, zadání zakladatele 4. 11. 2026 | 2026-11-04 | orientacni |
| Digitální doplňky a jejich ceny od: AI kontrola osobních údajů 290 Kč, přístupné PDF 390 Kč, AI asistent pro Základ a Pokročilý 490 Kč, přenos zastupitelstva 490 Kč, hlášení rozhlasu hlasem 290 Kč, jazykové verze 290 Kč za jazyk, svoz odpadu 190 Kč, statistiky bez cookies 190 Kč, energetický report 290 Kč, zimní technika 190 Kč za vozidlo měsíčně; AI zápis 390 Kč za jednání, zpravodaj 690 Kč za číslo, kronika 25 Kč za stranu, audit přístupnosti 3 900 Kč ročně, vše bez DPH | cenik | docs/vylepseni-2026-11.md, odhad z tržních cen [OVĚŘIT], zadání zakladatele 9. 11. 2026 | 2026-11-09 | orientacni |
| Kalkulačka uvede zájem o připravované služby zvlášť a do ceny je nepočítá, nastavení ukládá jen do adresy stránky a umí vytisknout výpočet | cenik | src/komponenty/KalkulackaCeniku.tsx | 2026-11-09 | overeno |
| Katalog zařízení: Danfoss Ally, Shelly BLU TRV a BLU Gateway Gen3, Shelly Pro EM / Pro 3EM, Nuki Smart Lock Pro 5. gen. a Keypad 2.0, Salto KS, HA Connect ZBT-2, mini PC s HA OS, čidla Zigbee; standard a provoz bez internetu | katalog | codecom prompty/04-iot-budovy.md; poznámky [OVĚŘIT] tamtéž, ceny [DOPLNIT] | 2026-11-04 | orientacni |
| Velikostní pásma obcí do 500, 500–2 000, 2 000–10 000 obyvatel | cenik, pro-koho, ukazky | docs/navrh-platformy/01-navrh-platformy.md | 2026-11-04 | overeno |
| Základ 3 uživatelé, Pokročilý 10, Advance neomezeně | cenik | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| Pokročilý 3 podweby, Advance bez omezení | pro-koho | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| Mobilní aplikace pro občany je ve všech úrovních | cenik | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| AI asistent je součástí úrovně Advance | cenik, co-umime, ukazky | docs/navrh-platformy/01-navrh-platformy.md, 04-admin-editor.md | 2026-11-04 | hypoteza |
| Změna šablony v úrovni Základ jednou ročně zdarma | ukazky | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| Rozdíl mezi roční a měsíční platbou | cenik | chybí, [DOPLNIT] | – | neovereno |
| Cena SMS kreditů (ceník: od 990 Kč za 1 000 SMS) a pomoci s dotacemi (ceník: od 4 500 Kč za žádost) | cenik, dotace | ceny jsou v ceníku od 4. 11. 2026, podklad k nim chybí [OVĚŘIT] | – | neovereno |
| Jednorázový poplatek za nasazení webu od 4 900 Kč bez DPH | cenik | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | orientacni |
| Hodinová sazba experta 750 Kč bez DPH pro individuální práce | cenik | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | orientacni |
| Katalog součástí pro chytrou obec od 1 490 Kč | cenik | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | orientacni |
| Doplňkové služby pro obce: archiv od 2 900 Kč, školení od 3 500 Kč | cenik | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | orientacni |
| Připravujeme (na webu označené jako připravované): editor webu: naplánované zveřejnění, obnovení starší verze, návrhy textu od AI, vlastní kód | co-umime, urovne | potvrdil zakladatel 23. 12. 2026: funkce nejsou hotové | 2026-12-23 | hypoteza |
| Připravujeme (na webu označené jako připravované): fotogalerie a další bloky, opakované bloky, jazykové verze, kontrola přístupnosti celé stránky, další role, video kurz, rozpočet z účetnictví, hlídání termínů rozpočtu a závěrečného účtu, participativní rozpočet, napojení na spisovou službu | co-umime, urovne | kód platformy codecom 2ebfad2 (apps/web/src/collections, hooks) a zkouška nad databází 24. 12. 2026: v systému nejsou | 2026-12-24 | overeno |
| Připravujeme (na webu označené jako připravované): senzorika, IoT a živá data: senzory, technika na mapě, parkování, odjezdy spojů | co-umime | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | hypoteza |
| Připravujeme (na webu označené jako připravované): komunitní sdílení: půjčovna nářadí, sousedský bazar, spolujízda, burza brigád | co-umime | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | hypoteza |
| Připravujeme (na webu označené jako připravované): správa majetku: obecní byty, komunitní energetika, digitální pasport hřbitova | co-umime | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | hypoteza |
| Připravujeme (na webu označené jako připravované): bezpečnost: registr nalezených zvířat, mapa AED, veřejné kamery podle GDPR | co-umime | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | hypoteza |
| Webkamery: dodávka a zapojení, snímek na webu obce a v řídicím panelu, rozmazání obličejů a SPZ | co-umime, katalog | požadavek zakladatele 5. 11. 2026, ukázka v codecom (bezpecnost.json, řídicí panel) | 2026-11-05 | hypoteza |
| Připravujeme (na webu označené jako připravované): portály a rozvoj: extranet zastupitelů, občanské body a developer API | co-umime | požadavek zakladatele 4. 11. 2026 | 2026-11-04 | hypoteza |

## Smlouva a podmínky

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| Smlouva na dobu neurčitou, výpověď kdykoli i bez udání důvodu | cenik, faq, uvod, o-nas | A čl. 6 odst. 1 a 2 | 2026-11-04 | overeno |
| Výpovědní doba 3 měsíce u roční licence, 1 měsíc u měsíčního předplatného, od prvního dne měsíce po doručení | cenik, faq | A čl. 6 odst. 2 | 2026-11-04 | overeno |
| Zkušební doba 30 dní, při výpovědi vrácení celé ceny do 14 dní | cenik, faq, uvod | A čl. 4 | 2026-11-04 | overeno |
| U roční licence vrácení poměrné části za celé měsíce po skončení výpovědní doby; měsíční předplatné se nevrací | cenik | A čl. 6 odst. 6 | 2026-11-04 | overeno |
| Roční licence: faktura předem, splatnost 30 dní, doklad do datové schránky; měsíčně kartou, doklad e-mailem | cenik, faq | A čl. 3 odst. 2 | 2026-11-04 | overeno |
| Ceny bez DPH, DPH podle zákona, je-li poskytovatel plátcem | cenik | A čl. 3 odst. 3 | 2026-11-04 | overeno |
| Prodlení nad 30 dní po upomínce: režim jen pro čtení, deska, krizová hlášení a export fungují dál | cenik, faq, uvod | A čl. 3 odst. 5 | 2026-11-04 | overeno |
| Zvýšení ceny nejvýš jednou ročně o inflaci podle ČSÚ, oznámení 2 měsíce předem, možnost výpovědi | cenik | A čl. 3 odst. 4 | 2026-11-04 | overeno |
| Export dat zdarma, za ukončení se nic neplatí | cenik, faq, uvod, prechod, o-nas | A čl. 6 a čl. 9 odst. 1 | 2026-11-04 | overeno |
| Po skončení smlouvy 30 dní jen pro čtení | cenik, faq, prechod | A čl. 9 odst. 2 | 2026-11-04 | overeno |
| Export obsahu v JSON a CSV, soubory v původní podobě, deska se záznamy | prechod, faq | A čl. 9 odst. 1 | 2026-11-04 | overeno |
| Při přechodu k jinému dodavateli až 8 hodin práce zdarma | prechod, faq | A čl. 9 odst. 4 | 2026-11-04 | overeno |
| Obec smí po skončení dál používat texty, fotografie a strukturu webu | prechod | A čl. 7 odst. 3 | 2026-11-04 | overeno |
| Doména je vždy registrovaná na obec | prechod, faq | A čl. 7 odst. 4 | 2026-11-04 | overeno |
| Podpora e-mailem a telefonem v pracovní dny 8–16 hodin, kritické chyby nepřetržitě | prechod, faq | A čl. 5 odst. 3 | 2026-11-04 | overeno |
| Reakce a obnovení: kritická do 1 hodiny / do 8 hodin, vysoká do 4 pracovních hodin / do 2 pracovních dnů, běžná do 1 pracovního dne | prechod, faq | A čl. 5, tabulka | 2026-11-04 | overeno |
| Měsíční dostupnost nejméně 99,5 %, při nižší odpočet z ceny | prechod | A čl. 5 odst. 1 a 2 | 2026-11-04 | overeno |
| Odpočet z další platby při nižší dostupnosti: pod 99,5 % je 10 % měsíční ceny, pod 99 % je 25 %, pod 97 % je 50 %; obec o odpočet požádá do 30 dní | obchodni-podminky | A čl. 5 odst. 2 | 2026-11-04 | overeno |
| Kterákoli strana může od smlouvy odstoupit při podstatném porušení, například při dostupnosti pod 97 % ve 2 měsících ze 3 po sobě jdoucích | obchodni-podminky | A čl. 6 odst. 5 | 2026-11-04 | overeno |
| Obchodní podmínky jsou součástí smlouvy, obec podepisuje jeden dokument | ke-stazeni | A, úvod | 2026-11-04 | overeno |
| Smlouva o zpracování je příloha č. 3 smlouvy o službě | ke-stazeni | A čl. 10, čl. 12 odst. 4 | 2026-11-04 | overeno |
| Zařízení v budovách nejsou součástí měsíční ceny | co-umime, cenik | A čl. 1 odst. 4; 01-navrh-platformy.md (hardware jednorázově) | 2026-11-04 | overeno |
| Ruční zálohu budovy (klíč, topení na místě) zajišťuje obec | co-umime | A čl. 5 | 2026-11-04 | overeno |
| Krizová hlášení nenahrazují varovný systém IZS, sirény ani obecní rozhlas | co-umime, bezpecnost-a-pravo | A čl. 5; CLAUDE.md pravidlo 2 | 2026-11-04 | overeno |
| Obec odpovídá za obsah dokumentů a dodržení lhůt na desce | co-umime, bezpecnost-a-pravo | A čl. 8 odst. 4 | 2026-11-04 | overeno |
| Hlášení závady není úřední podání podle správního řádu | co-umime | E čl. 3 odst. 3 | 2026-11-04 | overeno |
| Doručení oznámení v aplikaci nejde zajistit vždy (vypnutý telefon, výpadek sítě) | co-umime | E čl. 5 odst. 1 | 2026-11-04 | overeno |

## Osobní údaje a bezpečnost

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| U dat občanů je správcem obec, CodeKom zpracovatel podle čl. 28 GDPR; správcem jen u účtů v aplikaci a vlastního obchodu | bezpecnost-a-pravo, faq, ke-stazeni | B; docs/rozhodnuti.md 2. 11. 2026; CLAUDE.md | 2026-11-04 | overeno |
| Data v EU; Supabase v Irsku, region AWS eu-west-1 | bezpecnost-a-pravo, faq, uvod, o-nas | B příloha B2; region projektu ověřený v Supabase 24. 12. 2026; https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq | 2026-12-24 | overeno |
| Vercel v regionu Frankfurt a mechanismus předání mimo EU | bezpecnost-a-pravo | B příloha B2 („ověřit“) | – | neovereno |
| Push služby Google a Apple: kde jsou data, předání | bezpecnost-a-pravo | B příloha B2 („ověřit“) | – | neovereno |
| E-mailová služba v EU | bezpecnost-a-pravo | B příloha B2 („[EU]“, „ověřit“) | – | neovereno |
| AI asistent běží na serveru v ČR | co-umime, bezpecnost-a-pravo, uvod, o-nas, faq | docs/rozhodnuti.md 27. 10. 2026; B příloha B3 | 2026-11-04 | hypoteza |
| Předání mimo EU jen podle kapitoly V GDPR a jen podzpracovatelům z B2 | bezpecnost-a-pravo | B čl. 2 odst. 8 | 2026-11-04 | overeno |
| Nový podzpracovatel oznámen 30 dní předem, námitka do 30 dní, možnost výpovědi | bezpecnost-a-pravo | B čl. 3 | 2026-11-04 | overeno |
| Porušení zabezpečení oznámíme do 24 hodin | bezpecnost-a-pravo | B čl. 2 odst. 4 | 2026-11-04 | overeno |
| Audit jednou ročně, po incidentu kdykoli | bezpecnost-a-pravo | B čl. 2 odst. 6 | 2026-11-04 | overeno |
| Data obce nepoužíváme pro sebe, neprodáváme, netrénujeme na nich modely AI | bezpecnost-a-pravo, co-umime | B čl. 2 odst. 7 | 2026-11-04 | overeno |
| Po skončení export 30 dní, výmaz do 60 dní, ze záloh do 90 dní, písemné potvrzení | bezpecnost-a-pravo | B čl. 5 | 2026-11-04 | overeno |
| TLS 1.2 a novější, šifrované úložiště a zálohy | bezpecnost-a-pravo | B příloha B3 | 2026-11-04 | hypoteza |
| Dvoufázové přihlášení pro správce, zámek účtu po 5 neúspěšných pokusech | bezpecnost-a-pravo, prirucka-starosta, pro-koho | B příloha B3; testy administrace v repozitáři codecom, 23. 12. 2026 | 2026-12-23 | overeno |
| Oddělení dat obcí na úrovni databáze | bezpecnost-a-pravo | B příloha B3 | 2026-11-04 | hypoteza |
| Zálohy denně, uchování 30 dní, zkouška obnovy jednou za čtvrtletí | bezpecnost-a-pravo | B příloha B3 | 2026-11-04 | hypoteza |
| Text dotazu AI asistenta se uchovává 30 dní | bezpecnost-a-pravo | B příloha B1 („[30]“ v hranatých závorkách) | – | neovereno |
| Pověřence pro ochranu osobních údajů CodeKom nemusí mít | zasady-osobnich-udaju | D čl. 1 („ověřit“) | – | neovereno |
| Korespondence s obcemi 12 měsíců od posledního kontaktu | zasady-osobnich-udaju | D čl. 2 | 2026-11-04 | overeno |
| Faktury 10 let podle zákona o DPH, ostatní 3 roky po skončení smlouvy; čl. 6 odst. 1 písm. b) a c) GDPR | zasady-osobnich-udaju | D čl. 2 | 2026-11-04 | overeno |
| Odpověď na žádost do jednoho měsíce; ÚOOÚ, Pplk. Sochora 27, 170 00 Praha 7 | zasady-osobnich-udaju | D čl. 4; C čl. 5 | 2026-11-04 | overeno |
| Web nic nesbírá: žádný formulář, cookies, měření ani třetí strany | cookies, zasady-osobnich-udaju, kontakt | prompty/06-prezentacni-web.md; docs/rozhodnuti.md 4. 11. 2026 | 2026-11-04 | hypoteza |
| Živá ukázka ukládá jen cookie nutnou pro zvolenou šablonu a paletu | cookies | prompty/07-prototyp-webu.md; docs/brief-prototypy.md | 2026-11-04 | hypoteza |

## Předpisy

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| Obce jsou povinným subjektem podle zákona č. 99/2019 Sb. | bezpecnost-a-pravo, pristupnost | https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2019/99 (research/poznamky/web_obce_a_prodej.md) | 2026-11-03 | overeno |
| Metodický pokyn DIA požaduje EN 301 549 V3.2.1, tedy WCAG 2.1 AA | bezpecnost-a-pravo, pristupnost, faq, uvod | https://www.dia.gov.cz/wp-content/uploads/2023/06/Metodicky_pokyn_-_pristupnost_internetovych_stranek_a_mobilnich_aplikaci_v1-6-DIA.pdf | 2026-11-03 | overeno |
| Weby stavíme podle WCAG 2.2 AA | uvod, co-umime, bezpecnost-a-pravo, faq, pristupnost | CLAUDE.md, prompty 01, 06, 07 | 2026-11-04 | hypoteza |
| Obrázek bez popisu editor neuloží | uvod, co-umime, bezpecnost-a-pravo, faq, urovne | kód platformy codecom 2ebfad2 (apps/web/src/collections, hooks) a zkouška nad databází 24. 12. 2026 | 2026-12-24 | overeno |
| Barevné varianty šablon mají ověřený kontrast (všech 69 palet) | uvod, co-umime, bezpecnost-a-pravo, faq | codecom packages/tokeny/test/tokeny.test.ts | 2026-12-24 | overeno |
| Pro firmu CodeKom zákon č. 99/2019 Sb. povinný není | pristupnost | zákon č. 99/2019 Sb. § 3 (povinné subjekty), research | 2026-11-03 | overeno |
| Web CodeKom je v částečném souladu, úplný soulad až po testech a ručním průchodu | pristupnost | prompty/06-prezentacni-web.md (prohlášení o přístupnosti) | 2026-11-04 | hypoteza |
| Struktura povinně zveřejňovaných informací podle vyhlášky č. 515/2020 Sb. | uvod, co-umime | https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2020/515 | 2026-11-03 | overeno |
| Čl. 50 AI Actu (nařízení 2024/1689) platí od 2. 8. 2026, uživatel musí vědět, že mluví s AI | co-umime, bezpecnost-a-pravo | https://www.mondaq.com/uk/compliance/1826042/not-delayed-not-deferred-eu-ai-act-transparency-obligations-are-now-in-force (docs/pravni-dokumenty.md, Zdroje) | 2026-11-02 | overeno |
| Zda označení AI fotografií vyžaduje čl. 50 odst. 4 AI Actu | bezpecnost-a-pravo | prompty/06-prezentacni-web.md, overit | – | neovereno |
| Zákon č. 264/2025 Sb. o kybernetické bezpečnosti platí od 1. 11. 2025 | bezpecnost-a-pravo | docs/pravni-dokumenty.md, Zdroje (článek Lupa.cz o účinnosti zákona) | 2026-11-02 | overeno |
| Regulovanost obce se ověří kalkulačkou NÚKIB; součinnost, hlášení incidentu do 24 hodin, audit | bezpecnost-a-pravo | A čl. 10 odst. 3; docs/pravni-dokumenty.md, úvod | 2026-11-04 | overeno |
| Kapitola V GDPR (předávání do třetích zemí), čl. 28 GDPR (zpracovatel) | bezpecnost-a-pravo, faq, ke-stazeni | B čl. 2 odst. 8; nařízení (EU) 2016/679 | 2026-11-04 | overeno |
| § 89 odst. 3 zákona č. 127/2005 Sb.: ukládání do zařízení jen s předchozím souhlasem, výjimka pro technicky nezbytné a výslovně vyžádanou službu | cookies | ZPL https://www.zakonyprolidi.cz/cs/2005-127, znění k 1. 11. 2026 | 2026-11-04 | overeno |
| § 41 zákona č. 128/2000 Sb.: doložka o splnění podmínek platnosti právního jednání obce | ke-stazeni | ZPL https://www.zakonyprolidi.cz/cs/2000-128, znění 1. 1. 2026 až 31. 12. 2026; A, doložka | 2026-11-04 | overeno |
| § 99 odst. 3 zákona č. 128/2000 Sb.: rada se nevolí, má-li zastupitelstvo méně než 15 členů | ke-stazeni | ZPL https://www.zakonyprolidi.cz/cs/2000-128, znění 1. 1. 2026 až 31. 12. 2026 | 2026-11-04 | overeno |
| Kdo rozhoduje: starosta, rada nebo zastupitelstvo podle výše částky a vnitřní směrnice | ke-stazeni | prompty/06-prezentacni-web.md; research/poznamky/web_obce_a_prodej.md (vzor směrnice MV, nečten) | – | hypoteza |
| § 27 zákona č. 134/2016 Sb.: zakázka malého rozsahu na služby do 3 000 000 Kč bez DPH | ke-stazeni | ZPL https://www.zakonyprolidi.cz/cs/2016-134, znění 3. 4. 2025 až 31. 12. 2026 | 2026-11-04 | overeno |
| § 6 zákona č. 134/2016 Sb.: transparentnost, přiměřenost, rovné zacházení, zákaz diskriminace | ke-stazeni | ZPL https://www.zakonyprolidi.cz/cs/2016-134 | 2026-11-04 | overeno |
| Roční cena služby je hluboko pod limitem zakázky malého rozsahu | ke-stazeni | výpočet: nejvyšší orientační cena v ceníku × 12 je řádově desítky tisíc Kč proti 3 000 000 Kč | 2026-11-04 | overeno |
| § 3 odst. 2 písm. k) zákona č. 340/2015 Sb.: výjimka pro smlouvy obce bez rozšířené působnosti | ke-stazeni | ZPL https://www.zakonyprolidi.cz/cs/2015-340, znění 1. 1. 2025 | 2026-11-04 | overeno |
| Uveřejnění smluv nad 50 000 Kč bez DPH v registru smluv u ostatních obcí | ke-stazeni | research/poznamky/web_obce_a_prodej.md (NEOVĚŘENO) | – | neovereno |
| Obec je povinný subjekt podle zákona č. 106/1999 Sb., smlouvu může poskytnout na žádost | ke-stazeni | A čl. 2 odst. 4 | 2026-11-04 | overeno |
| Rozpočet na příští rok obce připravují na podzim a schvalují v prosinci | ke-stazeni | prompty/06-prezentacni-web.md, kontext; research (rozpočtový cyklus NEOVĚŘENO) | – | hypoteza |

## Produkt a ukázka

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| CodeKom je pro všechny obce a města bez omezení velikosti | uvod, pro-koho | rozhodnutí zakladatele 4. 11. 2026 | 2026-11-04 | overeno |
| 23 šablon, každá ve 3 barevných variantách | uvod, co-umime, ukazky, prechod | design/prototypy, design/generator/palettes.py, design/snimky | 2026-11-04 | overeno |
| Názvy šablon, „pro koho“ a názvy palet | ukazky, uvod | docs/navrh-platformy/03-sablony-webu.md; design/generator/tpls.py; palettes.py | 2026-11-04 | overeno |
| Javoří Lhota je smyšlená obec s 684 obyvateli | uvod, ukazky | docs/rozhodnuti.md 2. 11. 2026; obsah/javori-lhota/obec.json | 2026-11-04 | overeno |
| Úroveň Základ je navržená pro 1–2 hodiny týdně | uvod, pro-koho, faq | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| Tři úrovně editoru: Základ, Pokročilý, Advance | co-umime, cenik | docs/navrh-platformy/04-admin-editor.md; docs/rozhodnuti.md 27. 10. 2026 | 2026-11-04 | overeno |
| Pět modulů: web a deska, aplikace, digitální úřad, budovy, AI asistent | uvod, co-umime | CLAUDE.md; docs/rozhodnuti.md 2. 11. 2026 | 2026-11-04 | overeno |
| Vyvěšený dokument nejde smazat, změny jsou verze, výchozí „Po sejmutí nezveřejňovat“ | uvod, co-umime, bezpecnost-a-pravo, faq | CLAUDE.md pravidlo 1; docs/rozhodnuti.md 2. 11. 2026; B příloha B3 | 2026-11-04 | hypoteza |
| Krizová hlášení: vždy jedno, nejzávažnější, úroveň slovem, krizi nejde zavřít; vydává jen správce | co-umime, bezpecnost-a-pravo | CLAUDE.md pravidlo 2; docs/rozhodnuti.md 2. a 4. 11. 2026 | 2026-11-04 | hypoteza |
| Účet v aplikaci e-mailem a jednorázovým kódem, bez hesla; čtení bez účtu | co-umime | prompty/06 (účet bez hesla), 08; docs/navrh-platformy/06; E čl. 2 odst. 1 | 2026-11-04 | hypoteza |
| Peníze občanů jdou přímo na účet obce | co-umime | CLAUDE.md pravidlo 3; docs/navrh-platformy/05-digitalizace-uradu.md | 2026-11-04 | overeno |
| Každá online služba má i cestu přes úřad | co-umime | CLAUDE.md pravidlo 6 | 2026-11-04 | hypoteza |
| Brána řídí topení a čidla bez internetu, u zámků podle zařízení v katalogu, protimraz nezávisí na cloudu, zámek jde otevřít klíčem | co-umime, faq | CLAUDE.md pravidlo 5; docs/navrh-platformy/06 | 2026-11-04 | hypoteza |
| Aplikace budovy v první verzi jen zobrazuje | co-umime | docs/rozhodnuti.md 4. 11. 2026 | 2026-11-04 | overeno |
| Úspora energie bez procenta, dokud nejsou vlastní data | co-umime | prompty/06-prezentacni-web.md | 2026-11-04 | overeno |
| Nenahrazuje certifikované požární a zabezpečovací systémy | co-umime | docs/navrh-platformy/01-navrh-platformy.md I3.4 | 2026-11-04 | overeno |
| Přihlášení Identitou občana se připravuje | co-umime | docs/navrh-platformy/01 U2.1 a 05 (podmínky napojení k ověření) | 2026-11-04 | hypoteza |
| Přizpůsobení šablony do 5 pracovních dnů | prechod | docs/navrh-platformy/03-sablony-webu.md (návrh, potvrdí zakladatel) | – | neovereno |
| Doba migrace | prechod | chybí, [DOPLNIT] | – | neovereno |
| Školení: Základ příručka redaktora, Pokročilý + 1 hodina online, Advance + 2 hodiny na místě; video kurz se připravuje | prechod, uvod, cenik, prirucky | docs/navrh-platformy/04-admin-editor.md; codecom docs/prodej/postup-zakaznika.md (video kurz zatím neexistuje) | 2026-12-24 | hypoteza |
| Společná správa více obcí (mikroregion, MAS) se připravuje | pro-koho, ukazky | docs/navrh-platformy/01-navrh-platformy.md O5, fáze B3 | 2026-11-04 | hypoteza |
| Topení podle rozvrhu školy se připravuje | pro-koho | docs/navrh-platformy/01-navrh-platformy.md O4, fáze B2 | 2026-11-04 | hypoteza |
| Fotografie z AI mají vždy vodoznak AI, pro čtečky obrazovky text „Ilustrační fotografie vytvořená umělou inteligencí“ | co-umime, ukazky, bezpecnost-a-pravo | docs/rozhodnuti.md 4. 11. 2026 | 2026-11-04 | overeno |
| Dotační výzvy 2026–2027 | dotace | žádná výzva zatím neověřená | – | neovereno |
| Reference a pilotní obce | o-nas | chybí, [DOPLNIT] | – | neovereno |
| Vlastní podstránky (text, rozcestník, kontakt), v Základu nejvýš 30, výš bez omezení; odkaz na ně se přidá do vybrané části webu | co-umime, urovne, cenik, prirucky | kód platformy codecom 1701eff (apps/web/src/collections/Stranky.ts, tests/databaze/stranky.test.ts), zkouška nad databází i v ukázce 24. 12. 2026 | 2026-12-24 | overeno |
| Hlavní menu: Základ přejmenuje a přeskládá, Pokročilý přidá a vnoří do 2 úrovní, Advance do 3 úrovní v panelu se sloupci | co-umime, urovne, cenik, prirucky | kód platformy codecom 1701eff (apps/web/src/fields/menu.ts, tests/databaze/stranky.test.ts), zkouška nad databází i v ukázce 24. 12. 2026 | 2026-12-24 | overeno |
| Skladatel úvodní stránky: od Pokročilého pořadí, místo a skrytí bloků, vlastní odkazy a časté otázky, v Advance šířka bloků a vlastní text; úřední deska, nejčastější úkony a kontakt na úřad nejdou odebrat; rozvržení platí ve všech šablonách | co-umime, urovne, cenik, prirucky | kód platformy codecom 8193a04 (apps/web/src/lib/skladba.ts, tests/databaze/skladba.test.ts), zkouška nad databází i v ukázce 24. 12. 2026 | 2026-12-24 | overeno |
| Postupy a názvy polí v příručkách odpovídají ukázce administrace (přehled, aktuality, deska, krizová hlášení, závady, rozhlas, rezervace, menu, podstránky, uživatelé, skladatel, schvalování, podweby, poplatky, vzhled, asistent) | prirucky | https://codekom.vercel.app/ukazka/administrace, prošlo se 23. 12. 2026 | 2026-12-23 | overeno |
| Kroky pro starostu od výběru ke spuštění: 30 dní zkušební doba, podpora, role, podklady obce, odchod | prirucky | obsah/prezentace/prechod.md, ke-stazeni.md, faq.md; docs/pravni-dokumenty.md | 2026-12-23 | hypoteza |
| Údaje CodeKomu: IČO, sídlo, holding, kontakty, tým | o-nas, kontakt, zasady-osobnich-udaju, pristupnost | chybí, [DOPLNIT] | – | neovereno |

## Doplněno v kódu webu

| Tvrzení | Stránka | Zdroj | Datum | Stav |
|---|---|---|---|---|
| Matice funkcí tří úrovní (menu 1 až 3 úrovně, podweby 3 / neomezeně, ankety, schvalování) | urovne | codecom: apps/web/src/collections a apps/web/src/app/ukazka/administrace | 2026-12-24 | overeno |
| Podpora: e-mail do 2 pracovních dnů, telefon do 1 dne, vlastní kontakt do 4 hodin | urovne | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | hypoteza |
| Školení: příručka redaktora, 1 hodina online, 2 hodiny na místě | urovne | docs/navrh-platformy/04-admin-editor.md | 2026-12-24 | hypoteza |
| Role správce a redaktor běží, redaktor organizace je v ukázce, ostatní se připravují | urovne | codecom: apps/web/src/collections a apps/web/src/app/ukazka/administrace | 2026-12-24 | overeno |
| 10 bloků úvodní stránky a úroveň, od které jsou | urovne | codecom: apps/web/src/collections a apps/web/src/app/ukazka/administrace | 2026-12-24 | overeno |
| Kontrast barev 4,5 : 1 hlídá editor před zveřejněním | urovne | CLAUDE.md, apps/web/src/app/ukazka/administrace/Obrazovky.tsx | 2026-11-04 | overeno |
| Ceny úrovní podle velikosti obce na stránkách úrovní a v kalkulačce | urovne, cenik | docs/navrh-platformy/04-admin-editor.md | 2026-11-04 | orientacni |
