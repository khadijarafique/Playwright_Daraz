const { test, expect } = require('@playwright/test');

test('TC03 - Verify product price', async ({ page }) => {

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
    await page.waitForTimeout(3000);

    // Find actual product
    const product = page.locator('a[href*="/products/"]').first();

    await expect(product).toBeVisible({
        timeout: 15000
    });

    // Open product
    await product.click();

    // Verify product price
    const price = page.locator('body').getByText(/Rs\./).first();

    await expect(price).toBeVisible({
        timeout: 15000
    });
});