# Snímky šablon

Snímky úvodních stránek 23 šablon pro galerii prezentačního webu. Vznikly 24. 12. 2026 z běžícího webu s ukázkovou obcí Javoří Lhota, krizový banner je vypnutý.

| Soubor | Co to je |
| --- | --- |
| `<klic>-<paleta>-1280.webp` | úvod na šířku 1280 × 900 px, paleta 0, 1 nebo 2 (69 souborů) |
| `<klic>-0-375.webp` | úvod na telefonu 375 × 800 px, první paleta (23 souborů) |

Klíče a pořadí šablon i názvy palet jsou v `apps/web/src/sablony` a v `packages/tokeny`. Starší snímky z prototypů (`design/prototypy`) už se nepoužívají.

Po změně vzhledu šablony web sestav a spusť (`pnpm --filter codekom-web build`, `pnpm --filter codekom-web start`), přegeneruj snímky a zkopíruj je do `codekom_web`:

```bash
SNIMKY_URL=http://localhost:3000 pnpm --filter codekom-web snimky
```
