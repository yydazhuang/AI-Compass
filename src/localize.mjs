import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script} from 'node:vm'

const read = name => readFileSync(new URL('./en/'+name,import.meta.url),'utf8').replaceAll('\r','')
const guide = JSON.parse(read('guide.json'))
const labels = JSON.parse(read('ui.json'))
const types = {论文:'Paper',史料:'Archive',报告:'Report',博客:'Blog',发布:'Release',教程:'Tutorial',项目:'Project'}
const rows = (file,count) => read(file).trim().split('\n').map((line,i)=>{
  const parts=line.split('|')
  assert(parts.length===count && parts.every(s=>s.trim()),file+' row '+(i+1))
  return parts
})
function keyed(entries) {
  const byId = new Map(entries.map(([id,...values])=>[id,values]))
  assert.equal(byId.size,entries.length,'Duplicate translation key')
  return byId
}
export function englishData(zh) {
  const entries=keyed(['early','models','recent'].flatMap(name=>rows(name+'.txt',12)))
  const edges=keyed(rows('relations.txt',2))
  assert.equal(entries.size,zh.events.length)
  assert.equal(edges.size,zh.relations.length)
  assert.equal(guide.routes.length,zh.routes.length)
  assert.equal(guide.chapters.length,zh.chapters.length)
  const events=zh.events.map(e=>{
    assert(entries.has(e.id),'Missing translation for '+e.id)
    const [short,tag,title,summary,detail,q,a,problem,strength,limit,scene]=entries.get(e.id)
    const alias=[e.alias,e.short,e.title,e.tag,zh.themes.find(t=>t.key===e.t).name].join(' ')
    e.alias+=[ '',short,title,tag,guide.themes[e.t]].join(' ')
    return {...e,alias,short,tag,title,summary,detail,q,a,problem,advance:summary,trade:{strength,limit,scene}}
  })
  const refs=Object.fromEntries(Object.entries(zh.refs).map(([id,s])=>{
    const [by,title]=guide.sources[id]||[s.by.replace(/ 等$/,' et al.').replaceAll('、',', '),s.title]
    assert(types[s.type]&&!/\p{Script=Han}/u.test(by+title),'Check source '+id)
    return [id,{...s,type:types[s.type],by,title}]
  }))
  const relations=zh.relations.map(r=>{
    const key=r.from+' '+r.to
    assert(edges.has(key)&&labels[r.kind],key)
    return {...r,kind:labels[r.kind],why:edges.get(key)[0]}
  })
  const themes=zh.themes.map(t=>({...t,name:guide.themes[t.key]}))
  const routes=zh.routes.map((r,i)=>{
    const [name,goal,exercise]=guide.routes[i]
    return {...r,name,goal,exercise}
  })
  const chapters=zh.chapters.map((c,i)=>{
    const [name,summary]=guide.chapters[i]
    return {...c,name,summary}
  })
  return {...zh,events,themes,routes,chapters,refs,relations,note:guide.note,relationNote:guide.relationNote}
}

// Compile literal labels at build time, before any user input exists. No DOM
// scanning, service calls or runtime evaluation of code are needed offline.
const cases=rows('cases.txt',7)
export function englishText(source) {
  const code=source.replace(/const cases=\[([\s\S]*?)\]\.map\(\(\[seq/,(_,list)=>{
    const keys=[...list.matchAll(/^\s*\['([^']+)'/gm)].map(m=>m[1])
    assert.deepEqual(cases.map(c=>c[0]),keys,'Check branch comparison translations')
    return 'const cases=/*CASES*/.map(([seq'
  })
  return code.replace(/[^"'\x60<>$\\\n{}]+/gu,part=>{
    if(!/\p{Script=Han}/u.test(part))return part
    assert(Object.hasOwn(labels,part),'Missing UI translation for '+JSON.stringify(part))
    return labels[part]
  }).replace('/*CASES*/',()=>JSON.stringify(cases))
    .replaceAll('、',', ').replaceAll('。','.')
    .replaceAll('　',' ').replaceAll('（',' (').replaceAll('）',')')
    .replaceAll('，',', ').replaceAll('：',': ')

}

// Run precisely the same English graph and export functions as the browser.
export async function englishModules(code,projectName) {
  const exports='indexRelations,collectLineage,renderLineageSVG,resolveJourney,journeySteps,journeyMarkdown,journeySVG,combineJourneys,nodeTable,exampleNodes,nodeTableMarkdown,renderStudySheet,comparisonSVG,comparisonMarkdown'
  const js=`const projectName=${JSON.stringify(projectName)}\n${englishText(code)}\nexport {${exports}}`
  new Script(js.split('\nexport {')[0])
  return import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'))
}

export function bilingualPage(template,styles,app,zh,en) {
  const head=template.slice(0,template.indexOf('<body>'))
  const shell=template.split('<body>')[1].split('<!--BUNDLE-->')[0]
  const controls=(content,label)=>content.replace('<!--LANGUAGE-->',()=>`<label class="language" title="${label}">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19M4 7.5h16M4 16.5h16"/></svg>
        <select id="language" aria-label="${label}"><option value="en" lang="en">English</option><option value="zh-CN" lang="zh-CN">简体中文</option></select>
      </label>`)
  const markup=englishText(head).replace('lang="zh-CN"','lang="en"').replace('/*STYLE*/',()=>styles)
  const script=`(()=>{
    const parameter=new URLSearchParams(location.search).get('lang')
    let lang=parameter
    if(!lang)try{lang=localStorage.getItem('ai-lineage:v1:language')}catch{}
    const shell=document.getElementById('zh-shell')
    if(lang==='zh-CN'||lang==='zh'){
      document.documentElement.lang='zh-CN'
      document.title=${JSON.stringify(head.match(/<title>(.*)<\/title>/)[1])}
      const data=document.getElementById('content-zh')
      document.body.replaceChildren(shell.content,data)
      data.id='content';
      ${app}
    }else{
      shell.remove()
      document.getElementById('content-zh').remove();
      ${englishText(app)}
    }
  })()`
  new Script(script,{filename:'app.bundle.js'})
  const json=data=>JSON.stringify(data).replaceAll('<','\\u003c')
  return `${markup}<body>${controls(englishText(shell),'Language')}
<template id="zh-shell">${controls(shell,'选择语言')}</template>
<script type="application/json" id="content">${json(en)}</script>
<script type="application/json" id="content-zh">${json(zh)}</script>
<script>${script}</script>
</body>
</html>\n`
}
