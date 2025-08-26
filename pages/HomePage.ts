import {expect, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;


  constructor(page: Page) {
    this.page = page;
  }

async goto() {
    await this.page.goto('/');
  }

async verifyTitle() {
    await expect(this.page).toHaveTitle('The Connected Shop - Smart Locks, Smart Sensors, Smart Home & Office');
  }

async verifyURL(){
     await expect(this.page).toHaveURL('https://theconnectedshop.com/');
}
}