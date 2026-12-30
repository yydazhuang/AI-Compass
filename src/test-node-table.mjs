import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {indexRelations} from './depth.mjs'
import {exampleNodes,nodeTable,nodePair,nodeTableMarkdown,tableText} from './node-table.mjs'
import {renderStudySheet} from './node-sheet.mjs'

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const {events,refs,relations}=JSON.parse(html.split('id="content-zh">')[1].split('</script>')[0])
const E=Object.fromEntries(events.map(e=>[e.id,e]))
const index=indexRelations(events,relations)
const table=ids=>nodeTable(ids,E,refs,index)
const sample=table(exampleNodes)
assert(sample.example)
assert.equal(sample.pairs.length,6)
assert.deepEqual(sample.entries.map(c=>c.name),['CoT','RAG','ReAct','SWE-agent'])
assert.deepEqual(sample.entries.map(c=>c.source.key),['2201.11903','2005.11401','2210.03629','2405.15793'])
assert.equal(sample.pairs.find(p=>p.key==='rag|react').kind,'对读')
assert.equal(sample.pairs.find(p=>p.key==='cot|sweagent').label,'CoT → ReAct → SWE-agent')
assert.equal(sample.pairs.find(p=>p.key==='rag|sweagent').kind,'互补')
assert.equal(sample.pairs.find(p=>p.key==='react|sweagent').kind,'采用')
for(const item of sample.entries)for(const [k] of sample.fields)assert(tableText(item,k,sample))
assert.equal(table([]).pairs.length,0)
assert.equal(table(['tr','tr','not-a-node']).entries.length,1)
assert.deepEqual(table(['sweagent','cot','react','rag']).entries.map(c=>c.id),['sweagent','cot','react','rag'])
const matrix=table(events.map(e=>e.id))
const cache=new Map()
assert.equal(matrix.pairs.length,events.length*(events.length-1)/2)
assert.equal(new Set(matrix.pairs.map(p=>p.key)).size,matrix.pairs.length)
for(const v of matrix.entries){
  assert.equal(v.pairs.length,events.length-1)
  assert(v.principle&&v.problem&&v.scene&&v.limit&&v.strength&&v.source.url)
  for(const {relation,other} of v.pairs){
    assert.deepEqual(relation,nodePair(other,v.id,E,index,cache))
    assert(relation.why&&relation.label)
    if(relation.kind==='间接关联')assert(relation.path.length>1&&relation.path.every(l=>l.solid))
    if(relation.kind==='关联阅读')assert(relation.path.some(l=>!l.solid))
    if(relation.path.length){
      let id=relation.a
      for(const l of relation.path){assert.equal(l.from,id);id=l.to}
      assert.equal(id,relation.b)
    }
  }
}
for(const r of relations){
 const p=nodePair(r.from,r.to,E,index,cache)
 assert.equal(p.kind,r.kind)
 assert.equal(p.path.length,1)
}
for(const t of [sample,table(['gpt','bert']),table(['swe','sweagent','grpo','ben','epoch','agent']),matrix]){
 const svg=renderStudySheet(t),md=nodeTableMarkdown(t)
 assert(!/undefined|NaN/.test(svg+md))
 assert.equal((svg.match(/<a href=/g)||[]).length,t.entries.length)
 for(const col of t.entries)assert(md.includes(col.source.url))
}
console.log({nodes:matrix.entries.length,distinctPairs:matrix.pairs.length,examplePairs:sample.pairs.length})
