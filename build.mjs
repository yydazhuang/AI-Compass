import {readFileSync as read, writeFileSync as save, readdirSync, mkdirSync, existsSync} from "node:fs"
import {fileURLToPath} from 'node:url'
import {projectName,themes, chapters, routes, aliases, asOf, note} from './src/guide.mjs'
import {indexRelations,collectLineage} from './src/depth.mjs'
import {renderLineageSVG} from './src/lineage-export.mjs'
import {resolveJourney,journeySteps,journeyMarkdown} from './src/journey.mjs'
import {journeySVG} from './src/journey-export.mjs'
import {combineJourneys} from './src/compare.mjs'
import {comparisonSVG,comparisonMarkdown,bundleStyles} from './src/compare-export.mjs'
import {nodeTable,exampleNodes,nodeTableMarkdown} from './src/node-table.mjs'
import {renderStudySheet} from './src/node-sheet.mjs'
import assert from 'node:assert/strict'
import {englishData,englishModules,bilingualPage} from './src/localize.mjs'
import {publish} from './src/publish.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
mkdirSync('docs',{recursive:true})
// Keep existing local bookmarks working. A fresh clone needs just one copy.
function write(name,content,encoding){
  if(name.endsWith('.html'))save('index.html',content,encoding)
  if(existsSync(name))save(name,content,encoding)
}
const src = name=>read('src/'+name,'utf8').replaceAll('\r','')
const rows = (name,n)=>src(name).trim().split('\n').filter(Boolean).map(row=>{
  const cols=row.split('|')
  assert.equal(cols.length,n,name+' '+row.slice(0,50))
  return cols
})
const refs={}
for(const [key,type,date,by,title,url] of rows('sources.txt',6)){
  assert(!refs[key] && by && title && new URL(url).protocol==='https:' && !/undefined|[\s<>]/.test(url) && date<=asOf,key)
  refs[key]={key,type,date,by,title,url}
}
const events=readdirSync('src').filter(x=>/^\d.*\.txt$/.test(x)).sort().flatMap(x=>rows(x,10)).map(
  ([id,t,short,title,summary,detail,q,a,sources,links])=>{
    const ref=sources.split(' '), rel=links.split(' ')
    const date=refs[ref[0]]?.date
    const year=Number(date?.slice(0,4))
    const era=chapters.findIndex(x=>x.from<=year && x.to>=year)
    const theme=themes.find(x=>x.key===t)
    assert(date && era!==-1 && theme && ref.every(k=>refs[k]) && !rel.includes(id) && q && a && detail,id)
    return {id,t,short,title,summary,detail,q,a,ref,rel,date,year,era,alias:aliases[id]||''}
  }).sort((a,b)=>a.date.localeCompare(b.date))
