const { test, expect } = require('@playwright/test');

test('TC02 - Verify product title', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Search for laptop
    const searchBox = page.getByPlaceholder(/search/i);

    await searchBox.fill('laptop');
    await searchBox.press('Enter');

    // Wait for search results
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Get actual product links
    const productLinks = page.locator(
        'a[href*="/products/"]'
    );

    // Make sure product exists
    await expect(productLinks.first()).toBeVisible({
        timeout: 15000
    });

    // Click first product
    await productLinks.first().click();

    // Verify product title
    const productTitle = page.locator('h1').first();

    await expect(productTitle).toBeVisible({
        timeout: 15000
    });

    // Make sure title is not empty
    await expect(productTitle).not.toHaveText('');
});