// Rebuild the offline app first: node build.mjs
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {indexRelations} from './depth.mjs'
import {resolveJourney,journeySteps,journeyMarkdown} from './journey.mjs'
import {journeySVG} from './journey-export.mjs'
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const {events,relations,refs}=JSON.parse(page.split('id="content-zh">')[1].split('</script>')[0])
const E=Object.fromEntries(events.map(e=>[e.id,e]))
const net=indexRelations(events,relations)
const totals={same:0,forward:0,reverse:0,compare:0}
let inspected=0
// Calculate directed reachability, path counts, and best costs independently in time order.
const dp=new Map()
for(const source of events){
  const scores=new Map([[source.id,{ways:1,cost:0}]])
  for(const {id} of events)if(scores.has(id)){
    const parent=scores.get(id)
    for(const e of net.get(id))if(e.side==='post'){
      const old=scores.get(e.id)||{ways:0,cost:Infinity}
      scores.set(e.id,{ways:old.ways+parent.ways,cost:Math.min(old.cost,parent.cost+1+(e.solid?0:1000))})
    }
  }
  dp.set(source.id,scores)
}
for(const a of events){
  assert(a.problem&&a.advance&&a.tag&&a.ref.includes(a.primary)&&refs[a.primary].url.startsWith('https://'))
  const queue=[a.id],dist=new Map([[a.id,0]])
  for(const cur of queue)for(const e of net.get(cur))if(!dist.has(e.id)){
    queue.push(e.id);dist.set(e.id,dist.get(cur)+1)
  }
  for(const b of events){
    const r=resolveJourney(a.id,b.id,E,net)
    const f=dp.get(a.id).get(b.id),g=dp.get(b.id).get(a.id)
    const mode=a.id===b.id?'same':f?'forward':g?'reverse':'compare'
    assert.equal(r.mode,mode)
    totals[mode]++
    assert.equal(r.total,(f||g)?.ways||1)
    assert.equal(r.paths.length,Math.min(6,r.total))
    const chosen=r.paths[0]
    if(mode==='compare')assert.equal(chosen.links.length,dist.get(b.id))
    else assert.equal(chosen.context*1000+chosen.links.length,(f||g).cost)
    assert.equal(new Set(r.paths.map(p=>p.ids.join('/'))).size,r.paths.length)
    for(const path of r.paths){
      assert.equal(path.ids[0],a.id)
      assert.equal(path.ids.at(-1),b.id)
      assert.equal(path.ids.length,path.links.length+1)
      assert.equal(new Set(path.ids).size,path.ids.length)
      assert.equal(path.context,path.links.filter(e=>!e.solid).length)
      for(const [i,e] of path.links.entries()){
        assert(e.why)
        assert.equal(path.ids[i],e.back?e.to:e.from)
        assert.equal(path.ids[i+1],e.back?e.from:e.to)
        if(mode!=='compare')assert.equal(e.back,mode==='reverse')
      }
      inspected++
    }
  }
}
const sample=resolveJourney('tr','sweagent',E,net)
assert.equal(sample.total,3)
assert.deepEqual(sample.paths[0].ids,['tr','gpt','gpt2','gpt3','cot','react','sweagent'])
for(const path of sample.paths){
  const entries=journeySteps(path,E,refs)
  const svg=journeySVG(entries,sample.mode,path)
  const md=journeyMarkdown(entries,sample.mode,path)
  assert(!/undefined|NaN/.test(svg+md))
  assert.equal((svg.match(/<a href=/g)||[]).length,path.ids.length)
  for(const item of entries){
    assert(svg.includes(item.source.url)&&md.includes(item.source.url))
    assert(md.includes(item.e.problem)&&md.includes(item.e.advance))
  }
}
console.log({pairs:events.length**2,totals,inspected,examplePaths:sample.total})
