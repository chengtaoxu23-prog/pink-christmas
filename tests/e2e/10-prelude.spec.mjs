import { test, expect } from '@playwright/test';

test('cover advances automatically and the maker opens from the finished tree', async ({page})=>{
  await page.goto('/?test=1');
  await page.waitForFunction(()=>window.__giftTest?.scene.progress > 0);
  expect(await page.evaluate(()=>window.__giftTest.scene.progress)).toBeLessThan(1);
  await page.waitForFunction(()=>window.__giftTest.scene.progress === 1);
  await page.locator('.make-link').click();
  await expect(page.locator('#gift-form')).toBeVisible();
});

test('note and name precede the flight at narrow phone width', async ({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.goto('/?test=1&to=小满&msg=今晚的星星都送给你');
  await page.locator('#enter-btn').click();
  await expect(page.locator('.first-note p')).toHaveText('今晚的星星都送给你');
  await expect(page.locator('.first-note canvas')).toHaveAttribute('aria-label','小满');
  expect(await page.evaluate(()=>window.__giftTest.scene.progress)).toBe(0);
  await page.locator('.first-note button').click();
  await page.waitForFunction(()=>window.__giftTest.scene.progress === 1);
  for(const id of ['star','gift-0','gift-1']){
    const point=await page.evaluate(key=>window.__giftTest.scene.getScreenPoint(key),id);
    expect(point.x).toBeGreaterThan(10);
    expect(point.x).toBeLessThan(310);
    expect(point.y).toBeGreaterThan(44);
    expect(point.y).toBeLessThan(590);
  }
});
