import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const browser = await chromium.launch({channel: process.env.QA_BROWSER || 'chrome', headless:true})
const server = await preview({preview:{host:'127.0.0.1',port:4173,open:false}})
const url = server.resolvedUrls.local[0]
const errors = []
const sizes = [[360,800],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]]
async function test([width,height]) {
  const mobile = width < 960
  const page = await browser.newPage({viewport:{width,height},hasTouch:width<=768,
    deviceScaleFactor:process.env.QA_SHOTS ? Math.min(.8,800/width) : 1})
  page.setDefaultTimeout(4500)
  page.on('pageerror',e=>errors.push([width,e.message]))
  page.on('console',msg=>{if(msg.type()==='error') errors.push([width,msg.text()])})
  page.on('response',r=>{if(r.status()>=400) errors.push([width,r.url()])})
  await page.addInitScript(()=>{
    window.shift=0
    new PerformanceObserver(list=>{
      for(const entry of list.getEntries()) if(!entry.hadRecentInput) window.shift+=entry.value
    }).observe({type:'layout-shift',buffered:true})
  })
  const loc = s=>page.locator(s)
  await page.goto(url)
  await loc('h1').waitFor()
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(850)
  const shot = async name=>{
    if(process.env.QA_SHOTS) await page.screenshot({path:'dist/'+width+name+'.png'})
  }
  await shot('home')
  async function dimensions() {
    const issues=await page.evaluate(()=>{
      const bad=[]
      if(document.documentElement.scrollWidth>innerWidth) bad.push('horizontal overflow')
      for(const el of document.querySelectorAll('h1,h2,h3,p,article,button,a,summary,.case-media,.knot,li')){
        const r=el.getBoundingClientRect()
        if(!r.width) continue
        if(r.left < -1 || r.right>innerWidth+1 || el.scrollWidth>el.clientWidth+2 && el.clientWidth)
          bad.push(el.className || el.textContent.slice(0,24))
        if(el.matches('.case-media,.knot') && Math.abs(r.width/r.height-(el.matches('.knot')?1:1.42))>.02) bad.push('aspect ratio')
      }
      return bad
    })
    if(issues.length) errors.push([width,issues])
  }
  await dimensions()
  assert.deepEqual(await loc('.case h3').allTextContents(),[
    'Andy — AI-Powered Property Tax Assistant', 'Sanctum — Private AI Platform',
    'AI Voice Agent Platform', 'RecruitAI — Recruitment Automation',
    'DocShield — Document Intelligence', 'AI Itinerary Generator'
  ])
  assert.equal(await loc('.case[data-featured] details[open]').count(),2)
  assert.equal(await loc('.case-copy dl ul:visible').count(),6)
  assert.equal(await loc('.case-meta [data-status="Live application"]').count(),1)
  const links=await loc('a').evaluateAll(links=>links.map(a=>a.getAttribute('href')))
  for(const href of links){
    if(href.startsWith('#')) assert.equal(await loc(href).count(),1,href)
    else if(href.startsWith('mailto:')) assert.equal(new URL(href).pathname,'ssram6966@gmail.com')
    else if(href.startsWith('tel:')) assert.equal(href,'tel:+919629685244')
    else assert.equal(href,'https://www.linkedin.com/in/hemanth-sai-sri-ram-devarapu-a38439255')
  }
  assert.equal(await loc('a[href^="tel:"]').count(),2)
  assert.equal(await loc('.contact-links a[target="_blank"][rel~="noopener"][rel~="noreferrer"]').count(),3)
  assert.equal(await loc('a[href=""],a[href*="github.com"]').count(),0)
  assert.equal(await loc('.portrait-placeholder,.portrait img[alt]').count(),1)
  assert.equal(await loc('.brand').innerText(),'HEMANTH SAI')
  assert(await loc('.brand').evaluate(el=>el.getBoundingClientRect().right <=
    document.querySelector(innerWidth < 960 ? '.talk' : '#links').getBoundingClientRect().left))
  assert.equal(await loc('img:not([alt]),img[alt=""]:not(.knot img)').count(),0)
  assert(await loc('.knot img').evaluate(img => img.naturalWidth > 0 && img.alt === ''))
  assert.equal(await loc('.knot[aria-hidden=true]').count(),1)
  await page.keyboard.press('Tab')
  assert.equal(await loc('.brand:focus-visible').count(),1)
  assert.notEqual(await loc('.brand').evaluate(e=>getComputedStyle(e).outlineStyle),'none')
  if(mobile){
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    assert.equal(await loc('#links a:focus-visible').count(),1)
    await page.keyboard.press('Escape')
    assert.equal(await loc('.toggle:focus').count(),1)
  }
  for(const id of ['about','expertise','projects','skills','experience','contact','home']){
    if(mobile) await loc('.toggle').click()
    await loc('#links [href="#'+id+'"]').click()
    await page.waitForFunction(id=>document.querySelector('#links [aria-current]')?.hash==='#'+id,id)
    await page.waitForFunction(id=>{
      const top=document.getElementById(id).getBoundingClientRect().top
      return Math.abs(top-document.querySelector('header').offsetHeight)<3 ||
        (id==='contact' && scrollY+innerHeight>=document.documentElement.scrollHeight-2)
    },id)
    if(id==='projects' || id==='about') {await page.waitForTimeout(550);await shot(id)}
  }
  const cls=await page.evaluate(()=>window.shift)
  if(cls>.1)errors.push([width,'CLS',cls])
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.reload()
  await loc('h1').waitFor()
  await page.evaluate(()=>document.fonts.ready)
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto')
  assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0)
  for(const anchor of await loc('footer a[href^="#"],.actions a[href^="#"],.scroll,.brand').all()){
    const expected=await anchor.getAttribute('href')
    await anchor.click()
    assert.equal(new URL(page.url()).hash,expected)
  }
  for(const media of await loc('.case-media').all()){
    await media.scrollIntoViewIfNeeded()
    await media.locator('svg[aria-hidden=true],img[alt]:not([alt=""])').waitFor()
  }
  await loc('.brand').click()
  await page.keyboard.press('Tab')
  const stops = await loc('a,button,summary,input,textarea,select').count()
  for(let i=0;i<stops;i++){
    const focus=await page.evaluate(()=>{
      const el=document.activeElement
      if(el===document.body) return 'end'
      const r=el.getBoundingClientRect()
      if(!el.matches(':focus-visible') || getComputedStyle(el).outlineStyle==='none' ||
        (!el.closest('header') && r.bottom<=document.querySelector('header').offsetHeight))
        return el.outerHTML.slice(0,100)
    })
    if(focus==='end') break
    if(focus) errors.push([width,'focus',focus])
    await page.keyboard.press('Tab')
  }
  await page.addScriptTag({path:axe})
  const violations=await page.evaluate(async()=> (await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary]))
  if(violations.length) errors.push([width,violations])
  for(const button of await loc('.case-filters button').all()){
    await button.click()
    assert.equal(await loc('.case').count(),(await button.textContent())==='All projects'?6:2)
  }
  await loc('.case-filters button').first().click()
  for(const summary of await loc('summary').all()){
    const original=await summary.evaluate(s=>s.parentNode.open)
    await summary.focus()
    await page.keyboard.press('Enter')
    assert.equal(await summary.evaluate(s=>s.parentNode.open),!original)
  }
  for(const button of await loc('.skill-options button').all()){
    await button.click()
    assert.equal(await button.getAttribute('aria-pressed'),'true')
  }
  await loc('.talk').click()
  await shot('contact')
  await loc('form button').click()
  assert.equal(await loc('[role=alert]').count(),2)
  assert.equal(await loc('#project-type:focus').count(),1)
  await loc('select').selectOption('AI Chatbot / RAG')
  await loc('#description').fill('   ')
  await loc('form button').click()
  assert.equal(await loc('[role=alert]').count(),1)
  assert.equal(await loc('#description:focus').count(),1)
  await loc('[name=budget]').fill('EUR 2,500')
  await loc('[name=timeline]').fill('6 weeks')
  await loc('#description').fill('Test + 10% & OCR')
  await loc('form button').click()
  const draft = new URL(await loc('.draft a').getAttribute('href'))
  assert.equal(await loc('.draft:focus').count(),1)
  assert.equal(draft.protocol,'mailto:')
  assert.equal(draft.pathname,'ssram6966@gmail.com')
  assert.equal(draft.searchParams.get('subject'),'Project enquiry — AI Chatbot / RAG')
  assert.match(draft.searchParams.get('body'),/EUR 2,500.*6 weeks.*Test \+ 10% & OCR/s)
  assert.match(await loc('.draft').innerText(),/Nothing has been sent/)
  await loc('#description').fill('€'.repeat(1100))
  await loc('form button').click()
  assert.equal(await loc('.draft a').count(),0)
  await dimensions()
  console.log(width,'CLS',cls,'links',links.length,'axe',violations.length)
  await page.close()
}
try {
  for(let i=0;i<sizes.length;i+=2) await Promise.all(sizes.slice(i,i+2).map(size=>test(size).catch(e=>errors.push([size[0],e.stack.slice(0,420)]))))
  if(errors.length){ console.log(JSON.stringify(errors));process.exitCode=1 }
} finally {
  await browser.close()
  server.httpServer.close()
}
