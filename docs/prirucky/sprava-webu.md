# Správa webu CodeKom

Pro toho, kdo se stará o firemní web. Většinu změn uděláte úpravou textového souboru na GitHubu, zbytek popíše jedna věta Claudovi.

## Kde co je

| Co chcete změnit | Kde |
| --- | --- |
| Texty stránek | obsah/prezentace/název-stránky.md |
| Příručky pro obce | obsah/prezentace/prirucka-starosta.md, prirucka-redaktor.md, prirucka-tahak.md |
| Telefon, e-mail, IČO, sídlo | proměnné FIRMA_* ve Vercelu |
| Ceny webu, modulů a nasazení | repozitář codecom, složka packages/cenik |
| Šablony a jejich snímky | repozitář codecom |
| Obrazovky administrace a aplikace | public/produkt |
| Smlouvy | docs/pravni-dokumenty.md v repozitáři codecom |
| Barvy a vzhled | src/app/globals.css, pravidla v grafickém manuálu |

## Doplnit telefon a e-mail

Nejdůležitější nastavení celého webu. Bez něj nemá obec kam napsat.

1. Otevřete projekt codekom-web ve Vercelu a zvolte Settings, Environment Variables.
2. Přidejte FIRMA_TELEFON a FIRMA_EMAIL, prostředí Production.
3. Stejně doplňte FIRMA_ICO, FIRMA_SIDLO, FIRMA_ADRESA, FIRMA_DOBA a FIRMA_DATOVA_SCHRANKA, až je budete mít.
4. V Deployments zvolte u posledního nasazení Redeploy. Bez nového nasazení se údaje neukážou.
5. Otevřete stránku Kontakt a vyzkoušejte, že jde na telefon klepnout.

> Údaje nejsou tajné, jsou vidět na webu. Hesla a klíče sem nepatří.

## Zapnout adresu webu

1. Ve Vercelu otevřete projekt codekom-web a zvolte Settings, Domains.
2. U adresy musí být Production a zelené Valid Configuration.
3. V Settings, Environments, Production zkontrolujte, že větev je main.
4. V Deployments má mít poslední nasazení z main štítek Production. Když ho nemá, zvolte Promote to Production.
5. Při vlastní doméně přidejte proměnnou NEXT_PUBLIC_SITE_URL s celou adresou a nasaďte znovu.

Adresu do mapy webu a do obrázků pro sdílení si web bere z NEXT_PUBLIC_SITE_URL. Když chybí, použije adresu, kterou projektu přidělil Vercel.

## Změnit text na stránce

1. Na GitHubu otevřete soubor stránky ve složce obsah/prezentace.
2. Zvolte ikonu tužky a přepište text. Řádek s dvojitým křížkem je nadpis, řádek s pomlčkou je odrážka.
3. Co ještě nevíte, napište jako [DOPLNIT: co chybí]. Návštěvník uvidí „(doplníme)“.
4. Nové tvrzení o produktu zapište i do souboru tvrzeni.md s odkazem na zdroj.
5. Uložte přes Commit changes do větve main. Web se sám nasadí.

> Vyzkoušejte změnu nejdřív na své větvi, když si nejste jistí. Vercel k ní udělá náhled na vlastní adrese.

## Obnovit PDF

PDF se nedělají samy. Po každé změně ceníku, smluv nebo příruček je vygenerujte znovu a uložte spolu s textem.

1. Spusťte pnpm pdf. Vznikne osm souborů v public/ke-stazeni.
2. Spusťte pnpm manualy. Vznikne grafický manuál, leták a PDF interních příruček v docs/prirucky.
3. Otevřete aspoň nabídku a leták a zkontrolujte ceny.

Když jsou nastavené proměnné FIRMA_TELEFON a FIRMA_EMAIL, vytisknou se i na leták. Jinak na něm zůstanou řádky k vyplnění rukou.

## Vyměnit obrazovku produktu

1. Otevřete ukázku obce Javoří Lhota ve světlém vzhledu a v češtině.
2. Vyplňte smyšlené údaje. Nikdy nefoťte data skutečné obce.
3. Uložte snímek jako webp pod stejným názvem do public/produkt: navod-* má 1 200 × 918 bodů, sprava-* 1 600 × 1 075, telefon-* 640 × 1 214.
4. Spusťte pnpm test. Test ohlásí tmavý snímek i chybějící obrázek.

## Zkontrolovat před zveřejněním

Všechny kontroly musí projít. Když některá selže, web nezveřejňujte.

- pnpm typecheck
- pnpm lint
- pnpm test
- pnpm build
- pnpm obsah
- pnpm e2e
- pnpm a11y

## Jednou za čtvrt roku

- Sedí ceny na webu, ve vzorové nabídce a na letáku?
- Platí termíny a výzvy na stránce Dotace?
- Fungují odkazy do ukázky? Ověří je pnpm odkazy
- Je v části „Co připravujeme“ jen to, co opravdu není hotové?
- Zmizely značky [DOPLNIT] a [OVĚŘIT], které už umíte vyplnit? Vypíše je pnpm kontrola:doplnit
- Odpovídají obrazovky v příručkách tomu, co je v administraci?

## Když web nejde

1. **Stránka hlásí 404 DEPLOYMENT_NOT_FOUND.** Adresa není připojená k nasazení. Postupujte podle kapitoly Zapnout adresu webu.
2. **Poslední změna není vidět.** Ve Vercelu zkontrolujte, jestli nasazení skončilo zeleně. Když skončilo chybou, web dál běží v předchozí verzi.
3. **Nová verze něco rozbila.** U předchozího nasazení zvolte Instant Rollback. Potom v klidu hledejte chybu.
4. **Kontakt ukazuje „doplníme“.** Chybí proměnné FIRMA_*, nebo po jejich přidání neproběhlo nové nasazení.
