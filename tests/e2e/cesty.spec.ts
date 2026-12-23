import { expect, test } from '@playwright/test'

test('úvod vede na šablony a úrovně', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('img[alt^="Úvodní stránka šablony"]')).toHaveCount(23)
  await page.getByRole('link', { name: 'Prohlédnout 23 šablon' }).click()
  await expect(page).toHaveURL(/\/ukazky$/)
  await expect(page.locator('main li a[href^="/ukazky/"]')).toHaveCount(23)
})

test('karusel šablon se posouvá tlačítky', async ({ page }) => {
  await page.goto('/')
  const karusel = page.getByRole('region', { name: 'Karusel šablon' })
  const predchozi = karusel.getByRole('button', { name: 'Předchozí' })
  const dalsi = karusel.getByRole('button', { name: 'Další' })
  const pas = karusel.getByRole('list', { name: 'Seznam 23 šablon' })
  await expect(predchozi).toBeDisabled()
  await dalsi.click()
  await expect.poll(() => pas.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  await expect(predchozi).toBeEnabled()
  await predchozi.click()
  await expect.poll(() => pas.evaluate((el) => el.scrollLeft)).toBe(0)
})

test('hlavička na telefonu ukáže jen logo a menu', async ({ page }) => {
  await page.goto('/')
  const napiste = page.locator('header').getByRole('link', { name: 'Napište nám' })
  if ((page.viewportSize()?.width ?? 0) < 1024) await expect(napiste).toBeHidden()
  else await expect(napiste).toBeVisible()
})

test('šablony jdou vybrat podle toho, komu web slouží', async ({ page }) => {
  await page.goto('/ukazky')
  const sablony = page.locator('main li a[href^="/ukazky/"]')
  await page.getByRole('button', { name: 'Turisté a chataři' }).click()
  await expect(sablony).toHaveCount(5)
  await expect(page).toHaveURL(/\?pro=turiste$/)
  await page.reload()
  await expect(sablony).toHaveCount(5)
  await page.getByRole('button', { name: 'Všechny' }).click()
  await expect(sablony).toHaveCount(23)
})

test('přepínač palet změní snímek a odkaz do ukázky', async ({ page }) => {
  await page.goto('/ukazky/lipa')
  await page.getByRole('button', { name: 'Obloha' }).click()
  await expect(page.getByRole('button', { name: 'Obloha' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByAltText('Úvodní stránka šablony Deneb pro obec Javoří Lhota, paleta Obloha.')).toBeVisible()
  const demo = page.getByRole('link', { name: 'Prohlédnout živou ukázku' })
  if (await demo.count()) await expect(demo).toHaveAttribute('href', /\?sablona=lipa&paleta=1$/)
})

test('kalkulačka přepočítá cenu se štítkem', async ({ page }) => {
  await page.goto('/cenik')
  const vysledek = page.locator('[aria-live="polite"]').filter({ hasText: 'Orientačně od' })
  await expect(vysledek).toContainText('590')
  await page.getByRole('radio', { name: '500–2 000 obyvatel', exact: true }).check()
  await page.getByRole('radio', { name: /^Advance/ }).check()
  await page.getByRole('checkbox', { name: /^Digitální úřad/ }).check()
  await expect(vysledek).toContainText('3 290')
  await expect(page.getByText('Orientační cena, přesnou pošleme v nabídce').first()).toBeVisible()
})

test('kalkulačka sečte jednorázové náklady a hodiny experta', async ({ page }) => {
  await page.goto('/cenik')
  const vysledek = page.locator('[aria-live="polite"]').filter({ hasText: 'Jednorázově' })
  await expect(vysledek).toContainText('4 900')
  await page.getByLabel('Hodiny práce experta navíc').fill('2')
  await expect(vysledek).toContainText('6 400')
  // Co ještě neběží, se do ceny nesmí počítat. Podklad ho uvede zvlášť a návrh usnesení vůbec.
  await page.getByText('Zajímají nás i služby, které připravujete').click()
  await page.getByLabel('Minuty hovorů AI hlasového bota za měsíc').fill('100')
  await page.getByRole('checkbox', { name: /^Chytré budovy/ }).check()
  await page.getByLabel('Počet budov').fill('2')
  await expect(vysledek).toContainText('590')
  await expect(vysledek).toContainText('Připravované služby v ceně nejsou')
  const podklad = page.locator('section.podklad')
  await expect(podklad).toContainText('AI hlasový bot, 100 minut hovorů měsíčně, paušál Malý')
  await expect(podklad.locator('ol')).not.toContainText(/hlasový bot|Chytré budovy/)
  await page.getByRole('radio', { name: 'nad 10 000 obyvatel' }).check()
  await expect(vysledek).toContainText('Cenu pošleme v nabídce')
  await expect(page.getByText('Tyto služby ještě neběží a zatím je nejde objednat').first()).toBeVisible()
})

test('katalog zařízení z ceníku', async ({ page }) => {
  await page.goto('/cenik')
  await page.getByRole('link', { name: 'Celý katalog zařízení' }).click()
  await expect(page).toHaveURL(/\/katalog$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Katalog')
  for (const nadpis of ['Úspora vytápění', 'Přístup a rezervace', 'Hlídání energií', 'Čidla', 'Brána a sítě']) await expect(page.getByRole('heading', { level: 2, name: nadpis })).toBeVisible()
  await expect(page.getByText('Funguje bez internetu').first()).toBeVisible()
  await expect(page.getByText('Ne, závisí na cloudu')).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Venkovní webkamera pro web obce' })).toBeVisible()
})

test('fotky mají vodoznak AI místo nápisu', async ({ page }) => {
  for (const cesta of ['/', '/ukazky/naves', '/co-umime']) {
    await page.goto(cesta)
    const fotky = page.locator('figure:has(img[src*="foto"])')
    const n = await fotky.count()
    for (let i = 0; i < n; i++) {
      // Vodoznak AI je vidět, poznámka je jen pro čtečky obrazovky.
      await expect(fotky.nth(i).locator('img[src*="ai-odznak"]')).toBeVisible()
      await expect(fotky.nth(i).getByText('Ilustrační fotografie vytvořená umělou inteligencí')).toHaveClass(/sr-only/)
    }
  }
})

test('kontakt nemá formulář', async ({ page }) => {
  await page.goto('/kontakt')
  await expect(page.locator('form')).toHaveCount(0)
})

test('úvodní pás podstránky nemá surový markdown ani HTML', async ({ page }) => {
  await page.goto('/kontakt')
  const pas = page.locator('section:has(h1)')
  await expect(pas).not.toContainText('<a href')
  await expect(pas).not.toContainText('- Telefon')
  // Kontakty z úvodu jsou pod pásem jako seznam.
  await expect(page.locator('main li', { hasText: 'Telefon' }).first()).toBeVisible()
})

test('připravované doplňky jdou do poptávky, ne do ceny, a nastavení je v odkazu', async ({ page }) => {
  await page.goto('/cenik')
  const vysledek = page.locator('[aria-live="polite"]').filter({ hasText: 'Orientačně od' })
  await page.getByRole('radio', { name: /^Advance/ }).check()
  await page.getByText('Zajímají nás i služby, které připravujete').click()
  // AI asistent bude v Advance v ceně, jako doplněk ho nejde vybrat podruhé.
  await expect(page.getByRole('checkbox', { name: /AI asistent i pro Základ/ })).toBeDisabled()
  await page.getByLabel(/AI kontrola osobních údajů před vyvěšením/).check()
  // Advance do 500 obyvatel 1 490 Kč, doplněk zatím neběží a cenu nemění.
  await expect(vysledek).toContainText('1 490')
  await expect(vysledek).toContainText('Připravované služby v ceně nejsou')
  await expect(page).toHaveURL(/u=advance/)
  await expect(page).toHaveURL(/x=anonymizace/)
  // Stejný odkaz otevře stejný výpočet.
  await page.goto(page.url())
  await expect(page.getByLabel(/AI kontrola osobních údajů před vyvěšením/)).toBeChecked()
  await expect(page.locator('[aria-live="polite"]').filter({ hasText: 'Orientačně od' })).toContainText('1 490')
  await expect(page.getByRole('heading', { name: 'Co připravujeme' })).toBeVisible()
})

test('časté otázky se rozbalují a vzor usnesení jde zkopírovat', async ({ page }) => {
  await page.goto('/ke-stazeni')
  const otazka = page.locator('details.otazka').first()
  await expect(otazka).not.toHaveAttribute('open', '')
  await otazka.locator('summary').click()
  await expect(otazka).toHaveAttribute('open', '')
  await expect(page.getByRole('button', { name: 'Zkopírovat text usnesení' })).toBeVisible()
})

test('neexistující adresa ukáže českou stránku 404', async ({ page }) => {
  const odpoved = await page.goto('/tahle-stranka-neni')
  expect(odpoved?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tuhle stránku jsme nenašli')
  await expect(page.getByRole('navigation', { name: 'Rozcestník' }).getByRole('link')).toHaveCount(4)
})

test('stránka 404 pozná překlep a nabídne správnou stránku', async ({ page }) => {
  await page.goto('/cenikk')
  await page.locator('main').getByRole('link', { name: 'Ceník a kalkulačka' }).click()
  await expect(page).toHaveURL(/\/cenik$/)
})

test('obchodní podmínky jsou v patičce, nesou upozornění a jsou v sitemap', async ({ page, request }) => {
  await page.goto('/')
  await page.locator('footer').getByRole('link', { name: 'Obchodní podmínky' }).click()
  await expect(page).toHaveURL(/\/obchodni-podminky$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Obchodní podmínky' })).toBeVisible()
  await expect(page.getByText('Návrh, k revizi advokátem').first()).toBeVisible()
  const mapa = await (await request.get('/sitemap.xml')).text()
  expect(mapa).toContain('/obchodni-podminky')
})

test('úvod ukazuje postup spolupráce a vede na celý přechod', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 2, name: 'Od první zprávy ke spuštění webu' })).toBeVisible()
  await expect(page.locator('#spoluprace').locator('xpath=ancestor::section').getByRole('listitem')).toHaveCount(4)
  await page.getByRole('link', { name: 'Celý postup přechodu' }).click()
  await expect(page).toHaveURL(/\/prechod$/)
})

test('vývěska na úvodu snímá dokumenty podle dne', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const den = page.getByRole('slider', { name: /Posuňte den/ })
  const visi = page.locator('.vyveska .list[aria-hidden="false"]')
  await den.fill('10')
  await expect(visi).toHaveCount(3)
  await expect(visi.filter({ hasText: 'Návrh rozpočtu' })).toBeVisible()
  await den.fill('30')
  await expect(visi).toHaveCount(0)
})

test('úvod ukazuje tři nejčastější úkoly se skutečnými obrazovkami', async ({ page }) => {
  await page.goto('/')
  const varovat = page.getByRole('button', { name: 'Varovat občany' })
  await expect(page.getByRole('button', { name: 'Vyvěsit dokument' })).toHaveAttribute('aria-expanded', 'true')
  await expect(varovat).toHaveAttribute('aria-expanded', 'false')
  await varovat.click()
  await expect(varovat).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByAltText(/^Administrace, krizová hlášení/)).toBeVisible()
  await expect(page.getByAltText(/^Administrace, úřední deska/)).toBeHidden()
})

