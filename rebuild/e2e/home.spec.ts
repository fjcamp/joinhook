import { expect, test } from '@playwright/test';

test('Home explains JoinHook and displays the three principal journeys', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { level: 1 }),
  ).toContainText('Del potencial turístico a un');

  await expect(page.locator('.path-card')).toHaveCount(3);
  await expect(page.getByRole('link', { name: /Cuéntanos sobre tu proyecto/ }).first()).toBeVisible();
});

test('The terrain journey opens its service page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /Evaluar el potencial de mi terreno/ }).click();

  await expect(page).toHaveURL(/\/servicios\/terrenos-potencial-turistico$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('¿Tienes un terreno');
});

test('The horizontal journey carousel scrolls on a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const track = page.locator('.path-track');
  await expect(track).toBeVisible();
  await page.getByRole('button', { name: 'Desplazar tarjetas hacia la derecha' }).click();

  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
