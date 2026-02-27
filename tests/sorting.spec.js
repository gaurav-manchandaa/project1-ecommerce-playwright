// tests/sorting.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test.describe('Product Sorting & Inventory', () => {

  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.isOnProductsPage();
  });

  test('TC015 - Inventory displays exactly 6 products', async () => {
    expect(await inventoryPage.getProductCount()).toBe(6);
  });

  test('TC016 - Sort A-Z produces alphabetical order', async () => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getAllProductNames();
    expect(names).toEqual([...names].sort());
  });

  test('TC017 - Sort Z-A produces reverse alphabetical order', async () => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getAllProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('TC018 - Sort price low to high is ascending', async () => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getAllProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('TC019 - Sort price high to low is descending', async () => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getAllProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('TC020 - All product prices are positive numbers', async () => {
    const prices = await inventoryPage.getAllProductPrices();
    prices.forEach(price => {
      expect(price).toBeGreaterThan(0);
    });
  });

});
