import { expect, test } from '@playwright/test';

const expectedModules = [
  'hero',
  'software & tools',
  'writings',
  'github activity',
  'profile card',
  'navigation',
  'note',
  'links',
  'resume',
  'Spotify',
  'photo album',
  'media log',
] as const;

test('renders the preview-native twelve-module homepage without the desktop shell', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('[data-home-surface]')).toBeVisible();
  await expect(page.locator('[data-site-module]')).toHaveCount(12);
  await expect(page.locator('[data-module-title]')).toHaveText(expectedModules);
  await expect(page.locator('.desktop-shell')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: 'Undergraduate Researcher' })).toBeVisible();
  await expect(page.locator('[data-home-surface] h1')).toHaveCount(1);
  await expect(page.locator('.site-footer a[href="https://archive.postigo.sh"]')).toBeVisible();
  await expect(page.locator('#welcome .hero-action')).toHaveAttribute('href', '/work#research');
  await expect(page.locator('#welcome .hero-action')).toHaveText('Explore my research →');
  await expect(page.locator('#note-box p')).toHaveText('Currently working on my senior research in psychology and preparing for graduate school.');
  await expect(page.locator('#welcome')).not.toContainText('Currently working on my senior research in psychology and preparing for graduate school.');
  await expect(page.locator('#resume-box strong')).toHaveText('Undergraduate Researcher · Psychology + Computer Science at Knox College');
  await expect(page.locator('html')).toHaveCSS('font-family', /Tahoma/);
});

test('omits the location box when no stored location is available', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.locator('[data-home-surface]')).toBeVisible();
  await expect(page.locator('[data-location-box]')).toHaveCount(0);
});

test('keeps selected work in the approved order with semantic case links', async ({ page }) => {
  await page.goto('/');

  const projects = page.locator('[data-selected-project]');
  await expect(projects).toHaveCount(5);
  await expect(projects.locator('a')).toHaveText([
    'Preppie', 'Cimax Modernization', 'Koba', 'DM2Text', 'Sendo',
  ]);
  expect(await projects.locator('a').evaluateAll((links) => links.map((link) => link.getAttribute('href')))).toEqual([
    '/work/preppie',
    '/work/cimax-modernization',
    '/work/koba',
    '/work/dm2text',
    '/work/sendo',
  ]);
});

test('removes the selected work status module', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('#updates-mini')).toHaveCount(0);
});

test('exposes one semantic ticker message to assistive technology', async ({ page }) => {
  await page.goto('/');

  const accessibleTicker = page.locator('p.ticker-window .sr-only');
  await expect(accessibleTicker).toContainText('Undergraduate Researcher');
  await expect(accessibleTicker).toContainText('I study human social behavior through psychology, evolution, and social organization, using computational tools to support my research.');
  await expect(page.locator('.ticker-window')).not.toHaveAttribute('aria-label');
});

test('shows an honest writings availability state and unpublished album state', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#writings-box')).toContainText('Writings are temporarily unavailable.');
  await expect(page.locator('#writings-box')).not.toContainText('No published writing yet.');
  await expect(page.locator('#album')).toContainText('Photo album under construction');
});

test('keeps the direction contract in production markup', async ({ request }) => {
  const response = await request.get('/');
  const body = await response.text();
  expect(body).toContain('e23380ff');
  expect(body).toContain('unreviewed and undocumented is unfinished');
});
