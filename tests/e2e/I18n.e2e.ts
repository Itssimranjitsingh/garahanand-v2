import { expect, test } from '@playwright/test';

test.describe('I18n', () => {
  test.describe('Language switching', () => {
    test('should switch from Punjabi to Hindi using the homepage language control', async ({
      page,
    }) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', {
          name: 'ਗੁਰਬਾਣੀ ਲਿਖਣ ਪਰੰਪਰਾ',
        })
      ).toBeVisible();

      await page.getByLabel('ਭਾਸ਼ਾ ਬਦਲੋ').selectOption('hi');

      await expect(
        page.getByRole('heading', {
          name: 'गुरबाणी लेखन परंपरा',
        })
      ).toBeVisible();
    });

    test('should switch from Punjabi to English and remember the choice using the homepage language control', async ({
      page,
    }) => {
      await page.goto('/');

      await page.getByLabel('ਭਾਸ਼ਾ ਬਦਲੋ').selectOption('en');

      const heading = page.getByRole('heading', {
        name: 'Gurbani writing tradition',
      });

      await expect(heading).toBeVisible();

      await page.goto('/');

      await expect(heading).toBeVisible();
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
