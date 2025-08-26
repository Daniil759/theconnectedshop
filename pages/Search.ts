import { expect, Page, Locator } from '@playwright/test';

export class Search {
    readonly page: Page;
    readonly searchField: Locator;
    readonly searchPredictiveSearch: Locator;
    readonly searchPredictiveSuggestion: Locator;
    readonly searchPredictiveProducts: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchField = page.locator('[id="Search-In-Inline"]');
        this.searchPredictiveSearch = page.locator(".predictive-search__header.h5");
        this.searchPredictiveSuggestion = page.locator(".predictive-search__item-query link link--text");
        this.searchPredictiveProducts = page.locator(".predictive-search__item__title.card__heading");
    }

    async verifySerchField() {
        await expect(this.searchField).toBeVisible();
        await expect(this.searchField).toHaveAttribute('placeholder', 'Search');
    }

    async verifySearchInput(value: string) {
        await expect(this.searchField).toBeVisible();
        await this.searchField.fill(value);
        await expect(this.searchField).toHaveValue(value);
    }

    async verifyPredictiveSearch(value: string){
        const expectedPredictive = `Search for “${value}”`;
        const actualPredictive =  await this.searchPredictiveSearch.first().innerText();
        expect(actualPredictive).toMatch(expectedPredictive); 

    }

    // перевіряємо наявність пропозицій + пропозиції мають містити текст з пошуку
    async verifySuggestionsIntoSearch(search: string){
        //розподіляємо значення на слова і робимо умову "АБО" для перевірки актуального результату
        const searchWords = search.split(" ");
        const expectedPredictive = new RegExp(searchWords.join("|"), "i");

        // перевіряємо що пропозиції містять слова з поля пошуку
        for (let i = 0; i < await this.searchPredictiveSuggestion.count(); i++){
        const actualSuggestion =  await this.searchPredictiveSuggestion.nth(i).innerText();
        expect(actualSuggestion).toMatch(expectedPredictive); 

        console.log(`Пропозиція ${actualSuggestion} містить слово з пошуку ${expectedPredictive}`);
        }
    }

    // перевіряємо наявність пропозицій + пропозиції мають містити текст з пошуку
    async verifyProductsIntoSearch(search: string){
        //розподіляємо значення на слова і робимо умову "АБО" для перевірки актуального результату
        const searchWords = search.split(" ");
        const expectedProducts = new RegExp(searchWords.join("|"), "i");

        // перевіряємо що пропозиції містять слова з поля пошуку
        for (let i = 0; i < await this.searchPredictiveProducts.count(); i++){
        const actualProducts =  await this.searchPredictiveProducts.nth(i).innerText();
        expect(actualProducts).toMatch(expectedProducts); 
        
        console.log(`Продукт ${actualProducts} містить слово з пошуку ${expectedProducts}`);
        }
    }
}