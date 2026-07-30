import { expect, test } from "@playwright/test";

test.describe("FindYourWay main regression flows", () => {
  test("1. landing page loads and primary navigation works", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Go somewhere",
    );
    await expect(page.locator(".store-card")).toHaveCount(6);

    await page.getByRole("link", { name: "AI Guide", exact: true }).first().click();
    await expect(page).toHaveURL(/\/chat\/?$/);
    await expect(
      page.getByRole("heading", { name: "Let’s plan a trip you’ll love" }),
    ).toBeVisible();
  });

  test("2. search and category filters return the correct destinations", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("searchbox", { name: "Search destinations" }).fill("Lisbon");
    await expect(page.locator(".store-card")).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Lisbon" })).toBeVisible();

    await page.getByRole("searchbox", { name: "Search destinations" }).fill("");
    await page.getByRole("button", { name: "Beach", exact: true }).click();
    await expect(page.locator(".store-card")).toHaveCount(3);
    await expect(page.getByRole("heading", { name: "Naoshima" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Vík" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mallorca" })).toBeVisible();
  });

  test("3. saved destinations persist after reload", async ({ page }) => {
    test.fail(true, "Known defect: saved destinations are held only in React state.");
    await page.goto("/");

    await page.getByRole("button", { name: "Save Lisbon" }).click();
    await expect(page.getByRole("button", { name: "Remove Lisbon" })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("button", { name: "Remove Lisbon" })).toBeVisible();
  });

  test("4. AI conversation is relevant and survives reload", async ({ page }) => {
    test.fail(true, "Known defect: chat history is not persisted.");
    await page.goto("/chat/");

    const message = "Plan a cultural weekend in Edinburgh";
    const composer = page.getByRole("textbox", { name: "Message Alex" });
    await composer.fill(message);
    await composer.press("Enter");

    await expect(page.locator(".message-row.assistant").last()).toContainText(
      "Edinburgh",
    );
    await page.reload();
    await expect(page.getByText(message, { exact: true })).toBeVisible();
  });

  test("5. profile settings open an editable account form", async ({ page }) => {
    test.fail(true, "Known defect: profile controls only display a demo notice.");
    await page.goto("/profile/");

    await page
      .getByRole("button", { name: /Personal information/ })
      .click();
    await expect(page.getByRole("textbox", { name: "Full name" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible();
  });
});
