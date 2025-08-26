import { test, expect } from '@playwright/test';
import { Search } from '../pages/Search';
import { describe } from 'node:test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page Tests', () => {
  let searchPage: Search;
  let homePage: HomePage;
  const validProduct = "Door Lock Slim";
  const invalidProduct = "Laptop";

  test.beforeEach(async ({ page }) => {
    searchPage = new Search(page);
    homePage = new HomePage(page);

    await homePage.goto();
  });
 
  test('Verify search field', async () => {
    await searchPage.verifySerchField();
  })

  test('Verify search input field', async () => {
    await searchPage.verifySearchInput(validProduct);
  })

  test('Verify predictive search result into search field', async () => {
    await searchPage.verifySearchInput(validProduct);
    await searchPage.verifyPredictiveSearch(validProduct);
    await searchPage.verifySuggestionsIntoSearch(validProduct);
    await searchPage.verifyProductsIntoSearch(validProduct);
  })

});