test('příručky jdou číst na webu i stáhnout v PDF', async ({ page, request }) => {
  await page.goto('/prirucky')
  for (const nazev of ['Příručka pro starostu', 'Příručka redaktora', 'Tahák k počítači']) await expect(page.getByRole('heading', { level: 2, name: nazev })).toBeVisible()
  const pdf = await page.locator('main a[download]').evaluateAll((l) => l.map((a) => a.getAttribute('href') ?? ''))
  expect(pdf).toHaveLength(3)
  for (const p of pdf) expect((await request.get(p)).headers()['content-type'], p).toContain('application/pdf')

  await page.locator('main').getByRole('link', { name: /Příručka redaktora/ }).first().click()
  await expect(page).toHaveURL(/\/prirucky\/redaktor$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Příručka redaktora')
  // Každý odkaz v obsahu vede na kapitolu.
  const kotvy = await page.locator('nav[aria-label="Obsah příručky"] a').evaluateAll((l) => l.map((a) => (a.getAttribute('href') ?? '').slice(1)))
  expect(kotvy.length).toBeGreaterThan(20)
  for (const k of new Set(kotvy)) await expect(page.locator(`#${k}`)).toHaveCount(1)
})

test('každá úroveň ukazuje svoje obrazovky', async ({ page }) => {
  const videne = new Set<string>()
  for (const uroven of ['zaklad', 'pokrocily', 'advance']) {
    await page.goto(`/urovne/${uroven}`)
    const snimky = await page.locator('.obrazovky img').evaluateAll((l) => l.map((i) => decodeURIComponent((i as HTMLImageElement).src)))
    expect(snimky.length, uroven).toBeGreaterThan(1)
    for (const s of snimky) {
      const soubor = /produkt\/([\w-]+)\.webp/.exec(s)?.[1] ?? ''
      expect(videne.has(soubor), soubor).toBe(false)
      videne.add(soubor)
    }
  }
})

test('z kalkulačky jde vytisknout podklad pro radu a zkopírovat poptávka', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.addInitScript(() => {
    window.print = () => document.documentElement.setAttribute('data-tisk', '1')
  })
  await page.goto('/cenik')
  await page.getByLabel('Název obce').fill('Javoří Lhota')
  await page.getByRole('button', { name: 'Zkopírovat text poptávky' }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('pro obec Javoří Lhota')

  const podklad = page.locator('.podklad')
  await expect(podklad).toBeHidden()
  await page.getByRole('button', { name: 'Vytisknout podklad pro radu' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-tisk', '1')
  await page.emulateMedia({ media: 'print' })
  await expect(podklad).toBeVisible()
  await expect(podklad).toContainText('pro obec Javoří Lhota')
  await expect(podklad).toContainText('První rok')
  await expect(page.locator('footer')).toBeHidden()
})

test('ukázka portálu obce opravdu reaguje', async ({ page }) => {
  await page.goto('/co-umime')
  await page.getByLabel('Hledat na desce').fill('rozpočt')
  await expect(page.getByRole('region', { name: 'Vyvěšené dokumenty' }).locator('tbody tr')).toHaveCount(1)
  await page.getByRole('button', { name: 'Hlášení závad' }).click()
  await page.getByLabel('Co se rozbilo a kde').fill('Rozbitá lavička')
  await page.getByRole('button', { name: 'Nahlásit závadu' }).click()
  await expect(page.getByRole('region', { name: 'Nahlášené závady' })).toContainText('Rozbitá lavička')
})

test('žádná stránka neukazuje značky [DOPLNIT] a nepřetéká do strany', async ({ page, request }) => {
  const mapa = await (await request.get('/sitemap.xml')).text()
  const cesty = [...mapa.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
  expect(cesty.length).toBeGreaterThan(20)
  for (const cesta of cesty) {
    await page.goto(cesta, { waitUntil: 'domcontentloaded' })
    expect(await page.locator('body').innerText(), cesta).not.toMatch(/\[(DOPLNIT|OVĚŘIT)/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), cesta).toBeLessThanOrEqual(0)
  }
})
