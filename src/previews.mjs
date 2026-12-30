// Optional screenshot and interaction checks against an isolated, offline copy.
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
  const page=await browser.newPage({viewport:{width:1440,height:1340},locale:'en',reducedMotion:'reduce'})
  page.setDefaultTimeout(6000)
  const fixture=readFileSync('index.html','utf8')
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fixture}))
  const loc=selector=>page.locator(selector)
  const tick=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  async function click(selector){await loc(selector).first().click();await page.mouse.move(0,0);await tick()}
  async function change(value){
    await Promise.all([page.waitForEvent('load'),loc('#language').selectOption(value)])
    await tick()
    assert.equal(await loc('html').getAttribute('lang'),value)
  }
  async function capture(dialog,name){
    await loc(dialog).screenshot({path:'docs/'+name+'.png',animations:'disabled'})
    await page.keyboard.press('Escape')
  }
  const base='http://localhost/ai-compass/'
  await page.goto(base)
  assert.equal(await loc('#language').inputValue(),'en')
  await click('[data-mode=route]')
  await page.evaluate(()=>scrollTo(0,0))
  await tick()
  const bounds=await loc('#journeyResult').boundingBox()
  await page.screenshot({path:'docs/preview.png',clip:{x:0,y:0,width:1440,height:Math.ceil(bounds.y+bounds.height)+14}})
  await click('[data-cnode=tr]')
  await capture('#jointDialog','branches')
  await click('#benchOpen')
  assert.equal(await loc('#benchDialog tbody tr').count()>=7,true)
  await capture('#benchDialog','node-comparison')
  const hash=new URL(page.url()).hash
  assert(hash.includes('route=tr&to=sweagent'))
  await change('zh-CN')
  assert.equal(new URL(page.url()).hash,hash)
  assert.equal(await loc('h1').textContent(),'人工智能发展史')
  await page.goto(base+'#multi=react&pre=5&post=1&direct=1')
  assert.equal(await loc('#language').inputValue(),'zh-CN')
  await change('en')
  assert.equal(new URL(page.url()).hash,'#multi=react&pre=5&post=1&direct=1')
  assert((await loc('#multiView').innerText()).includes('Transformer'))
  await page.goto(base+'?lang=en')
  await click('[data-page=learn]')
  await click('[data-save=react]')
  await click('[data-done=react]')
  await click('[data-page=map]')
  await loc('#search').fill('思维链')
  await tick()
  assert((await loc('#bodyView').innerText()).includes('CoT'))
  await change('zh-CN')
  assert.equal(await loc('#search').inputValue(),'思维链')
  await change('en')
  await loc('#search').fill('')
  await tick()
  await click('[data-page=learn]')
  for(const key of ['save','done'])assert.equal(await loc('[data-'+key+'=react]').first().getAttribute('aria-pressed'),'true')
  await page.setViewportSize({width:375,height:844})
  await click('#benchOpen')
  await tick()
  assert(await loc('#benchDialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  assert.deepEqual(errors,[])
  console.log('English previews saved. Language, progress, search and graph checks passed.')
}finally{await browser.close()}
