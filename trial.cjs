module.exports=async({page,click,shot,assert})=>{
 await click('start');await page.keyboard.down('Shift');await page.keyboard.down('j')
 await page.waitForFunction(()=>lab.state.phase==='clear',null,{timeout:12000})
 await page.keyboard.up('Shift');await page.keyboard.up('j');await shot('clear')
 await click('start');await page.keyboard.press('w')
 const r=await page.locator('#sea').boundingBox()
 await page.mouse.move(r.x+r.width*.65,r.y+r.height*390/470);await page.mouse.down();await page.keyboard.down('j')
 await page.waitForFunction(()=>lab.state.phase==='win',null,{timeout:13000})
 await page.mouse.up();await page.keyboard.up('j');await shot('win')
 await click('retry');await click('start');await page.evaluate(()=>{lab.manual(true);lab.step(1800,{})});await shot('loss')
 assert.equal(await page.evaluate(()=>lab.state.phase),'loss')
}
