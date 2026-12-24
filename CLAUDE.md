# CodeKom web – kontext pro Claude Code

Firemní prezentační web CodeKom pro starosty a zástupce všech obcí a měst bez omezení velikosti (https://codekomweb.vercel.app). Platforma samotná (weby obcí, aplikace, IoT) je v repozitáři `mlnamata/codecom`, ukázka webu obce běží na https://codekom.vercel.app. Zadání webu je v `docs/zadani-prezentacni-web.md`.

## Stack

Next.js 16.4 (App Router), React 19.3, TypeScript strict s `noUncheckedIndexedAccess`, Tailwind CSS 4.3, pnpm 10. Testy: Vitest, Playwright (375 a 1280 px), axe-core. Hosting Vercel v regionu `fra1`.

## Pravidla

- Texty nevymýšlej. Berou se z `obsah/prezentace`. Co chybí, označ `[DOPLNIT]`, neověřené `[OVĚŘIT]`. Návštěvník značky nevidí, čte místo nich „(doplníme)“ a „(ověřujeme)“ (`src/lib/znacky.ts`), žlutě je ukáže `pnpm dev` nebo `ZNACKY=1`. Tvrzení o produktu musí být v `docs/tvrzeni-prezentace.md` (generuje `pnpm obsah`).
- Komentáře a texty česky, commity česky v rozkazovacím způsobu. Doménové názvy česky bez diakritiky.
- Vzhled: moderní, se skleněnými efekty, přechody, tučnějším písmem a animacemi (přání zakladatele ze 4. 11. 2026). Kontrast textu aspoň 4,5 : 1, cíle pro dotyk aspoň 44 × 44 px, `prefers-reduced-motion` musí animace vypnout.
- Web nesmí působit jako vygenerovaný AI (přání zakladatele z 22. 12. 2026). Nepoužívej: popisky verzálkami nad nadpisem, číslování 01/02/03 mimo opravdový postup, dlaždice s metrikami, barevné záře a přechodový text, stejné karty se stínem na všechno, šipky v odkazech, vyjíždění sekcí při posunu. Písmo je Overpass, titulky podstránek jsou smaltovaná cedule jen s názvem (`.cedule`), závěrečná výzva je žlutá směrovka (`.smerovka`), hlavní prvek úvodu je vývěska (`Vyveska`). Stránka je cesta obcí (od 24. 12. 2026): barevné pásy přes celou šířku (`.pas`), cedule na sloupcích v krajině (`.vjezd`), postup jako silnice s patníky (`.kroky`), moduly jako zeď s cedulemi (`.zed`), úrovně jako schody (`.schody`), obrazovky na zeleném filcu, textové stránky s modrým okrajem s nadpisy (`.kniha`). Co ještě není hotové, patří v Co umíme jen do části „Co připravujeme“. Předlohy všech prvků jsou v `docs/prirucky/graficky-manual.pdf`.
- Popisek pod obrazovkou popisuje jen to, co na ní je. Snímky v `public/produkt` jsou ze světlého vzhledu ukázky obce Javoří Lhota, nikdy z dat skutečné obce.
- Fotky z `design/obrazky/foto` jsou vygenerované AI. Každá zobrazená fotka má v rohu vodoznak AI (`OdznakAi`), viditelný nápis „Ilustrační fotografie vytvořená umělou inteligencí“ tam nebude, je jen pro čtečky obrazovky (přání zakladatele ze 4. 11. 2026).
- Web nic nesbírá: žádný formulář, analytika ani cookies třetích stran (§ 89 odst. 3 zákona č. 127/2005 Sb.). Fonty jsou lokální (`@fontsource`).
- Přístupnost podle WCAG 2.2 AA.
- Tajné klíče jen do `.env`, nikdy do kódu ani commitu.
- Kopie z `codecom` (`packages/tokeny`, `design/`, `brand/`, část `docs/`) neupravuj tady, změň je v `codecom` a zkopíruj (viz README).
- Po změně ceníku, smluv nebo příruček spusť `pnpm pdf` a `pnpm manualy` a PDF commitni spolu s textem. Interní příručky (obchodní, správa webu, grafický manuál, leták) jsou v `docs/prirucky`, na web nepatří.

## Práce více agentů najednou

Na repozitáři může pracovat víc instancí Claude současně:

1. Po každém ověřeném kroku (kontroly prošly) hned commitni a pushni na `main`.
2. Přidávej jen svoje soubory (`git add <cesty>`, nikdy `git add -A`).
3. Před pushem `git pull --rebase --autostash origin main`. Při konfliktu se zastav a napiš, s čím je konflikt. Nikdy force push.
4. Na začátku si přečti `docs/progress.md`, zapiš tam svůj úkol a při každém commitu ho aktualizuj.

## Kontrola hotovo

```bash
pnpm typecheck
```

```bash
pnpm lint
```

```bash
pnpm test
```

```bash
pnpm build
```

```bash
pnpm e2e
```

```bash
pnpm a11y
```
