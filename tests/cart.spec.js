// tests/cart.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test.describe('Cart Module', () => {

  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.isOnProductsPage();
  });

  test('TC008 - Add one product updates cart badge to 1', async () => {
    await inventoryPage.addProductToCart(0);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);
  });

  test('TC009 - Add three products shows badge count 3', async () => {
    await inventoryPage.addMultipleToCart(3);
    expect(await inventoryPage.getCartBadgeCount()).toBe(3);
  });

  test('TC010 - Cart page shows correct number of items', async () => {
    await inventoryPage.addMultipleToCart(2);
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(2);
  });

  test('TC011 - Product name in cart matches inventory', async () => {
    const productName = await inventoryPage.getFirstProductName();
    await inventoryPage.addProductToCart(0);
    await inventoryPage.goToCart();
    expect(await cartPage.getFirstItemName()).toBe(productName);
  });

  test('TC012 - Remove item from cart empties the cart', async () => {
    await inventoryPage.addProductToCart(0);
    await inventoryPage.goToCart();
    await cartPage.removeItem(0);
    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });

  test('TC013 - Continue Shopping returns to inventory', async ({ page }) => {
    await inventoryPage.addProductToCart(0);
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC014 - Checkout button navigates to checkout page', async ({ page }) => {
    await inventoryPage.addProductToCart(0);
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

});
