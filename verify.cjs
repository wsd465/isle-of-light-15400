const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),cp=require('child_process')
const id=15400,port=8080,base='http://127.0.0.1:'+port+'/',game=true
const py=process.env.PYTHON||'python',server=cp.spawn(py,['-m','http.server',String(port),'--bind','127.0.0.1'],{stdio:'ignore',windowsHide:true})
let failed=false;server.on('exit',()=>failed=true)
const wait=n=>new Promise(r=>setTimeout(r,n))
;(async()=>{
 let b
 try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break}catch{}await wait(100)}
 assert(!failed,'port busy')
 b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
 console.log(process.platform,require('os').release(),process.arch,cp.execFileSync(py,['-V']).toString().trim(),'Chrome',b.version(),'Node',process.version,'Playwright',require('playwright/package.json').version)
 const errors=[],ctx=await b.newContext({deviceScaleFactor:1})
 await ctx.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort())
 const page=await ctx.newPage()
 page.on('pageerror',e=>{console.warn(e.message);errors.push(e.message)});page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
 const shot=async name=>{await wait(140);await page.screenshot({path:'evidence/'+name+'.png',fullPage:true})}
 const click=id=>page.locator('#'+id).click()
 const open=async path=>{await page.goto(base+path);await page.waitForFunction(()=>!!window.lab,null,{timeout:8000})}
 for(let [width,height] of game?[[1366,820]]:[[1440,900],[390,844]]){
 await page.setViewportSize({width,height});await open('reference/')
 await shot('start-'+width)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow')
 console.log('viewport',width,height,'overflow=0')
 }
 if(game){await require('./trial.cjs')({page,click,shot,wait,assert});await open('starter/');await shot('starter')}
 await page.goto(base+'tests/'+(''))
 for(const mode of game?['reference','negative','starter']:['reference','negative']){
 if(game)await page.selectOption('#build',mode==='starter'?'starter':'reference')
 await page.locator('#bad').setChecked(mode==='negative')
 const r=await page.evaluate(()=>suite())
 fs.writeFileSync('evidence/'+mode+'.json',JSON.stringify(r,null,2))
 console.log(mode,r.passed+'/'+r.total,r.first?'first mismatch '+r.first.step+' '+r.first.id+' '+r.first.field:'PASS')
 if(r.first&&mode==='reference')console.log(JSON.stringify(r.rows.filter(x=>!x.ok)).slice(0,900))
 assert.equal(!!r.first,mode!=='reference');assert(r.first?.id!=='ERR')
 }
 if(errors.length)console.log(errors.slice(0,5))
 assert.equal(errors.length,0);console.log('PASS consoleErrors=0 httpErrors=0 externalNetwork=blocked')
 }finally{if(b)await b.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1})
