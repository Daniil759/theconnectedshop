import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { describe } from 'node:test';
import { Header } from '../pages/Header';

test.describe('Home Page Tests', () => {
  let homePage: HomePage;
  let header: Header;
 
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    header = new Header(page);
    await homePage.goto();
  });
 
  test('Verify title', async () => {
    await homePage.verifyTitle();
  });

  test('Verify logo', async () => {
    await header.verifyLogoLink();
  });

 
  
});