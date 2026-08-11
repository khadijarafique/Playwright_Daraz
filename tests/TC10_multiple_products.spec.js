const { test, expect } = require('@playwright/test');

test('TC10 - Verify multiple products can be selected', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // ---------------- FIRST PRODUCT ----------------

    const searchBox = page.getByPlaceholder(/search/i);

    await searchBox.fill('laptop');
    await searchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Get product links
    const products = page.locator('a[href*="/products/"]');

    await expect(products.first()).toBeVisible({
        timeout: 15000
    });

    // Click first product
    await products.first().click();

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Verify first product page opened
    await expect(page).toHaveURL(/products/);

    // ---------------- SECOND PRODUCT ----------------

    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    const secondSearchBox = page.getByPlaceholder(/search/i);

    await secondSearchBox.fill('mouse');
    await secondSearchBox.press('Enter');

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Get second product
    const secondProducts = page.locator('a[href*="/products/"]');

    await expect(secondProducts.first()).toBeVisible({
        timeout: 15000
    });

    // Click second product
    await secondProducts.first().click();

    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    // Verify second product page opened
    await expect(page).toHaveURL(/products/);

});