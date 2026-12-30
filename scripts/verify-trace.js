// Run this function with Playwright CLI's run-code --filename option.
// A production preview should be available on port 4325.
async function verifyTrace(page) {
  const url = 'http://127.0.0.1:4325/';
  const checks = [];
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const waitForState = async (target, state) => {
    await target.waitForFunction(
      (expected) => document.querySelector('architecture-trace')?.dataset.traceState === expected,
      state,
      { timeout: 5000 },
    );
  };

  await page.setViewportSize({ width: 1260, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url);
  const root = page.locator('architecture-trace');
  const replay = page.getByRole('button', { name: 'Replay trace', exact: true });
  await replay.waitFor({ state: 'visible' });
  await waitForState(page, 'running');
  await waitForState(page, 'complete');
  assert(
    (await page.locator('[data-trace-packet]').getAttribute('visibility')) === 'hidden',
    'Packet must disappear after completion.',
  );
  assert(
    (await page.getByRole('status').innerText()).includes('Retry scheduled'),
    'Completion needs readable status.',
  );
  checks.push('Initial visible entry runs once and finishes with a labeled static result.');

  await replay.focus();
  await page.keyboard.press('Enter');
  await waitForState(page, 'running');
  await page.waitForTimeout(200);
  await page.keyboard.press('Space');
  await page.waitForTimeout(200);
  await page.keyboard.press('Enter');
  // Earlier runs would finish before this point if replay left them active.
  await page.waitForTimeout(1550);
  assert(
    (await root.getAttribute('data-trace-state')) === 'running',
    'A stale run completed before the latest replay.',
  );
  await waitForState(page, 'complete');
  assert(
    await replay.evaluate((button) => button === document.activeElement),
    'Replay must preserve keyboard focus.',
  );
  checks.push(
    'Rapid Enter/Space replays restart the current run without stale completion or lost focus.',
  );

  await replay.click();
  await waitForState(page, 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(
    () => document.querySelector('architecture-trace')?.dataset.traceState === 'complete',
    undefined,
    { timeout: 700 },
  );
  assert(
    (await page.locator('[data-trace-packet]').getAttribute('visibility')) === 'hidden',
    'Reduced motion must cancel the moving packet.',
  );
  await page.locator('.case-study summary').first().press('Enter');
  const reducedStyles = await page.evaluate(() => ({
    animation: getComputedStyle(document.querySelector('.case-study-body')).animationName,
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    transition: getComputedStyle(document.querySelector('.trace-replay')).transitionDuration,
  }));
  assert(
    reducedStyles.animation === 'none' &&
      reducedStyles.scroll === 'auto' &&
      reducedStyles.transition === '0s',
    'Reduced motion must disable opening movement, smooth scrolling and hover transitions.',
  );
  await replay.focus();
  await page.keyboard.press('Enter');
  assert(
    (await root.getAttribute('data-trace-state')) === 'complete',
    'Reduced-motion replay must remain static.',
  );
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert(
    (await root.getAttribute('data-trace-state')) === 'complete',
    'Changing preference must not trigger an unsolicited replay.',
  );
  checks.push(
    'Enabling reduced motion mid-run cancels travel and interface motion; replay remains usable.',
  );

  const browser = page.context().browser();
  const contexts = [];
  try {
    const reduced = await browser.newContext({
      reducedMotion: 'reduce',
      viewport: { width: 820, height: 900 },
    });
    contexts.push(reduced);
    const reducedPage = await reduced.newPage();
    await reducedPage.goto(url);
    await reducedPage.getByRole('button', { name: 'Replay trace' }).waitFor({ state: 'visible' });
    assert(
      (await reducedPage.locator('architecture-trace').getAttribute('data-trace-state')) ===
        'complete',
      'Initial reduced-motion preference must skip autoplay.',
    );
    assert(
      (await reducedPage.locator('[data-trace-packet]').getAttribute('visibility')) === 'hidden',
      'No moving packet is allowed for initial reduced motion.',
    );
    checks.push('Initial reduced-motion preference presents the static result.');

    const mobile = await browser.newContext({
      reducedMotion: 'no-preference',
      viewport: { width: 390, height: 600 },
    });
    contexts.push(mobile);
    const mobilePage = await mobile.newPage();
    await mobilePage.goto(url);
    await mobilePage.waitForFunction(() => !!customElements.get('architecture-trace'));
    await mobilePage.waitForTimeout(250);
    assert(
      (await mobilePage.locator('architecture-trace').getAttribute('data-trace-state')) ===
        'complete',
      'Offscreen diagram must wait for entry.',
    );
    await mobilePage.locator('.architecture-svg').scrollIntoViewIfNeeded();
    await waitForState(mobilePage, 'running');
    await waitForState(mobilePage, 'complete');
    await mobilePage.locator('#about').scrollIntoViewIfNeeded();
    await mobilePage.locator('.architecture-svg').scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(250);
    assert(
      (await mobilePage.locator('architecture-trace').getAttribute('data-trace-state')) ===
        'complete',
      'Returning to the diagram must not replay it.',
    );
    await mobilePage.setViewportSize({ width: 320, height: 900 });
    assert(
      await mobilePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      'Trace controls must fit a 320px viewport.',
    );
    checks.push('Mobile playback waits for visibility, does not loop on re-entry, and fits 320px.');

    const lifecycle = await browser.newContext({
      reducedMotion: 'no-preference',
      viewport: { width: 1260, height: 900 },
    });
    contexts.push(lifecycle);
    await lifecycle.addInitScript(() => {
      const metrics = { frames: new Set(), listeners: [] };
      window.__traceMetrics = metrics;
      const request = window.requestAnimationFrame.bind(window);
      const cancel = window.cancelAnimationFrame.bind(window);
      window.requestAnimationFrame = (callback) => {
        const id = request((time) => {
          metrics.frames.delete(id);
          callback(time);
        });
        metrics.frames.add(id);
        return id;
      };
      window.cancelAnimationFrame = (id) => {
        metrics.frames.delete(id);
        cancel(id);
      };
      const add = EventTarget.prototype.addEventListener;
      const remove = EventTarget.prototype.removeEventListener;
      EventTarget.prototype.addEventListener = function (type, listener, options) {
        if (
          (this instanceof MediaQueryList && type === 'change') ||
          (this === document && type === 'visibilitychange') ||
          (this === window && type === 'pagehide')
        ) {
          metrics.listeners.push({ target: this, type, listener });
        }
        return add.call(this, type, listener, options);
      };
      EventTarget.prototype.removeEventListener = function (type, listener, options) {
        metrics.listeners = metrics.listeners.filter(
          (entry) => !(entry.target === this && entry.type === type && entry.listener === listener),
        );
        return remove.call(this, type, listener, options);
      };
    });
    const lifecyclePage = await lifecycle.newPage();
    await lifecyclePage.goto(url);
    await waitForState(lifecyclePage, 'running');
    const component = await lifecyclePage.locator('architecture-trace').elementHandle();
    const active = await lifecyclePage.evaluate(() => ({
      frames: window.__traceMetrics.frames.size,
      listeners: window.__traceMetrics.listeners.length,
    }));
    assert(
      active.frames === 1 && active.listeners === 3,
      'Running trace must own one frame and three lifecycle listeners.',
    );
    await component.evaluate((element) => element.remove());
    const cleaned = await lifecyclePage.evaluate(() => ({
      frames: window.__traceMetrics.frames.size,
      listeners: window.__traceMetrics.listeners.length,
    }));
    assert(
      cleaned.frames === 0 && cleaned.listeners === 0,
      'Removing a trace must cancel RAF and remove its event listeners.',
    );
    await component.evaluate((element) => element.querySelector('button').click());
    assert(
      (await component.getAttribute('data-trace-state')) === 'complete',
      'Detached replay must be inactive.',
    );
    await component.evaluate((element) => document.querySelector('.hero').append(element));
    await lifecyclePage.waitForTimeout(250);
    assert(
      (await component.getAttribute('data-trace-state')) === 'complete',
      'Reconnecting the same diagram must not autoplay again.',
    );
    await lifecyclePage.getByRole('button', { name: 'Replay trace' }).click();
    await waitForState(lifecyclePage, 'running');
    await waitForState(lifecyclePage, 'complete');
    checks.push(
      'Teardown cancels frames and listeners; reconnection preserves once-only autoplay and usable replay.',
    );

    const noJS = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 900 },
    });
    contexts.push(noJS);
    const noJSPage = await noJS.newPage();
    await noJSPage.goto(url);
    assert(
      !(await noJSPage.getByRole('button', { name: 'Replay trace' }).isVisible()),
      'No-JavaScript page must hide the inactive replay control.',
    );
    assert(
      (await noJSPage.getByRole('status').innerText()).includes('Retry scheduled'),
      'No-JavaScript page needs an explanatory end state.',
    );
    await noJSPage.locator('.case-study summary').first().press('Enter');
    assert(
      await noJSPage
        .locator('.case-study')
        .first()
        .evaluate((details) => details.open),
      'Disclosure must work without JavaScript.',
    );
    assert(
      await noJSPage.locator('.case-study').first().locator('.disclosure-open').isVisible(),
      'No-JavaScript disclosure needs its Close label.',
    );
    checks.push(
      'Without JavaScript the diagram stays meaningful, replay is hidden, and the native disclosure works.',
    );
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
  return { passed: checks.length, checks };
}
