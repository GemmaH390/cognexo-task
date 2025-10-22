import {Page} from "@playwright/test";

export class CategoryPage {
    constructor(public page: Page) {}

    async getBookTitles(): Promise<string[]> {
        return this.page.locator('.product_pod h3 a').allTextContents();
    }

    async selectFirstBook() {
        await this.page.locator('.product_pod h3 a').first().click();
    }
  }