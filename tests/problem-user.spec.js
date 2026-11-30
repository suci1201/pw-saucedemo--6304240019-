import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

for (const user of users) {
  test.describe(`Skenario belanja sebagai ${user}`, () => {
    test.beforeEach(async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
    });

    test('urutkan harga dari termurah', async ({ inventoryPage }) => {
      test.fail(
        user === 'problem_user',
        'Bug: pengurutan harga tidak berfungsi pada problem_user'
      );

      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test('checkout sampai halaman Overview', async ({
      page, inventoryPage, cartPage, checkoutPage,
    }) => {
      test.fail(
        user === 'problem_user',
        'Bug: alur checkout bermasalah pada problem_user'
      );

      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({
        firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
      });
      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  });
}