const E=Object.fromEntries(events.map(e=>[e.id,e]))
assert.equal(events.length,Object.keys(E).length)
for(const [id,strength,limit,scene] of rows('tradeoffs.txt',4)){
  assert(E[id]&&!E[id].trade&&strength&&limit&&scene,'Invalid or duplicate comparison '+id)
  E[id].trade={strength,limit,scene}
}
for(const e of events)assert(e.trade,'Missing comparison '+e.id)
for(const row of src('steps.txt').trim().split('\n')){
  const [id,tag,problem,advance,preferred,...extra]=row.split('|')
  const e=E[id]
  assert(e&&!e.primary&&tag&&problem&&advance&&!extra.length,'Invalid or duplicate annotation '+id)
  const primary=preferred||e.ref[0]
  assert(refs[primary]&&refs[primary].date,'Missing primary source '+id)
  if(!e.ref.includes(primary))e.ref.push(primary)
  Object.assign(e,{tag,problem,advance,primary})
}
for(const e of events)assert(e.primary,'Missing annotation '+e.id)
for(const id of [...events.flatMap(e=>e.rel),...routes.flatMap(r=>r.ids),...themes.flatMap(t=>t.labels),...Object.keys(aliases)]) assert(E[id],id)
for(const t of themes)for(const id of t.labels)assert(E[id].t===t.key,id)
const unused=Object.keys(refs).filter(k=>!events.some(e=>e.ref.includes(k)))
assert.equal(unused.length,0,'Unused refs '+unused)
assert.equal(new Set(Object.values(refs).map(x=>x.url)).size,Object.keys(refs).length)
console.log(events.length+' events, '+Object.keys(refs).length+' unique sources')
for(const t of themes) console.log(t.key,chapters.map((x,i)=>events.filter(e=>e.t===t.key&&e.era===i).map(e=>e.id).join(' ')).join(' | '))
const pairs=new Set()
const adjacent=Object.fromEntries(events.map(e=>[e.id,[]]))
const relations=rows('relations.txt',2).map(([pair,why])=>{
  const [from,to,kind,...rest]=pair.split(' ')
  assert(!rest.length && E[from] && E[to] && why && ['采用','演进','评测','对读'].includes(kind),pair)
  assert(E[from].date<E[to].date,'Check time order: '+pair)
  assert(!pairs.has(from+' '+to),'Repeated edge: '+pair)
  pairs.add(from+' '+to)
  const edge={from,to,kind,why}
  adjacent[from].push(edge)
  adjacent[to].push(edge)
  return edge
})
const reached=new Set([events[0].id])
for(const id of reached)for(const r of adjacent[id])reached.add(r.from).add(r.to)
assert.equal(reached.size,events.length,'Unconnected nodes: '+events.filter(e=>!reached.has(e.id)).map(e=>e.id))
console.log(relations.length+' directional relationships for '+reached.size+' nodes')
const relationNote='实线表示技术采用或演进，虚线表示评测或对读。箭头按收录时间从早指向晚。对读说明两项工作适合放在一起学习，不代表直接继承。'
const data={events,projectName,refs,themes,chapters,routes,asOf,note,relations,relationNote}
const output='AI发展时间线'
const network=indexRelations(events,relations)
write('ReAct技术脉络.svg',renderLineageSVG(collectLineage('react',network,E,{pre:5,post:1},true)),'utf8')
write('ReAct完整关联.svg',renderLineageSVG(collectLineage('react',network,E,{pre:'all',post:'all'},false)),'utf8')
const example=resolveJourney('tr','sweagent',E,network)
const chosen=example.paths[0]
assert.deepEqual(chosen.ids,['tr','gpt','gpt2','gpt3','cot','react','sweagent'])
const course=journeySteps(chosen,E,refs)
assert(course.every(s=>s.source.type==='论文'))
write('Transformer到SWE-agent.svg',journeySVG(course,example.mode,chosen),'utf8')
write('Transformer到SWE-agent.md',journeyMarkdown(course,example.mode,chosen),'utf8')
const combined=combineJourneys(example,E)
const matrix=nodeTable(exampleNodes,E,refs,network)
assert.equal(matrix.pairs.length,6)
write('CoT-RAG-ReAct-SWE-agent-横向对比.svg',renderStudySheet(matrix),'utf8')
write('CoT-RAG-ReAct-SWE-agent-横向对比.md',nodeTableMarkdown(matrix),'utf8')
write('Transformer到SWE-agent-多路线对比.svg',comparisonSVG(combined),'utf8')
write('Transformer到SWE-agent-多路线对比.md',comparisonMarkdown(combined,refs),'utf8')
const lines=['# 人工智能发展史 · 学习手册','', '1943—2026　｜　'+events.length+' 个节点　｜　'+Object.keys(refs).length+' 份资料　｜　整理至 '+asOf,'',note,'',
  '## 节点横向对比','',
  '在互动时间线开启「勾选对比」，点选节点即可生成表格。也可从「节点对比」按名称搜索，在「两两关系」里查看技术联系和依据。','',
  '示例　[CoT、RAG、ReAct 与 SWE-agent 对比表](CoT-RAG-ReAct-SWE-agent-横向对比.svg)　·　[对比笔记和六组关系](CoT-RAG-ReAct-SWE-agent-横向对比.md)','',
  '## 先理解三个区别','',
  '- **模型如何学习**　监督学习从标签学习，自监督学习从数据构造目标，强化学习用回报评价行动。神经网络可以用于这三种范式。参见[反向传播]('+refs.bp.url+')和[强化学习导论]('+refs.intro.url+')。',
  '- **模型如何使用信息**　[微调]('+refs['2106.09685'].url+')改变一部分参数，[检索增强生成]('+refs['2005.11401'].url+')引入外部证据，[ReAct]('+refs['2210.03629'].url+')让模型根据行动结果调整下一步。',
  '- **系统如何接受检验**　[SWE-agent]('+refs['2405.15793'].url+')能操作代码仓库，[SWE-bench]('+refs['2310.06770'].url+')提供修复任务与评分。比较结果前要对齐题库版本、运行环境、工具和预算。','',
  '## 学习路径','']
