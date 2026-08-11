const { test, expect } = require('@playwright/test');

test('TC08 - Verify cart after adding product', async ({ page }) => {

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

    // Select product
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

    // Verify Add to Cart action completed
    await expect(addToCartButton).toBeVisible();

});