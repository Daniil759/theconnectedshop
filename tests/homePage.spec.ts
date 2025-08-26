// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('/');

//   await expect(page).toHaveURL('https://theconnectedshop.com/');
//   await expect(page).toHaveTitle('The Connected Shop - Smart Locks, Smart Sensors, Smart Home & Office');
// });

// test('Check logo', async({ page }) =>{

//   await page.goto('/');

//   const logoLink = page.locator('[class="Header__LogoLink"]');
//   await expect(logoLink).toHaveAttribute('href', '/');

//   const logoPrimary = page.locator('img.Header__LogoImage--primary');
//   await expect(logoPrimary).toHaveAttribute('alt', 'The Connected Shop Logo');
//   await expect(logoPrimary).toHaveAttribute('src', '//theconnectedshop.com/cdn/shop/files/The_Connected_Shop_250x.png?v=1705959137');

//   const logoTransparant = page.locator('img.Header__LogoImage--transparent');
//   await expect(logoTransparant).toHaveAttribute('alt', 'The Connected Shop Logo White');
//   await expect(logoTransparant).toHaveAttribute('src', '//theconnectedshop.com/cdn/shop/files/The_Connected_Shop_logo_250x.png?v=1705959163');
// })

// test('Check account', async ({ page }) => {
//   await page.goto('/');

//   const navList = page.locator('ul.HorizontalList');

//   const accountLink = navList.locator('a[href="/account"]');
//   await expect(accountLink).toBeVisible();
//   await expect(accountLink).toHaveText('Account');
//   await expect(accountLink).toHaveClass(/Heading/);

//   const searchLink = navList.locator('a[href="/search"]');
//   await expect(searchLink).toBeVisible();
//   await expect(searchLink).toHaveText('Search');
//   await expect(searchLink).toHaveClass(/Heading/);
// });

// test('Check card', async ({ page }) => {
//   await page.goto('/');

//   const navList = page.locator('ul.HorizontalList');

//   const accountLink = navList.locator('a[href="/account"]');
//   await expect(accountLink).toBeVisible();
//   await expect(accountLink).toHaveText('Account');
//   await expect(accountLink).toHaveClass(/Heading/);

//   const searchLink = navList.locator('a[href="/search"]');
//   await expect(searchLink).toBeVisible();
//   await expect(searchLink).toHaveText('Search');
//   await expect(searchLink).toHaveClass(/Heading/);
// });