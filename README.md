# Otomasi Pengujian Swag Labs dengan Playwright

![Playwright Tests](https://github.com/suci1201/pw-saucedemo--6304240019-/actions/workflows/playwright.yml/badge.svg)

Proyek praktikum Pengujian & Pemeliharaan Perangkat Lunak (D4 RPL, Polbeng).

## Cara menjalankan di lokal

1. Install Node.js LTS
2. `npm ci`
3. `npx playwright install`
4. `npx playwright test`
5. Lihat report: `npx playwright show-report`

## Struktur folder

- `pages/`: Page Object (LoginPage, InventoryPage, CartPage, CheckoutPage)
- `tests/`: file test (.spec.js) dan fixtures.js
- `.github/workflows/playwright.yml`: pipeline CI
- `playwright.config.js`: konfigurasi Playwright