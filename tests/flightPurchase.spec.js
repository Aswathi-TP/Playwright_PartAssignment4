const{test,expect}=require("@playwright/test");

test('Complete Flight Purchase',async({page})=>{

    //Step 1: Open Blazwdemo website
    await page.goto("https://blazedemo.com/");

    // Select departure and destination cities and Verify selected cities
    await page.locator('select[name="fromPort"]').selectOption("Boston");
    await expect(page.locator('select[name="fromPort"]')).toHaveValue("Boston");
    await page.locator('select[name="toPort"]').selectOption("New York");
    await expect(page.locator('select[name="toPort"]')).toHaveValue("New York");

    // Click Find Flights
    await page.getByRole('button',{name : 'Find Flights'}).click();
    
    // Step 2: Select Lufthansa flight
    const flightRow = page.locator('table.table tr').filter({ hasText: 'Lufthansa' });
    await expect(flightRow).toBeVisible();
    await flightRow.locator('input[type="submit"]').click();

    // Step 3: Verify purchase page
    await expect(page).toHaveURL('https://blazedemo.com/purchase.php');
    await expect(page).toHaveTitle('BlazeDemo Purchase');

    // Step 4: Verify flight details
    await expect(page.getByText('Airline: United')).toBeVisible();
    await expect(page.getByText('Flight Number: UA954')).toBeVisible();
    await expect(page.getByText('Price: 400')).toBeVisible();
    await expect(page.getByText('Arbitrary Fees and Taxes: 514.76')).toBeVisible();
    await expect(page.getByText('Total Cost: 914.76 ')).toBeVisible();

    // Step 5: Fill passenger and payment details
    await page.locator('input#inputName').fill("Playwright JS");
    await page.locator('input#address').fill("Bangalore");
    await page.locator('input#state').fill("Karnataka");
    await page.locator('#cardType').selectOption({label:'American Express'});
    console.log(await page.locator('#cardType').count());
    await page.locator('input#creditCardNumber').fill("556622337788");
    await page.locator('input#creditCardYear').fill("2025");
    await page.locator('input#nameOnCard').fill("Playwright By Microsoft");

    // Step 6: Verify Remember Me checkbox
    await page.locator('input#rememberMe').check();
    await expect(page.locator('input#rememberMe')).toBeChecked();

    // Step 7: Purchase the flight
    await page.locator('input[type="submit"]').click();
    await expect(page).toHaveURL('https://blazedemo.com/confirmation.php');

    // Step 8: Verify Order ID
    const orderId = page.locator('table.table tr').nth(1).locator('td').nth(1);
    const orderIDValue = await orderId.textContent();

    await expect(orderIDValue).not.toBeNull();

    await expect(orderIDValue.trim()).not.toBe('');

    console.log(orderIDValue);

})



