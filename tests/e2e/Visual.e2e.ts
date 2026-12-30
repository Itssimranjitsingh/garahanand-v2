import { expect, takeSnapshot, test } from '@chromatic-com/playwright';

test.describe('Visual testing', () => {
  test.describe('Static pages', () => {
    test('should take screenshot of the homepage', async ({
      page,
    }, testInfo) => {
      await page.goto('/en');

      await expect(
        page.getByRole('heading', {
          name: 'Gurbani writing tradition',
        })
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the portfolio page', async ({
      page,
    }, testInfo) => {
      await page.goto('/en/portfolio');

      await expect(
        page.getByText('Here you can explore a growing collection', {
          exact: false,
        })
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the about page', async ({
      page,
    }, testInfo) => {
      await page.goto('/en/about');

      await expect(
        page.getByText('Garah Anand is a space dedicated', { exact: false })
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the portfolio details page', async ({
      page,
    }, testInfo) => {
      await page.goto('/en/portfolio/2');

      await expect(
        page.getByText('This article is part of Garah Anand', { exact: false })
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the Punjabi homepage', async ({
      page,
    }, testInfo) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', {
          name: 'ਗੁਰਬਾਣੀ ਲਿਖਣ ਪਰੰਪਰਾ',
        })
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });
  });
});
