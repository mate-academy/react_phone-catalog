import { expect, Page, test } from '@playwright/test';

const iphone = 'product/apple-iphone-17-pro-256gb-cosmicorange';

/** Collects console errors and failed requests so tests can assert on them. */
function watchPage(page: Page) {
  const problems: string[] = [];

  page.on('console', message => {
    if (message.type() === 'error') {
      problems.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', error => problems.push(`pageerror: ${error.message}`));
  page.on('response', response => {
    if (response.status() >= 400) {
      problems.push(`${response.status()} ${response.url()}`);
    }
  });

  return problems;
}

test.describe('pages load without errors', () => {
  for (const path of ['', 'phones', 'mac', 'tablets', 'accessories', 'favorites', 'cart', iphone]) {
    test(`/${path}`, async ({ page }) => {
      const problems = watchPage(page);

      await page.goto(path);
      await expect(page.locator('main h1, main h2').first()).toBeVisible();
      await page.waitForLoadState('networkidle');
      expect(problems).toEqual([]);
    });
  }
});

test.describe('home', () => {
  test('has a hidden h1, a hero carousel and product sliders', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('h1')).toHaveText('Product Catalog');
    await expect(page.getByRole('region', { name: 'Featured products' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The latest' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hot prices' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Shop by category' })).toBeVisible();
  });

  test('carousel moves with arrows and dots', async ({ page }) => {
    await page.goto('');
    const slide = (n: number) => page.getByRole('group', { name: `${n} of 6` });

    await expect(slide(1)).toBeVisible();
    await page.getByRole('button', { name: 'Next slide' }).click();
    await expect(slide(2)).toBeVisible();
    await page.getByRole('button', { name: 'Previous slide' }).click();
    await expect(slide(1)).toBeVisible();
    await page.getByRole('button', { name: 'Previous slide' }).click();
    await expect(slide(6)).toBeVisible();
    await page.getByRole('tab', { name: 'Go to slide 2' }).click();
    await expect(slide(2)).toBeVisible();
  });

  test('all slides have the same height, so autoplay does not shift the page', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    const heights: number[] = [];

    for (let n = 1; n <= 6; n += 1) {
      await page.getByRole('tab', { name: `Go to slide ${n}` }).click();
      const slide = page.getByRole('group', { name: `${n} of 6` });

      await expect(slide).toBeVisible();
      heights.push(await slide.evaluate(el => (el as HTMLElement).offsetHeight));
    }

    expect(Math.max(...heights) - Math.min(...heights), heights.join()).toBeLessThanOrEqual(1);
  });

  test('category tiles navigate', async ({ page }) => {
    await page.goto('');
    await page.getByRole('link', { name: /^Mac/ }).last().click();
    await expect(page).toHaveURL(/\/mac$/);
    await expect(page.getByRole('heading', { name: 'Mac', level: 1 })).toBeVisible();
  });
});

test.describe('catalog', () => {
  test('sorts by price and keeps state in the URL', async ({ page }) => {
    await page.goto('tablets');
    await page.getByRole('radio', { name: 'Price' }).click();
    await expect(page).toHaveURL(/sort=price/);

    const prices = await page
      .getByTestId('product-card')
      .evaluateAll(cards =>
        cards.map(card => Number(card.querySelector('strong')?.textContent?.replace(/[^0-9]/g, ''))),
      );

    expect(prices.length).toBeGreaterThan(5);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('search filters and shows an empty state', async ({ page }) => {
    await page.goto('phones');
    await page.getByRole('searchbox', { name: /Search iPhone/ }).fill('17 pro max');
    await expect(page).toHaveURL(/query=17(\+|%20)pro(\+|%20)max/);
    await expect(page.getByTestId('product-card')).toHaveCount(1);

    await page.getByRole('searchbox', { name: /Search iPhone/ }).fill('zzzz');
    await expect(page.getByRole('heading', { name: 'No results' })).toBeVisible();
  });

  test('paginates', async ({ page }) => {
    await page.goto('search?query=apple');
    await expect(page.getByTestId('product-card')).toHaveCount(12);
    await page.getByRole('button', { name: 'Page 2' }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(page.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    await page.getByRole('radio', { name: 'All' }).click();
    await expect(page.getByRole('navigation', { name: 'Pagination' })).toHaveCount(0);
  });

  test('global search overlay (Ctrl+K) finds products', async ({ page }) => {
    await page.goto('');
    // The shortcut is bound right after the first paint.
    await expect(page.getByRole('heading', { name: 'The latest' })).toBeVisible();
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Search' });

    await expect(dialog).toBeVisible();
    await dialog.getByRole('searchbox').fill('macbook air');
    await expect(dialog.getByRole('link', { name: /MacBook Air/ }).first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});

test.describe('product page', () => {
  test('switches colour and storage via the URL', async ({ page }) => {
    await page.goto(iphone);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Cosmic Orange');

    await page.getByRole('button', { name: 'Deep Blue' }).click();
    await expect(page).toHaveURL(/256gb-deepblue/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Deep Blue');

    await page.getByRole('button', { name: /^512GB/ }).click();
    await expect(page).toHaveURL(/512gb-deepblue/);
    await expect(page.getByRole('button', { name: /^512GB/ })).toHaveAttribute('aria-pressed', 'true');
  });

  test('product photo scrolls with the page and does not follow the screen', async ({ page }) => {
    await page.goto('product/apple-imac-24-m4-256gb-blue');
    const photo = page.locator('main img').first();

    await expect(photo).toBeVisible();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    const placeOnPage = () =>
      photo.evaluate(el => Math.round(el.getBoundingClientRect().top + window.scrollY));
    const before = await placeOnPage();

    for (const y of [60, 150, 300]) {
      await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y);
      await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(y);
      expect(Math.abs((await placeOnPage()) - before), `scroll ${y}`).toBeLessThanOrEqual(1);
    }
  });

  test('unknown product shows a friendly message', async ({ page }) => {
    await page.goto('product/does-not-exist');
    await expect(page.getByRole('heading', { name: 'Product was not found' })).toBeVisible();
  });
});

test.describe('bag and checkout', () => {
  test('full purchase flow', async ({ page }) => {
    await page.goto(iphone);
    await page.getByRole('button', { name: 'Add to bag' }).click();

    const drawer = page.getByRole('dialog', { name: 'Shopping bag' });

    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText('iPhone 17 Pro');
    await expect(page.getByTestId('bag-button')).toHaveAccessibleName(/1 items/);

    await drawer.getByRole('link', { name: 'Review bag' }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.getByTestId('cart-total')).toHaveText('$1,099');

    await page.getByTestId('cart-item').getByRole('button', { name: /Increase quantity/ }).click();
    await expect(page.getByTestId('cart-total')).toHaveText('$2,198');

    await page.getByPlaceholder('Promo code').fill('nope');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByRole('alert')).toContainText('not valid');

    await page.getByPlaceholder('Promo code').fill('welcome10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByTestId('cart-total')).toHaveText('$1,978');

    await page.getByRole('link', { name: 'Check out' }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    await page.getByRole('button', { name: /Place order/ }).click();
    await expect(page.getByRole('alert').first()).toBeVisible();
    await expect(page.getByLabel('Email')).toBeFocused();

    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('First name').fill('Test');
    await page.getByLabel('Last name').fill('User');
    await page.getByLabel('Address').fill('1 Test Street');
    await page.getByLabel('City').fill('Kyiv');
    await page.getByLabel('Postal code').fill('01001');
    await page.getByLabel('Card number').fill('4242424242424242');
    await page.getByLabel('Expiry').fill('1230');
    await page.getByLabel('CVC').fill('123');
    await page.getByRole('button', { name: /Place order/ }).click();

    await expect(page.getByRole('heading', { name: 'Thank you for your order' })).toBeVisible();
    await expect(page.getByTestId('order-number')).toHaveText(/^NG-\d{6}$/);
    await expect(page.getByTestId('bag-button')).toHaveAccessibleName(/0 items/);
  });

  test('bag survives a reload and can be emptied', async ({ page }) => {
    await page.goto(iphone);
    await page.getByRole('button', { name: 'Add to bag' }).click();
    await page.getByRole('button', { name: 'Close bag' }).click();
    await page.reload();
    await expect(page.getByTestId('bag-button')).toHaveAccessibleName(/1 items/);

    await page.goto('cart');
    await page.getByTestId('cart-item').getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByRole('heading', { name: 'Your bag is empty' })).toBeVisible();
  });

  test('drawer: Escape closes it, focus stays inside', async ({ page }) => {
    await page.goto(iphone);
    await page.getByRole('button', { name: 'Add to bag' }).click();

    const drawer = page.getByRole('dialog', { name: 'Shopping bag' });

    await expect(drawer).toBeVisible();

    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press('Tab');
      expect(await drawer.evaluate(el => el.contains(document.activeElement))).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
  });

  test('card button toggles add/remove and updates the badge', async ({ page }) => {
    await page.goto('phones');
    const add = page.getByRole('button', { name: /^Add Apple iPhone 17 Pro .* to cart$/ }).first();

    await add.click();
    await page.getByRole('button', { name: 'Close bag' }).click();
    await expect(page.getByRole('button', { name: /^Remove Apple iPhone 17 Pro .* from cart$/ }).first()).toBeVisible();
    await expect(page.getByTestId('bag-button')).toHaveAccessibleName(/1 items/);
  });
});

test('Back returns to the same place in the catalog', async ({ page }) => {
  await page.goto('phones');
  const lastLink = page.getByTestId('product-card').last().getByRole('link').first();

  await lastLink.hover();
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => window.scrollY);

  expect(before).toBeGreaterThan(0);
  await lastLink.click();
  await expect(page.getByRole('heading', { name: 'Tech specs' })).toBeAttached();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.goBack();
  await expect(page.getByTestId('product-card').first()).toBeAttached();
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - before))
    .toBeLessThan(5);
});

test('hero prices match the catalog', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const response = await page.request.get('api/products.json');
  const products: Array<{ itemId: string; namespaceId: string; price: number }> =
    await response.json();

  await page.goto('');

  for (let n = 1; n <= 6; n += 1) {
    await page.getByRole('tab', { name: `Go to slide ${n}` }).click();
    const slide = page.getByRole('group', { name: `${n} of 6` });
    const href = await slide.getByRole('link', { name: /^Buy/ }).getAttribute('href');
    const product = products.find(item => href?.endsWith(`/product/${item.itemId}`));
    const lowest = Math.min(
      ...products
        .filter(item => item.namespaceId === product?.namespaceId)
        .map(item => item.price),
    );

    await expect(slide).toContainText(`From $${lowest.toLocaleString('en-US')} `);
  }
});

test.describe('favorites', () => {
  test('toggle heart and see it on the favorites page', async ({ page }) => {
    await page.goto('phones');
    await page.getByRole('button', { name: /^Add .* to favorites$/ }).first().click();
    await expect(page.getByRole('link', { name: /Favorites, 1 items/ })).toBeVisible();

    await page.goto('favorites');
    await expect(page.getByTestId('product-card')).toHaveCount(1);
    await page.getByRole('button', { name: /^Remove .* from favorites$/ }).click();
    await expect(page.getByRole('heading', { name: 'No favorites yet' })).toBeVisible();
  });
});

test('404 page', async ({ page }) => {
  await page.goto('some/nonsense');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Go to Home' }).click();
  await expect(page).toHaveURL(/react_phone-catalog\/?$/);
});

test('layout does not overflow horizontally', async ({ page }) => {
  for (const path of ['', 'phones', iphone, 'cart']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );

    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test('respects prefers-reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await expect(page.getByRole('group', { name: '1 of 6' })).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.getByRole('group', { name: '1 of 6' })).toBeVisible();
});
