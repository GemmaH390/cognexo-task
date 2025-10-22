import {Page, expect}  from '@playwright/test';
export class HomePage {
    constructor(public page: Page) {}

    async navigateToHomePage() {
        await this.page.goto('https://books.toscrape.com/index.html');
        await expect(this.page.getByRole('heading', { name: 'All products' })).toBeVisible();
    }

    async clickOnCategory(categoryName: string) {
        await this.page.click(`text="${categoryName}"`);
    }

}