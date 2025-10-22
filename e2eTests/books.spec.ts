import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { CategoryPage } from '../pages/categoryPage';

test.describe('Books to Scrape', () => {
  test('should navigate to a category and select a book', async ({ page }) => {
//add accessibility checks such as axe
  const home = new HomePage(page);
  const category = new CategoryPage(page);

  await home.navigateToHomePage();
  await home.clickOnCategory('Fiction');
  const bookTitles = await category.getBookTitles();
  expect(bookTitles.length).toBeGreaterThan(0);
  await category.selectFirstBook();
  // Once book is added to basket get the total and assert it isnt zero
});

test('Pagination works correctly and changes page', async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  //look into a before each hook to reduce code duplication

  await home.navigateToHomePage();
  await home.clickOnCategory('Mystery');
  const bookTitlesPage1 = await category.getBookTitles();
  expect(bookTitlesPage1.length).toBeGreaterThan(0);
  await page.getByRole('link', { name: 'next' }).click();
  const bookTitlesPage2 = await category.getBookTitles();
  expect(bookTitlesPage2.length).toBeGreaterThan(0);
  expect(bookTitlesPage1).not.toEqual(bookTitlesPage2);
});

});

//further tests to add
//add to basket and verify total
//remove from basket and verify total is zero
//add multiple items to basket and verify total is correct
//proceed to checkout and verify navigation to checkout page
// integrate API testing to verify book details
// add accessibility testing
//include mobile viewport testing 
test('should display book details on mobile viewport', async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);

  await home.navigateToHomePage();
  await home.clickOnCategory('Fiction');
  await page.setViewportSize({ width: 375, height: 812 }); // iPhone X viewport
  const bookTitles = await category.getBookTitles();
  expect(bookTitles.length).toBeGreaterThan(0);
  await category.selectFirstBook();
});