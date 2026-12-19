import {test,expect} from '@playwright/test';
import {openGift,expectCleanDiagnostics} from './helpers/gift.mjs';

test('city, theme and wind are independent and survive the maker',async({page})=>{
  const {diag,origin}=await openGift(page);
  for(let i=1;i<=6;i++){
    await page.selectOption('#city',String(i));
    await page.locator('.worlds button').nth(i%4).click();
    await page.waitForTimeout(160);
    expect(await page.evaluate(()=>[__giftTest.scene.city,__giftTest.scene.theme])).toEqual([i,i%4]);
  }
  await page.click('#wind');
  await page.waitForFunction(()=>__giftTest.scene.wind<.01);
  await page.setViewportSize({width:390,height:844});
  await page.selectOption('#sky',{label:'焰火'});
  await page.selectOption('#city','4');
  expect(await page.locator('.verse').evaluate(e=>getComputedStyle(e).writingMode)).toBe('horizontal-tb');
  await page.click('.make-link');
  await page.fill('#to','小满');
  await page.click('#generate');
  const query=new URL(await page.inputValue('#gift-url')).searchParams;
  expect([query.get('city'),query.get('sky'),query.get('wind')]).toEqual(['杭州','2','0']);
  expectCleanDiagnostics(diag,origin);
});

test('six postcards decode in order and each gesture releases a wish',async({page})=>{
  const {diag,origin}=await openGift(page);
  await page.setViewportSize({width:390,height:844});
  const names=['银川','上海','南京','杭州','郑州','广州'];
  for(const [i,name] of names.entries()){
    await page.selectOption('#city',String(i+1));
    await page.click('#postcards');
    const photo=page.locator('#city-album img');
    for(let n=1;n<=3;n++){
      await page.locator('#city-album section button').nth(n-1).click();
      await photo.evaluate(e=>e.decode());
      expect(await photo.getAttribute('src')).toContain(name+'-'+n+'.jpg');
    }
    const box=await photo.boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    const [dx,dy]=[[0,-60],[0,0],[0,0],[0,0],[60,0],[50,-50]][i];
    await page.mouse.move(x,y);
    if(i===1)await page.mouse.click(x,y);
    await page.mouse.down();
    if(i===2)await page.waitForTimeout(570);
    await page.mouse.move(x+dx,y+dy);
    await page.mouse.up();
    await expect(page.locator('#city-album')).not.toBeVisible();
    await expect(page.locator('#city-note')).toBeVisible();
    expect(await page.evaluate(()=>__giftTest.scene.frame)).toBe(3);
  }
  expectCleanDiagnostics(diag,origin);
});

test('landmark orbit accepts drag, switches subjects and returns to the tree',async({page})=>{
  const {diag,origin}=await openGift(page);
  await page.selectOption('#city','1');
  await page.click('#tour');
  const focus=()=>page.evaluate(()=>[__giftTest.scene.world.visible,__giftTest.scene.cityFocus]);
  expect(await focus()).toEqual([false,1]);
  const before=await page.evaluate(()=>__giftTest.view.theta);
  const {width,height}=page.viewportSize();
  await page.mouse.move(width*.75,height*.52);
  await page.mouse.down();
  await page.mouse.move(width*.25,height*.52,{steps:14});
  await page.mouse.up();
  expect(await page.evaluate(()=>__giftTest.view.theta)-before).toBeGreaterThan(2);
  await page.locator('#sights button').nth(1).click();
  expect(await focus()).toEqual([false,2]);
  await page.keyboard.press('Escape');
  expect(await focus()).toEqual([true,0]);
  await page.selectOption('#city','3');
  await expect(page.locator('.verse p')).toContainText('南京');
  expectCleanDiagnostics(diag,origin);
});

test('city particles disappear and return with the tree',async({page})=>{
  const {diag,origin}=await openGift(page);
  await page.selectOption('#city','3');
  const visible=() => page.evaluate(()=>__giftTest.scene.scene.getObjectByName('City lights').parent.visible);
  await page.waitForTimeout(1800);
  expect(await visible()).toBe(true);
  await page.click('#scatter');
  await expect.poll(visible,{timeout:9000}).toBe(false);
  await page.click('#scatter');
  await expect.poll(visible).toBe(true);
  await page.waitForFunction(()=>__giftTest.scene.scatter===0);
  expectCleanDiagnostics(diag,origin);
});
