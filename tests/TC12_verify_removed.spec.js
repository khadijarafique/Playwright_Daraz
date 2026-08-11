const { test, expect } = require('@playwright/test');

test('TC12 - Verify cart redirects guest user to login', async ({ page }) => {

    // Open Daraz
    await page.goto('https://www.daraz.pk/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    // Directly open cart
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
    await expect(
        page.locator('body')
    ).toContainText(/login|sign in/i);

});