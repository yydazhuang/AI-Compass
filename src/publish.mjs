import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'

function save(file,content){
  const han=content.match(/.{0,35}\p{Script=Han}.{0,35}/u)
  assert(!han,'Untranslated text in '+file+' '+han?.[0])
  writeFileSync('docs/'+file,content,'utf8')
}

export function publish(data,f){
  const {events,refs,relations,chapters,routes,note,asOf,relationNote,projectName}=data
  const E=Object.fromEntries(events.map(e=>[e.id,e]))
  const network=f.indexRelations(events,relations)
  const example=f.resolveJourney('tr','sweagent',E,network)
  const chosen=example.paths[0]
  assert.deepEqual(chosen.ids,['tr','gpt','gpt2','gpt3','cot','react','sweagent'])
  const course=f.journeySteps(chosen,E,refs)
  const combined=f.combineJourneys(example,E)
  const matrix=f.nodeTable(f.exampleNodes,E,refs,network)
  assert.equal(matrix.pairs.length,6)
  save('react-lineage.svg',f.renderLineageSVG(f.collectLineage('react',network,E,{pre:5,post:1},true)))
  save('react-all.svg',f.renderLineageSVG(f.collectLineage('react',network,E,{pre:'all',post:'all'},false)))
  save('transformer-to-swe-agent.svg',f.journeySVG(course,example.mode,chosen))
  save('transformer-to-swe-agent.md',f.journeyMarkdown(course,example.mode,chosen))
  save('path-comparison.svg',f.comparisonSVG(combined))
  save('path-comparison.md',f.comparisonMarkdown(combined,refs))
  save('node-comparison.svg',f.renderStudySheet(matrix))
  save('node-comparison.md',f.nodeTableMarkdown(matrix))
  const link=id=>'['+E[id].short+'](#n-'+id+')'
  const path=ids=>ids.map(link).join(' → ')
  const lines=[
    '# '+projectName+' · Study guide','',
    '1943–2026 · '+events.length+' milestones · '+Object.keys(refs).length+' sources · Updated '+asOf,'',
    'Start with a [learning path](#learning-paths), browse by [era](#eras), or open the [timeline](timeline.png). Each entry links to its sources and related milestones. Expand the question to check your understanding.','',
    '## Three questions to keep in mind','',
    '- **How does a model learn?** Supervised learning uses labels, self-supervision derives targets from data and reinforcement learning uses returns. Neural networks can participate in all three. See [backpropagation]('+refs.bp.url+') and [reinforcement learning]('+refs.intro.url+').',
    '- **Where does new information enter?** '+link('lora')+' trains small updates to model weights. '+link('rag')+' supplies retrieved evidence. '+link('react')+' uses the results of actions to guide the next decision.',
    '- **What is being measured?** '+link('sweagent')+' operates on repositories. '+link('swe')+' supplies issues and tests. Check benchmark versions, tools, runtime and budget before comparing scores.','',
    '## Worked example','',path(chosen.ids),'',
    'Read the [step-by-step notes](transformer-to-swe-agent.md) or [diagram](transformer-to-swe-agent.svg). Compare [alternative paths](path-comparison.md) in the [merged diagram](path-comparison.svg). The [four-node table](node-comparison.md) uses a failing test to explain how CoT, RAG, ReAct and SWE-agent can work together.','',
    'For a broader view, open the [ReAct lineage](react-lineage.svg) or [all reachable nodes](react-all.svg). '+relationNote,'',
    '## Learning paths',''
  ]
  for(const r of routes)lines.push('### '+r.name,'',r.goal,'',path(r.ids),'','**Exercise**  '+r.exercise,'')
  lines.push('## Eras','',...chapters.map((c,i)=>'- ['+c.period+' · '+c.name+'](#era-'+i+')'),'',note,'')
  for(const [i,c] of chapters.entries()){
    lines.push('<a id="era-'+i+'"></a>','','## '+c.period+' · '+c.name,'',c.summary,'')
    for(const e of events.filter(e=>e.era===i)){
      lines.push('<a id="n-'+e.id+'"></a>','','### '+e.date+' · '+e.short+' — '+e.title,'',
        '**Problem**  '+e.problem,'','**Contribution**  '+e.summary,'',e.detail,'',
        '- **Strength**  '+e.trade.strength,'- **Limitation**  '+e.trade.limit,'- **Use case**  '+e.trade.scene,'',
        '**Sources**','',...e.ref.map(k=>{const s=refs[k];return '- '+(k===e.primary?'**Primary** · ':'')+s.type+' · ['+s.title+']('+s.url+') · '+s.by+(s.date?' · '+s.date:'')}),
        '','<details><summary>Quick check · '+e.q+'</summary>','',e.a,'','</details>','')
      const neighbors=network.get(e.id)
      for(const [side,heading] of [['pre','Earlier work'],['post','Later work']]){
        const links=neighbors.filter(r=>r.side===side)
        if(links.length)lines.push('**'+heading+'**','',...links.map(r=>'- '+link(r.id)+' · '+r.kind+' — '+r.why),'')
      }
      const more=e.rel.filter(id=>!neighbors.some(r=>r.id===id))
      if(more.length)lines.push('Further reading · '+more.map(link).join(' · '),'')
    }
  }
  save('learning-guide.md',lines.join('\n'))
}
