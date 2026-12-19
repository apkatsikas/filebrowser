import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { FilesPage } from "../pages/files.page";

test.describe("Delete-only user", () => {
  let loginPage: LoginPage;
  let filesPage: FilesPage;

  test.beforeEach(async ({ page }, testInfo) => {
    loginPage = new LoginPage(page);
    filesPage = new FilesPage(page);
    // setup.sh provisions one user per project, scoped to its own folder.
    await loginPage.login(`deleter-${testInfo.project.name}`, "deleter123456");
  });

  test("can see files", async () => {
    await expect(filesPage.fileRow("test-file.txt")).toBeVisible();
    await expect(filesPage.fileRow("keep-file.txt")).toBeVisible();
  });

  test("can delete a file", async () => {
    await filesPage.deleteFile("test-file.txt");
    await expect(filesPage.fileRow("test-file.txt")).not.toBeVisible();
    await expect(filesPage.fileRow("keep-file.txt")).toBeVisible();
  });
});
