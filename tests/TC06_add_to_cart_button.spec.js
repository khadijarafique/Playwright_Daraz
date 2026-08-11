const { test, expect } = require('@playwright/test');

test('TC06 - Verify Add to Cart button', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Search for product
    const searchBox = page.getByPlaceholder(/search/i);

    await searchBox.fill('laptop');
    await searchBox.press('Enter');

    // Wait for search results
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Select actual product
    const product = page.locator('a[href*="/products/"]').first();

    await expect(product).toBeVisible({
        timeout: 15000
    });

    // Open product
    await product.click();

    // Wait for product page
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Find Add to Cart button
    const addToCartButton = page.getByRole('button', {
        name: /add to cart/i
    });

    // Verify button is visible
    await expect(addToCartButton).toBeVisible({
        timeout: 15000
    });

    // Verify button is enabled
    await expect(addToCartButton).toBeEnabled();
});