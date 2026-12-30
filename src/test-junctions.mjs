// Run after node build.mjs, without network access.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {indexRelations} from './depth.mjs'
import {resolveJourney} from './journey.mjs'
import {combineJourneys} from './compare.mjs'
import {junctionOptions, junctionStudy, junctionNotes} from './junctions.mjs'
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const {events,relations,refs}=JSON.parse(page.split('id="content-zh">')[1].split('</script>')[0])
const E=Object.fromEntries(events.map(e=>[e.id,e]))
const net=indexRelations(events,relations)
let count=0,dual=0,panels=0,columns=0
function check(model){
  count++
  const incoming=new Map(),outgoing=new Map()
  for(const {path} of model.routes)for(const l of path.links){
    if(!incoming.has(l.to))incoming.set(l.to,new Set())
    if(!outgoing.has(l.from))outgoing.set(l.from,new Set())
    incoming.get(l.to).add(l.from);outgoing.get(l.from).add(l.to)
  }
  for (const v of model.ordered) {
    assert.equal(v.fork,outgoing.get(v.id)?.size>=2)
    assert.equal(v.merge,incoming.get(v.id)?.size>=2)
    if(v.fork&&v.merge)dual++
  }
  for(const {id,role} of junctionOptions(model)){
    panels++
    const j=junctionStudy(model,id,role)
    assert.equal(j.branches.length,(role==='fork'?outgoing:incoming).get(id).size)
    assert(j.groups.length>=j.branches.length)
    assert.equal(j.groups.length,new Set(j.groups.map(g=>g.key)).size)
    const members=j.groups.flatMap(g=>g.members).sort()
    assert.deepEqual(members,j.v.members.slice().sort())
    assert.deepEqual(members,j.branches.flatMap(b=>b.members).sort())
    for(const g of j.groups){
      columns++
      assert(g.points[0]===j.a&&g.points.at(-1)===j.b)
      assert.equal(g.links.length+1,g.ids.length)
      for(const [i,edge] of g.links.entries()){
        assert.equal(edge.from,g.ids[i])
        assert.equal(edge.to,g.ids[i+1])
      }
      for(const k of g.profile.ids)assert(g.ids.includes(k)&&refs[E[k].primary])
      for(const prop of ['problem','method','strength','limit','scene','title'])assert(g.profile[prop])
    }
    assert(!j.groups[0].inner.some(v=>j.groups.every(g=>g.inner.includes(v))))
  }
}
const keyOf=m=>junctionOptions(m).map(o=>o.id+'/'+o.role).sort()
const sample=resolveJourney('tr','sweagent',E,net)
const first=combineJourneys(sample,E)
assert.deepEqual(keyOf(first),['gpt3/fork','react/merge','sweagent/merge','tr/fork'])
assert.equal(junctionStudy(first,'gpt2','fork'),null)
assert.equal(junctionStudy(first,'tr','fork').groups.length,3)
assert.deepEqual(junctionStudy(first,'tr','fork').branches.map(b=>b.members),[[0,2],[1]])
assert.deepEqual(keyOf(combineJourneys(sample,E,[0,2])),['gpt3/fork','sweagent/merge'])
assert.deepEqual(keyOf(combineJourneys(sample,E,[0,1])),['react/merge','tr/fork'])
for(const group of [[0,2],[0,1],[1,2]])check(combineJourneys(sample,E,group))
assert(!/undefined|NaN/.test(junctionNotes(first,refs).join('')))
for(const a of events)for(const b of events){
  if(a.date>=b.date)continue
  const r=resolveJourney(a.id,b.id,E,net,Infinity)
  if(r.paths.length<2)continue
  const regular=combineJourneys(r,E)
  const backwards=combineJourneys(resolveJourney(b.id,a.id,E,net,Infinity),E)
  assert.deepEqual(keyOf(regular),keyOf(backwards))
  check(regular);check(backwards)
  if(r.total>6)check(combineJourneys(r,E,[0,Math.floor(r.total/2),r.total-1]))
}
console.log({count,dual,panels,columns})
