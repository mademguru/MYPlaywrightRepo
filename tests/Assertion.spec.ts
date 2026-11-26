import { Page, test, expect } from "@playwright/test";

async function runAllCommonPlaywrightAssertions(page: Page): Promise<void> {
    expect(1 + 1).toBe(2);
    expect("playwright").toContain("play");
    expect([1, 2, 3]).toEqual([1, 2, 3]);
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect({ name: "guru", age: 34, location: "hyderabad" }).toMatchObject({
        name: "guru",
        age: 34,
    });
    expect("playwright").toMatch(/play/);
    expect(null).toBeNull();
    expect(10).toBeGreaterThan(5);
    expect(10).toBeLessThan(20);
    expect(10).toBeGreaterThanOrEqual(10);
    expect(10).toBeLessThanOrEqual(10);
    expect("playwright").toHaveLength(10);
    expect({ age: "20", role: "admin" }).toHaveProperty("age");

    await page.goto(
        "https://naveenautomationlabs.com/opencart/index.php?route=account/login"
    );

    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page).toHaveTitle(/Account Login/i);

    const header = page.getByText("Returning Customer", { exact: true });
    const email = page.locator("#input-email");

    await expect(header).toBeVisible();
    await expect(header).toHaveText("Returning Customer");
    await expect(header).toContainText("Customer");

    await expect(email).toBeVisible();
    await expect(email).toBeEnabled();
    await expect(email).toBeEditable();
    await expect(email).toHaveAttribute("id", "input-email");
    await expect(email).toHaveValue("");
    await expect(email).toHaveCount(1);

    await expect.soft(header).toContainText("Returning");
}

test("One function covering common Playwright assertions", async ({ page }) => {
    await runAllCommonPlaywrightAssertions(page);
});

test('not assertions example', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await expect(page.locator('#error')).not.toBeVisible();
    let title=await page.title();
    expect(title).not.toContain('#error');

})


test('Screenshot Assertion Example', async({page})=>{
    await   page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   let header= page.getByText('Returning Customer', { exact: true });
     await expect(header).toHaveScreenshot('header.png');
});

test('url & title assertion example', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page).toHaveTitle(/Account Login/i);
   // awai expect(page).
   await expect(page).toHaveURL(/.*account\/login.*/);
   await expect(page).toHaveTitle(/route=account\/login/);
  await expect(page).toHaveURL(/.*account\/login.*/);
  
  //await expect(await page.locator('#email')).toBeVisi 
});

test('test enabled, disabled, visble assertion example', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

      let checkbox=page.getByLabel('I agree to the Terms & Conditions');
       let submitButton=page.getByRole('button', {name:'SUBMIT'});

       expect(checkbox).toBeVisible();
       expect(checkbox).toBeEnabled();
       expect(submitButton).toBeDisabled();
        
       await checkbox.check();

         expect(submitButton).toBeEnabled();
        expect(checkbox).toBeChecked();
        expect(submitButton).toBeVisible();

});


// `any` is useful only when a legacy or third-party API has no type information.
const legacyApiResponse: any = JSON.parse('{"userId": 42, "name": "Mohan"}');
const legacyUserName: string = legacyApiResponse.name;

// `unknown` is safer for data from an API because it must be narrowed first.
function getUserId(response: unknown): number {
    if (
        typeof response === "object" &&
        response !== null &&
        "userId" in response &&
        typeof response.userId === "number"
    ) {
        return response.userId;
    }

    throw new Error("API response does not contain a numeric userId");
}

// `never` makes a discriminated-union switch exhaustive as API states evolve.
type ApiResult =
    | { status: "success"; data: string }
    | { status: "error"; message: string };

function formatApiResult(result: ApiResult): string {
    switch (result.status) {
        case "success":
            return result.data;
        case "error":
            return result.message;
        default: {
            const exhaustiveCheck: never = result;
            return exhaustiveCheck;
        }
    }
}

expect(legacyUserName).toBe("Mohan");
expect(getUserId({ userId: 42 })).toBe(42);
expect(formatApiResult({ status: "success", data: "User created" })).toBe("User created");
