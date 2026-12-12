import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { FilesPage } from "../pages/files.page";

test.describe("Delete-only user", () => {
  let loginPage: LoginPage;
  let filesPage: FilesPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    filesPage = new FilesPage(page);
    await loginPage.login("deleter", "deleter123456");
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

  test("cannot upload files", async () => {
    await expect(filesPage.uploadButton).not.toBeVisible();
  });

  test("cannot rename files", async () => {
    await filesPage.selectFile("keep-file.txt");
    await expect(filesPage.renameButton).not.toBeVisible();
  });
});
