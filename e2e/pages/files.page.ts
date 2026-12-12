import { type Page, type Locator, expect } from "@playwright/test";

export class FilesPage {
  readonly page: Page;
  readonly uploadButton: Locator;
  readonly deleteButton: Locator;
  readonly renameButton: Locator;
  readonly confirmDialog: Locator;
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.uploadButton = page.getByRole("button", { name: /upload/i });
    this.deleteButton = page.getByRole("button", { name: "Delete", exact: true });
    this.renameButton = page.getByRole("button", { name: /rename/i });
    this.confirmDialog = page.locator(".card.floating");
    this.confirmDeleteButton = this.confirmDialog.getByRole("button", {
      name: /delete/i,
    });
  }

  fileRow(name: string): Locator {
    return this.page.getByText(name);
  }

  async selectFile(name: string) {
    await this.fileRow(name).click();
  }

  async deleteFile(name: string) {
    await this.selectFile(name);
    await this.deleteButton.click();
    await expect(this.confirmDialog).toBeVisible();
    await this.confirmDeleteButton.click();
    await expect(this.confirmDialog).not.toBeVisible();
  }
}
