// pages/CartPage.js

class CartPage {
  constructor(page) {
    this.page             = page;
    this.cartItems        = page.locator('.cart_item');
    this.removeButtons    = page.locator('[data-test^="remove"]');
    this.checkoutButton   = page.locator('[data-test="checkout"]');
    this.continueShopBtn  = page.locator('[data-test="continue-shopping"]');
    this.itemNames        = page.locator('.inventory_item_name');
    this.itemPrices       = page.locator('.inventory_item_price');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getFirstItemName() {
    return await this.itemNames.first().textContent();
  }

  async removeItem(index = 0) {
    await this.removeButtons.nth(index).click();
  }

  async isCartEmpty() {
    return (await this.cartItems.count()) === 0;
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShopBtn.click();
  }

  async getAllItemNames() {
    return await this.itemNames.allTextContents();
  }
}

module.exports = { CartPage };
