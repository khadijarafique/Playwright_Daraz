const { test, expect } = require('@playwright/test');

test('TC05 - Verify product description', async ({ page }) => {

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

    // Find product
    const product = page.locator('a[href*="/products/"]').first();

    await expect(product).toBeVisible({
        timeout: 15000
    });

    // Open product
    await product.click();

    // Wait for product page
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Verify product information is displayed
    const productInfo = page.locator('body');

    await expect(productInfo).toContainText(
        /product|details|specification/i,
        {
            timeout: 15000
        }
    );
});