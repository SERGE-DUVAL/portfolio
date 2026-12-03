import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test.describe('Accueil', () => {
  test('affiche nom, recherche et CTA dès le hero (FR)', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Serge Duval Sop Nghontamia/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Serge Duval Sop Nghontamia');
    await expect(page.getByText(/Alternance 2027–2028/)).toBeInViewport();
    await expect(page.getByRole('link', { name: 'Voir mes projets' })).toBeInViewport();
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test('bascule en anglais en gardant la page', async ({ page }) => {
    await page.goto('/projets/crous-monitor');
    await page.getByRole('link', { name: 'en', exact: true }).click();
    await expect(page).toHaveURL(/\/en\/projects\/crous-monitor$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('CROUS Monitor');
  });

  test('ouvre une étude de cas depuis la carte projet', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', { name: /Lire l’étude de cas — Financial Fraud Intelligence/ })
      .click();
    await expect(page).toHaveURL(/\/projets\/financial-fraud-detection$/);
    await expect(page.getByRole('heading', { name: 'Résultats clés' })).toBeVisible();
    await expect(page.getByText('79,7 %').first()).toBeVisible();
  });

  test('filtre les projets et garde le filtre dans l’URL', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'IA & Data' }).click();
    await expect(page).toHaveURL(/\?filtre=ia-data/);
    await expect(page.locator('#projet-financial-fraud-detection')).toBeVisible();
    await expect(page.locator('#projet-crous-monitor')).toHaveCount(0);
  });

  test('n’a pas de défilement horizontal', async ({ page }) => {
    for (const path of ['/', '/en', '/projets/financial-fraud-detection', '/mentions-legales']) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, path).toBe(false);
    }
  });
});

test.describe('CV', () => {
  test('menu accessible au clavier', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Bouton CV de la navbar masqué sur mobile (présent dans le hero)');
    await page.goto('/');
    const button = page.getByRole('banner').getByRole('button', { name: /CV/ });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('banner').getByRole('link', { name: /Télécharger.*CV Stage/ }),
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  for (const file of [
    'CV_Serge_Duval_Sop_Nghontamia_Stage.pdf',
    'CV_Serge_Duval_Sop_Nghontamia_Alternance.pdf',
  ]) {
    test(`${file} est servi en PDF`, async ({ request }) => {
      test.skip(!existsSync(`public/documents/${file}`), 'PDF pas encore fourni (TODO_CONTENU.md)');
      const res = await request.get(`/documents/${file}`);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('application/pdf');
    });
  }
});

test.describe('Contact', () => {
  test('envoie le formulaire (API simulée)', async ({ page }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({ status: 200, json: { ok: true } }),
    );
    await page.goto('/#contact');
    await page.getByLabel('Nom').fill('Ada Lovelace');
    await page.getByLabel('E-mail', { exact: true }).fill('ada@example.com');
    await page.getByLabel('Objet').selectOption('alternance');
    await page
      .getByLabel('Message')
      .fill('Bonjour, je souhaite échanger au sujet d’une alternance.');
    await page.getByRole('button', { name: 'Envoyer' }).click();
    await expect(page.getByText('Merci, votre message a bien été envoyé.')).toBeVisible();
  });

  test('annonce les erreurs de validation', async ({ page }) => {
    await page.goto('/#contact');
    await page.getByRole('button', { name: 'Envoyer' }).click();
    await expect(page.getByText('Indiquez votre nom.')).toBeVisible();
    await expect(page.getByLabel('Nom')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('Nom')).toBeFocused();
  });

  test('propose le mailto en cas d’échec', async ({ page }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({ status: 500, json: { ok: false } }),
    );
    await page.goto('/#contact');
    await page.getByLabel('Nom').fill('Ada');
    await page.getByLabel('E-mail', { exact: true }).fill('ada@example.com');
    await page.getByLabel('Message').fill('Un message suffisamment long.');
    await page.getByRole('button', { name: 'Envoyer' }).click();
    await expect(page.getByRole('status').getByRole('link', { name: /@/ })).toHaveAttribute(
      'href',
      /^mailto:/,
    );
  });
});

test.describe('Pages techniques', () => {
  test('404 bilingue avec le bon statut', async ({ page }) => {
    const res = await page.goto('/cette-page-nexiste-pas');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page introuvable' })).toBeVisible();
    await expect(page.getByText(/Page not found/)).toBeVisible();
  });

  test('projet non publié → 404', async ({ page }) => {
    const res = await page.goto('/projets/casascore');
    expect(res?.status()).toBe(404);
  });

  test('sitemap, robots et SEO', async ({ page, request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain('/projets/financial-fraud-detection');
    expect(xml).not.toContain('casascore');
    expect((await request.get('/robots.txt')).status()).toBe(200);

    await page.goto('/en');
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  });
});
