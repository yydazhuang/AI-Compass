import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Script} from 'node:vm'

const html=readFileSync('index.html','utf8')
const data=id=>JSON.parse(html.split('id="'+id+'">')[1].split('</script>')[0])
const en=data('content'), zh=data('content-zh')
const han=/\p{Script=Han}/u
assert(html.includes('<html lang="en">')&&html.includes('id="language"'))
assert(html.includes('lang="zh-CN">简体中文</option>'))
assert(!han.test(html.split('<template')[0].split('<body>')[1].replace('简体中文','')))
new Script(html.split('<script>')[1].split('</script>')[0])
const identities=d=>({
  events:d.events.map(({id,t,year,date,primary,ref,rel})=>({id,t,year,date,primary,ref,rel})),
  sources:Object.values(d.refs).map(({key,date,url})=>({key,date,url})),
  fields:d.themes.map(t=>t.key),
  paths:d.routes.map(r=>r.ids),
  links:d.relations.map(({from,to})=>[from,to])
})
assert.deepEqual(identities(en),identities(zh))
assert.equal(new Set(en.relations.map(r=>r.kind)).size,4)
for(const e of en.events){
  const other=zh.events.find(c=>c.id===e.id)
  assert(other.alias.includes(e.short)&&e.alias.includes(other.short),e.id)
  for(const s of [e.short,e.title,e.summary,e.detail,e.problem,e.advance,e.q,e.a,e.tag,...Object.values(e.trade)])assert(s?.trim(),e.id)
}
// Aliases include both languages for cross-language searches.
assert(!han.test(JSON.stringify(en,(k,v)=>k==='alias'?undefined:v)))
const files=readdirSync('docs')
for(const name of files.filter(f=>/\.(md|svg)$/.test(f))){
  const text=readFileSync('docs/'+name,'utf8')
  assert(!han.test(name+text),name)
  assert(!text.includes('undefined'),name)
  for(const [,id] of text.matchAll(/\]\(#((?:n|step|era)-[^)]+)\)/g))assert(text.includes('id="'+id+'"'),name+' #'+id)
}
const readme=readFileSync('README.md','utf8')
assert(!han.test(readme))
for(const [,file] of readme.matchAll(/\]\(docs\/([^#)]+)/g))assert(files.includes(file),file)
console.log('Bilingual content verified for '+en.events.length+' milestones, '+en.relations.length+' links and '+Object.keys(en.refs).length+' sources.')
