import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {indexRelations} from './depth.mjs'
import {resolveJourney} from './journey.mjs'
import {combineJourneys,layoutComparison} from './compare.mjs'
import {comparisonMarkdown,comparisonSVG} from './compare-export.mjs'

const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const {events,refs,relations}=JSON.parse(page.split('id="content-zh">')[1].split('</script>')[0])
const E=Object.fromEntries(events.map(e=>[e.id,e]))
const network=indexRelations(events,relations)
let merged=0,reviewed=0,layouts=0,most=0
function check(plan,print=false){
 assert.equal(new Set(plan.routes.map(r=>r.color)).size,plan.routes.length)
 assert.equal(new Set(plan.routes.map(r=>r.key)).size,plan.routes.length)
 const want=new Set(plan.routes.flatMap(r=>r.path.ids))
 assert.deepEqual(new Set(plan.nodes.keys()),want)
 for(const v of plan.nodes.values()){
   assert.deepEqual(v.members,plan.routes.filter(r=>r.path.ids.includes(v.id)).map(r=>r.i))
 }
 for(const edge of plan.edges){
   assert(edge.a.rank<edge.b.rank,'edge goes the wrong way')
   assert.equal(edge.a.id,plan.reverse?edge.link.to:edge.link.from)
   assert.equal(edge.b.id,plan.reverse?edge.link.from:edge.link.to)
 }
 for(const r of plan.routes){
   assert.deepEqual(r.points.map(v=>v.id),r.path.ids)
   assert.deepEqual(r.segments.map(e=>e.key),r.path.ids.slice(1).map((id,j)=>r.path.ids[j]+'>'+id))
   assert(r.segments.every(e=>e.members.includes(r.i)))
 }
 const cases=print?[267,750,1220,1800]:[267,1220]
 for(const viewport of cases){
   const {width,height,cardW,cardH,tracks}=layoutComparison(plan,viewport,print&&viewport===1800)
   assert.equal(tracks.length,plan.routes.reduce((s,r)=>s+r.path.links.length,0))
   assert.equal(new Set(tracks.map(t=>t.d)).size,tracks.length)
   assert(tracks.every(t=>!t.d.includes('NaN')&&t.edge.members.includes(t.i)))
   for(const [i,v] of plan.ordered.entries()){
     assert(v.x>=cardW/2&&v.x<=width-cardW/2&&v.y>=cardH/2&&v.y<=height-cardH/2)
     for(const other of plan.ordered.slice(i+1))
       assert(Math.abs(v.x-other.x)>=cardW||Math.abs(v.y-other.y)>=cardH,'overlapping nodes')
   }
   layouts++
 }
 if(print){
   const svg=comparisonSVG(plan),md=comparisonMarkdown(plan,refs)
   assert(!/undefined|NaN/.test(svg+md))
   assert.equal((svg.match(/data-cnode=/g)||[]).length,plan.nodes.size)
   assert.equal((md.match(/<a id="step-/g)||[]).length,plan.nodes.size)
 }
 reviewed++
}
for(const start of events)for(const end of events){
 if(start.date>=end.date)continue
 const r=resolveJourney(start.id,end.id,E,network,Infinity)
 if(r.paths.length<2)continue
 assert.equal(r.paths.length,r.total)
 most=Math.max(most,r.total)
 merged++
 check(combineJourneys(r,E))
 const rev=resolveJourney(end.id,start.id,E,network,Infinity)
 check(combineJourneys(rev,E))
}
const r=resolveJourney('tr','sweagent',E,network)
const m=combineJourneys(r,E)
assert.equal(m.nodes.size,11)
assert.equal(m.shared.length,6)
assert.equal(m.edges.length,12)
assert.deepEqual(m.nodes.get('react').members,[0,1])
assert.deepEqual(m.nodes.get('gpt3').members,[0,2])
assert.deepEqual(m.routes.map(t=>t.segments.length),[6,4,6])
check(m,true)
for(const picks of [[0,1],[0,2],[1,2]]){
 const two=combineJourneys(r,E,picks)
 assert.deepEqual(two.routes.map(l=>l.color),picks.map(i=>m.routes[i].color))
 check(two,true)
}
const many=resolveJourney('mp','ds41',E,network,Infinity)
check(combineJourneys(many,E,[0,300,661]),true)
check(combineJourneys(many,E,[9,16,45,377,403,500]),true)
console.log({merged,most,reviewed,layouts})
