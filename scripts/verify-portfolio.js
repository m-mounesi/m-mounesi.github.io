// Run with Playwright CLI run-code --filename against the production preview.
async function verifyPortfolio(page) {
  const url = 'http://127.0.0.1:4325/';
  const assert = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const response = await page.goto(url + '?verify=' + Date.now());
  assert(
    [200, 304].includes(response.status()),
    'Homepage must load successfully, including cached responses.',
  );
  await page.evaluate(() => document.fonts.ready);
  const assetState = await page.evaluate(() => ({
    styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map((e) => e.href),
    fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
  }));
  assert(
    assetState.fonts.includes('Ubuntu Sans Variable') && assetState.fonts.includes('Ubuntu Mono'),
    'Both self-hosted fonts must load.',
  );
  assert(
    assetState.styles.length > 0 &&
      assetState.styles.every((name) => name.startsWith(url + '_astro/')),
    'Styles must load under the site root.',
  );
  assert(
    (await page.title()) === 'Mohammad Reza Mounesi | Backend Engineer',
    'Approved title must remain intact.',
  );
  assert((await page.locator('#experience').count()) === 0, 'Empty Experience must stay hidden.');
  assert(
    await page.locator('.hero-portrait').evaluate(async (img) => {
      await img.decode();
      return new URL(img.src).pathname === '/images/mohammad-reza-mounesi.jpg';
    }),
    'Portrait must decode from the site root.',
  );
  const links = (selector) =>
    page.locator(selector).evaluateAll((anchors) => anchors.map((anchor) => anchor.href));
  assert(
    JSON.stringify(await links('.contact-list a')) ===
      JSON.stringify([
        'mailto:mounesi.post@gmail.com',
        'https://github.com/m-mounesi',
        'https://www.linkedin.com/in/mohammad-reza-mounesi',
        'https://t.me/iampycoder',
      ]),
    'Contact links must match the approved destinations.',
  );
  assert(
    JSON.stringify(await links('#work .project-repository')) ===
      JSON.stringify(
        ['fastapi-crm', 'contentflow', 'api-health-checker'].map(
          (repo) => 'https://github.com/m-mounesi/' + repo,
        ),
      ),
    'All three projects must link to their repositories.',
  );
  const details = page.locator('.case-study').first();
  const summary = details.locator('summary');
  const widths = [];
  for (const width of [1260, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('.case-study').evaluateAll((items) => {
      items.forEach((item) => (item.open = true));
    });
    const layout = await page.evaluate(() => ({
      width: innerWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
      heroColumns: getComputedStyle(document.querySelector('.hero')).gridTemplateColumns.split(' ')
        .length,
      clipped: [...document.querySelectorAll('h1,h2,h3,h4,p,summary,button,dt,dd')]
        .filter((e) => e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0)
        .map((e) => e.tagName + ':' + e.textContent.slice(0, 40)),
    }));
    assert(
      !layout.overflow && !layout.clipped.length,
      `Clipping at ${width}: ${JSON.stringify(layout)}`,
    );
    assert(layout.heroColumns === (width > 740 ? 2 : 1), `Wrong hero columns at ${width}`);
    widths.push(layout);
  }
  await page.setViewportSize({ width: 1260, height: 900 });
  await page.goto(url);
  await page.keyboard.press('Tab');
  assert(
    await page.locator('.skip-link').evaluate((e) => e === document.activeElement),
    'Skip link should be first tab stop.',
  );
  const focus = await page.locator('.skip-link').evaluate((e) => ({
    outline: getComputedStyle(e).outlineStyle,
    top: e.getBoundingClientRect().top,
  }));
  assert(focus.outline !== 'none' && focus.top >= 0, 'Skip link needs a visible focus outline.');
  await page.keyboard.press('Enter');
  assert(
    await page.locator('main').evaluate((e) => e === document.activeElement),
    'Skip link must move focus to main.',
  );
  await summary.press('Enter');
  assert(await details.evaluate((e) => e.open), 'Keyboard must open details.');
  await summary.press('Space');
  assert(!(await details.evaluate((e) => e.open)), 'Keyboard must close details.');
  for (const id of ['work', 'about', 'expertise', 'contact']) {
    await page.goto(url + '#' + id);
    await page.reload();
    assert(new URL(page.url()).hash === '#' + id, `Fragment ${id} must survive refresh.`);
    assert(await page.locator('#' + id).isVisible(), `${id} must exist after refresh.`);
  }
  const contrast = await page.evaluate(() => {
    const rgb = (color) =>
      color
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map(Number);
    const luminance = (color) =>
      rgb(color)
        .map((x) => x / 255)
        .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
        .reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0);
    const selectors = [
      '.hero-introduction',
      '.section-label',
      '.action-primary',
      '.project-description',
      '.project-repository',
      '.about-introduction',
      '.contact-list a',
      '.principle p',
      '.expertise-list dd',
      '.contact-note',
      '.trace-replay',
      '.trace-status',
    ];
    return selectors.map((selector) => {
      const e = document.querySelector(selector);
      let parent = e,
        bg;
      do {
        bg = getComputedStyle(parent).backgroundColor;
        if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') break;
        parent = parent.parentElement;
      } while (parent);
      const fg = getComputedStyle(e).color,
        a = luminance(fg),
        b = luminance(bg);
      return {
        selector,
        ratio: Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100,
      };
    });
  });
  assert(
    contrast.every((e) => e.ratio >= 4.5),
    `Text contrast failure: ${JSON.stringify(contrast)}`,
  );
  assert(!errors.length, `Browser or resource errors: ${errors.join(', ')}`);
  return {
    widths,
    contrast,
    keyboard: 'passed',
    fragments: 'passed',
    baseAssets: 'passed',
    browserErrors: errors,
  };
}
