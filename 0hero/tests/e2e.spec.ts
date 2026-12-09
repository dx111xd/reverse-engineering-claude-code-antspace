import { test, expect, type Page } from '@playwright/test'

/* E2E testy 0²HER0. Ověřují, že reálné jádro (unkernel) nabootuje a že
   automatická kontrola cvičení funguje proti živému terminálu. */

async function clearProgress(page: Page) {
  await page.addInitScript(() => {
    try {
      localStorage.removeItem('0hero.progress.v1')
    } catch {
      /* noop */
    }
  })
}

test('stránka se načte, mapa a přepínače fungují', async ({ page }) => {
  await clearProgress(page)
  await page.goto('/')
  await expect(page).toHaveTitle(/0²HER0/)
  // mapa je výchozí pohled
  await expect(page.locator('.roadmap-title')).toHaveText(/Mapa města/)
  // přepni na lekce a test hesla
  await page.getByRole('button', { name: /Lekce/ }).first().click()
  await expect(page.locator('.lesson-h1')).toBeVisible()
  await page.getByRole('button', { name: /Heslo/ }).first().click()
  await expect(page.locator('.pwtest-title')).toBeVisible()
})

test('test hesla: slabé heslo je označené jako Slabé', async ({ page }) => {
  await clearProgress(page)
  await page.goto('/')
  await page.getByRole('button', { name: /Heslo/ }).first().click()
  await page.locator('.pwtest-input').fill('heslo123')
  await expect(page.locator('.meter-label')).toHaveText(/Slabé/)
})

test('jádro nabootuje a cvičení projde auto-kontrolou (reálný Linux)', async ({ page }) => {
  await clearProgress(page)
  await page.goto('/')
  await page.getByRole('button', { name: /Lekce/ }).first().click()
  // nastartuj motor (garáž)
  await page.getByRole('button', { name: /Nastartovat motor/ }).first().click()
  // počkej na boot (JSPI + unkernel)
  await page.waitForFunction(
    () => !!document.querySelector('.xterm') && /Alpine|⇒|\$/.test(document.body.innerText),
    undefined,
    { timeout: 60_000 },
  )
  // proveď první cvičení v terminálu (echo do souboru)
  await page.locator('.xterm').click()
  await page.keyboard.type('echo "ahoj" > ~/ahoj.txt')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
  // zkontroluj splnění
  await page.getByRole('button', { name: /Zkontrolovat splnění/ }).first().click()
  await expect(page.locator('.ex-msg.pass')).toBeVisible({ timeout: 15_000 })
})

test('kvíz: špatná odpověď jde opravit a lekce se dokončí (cvičení + kvíz)', async ({ page }) => {
  await clearProgress(page)
  await page.goto('/')
  await page.getByRole('button', { name: /Lekce/ }).first().click()

  // nabootuj a splň cvičení první lekce
  await page.getByRole('button', { name: /Nastartovat motor/ }).first().click()
  await page.waitForFunction(
    () => !!document.querySelector('.xterm') && /Alpine|⇒|\$/.test(document.body.innerText),
    undefined,
    { timeout: 60_000 },
  )
  await page.locator('.xterm').click()
  await page.keyboard.type('echo "ahoj" > ~/ahoj.txt')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: /Zkontrolovat splnění/ }).first().click()
  await expect(page.locator('.ex-msg.pass')).toBeVisible({ timeout: 15_000 })

  // kvíz Q1: nejdřív špatná odpověď (musí jít opravit), pak správná
  await page.getByRole('button', { name: /Mít rychlý počítač/ }).click()
  await expect(page.locator('.quiz-retry').first()).toBeVisible()
  await page.getByRole('button', { name: /Písemný souhlas majitele/ }).click()
  // kvíz Q2: správná
  await page.getByRole('button', { name: /tady u mě/ }).click()

  // lekce je kompletní (cvičení + kvíz) → odznak hotovo
  await expect(page.locator('.lesson-complete')).toBeVisible({ timeout: 10_000 })
})
