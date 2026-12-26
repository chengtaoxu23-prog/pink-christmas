import {chromium} from 'playwright';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict';
const url=process.argv[2]||pathToFileURL('docs/star.html').href;
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--ignore-gpu-blocklist','--mute-audio']});
try{
const p=await b.newPage({viewport:{width:1280,height:800}});
p.setDefaultTimeout(7500);
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))});
await p.goto(url+'?test=1');await p.click('#enter-btn');await p.waitForTimeout(1800);await p.click('#skip');await p.waitForSelector('#night-tools');
await p.evaluate(()=>{const a=__giftTest.audio;const meter=a._ctx.createAnalyser();a._musicBus.connect(meter);window.meter=meter});
await p.waitForTimeout(1150);
const peak=await p.evaluate(()=>{const x=new Float32Array(2048);meter.getFloatTimeDomainData(x);return Math.max(...x.map(Math.abs))});console.log('music level',peak);assert(peak>0);
await p.mouse.move(642,394);await p.mouse.down();await p.mouse.move(738,438,{steps:7});await p.mouse.up();
await p.click('#night-tools');await p.click('#carol');await p.click('#palette button:nth-child(4)');await p.click('#flakes button:first-child');await p.click('#places button:nth-child(3)');await p.click('#fly');
await p.waitForSelector('#homeward');await p.waitForTimeout(1600);await p.click('#homeward');await p.waitForTimeout(3150);
await p.click('#night-tools');await p.click('#wish-night');await p.waitForSelector('#wish-dialog[open]');await p.keyboard.press('Escape');await p.waitForTimeout(450);await p.click('#last-parcel');await p.waitForSelector('#night-letter[open]');await p.click('#night-letter button');
await p.click('#night-tools');await p.click('#again');await p.waitForSelector('#skip');await p.click('#skip');await p.waitForSelector('#night-read');
assert.equal(await p.evaluate(()=>__giftTest.scene.theme),3);console.log('tour, wish, gift and replay',errors);assert.equal(errors.length,0)
}finally{await b.close()}
