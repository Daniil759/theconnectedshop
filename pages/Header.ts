import {expect, Page, Locator } from '@playwright/test';

export class Header {
  readonly page: Page;
  readonly logoLink: Locator;
  readonly logoHeading: Locator;
  readonly navList: Locator;
  readonly accountLink: Locator;
  readonly searchLink: Locator;
  readonly 

  constructor(page: Page) {
    this.page = page;
    this.logoLink = page.locator('.header__heading-link');
    this.logoHeading = page.locator('.header__heading-logo');
    this.navList = page.locator('ul.HorizontalList');
    this.searchLink = this.navList.locator('a[href="/search"]');
    this.accountLink = this.navList.locator('a[href="/account"]');
  }

  async verifyLogoLink(){
    await expect(this.logoLink).toHaveAttribute('href', '/');
    await expect(this.logoHeading).toHaveAttribute('alt', 'The Connected Shop');
    await expect(this.logoHeading).toHaveAttribute('src', '//theconnectedshop.com/cdn/shop/files/The_Connected_Shop_Logo_3468ca3e-4c94-4a38-b086-2fca61a54d36.png?v=1713460187&width=500');
  }

  async verifySearchLink(){
    await expect(this.searchLink).toBeVisible();
    await expect(this.searchLink).toHaveText('Search');
    await expect(this.searchLink).toHaveClass(/Heading/);
  }

  async verifyAccountLink(){
    await expect(this.accountLink).toBeVisible();
    await expect(this.accountLink).toHaveText('Account');
    await expect(this.accountLink).toHaveClass(/Heading/);
  }

  async searchFunction(){

  }
}