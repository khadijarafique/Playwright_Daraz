const { test, expect } = require('@playwright/test');

test('TC15 - Verify empty cart access for guest user', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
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

    // Verify login page is displayed
    await expect(page.locator('body')).toContainText(
        /login|sign in/i
    );

});