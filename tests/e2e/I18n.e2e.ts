import { expect, test } from '@playwright/test';

test.describe('I18n', () => {
  test.describe('Language switching', () => {
    test('should switch from English to Hindi using the homepage language control', async ({
      page,
    }) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', {
          name: 'Gurbani writing tradition',
        })
      ).toBeVisible();

      await page.getByLabel('Change language').selectOption('hi');

      await expect(
        page.getByRole('heading', {
          name: 'गुरबाणी लेखन परंपरा',
        })
      ).toBeVisible();
    });

    test('should switch from English to Punjabi using the homepage language control', async ({
      page,
    }) => {
      await page.goto('/');

      await page.getByLabel('Change language').selectOption('pa');

      await expect(
        page.getByRole('heading', {
          name: 'ਗੁਰਬਾਣੀ ਲਿਖਣ ਪਰੰਪਰਾ',
        })
      ).toBeVisible();
    });

    test('should load Hindi Clerk strings on the sign-in page when the path uses the hi locale', async ({
      page,
    }) => {
      await page.goto('/sign-in');

      await expect(page.getByText('Email address')).toBeVisible();

      await page.goto('/hi/sign-in');

      await expect(page.getByText(/ईमेल/u)).toBeVisible();
    });
  });
});
