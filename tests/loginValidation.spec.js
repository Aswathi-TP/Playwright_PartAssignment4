const { test, expect } = require('@playwright/test');

test("Empty Login Attempt",async({page})=>{

    // Open freelance learn automation website
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    // Leave both the email and password fields empty.
    await page.locator("#email1").fill("");
    await page.locator("#password1").fill("");

    // Click the Sign In button.
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify that the error message Email and Password is required is displayed.
    await expect(page.getByText("Email and Password is required")).toBeVisible();

});

test("Login with Email Only", async ({ page }) => {

    // Open freelance learn automation website
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    // Enter email and leave password field empty
    await page.locator("#email1").fill("sibi@gmail.com");
    await page.locator("#password1").fill("");

    // Click the Sign In button.
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify that the error message Password is required is displayed.
    await expect(page.getByText("Password is required")).toBeVisible();

});

test("Login with Password Only", async ({ page }) => {

    // Open freelance learn automation website
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    // Leave email field empty and enter password only 
    await page.locator("#email1").fill(""); 
    await page.locator("#password1").fill("sibi@gmail.com");

    // Click the Sign In button.
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify that the error message Email is required is displayed.
    await expect(page.getByText("Email is required")).toBeVisible();

});

test("Login with Invalid Credentials", async ({ page }) => {

    // Open freelance learn automation website
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    // Enter email and password
    await page.locator("#email1").fill("sibi@gmail.com");
    await page.locator("#password1").fill("sibi@gmail.com123456");

    // Click the Sign In button.
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify that the error message Email and Password Doesn't match is displayed.
    await expect(page.getByText("Email and Password Doesn't match")).toBeVisible();

});



