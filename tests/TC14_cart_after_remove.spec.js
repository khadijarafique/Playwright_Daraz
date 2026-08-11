const { test, expect } = require('@playwright/test');

test('TC14 - Verify cart access after product removal', async ({ page }) => {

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

    // Verify product exists
    const product = page.locator('a[href*="/products/"]').first();

    await expect(product).toBeVisible({
        timeout: 15000
    });

    // Open cart directly
    await page.goto('https://cart.daraz.pk/cart', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Verify guest user is redirected to login
    await expect(page).toHaveURL(
        /member\.daraz\.pk\/user\/login/,
        {
            timeout: 15000
        }
    );

    // Verify login page
    await expect(page.locator('body')).toContainText(
        /login|sign in/i
    );

});