import {test,expect} from '@playwright/test';
import {openGift,expectCleanDiagnostics} from './helpers/gift.mjs';

test('city, theme and wind are independent and survive the maker',async({page})=>{
  const {diag,origin}=await openGift(page);
  for(let i=1;i<=6;i++){
    await page.selectOption('#city',String(i));
    await page.locator('.worlds button').nth(i%3).click();
    await page.waitForTimeout(160);
    expect(await page.evaluate(()=>[__giftTest.scene.city,__giftTest.scene.theme])).toEqual([i,i%3]);
  }
  await page.click('#wind');
  await page.waitForFunction(()=>__giftTest.scene.wind<.01);
  await page.setViewportSize({width:390,height:844});
  await page.selectOption('#sky',{label:'焰火'});
  await page.selectOption('#city',{label:'杭州'});
  expect(await page.locator('.verse').evaluate(e=>getComputedStyle(e).writingMode)).toBe('horizontal-tb');
  await page.click('.make-link');
  await page.fill('#to','小满');
  await page.click('#generate');
  const query=new URL(await page.inputValue('#gift-url')).searchParams;
  expect([query.get('city'),query.get('sky'),query.get('wind')]).toEqual(['杭州','2','0']);
  expectCleanDiagnostics(diag,origin);
});
