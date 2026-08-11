const { test, expect } = require('@playwright/test');

test('TC01 - Verify product details page', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Search product
    const searchBox = page.getByPlaceholder(/search/i);

    await searchBox.fill('laptop');
    await searchBox.press('Enter');

    // Wait for search results
    await page.waitForLoadState('domcontentloaded');

    // Wait for product cards
    await page.waitForTimeout(3000);

    // Find product links instead of first <a>
    const product = page.locator(
        'a[href*="/products/"], a[href*="/products/"]'
    ).first();

    // Verify product is available
    await expect(product).toBeVisible({ timeout: 15000 });

    // Open product
    await product.click();

    // Verify product details page
    await expect(page.locator('h1')).toBeVisible({
        timeout: 15000
    });
});