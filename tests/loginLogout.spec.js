const {test,expect} = require('@playwright/test');

test("Login and Logout Verification", async({page})=>{

    // Step 1: Open SauceDemo website
    await page.goto("https://www.saucedemo.com/v1/index.html");

    // Step 2: Enter username and password
    await page.locator("input#user-name").fill("standard_user");
    await page.locator("input#password").fill("secret_sauce");

    // Step 3: Click Login button
    await page.locator("input[name='login-button']").click();

    // Step 4: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator(".inventory_list")).toBeVisible();

    // Step 5: Click hamburger menu
    await page.locator(".bm-burger-button").click();

    // Step 6: Click Logout
    await page.locator("#logout_sidebar_link").click();

    // Step 7: Verify redirection to login page
    await expect(page).toHaveURL("https://www.saucedemo.com/");

    // Step 8: Verify username field is visible
    await expect(page.locator("#user-name")).toBeVisible();

    // Step 9: Verify password field is visible
    await expect(page.locator("#password")).toBeVisible();

    // Step 10: Verify Login button is visible
    await expect(page.locator("#login-button")).toBeVisible();

});




