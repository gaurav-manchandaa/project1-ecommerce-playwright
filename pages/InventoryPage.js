// pages/InventoryPage.js

class InventoryPage {
  constructor(page) {
    this.page            = page;
    this.inventoryItems  = page.locator('.inventory_item');
    this.cartBadge       = page.locator('.shopping_cart_badge');
    this.cartLink        = page.locator('.shopping_cart_link');
    this.sortDropdown    = page.locator('[data-test="product-sort-container"]');
    this.productNames    = page.locator('.inventory_item_name');
    this.productPrices   = page.locator('.inventory_item_price');
    this.addToCartBtns   = page.locator('[data-test^="add-to-cart"]');
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  async addProductToCart(index = 0) {
    await this.addToCartBtns.nth(index).click();
  }

  async addMultipleToCart(count) {
    for (let i = 0; i < count; i++) {
      await this.addToCartBtns.nth(i).click();
    }
  }

  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      return parseInt(await this.cartBadge.textContent());
    }
    return 0;
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortBy(option) {
    // 'az' | 'za' | 'lohi' | 'hilo'
    await this.sortDropdown.selectOption(option);
  }

  async getAllProductNames() {
    return await this.productNames.allTextContents();
  }

  async getAllProductPrices() {
    const texts = await this.productPrices.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }

  async getFirstProductName() {
    return await this.productNames.first().textContent();
  }
}

module.exports = { InventoryPage };
