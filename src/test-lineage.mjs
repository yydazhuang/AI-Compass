// Run with node src/test-lineage.mjs after building.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {collectLineage, indexRelations, positionLineage, studyRoute} from './depth.mjs'
import {renderLineageSVG} from './lineage-export.mjs'

const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const {events,relations}=JSON.parse(page.split('id="content-zh">')[1].split('</script>')[0])
const E=Object.fromEntries(events.map(e=>[e.id,e]))
const network=indexRelations(events,relations)
const graph=(id,pre,post,strict)=>collectLineage(id,network,E,{pre,post},strict)
const react=graph('react',5,1,true)
assert.deepEqual(studyRoute(react).points.map(n=>n.id),['tr','gpt','gpt2','gpt3','cot','react','sweagent'])
assert(!graph('react',4,1,true).nodes.has('tr'))
assert(!graph('react',5,0,true).nodes.has('sweagent'))
assert(!graph('react',5,1,true).nodes.has('rag'))
assert(graph('react',1,1,false).nodes.has('rag'))
let checks=0,runs=0
function validRoute(m,r,edge){
 assert(r.points.includes(m.center))
 if(edge)assert(r.line.includes(edge))
 assert.equal(r.line.length+1,r.points.length)
 assert.equal(new Set(r.points).size,r.points.length)
 for(let i=0;i<r.line.length;i++) {
  assert.equal(r.line[i].a.id,r.points[i].id)
  assert.equal(r.line[i].b.id,r.points[i+1].id)
 }
 checks++
}
for(const {id} of events)for(const strict of [true,false]){
 const full=graph(id,'all','all',strict)
 const seen=new Set(full.edges.map(e=>e.key))
 for(const v of full.nodes.values()){
  for(const link of network.get(v.id)){
   if(strict&&!link.solid)continue
   if(v===full.center||link.side===v.side){
    assert(full.nodes.has(link.id))
    assert(seen.has(link.from+'-'+link.to))
   }
  }
 }
 for(const [a,b] of [[0,0],[1,1],[5,2],[full.sides.pre.max,full.sides.post.max],[0,3],[6,0],['all','all']]){
  const m=graph(id,a,b,strict)
  for(const e of m.edges){
    assert(e.a.rank<e.b.rank)
    assert(!strict||e.link.solid)
    validRoute(m,studyRoute(m,e),e)
  }
  for(const v of m.nodes.values()){
    const route=studyRoute(m,v.id)
    assert(route.points.includes(v))
    validRoute(m,route)
    const limit=v.side==='pre'?a:v.side==='post'?b:0
    assert(limit==='all'||v.depth<=limit)
  }
  for(const screen of [265,1220]){
    const {w,h,width,height}=positionLineage(m,screen)
    const pts=[...m.nodes.values()]
    for(const [i,p] of pts.entries()){
      assert(p.x>=width/2&&p.x<=w-width/2&&p.y>=height/2&&p.y<=h-height/2)
      for(const q of pts.slice(i+1))assert(Math.abs(p.x-q.x)>=width||Math.abs(p.y-q.y)>=height)
    }
    for(const e of m.edges)assert(!e.path.includes('NaN'))
  }
  runs++
 }
 const svg=renderLineageSVG(full)
 assert.equal((svg.match(/marker-end=/g)||[]).length,full.edges.length)
 assert.equal((svg.match(/<g transform="translate\(/g)||[]).length,full.nodes.size+2)
 assert(!/NaN|undefined/.test(svg))
}
console.log({events:events.length,relations:relations.length,views:runs,paths:checks})