for(const r of routes)lines.push('### '+r.name,'',r.goal,'',r.ids.map(id=>'['+E[id].short+'](#n-'+id+')').join(' → '),'','**练习**　'+r.exercise,'')
lines.push('## 技术脉络','','在互动时间线的「两点路径」中选择起点和终点，可逐步阅读问题、改进与论文。也可打开 [Transformer 到 SWE-agent 的学习图](Transformer到SWE-agent.svg) 或 [配套笔记](Transformer到SWE-agent.md)。','',
  '有多条路线时，「合并对比」用不同颜色和字母标记路线。悬停共用节点可查看所有经过它的路线，悬停字母可单独追踪一条。可打开 [三条路径合并图](Transformer到SWE-agent-多路线对比.svg) 或 [对比笔记](Transformer到SWE-agent-多路线对比.md)。','',
  '点图中的「分叉点」或「汇合点」，可对比各条路线的做法、优势、局限与应用。标注按所选路线的不同前驱、后继计算，方向与原始箭头一致。遇到虚线，请区分用于学习的比较和实际技术继承。','',
  '在下方每个节点中，点「前置与背景」或「后续与应用」下的技术名，即可沿关系继续阅读。图中的'+relationNote,'',
  '在互动时间线的「多级脉络」中，前置与后续可以独立展开。层数按离中心最近的有向步数计算。同一节点只画一次，不同来源的连线会汇合。','',
  '以 ReAct 为中心，打开「仅看技术传承」，前置选 5 层、后续选 1 层，就能读到这条学习路线。','',
  ['tr','gpt','gpt2','gpt3','cot','react','sweagent'].map(id=>'['+E[id].short+'](#n-'+id+')').join(' → '),'',
  '## 年代索引','',...chapters.map((c,i)=>'- ['+c.period+'　'+c.name+'](#era-'+i+')'),'')
for(const [i,c] of chapters.entries()){
  lines.push('<a id="era-'+i+'"></a>','','## '+c.period+'　'+c.name,'',c.summary,'')
  for(const e of events.filter(e=>e.era===i)){
    lines.push('<a id="n-'+e.id+'"></a>','','### '+e.date+'　'+e.short+' · '+e.title,'',e.summary,'',e.detail,'',
      '- **优势**　'+e.trade.strength,'- **局限**　'+e.trade.limit,'- **适用场景**　'+e.trade.scene,'')
    lines.push(...e.ref.map(k=>{const s=refs[k];return '- '+s.type+'　['+s.title+']('+s.url+')　'+s.by+(s.date?' · '+s.date:'')}),'','<details><summary>自测 · '+e.q+'</summary>','',e.a,'','</details>','')
    for(const [side,heading] of [['from','前置与背景'],['to','后续与应用']]){
      const near=adjacent[e.id].filter(r=>r[side]!==e.id)
      if(near.length)lines.push('**'+heading+'**','',...near.map(r=>'- ['+E[r[side]].short+'](#n-'+r[side]+')（'+r.kind+'）　'+r.why),'')
    }
    const more=e.rel.filter(id=>!adjacent[e.id].some(r=>r.from===id||r.to===id))
    if(more.length)lines.push('延伸阅读　'+more.map(id=>'['+E[id].short+'](#n-'+id+')').join(' · '),'')
  }
}
write('AI学习手册.md',lines.join('\n'),'utf8')
const styles=['layout.css','relations.css','multilevel.css','journey.css','compare.css','junction.css','node-table.css','language.css'].map(src).concat(bundleStyles).join('\n')
const modules=['node-table.mjs','node-sheet.mjs','depth.mjs','relations.js','lineage-export.mjs','multilevel.js','journey.mjs','journey-export.mjs','compare.mjs','junctions.mjs','compare-export.mjs','journey-app.js','compare-app.js','junction-app.js','node-table-app.js']
const bundle=list=>list
  .map(name=>src(name).replace(/^import .* from '\.\/(?:depth|journey|compare|junctions|node-table|guide)\.mjs'$/gm,'').replace(/^export /gm,'')).join('\n')
const en=englishData(data)
publish(en,await englishModules(bundle(modules.filter(name=>name.endsWith('.mjs'))),projectName))
if(process.argv.includes('--data'))process.exit(0)
const page=bilingualPage(src('page.html'),styles,
  src('app.js').replace('/*RELATIONS*/',()=>bundle(modules)),data,en).replaceAll('{{projectName}}',projectName)
assert(page.includes('<!doctype html>')&&page.includes('Senior SWE-bench')&&!page.includes('/*DATA*/'))
write(output+'.html',page,'utf8')
console.log('index.html',Buffer.byteLength(page)+' bytes')
