// Optional preview/export helper. Run from the project directory with Node, Playwright and Chrome.
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
const {chromium}=require('playwright')
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await browser.newPage({locale:'en',reducedMotion:'reduce'})
const L=s=>p.locator(s), size=(width,height)=>p.setViewportSize({width,height}),num=s=>L(s).count()
await p.setContent(readFileSync('index.html','utf8'))
const data=await p.evaluate(()=>JSON.parse(document.querySelector('#content').textContent))
await size(3760,1640)
await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
const html=await p.evaluate(()=>{ const doc=document.documentElement.cloneNode(true); doc.querySelectorAll('script:not(#content)').forEach(s=>s.remove());return '<!doctype html>'+doc.outerHTML })
await p.goto('about:blank');await p.setContent(html);await p.evaluate(()=>document.fonts.ready)
await p.addStyleTag({content:`
:root:lang(en){--rh:160px;--ah:62px;--label:326px;--space:27px;scrollbar-gutter:auto}
body{overflow:hidden}
main.wrap{width:100%;padding:0 54px 44px}
#top,footer,#bodyView,.map-top,.map-foot span:not(.scale-note){display:none}
#hero{height:251px;padding-left:23px}#art{right:28px;width:46%;height:100%;opacity:.92}
.eyebrow{font-size:21px;letter-spacing:3px}.eyebrow:before{width:42px;height:3px}
h1{font-size:68px;letter-spacing:-1.5px;margin:9px 0 13px}
.meta,.meta b{font-size:21px}.meta{gap:20px}
.map-panel{border-radius:25px;padding-top:26px}
:lang(en) .lane{font-size:21px;gap:15px}.sym{width:41px;height:41px;border-radius:12px}.sym .ic{width:25px;height:25px}
.axis,.periods button{font-size:21px}.axis{font-weight:600}.track{--pointY:50%}
.track:after{height:3px}.guides i{border-left:2px dashed var(--edge)}
.dot:before{width:11px;height:11px}
.dot.key:before{width:11px;height:11px;border-width:4px}
.dot span{display:flex;flex-direction:column;align-items:center;font-size:18px;letter-spacing:0;font-weight:620;top:calc(50% - 20px);transform:translate(-50%,-100%);padding-bottom:0;gap:4px}
.dot span:after{content:attr(data-date);color:var(--ink);font:16px var(--mono);font-weight:600}
.dot.low span{top:calc(50% + 20px);transform:translate(-50%,0);flex-direction:column-reverse}
.dot:after{content:'';display:block;position:absolute;top:calc(50% - 16px);width:1.5px;background:var(--c);opacity:.6;height:7px}
.dot.low:after{top:calc(50% + 9px)}
.map-foot{padding:21px 13px 21px;font-size:18px;justify-content:space-between}.map-foot .scale-note{margin-left:0}
`})
let result=await p.evaluate(()=>{
  const one=s=>document.querySelector(s), a=s=>[...document.querySelectorAll(s)]
  const data=JSON.parse(one('#content').textContent)
  document.querySelector('.meta').innerHTML+='<i></i><span>Sources checked '+data.asOf.replaceAll('-','.')+'</span>'
  const labels={q35:'Qwen3.5',roles:'Agent teams',bengio:'Neural LM',codex:'Codex',ds41:'Parallel calls',agent:'Workflows',sweagent:'SWE-agent',ctx:'Context design',long:'Handoffs',swe:'SWE-bench',ver:'Verified',pro:'SWE-Bench Pro',v2:'Pro V2',astra:'GPT-6.3',six:'GPT-6',helium:'Gemini Helium',senior:'Senior SWE',terminal:'Terminal-Bench',audit:'Test audit',af:'AlphaFold2',paged:'PagedAttention',moe:'MoE',tiny:'Neutrino-2',live:'Live video',mp:'Artificial neuron',llama:'LLaMA',dart:'Dartmouth',human:'HumanEval',pref:'Preferences',rein:'REINFORCE',harness:'Harnesses',metr:'METR horizon',r1:'DeepSeek-R1',chin:'Chinchilla',five:'GPT-5',tab:'TabPFN',ttc:'Inference scaling',epoch:'Edge AI',tool:'Toolformer',evals:'Agent evals',gpt3:'GPT-3',curriculum:'Curriculum RL',cot:'CoT',dbn:'DBN'}
  const box=one('.track').getBoundingClientRect()
  for(let tr of a('.track')){
    let i=0
    for(const el of tr.querySelectorAll('.dot')){
      const e=data.events.find(e=>e.id===el.dataset.id),s=el.querySelector('span')
      el.classList.add('key');el.classList.toggle('low',i++%2===1);el.style.setProperty('--shift','0px')
      s.hidden=false;s.innerText=labels[e.id]||e.short;s.dataset.date=e.date.slice(0,e.year>=2021?7:4).replace('-','.')
      const rect=s.getBoundingClientRect()
      el.style.setProperty('--shift',Math.min(0,box.right-5-rect.right)+Math.max(0,box.left+5-rect.left)+'px')
    }
  }
  const badge=one('.map-foot');badge.innerHTML='<div class="scale-note">Read left to right within each field. Eras have equal width. Spacing shows order, not elapsed time.</div><div class="mono">'+data.projectName+'　/　1943 — 2026</div>'
  const labelsVis=a('.dot span'), problems=[]
  for(let [i,x] of labelsVis.entries()){
    let r=x.getBoundingClientRect()
    for(let y of labelsVis.slice(0,i)){
      let u=y.getBoundingClientRect()
      if(r.top<u.bottom && r.bottom>u.top && r.left<u.right+9 && r.right+9>u.left) problems.push([x.textContent,y.textContent,Math.round(r.left-u.right)])
    }
  }
  return {problems,n:labelsVis.length,width:one('main').offsetWidth,height:one('main').offsetHeight}
})
assert.deepEqual(result.problems,[],'Labels overlap. Check the map labels and available width.')
assert.equal(await num('.dot.key span:visible'),data.events.length)
await L('main').screenshot({path:'docs/timeline.png',animations:'disabled'})


console.log('Saved docs/timeline.png',result)
} finally { await browser.close() }
