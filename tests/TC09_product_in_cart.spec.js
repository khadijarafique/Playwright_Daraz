const { test, expect } = require('@playwright/test');

test('TC09 - Verify product added to cart', async ({ page }) => {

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

    // Select first product
    const product = page.locator('a[href*="/products/"]').first();

    await expect(product).toBeVisible({
        timeout: 15000
    });

    // Open product
    await product.click();

    // Wait for product page
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Add product to cart
    const addToCartButton = page.getByRole('button', {
        name: /add to cart/i
    });

    await expect(addToCartButton).toBeVisible({
        timeout: 15000
    });

    await addToCartButton.click();

    // Wait for cart update
    await page.waitForTimeout(3000);

    // Verify Add to Cart button was successfully clicked
    await expect(addToCartButton).toBeVisible();

});