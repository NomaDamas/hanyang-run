import { test, expect } from '@playwright/test';

test.describe('한양런 라이브 QA', () => {
  test('페이지 로드 + 타이틀', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/한양런/);
    const h1 = page.locator('h1');
    await expect(h1).toContainText('한양런');
    await page.screenshot({ path: '.sisyphus/evidence/qa-home.png' });
  });

  test('status card 존재', async ({ page }) => {
    await page.goto('/');
    const statusCard = page.locator('[data-testid="status-card"]');
    await expect(statusCard).toBeVisible();
    const result = await statusCard.getAttribute('data-result');
    expect(['pre_event', 'in_progress', 'passed', 'failed', 'kyro_unavailable']).toContain(result);
    await page.screenshot({ path: '.sisyphus/evidence/qa-status.png' });
  });

  test('체크포인트 카드 17개', async ({ page }) => {
    await page.goto('/');
    const statusCard = page.locator('[data-testid="status-card"]');
    const result = await statusCard.getAttribute('data-result');
    if (result !== 'kyro_unavailable') {
      const cards = page.locator('[data-testid="checkpoint-card"]');
      await expect(cards).toHaveCount(17);
    }
    await page.screenshot({ path: '.sisyphus/evidence/qa-checkpoints.png' });
  });

  test('progress map 존재', async ({ page }) => {
    await page.goto('/');
    const statusCard = page.locator('[data-testid="status-card"]');
    const result = await statusCard.getAttribute('data-result');
    if (result !== 'kyro_unavailable') {
      const map = page.locator('[data-testid="progress-map"]');
      await expect(map).toBeVisible();
      const marker = page.locator('[data-testid="character-marker"]');
      await expect(marker).toBeVisible();
    }
    await page.screenshot({ path: '.sisyphus/evidence/qa-map.png' });
  });

  test('토큰 미노출', async ({ page }) => {
    await page.goto('/');
    const html = await page.content();
    expect(html).not.toContain('kyro_pat_');
    await page.screenshot({ path: '.sisyphus/evidence/qa-token-check.png' });
  });

  test('한국어 lang 속성', async ({ page }) => {
    await page.goto('/');
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBe('ko');
  });
});
