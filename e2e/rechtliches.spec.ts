import { expect, test } from '@playwright/test';

// Impressum und Datenschutz liegen zentral auf der Startseite und sind von App und Testseite aus verlinkt.
test.describe('Impressum und Datenschutz', () => {
  for (const seite of ['./', './cutter-test.html']) {
    test(`Links in ${seite}`, async ({ page }) => {
      await page.goto(seite);
      await expect(page.getByRole('link', { name: 'Impressum' })).toHaveAttribute('href', 'https://svscoding.de/impressum/');
      await expect(page.getByRole('link', { name: 'Datenschutz' })).toHaveAttribute('href', 'https://svscoding.de/datenschutz/');
      await expect(page.getByRole('link', { name: 'Impressum' })).toBeVisible();
      // Der Umzugshinweis erscheint nur unter der alten github.io-Adresse.
      await expect(page.getByTestId('umzug-hinweis')).toHaveCount(0);
    });
  }
});
