import { expect, test } from '@playwright/test';

test('Mobile menu exposes navigation when opened', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.getByRole('button', { name: 'Abrir o cerrar el menú' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Servicios' })).toBeVisible();
});

test('Lead form is explicitly disabled until the API is implemented', async ({ page }) => {
  await page.goto('/formulario-clientes');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Cuéntanos sobre tu proyecto');
  await expect(page.locator('form.intake-form')).toBeVisible();
  await expect(page.locator('form.intake-form input[name="name"]')).toBeDisabled();
  await expect(page.locator('form.intake-form input[name="email"]')).toBeDisabled();
  await expect(page.locator('form.intake-form button')).toBeDisabled();
  await expect(page.getByText(/todavía no está conectado/i)).toBeVisible();
});
