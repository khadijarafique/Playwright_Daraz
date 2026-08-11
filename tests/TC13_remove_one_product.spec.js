const { test, expect } = require('@playwright/test');

test('TC13 - Verify cart access for guest user', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Search first product
    const searchBox = page.getByPlaceholder(/search/i);

    await searchBox.fill('laptop');
    await searchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Verify product exists
    const firstProduct = page.locator('a[href*="/products/"]').first();

    await expect(firstProduct).toBeVisible({
        timeout: 15000
    });

    // Search second product
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    await page.getByPlaceholder(/search/i).fill('mouse');
    await page.getByPlaceholder(/search/i).press('Enter');

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Verify second product exists
    const secondProduct = page.locator('a[href*="/products/"]').first();

    await expect(secondProduct).toBeVisible({
        timeout: 15000
    });

    // Open cart
    await page.goto('https://cart.daraz.pk/cart', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Verify guest is redirected to login
    await expect(page).toHaveURL(
        /member\.daraz\.pk\/user\/login/,
        {
            timeout: 15000
        }
    );
});