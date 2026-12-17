import { test, expect } from "@playwright/test";

const PRODUCTS_PATH = "/";

test("AT01 - Products load correctly", async ({ page }) => {
    await page.goto(PRODUCTS_PATH);

    // find all product cards
    const products = page.locator(".product-card");

    // check that they're displayed
    await expect(products.first()).toBeVisible();


    const firstProduct = products.first();
    // check that the product image has a name
    await expect(
        firstProduct.locator("img.product-image")
    ).toHaveAttribute("alt", /.+/);

    // check that the product description is visible
    const description = firstProduct.locator("p").first();
    await expect(description).toBeVisible();
    await expect(description).toHaveText(/\S+/);

    // check that the product has a price
    await expect(firstProduct).toContainText(
        /£\s*\d+(?:\.\d{2})?/
    );
});



test("AT02 - Product images load correctly", async ({ page }) => {
    await page.goto(PRODUCTS_PATH);

    // find all product images
    const images = page.locator(".product-card img.product-image");

    // ensure that they exist
    await expect(images.first()).toBeVisible();
    const imageCount = await images.count();

    // check that every image loads successfully.
    for (let i = 0; i < imageCount; i++) {
        const image = images.nth(i);

        // scroll to trigger lazy loading
        await image.scrollIntoViewIfNeeded();

        // check the browser successfully loaded the image
        await expect.poll(
            () => image.evaluate(img =>
                img.complete && img.naturalWidth > 0
            ),

            {
                message: `Product image ${i + 1} failed to load`
            }
        ).toBe(true);
    }
});


test("AT03 - Products can be added to the basket", async ({ page }) => {
    await page.goto(PRODUCTS_PATH);

    // find the first product card containing an enabled button
    const product = page.locator(".product-card").filter({
        has: page.locator("button:enabled")
    }).first();

    // get the product name from its image's alt attribute
    const productName = (
        await product.locator("img.product-image").getAttribute("alt")
    )?.trim();

    // ensure a product name was found
    expect(productName).toBeTruthy();

    const addButton = product.getByRole("button", {
        name: /add to basket|add to cart/i
    });

    // add the product to the basket
    await addButton.click();

    await page.getByRole("link", {
        name: /basket|cart/i
    }).click();

    // check the selected product appears in the basket
    await expect(page.locator("body")).toContainText(productName);
});