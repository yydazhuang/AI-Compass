// Side-by-side study is independent of the endpoints and the visible route set.
export const exampleNodes=['cot','rag','react','sweagent']
export const tableTones=['#6b4cb7','#2467bd','#b45516','#057e70','#aa3d79','#287e94']
export const tableDark=['#bb9ef2','#92bdff','#ffb37f','#70dac5','#ff9dbd','#84d3e3']

// Wording here is specific to the four methods, not to the order of selection.
const profiles={
  cot:{name:'CoT',role:'思维链提示',principle:'在少量示例中展示中间推导，引导模型把复杂问题拆成若干可处理的步骤。',problem:'只给问题和最终答案时，模型容易跳过必要的中间计算。',example:'拆解报错，分别考虑输入格式、边界条件和预期输出。'},
  rag:{name:'RAG',role:'检索增强生成',principle:'先从外部知识库检索相关段落，再让生成模型结合问题和证据组织答案。',problem:'模型参数中的知识可能过时、缺失或难以追溯，尤其是内部文档。',example:'检索出问题版本的接口文档，核对参数约定和变更记录。'},
  react:{name:'ReAct',role:'推理与行动策略',principle:'交替执行推理、外部行动和观察，根据工具返回的信息调整下一步。',problem:'只做静态推导得不到新证据。实际结果偏离预期时，需要重新决定下一步。',example:'先运行失败用例，再根据错误信息选择要检查的文件。'},
  sweagent:{name:'SWE-agent',role:'软件工程智能体',principle:'把行动循环接到面向模型设计的仓库界面，提供搜索、局部阅读、编辑和测试反馈。',problem:'真实修复涉及跨文件定位和验证，冗长的命令行输出容易让模型丢失上下文。',example:'在仓库中定位函数、编辑补丁并运行回归测试，交付可审查的改动。'}
}
export const tableRows=[
  ['principle','核心原理'],['problem','解决的问题'],['strength','优势'],['limit','局限'],
  ['scene','适用场景'],['example','同一案例'],['peers','相互关系'],['paper','代表论文与原文']
]
const pairNotes={
 'cot|rag':['分解问题与查找证据','CoT 帮助组织推导，RAG 负责找到外部依据。可以先检索文档，再依据证据逐步判断，两者可以独立使用。'],
 'cot|react':['从推导到行动','ReAct 在推理步骤之间插入外部行动和观察，使后续判断能利用新证据。单独使用 CoT 不会自动调用工具。'],
 'cot|sweagent':['推理如何落到仓库操作','沿 CoT、ReAct 到 SWE-agent，可以看到问题分解如何与工具反馈结合。SWE-agent 还需要面向代码仓库的操作界面。'],
 'rag|react':['检索可以成为一次行动','RAG 关注取回什么证据、如何据此作答。ReAct 可以决定何时检索和是否继续查证，也可以选择其他工具。两者没有固定依赖。'],
 'rag|sweagent':['文档取证与代码执行','可以检索版本文档来辅助修复，再让智能体编辑与测试代码。仓库内的文件搜索并不等于完整的 RAG 管线。'],
 'react|sweagent':['通用方法与工程系统','SWE-agent 采用 ReAct 式的行动与观察循环，并为读写文件、定位错误和运行测试设计专门界面。']
}
function pairKey(x,y){return [x,y].sort().join('|')}
function pathsFrom(start,network,solid){
  const reached=new Map([[start,[]]])
  for(const [id,path] of reached){
    for(const edge of network.get(id)){
      if(edge.side!=='post'||solid&&!edge.solid||reached.has(edge.id))continue
      reached.set(edge.id,path.concat(edge))
    }
  }
  return reached
}
// Only follow verified directed edges when describing inheritance. A comparison
// or a test is never silently promoted to an architectural dependency.
export function nodePair(first,second,events,network,cache=new Map()){
  const ordered=events[first].date<events[second].date||events[first].date===events[second].date&&first<second
  const [a,b]=ordered?[first,second]:[second,first]
  const key=pairKey(a,b),sample=pairNotes[key]
  const links=network.get(a),other=network.get(b)
  const name=k=>profiles[k]?.name||events[k].short
  const pathText=path=>name(a)+path.map(edge=>(edge.solid?' → ':' ⇢ ')+name(edge.id)).join('')
  function between(strict){
    const source=a+'-'+strict
    if(!cache.has(source))cache.set(source,pathsFrom(a,network,strict))
    return cache.get(source).get(b)
  }
  const direct=links.find(edge=>edge.id===b)
  function info(kind,why,path=[],joint=null){
    return {key,a,b,kind,why:sample?.[1]||why,topic:sample?.[0]||'',path,joint,
      label:joint?name(a)+(kind==='共同基础'?' ← ':' → ')+name(joint)+(kind==='共同基础'?' → ':' ← ')+name(b):path.length?pathText(path):name(a)+' 与 '+name(b)}
  }
  if(direct)return info(direct.kind,direct.why,[direct])
  const chain=between(true)
  if(chain)return info('间接关联','在已收录的技术采用或演进关系中，二者经 '+chain.slice(0,-1).map(edge=>name(edge.id)).join('、')+' 相连。可沿路径查看每一步改变了什么。',chain)
  if(sample)return info('互补','')
  for(const side of ['pre','post']){
    const common=links.find(l=>l.side===side&&l.solid&&other.some(r=>r.side===side&&r.solid&&r.id===l.id))
    if(common){
      const text=side==='pre'?'都用到或延续了 '+name(common.id)+' 的思路。可对比两者如何处理不同的任务。':
       '两者都与 '+name(common.id)+' 有技术采用或演进关系，可以从各自的贡献理解汇合点。'
      return info(side==='pre'?'共同基础':'共同去向',text+ '这不表示两者之间有直接继承关系。',[],common.id)
    }
  }
  const contextual=between(false)
  if(contextual)return info('关联阅读','这条学习路径含有'+[...new Set(contextual.filter(r=>!r.solid).map(r=>r.kind))].join('和')+'，只能作为对照阅读的线索。',contextual)
  return info('跨主题','现有图谱没有收录连接这两个节点的单向路径。可以分别查看'+name(a)+'的“'+events[a].tag+'”与'+name(b)+'的“'+events[b].tag+'”，比较两者的任务与条件。')
}
export function nodeTable(ids,events,refs,network){
  const selection=[...new Set(ids)].filter(id=>network.has(id))
  const example=selection.length===4&&exampleNodes.every(key=>selection.includes(key))
  const entries=selection.map(id=>{
    const e=events[id],meta=profiles[id]||{}
    return {id,e,name:e.short,role:e.tag,problem:e.problem,principle:e.advance,...e.trade,...meta,source:refs[e.primary],pairs:[]}
  })
  const byId=new Map(entries.map(col=>[col.id,col]))
  const pairs=[],cache=new Map()
  for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
    const x=entries[i],y=entries[j]
    const relation=nodePair(x.id,y.id,events,network,cache)
    x.pairs.push({other:y.id,relation})
    y.pairs.push({other:x.id,relation})
    pairs.push(relation)
  }
  const priority=['采用','演进','评测','对读','间接关联','互补','共同基础','共同去向','关联阅读','跨主题']
  for(const item of entries)item.pairs.sort((x,y)=>priority.indexOf(x.relation.kind)-priority.indexOf(y.relation.kind))
  const fields=tableRows.filter(([key])=>key!=='example'||example)
  return {entries,pairs,byId,fields,example}
}
export function peerLabel(relation,other,name){
  const direct=relation.path.length===1
  if(direct&&relation.kind==='采用')return other===relation.a?'采用 '+name:'被 '+name+' 采用'
  if(direct&&relation.kind==='演进')return other===relation.a?'从 '+name+' 演进':'演进至 '+name
  if(direct&&relation.kind==='评测')return other===relation.a?'由 '+name+' 评测':'评测 '+name
  if(relation.kind==='间接关联')return name+' · 间接关联'
  return name+' · '+relation.kind
}
export function tableText(item,key,table){
  if(key==='paper')return item.source.title+' · '+item.source.by+' · '+item.source.date
  if(key==='peers')return item.pairs.map(p=>peerLabel(p.relation,p.other,table.byId.get(p.other).name)).join('，')||'再添加一个节点查看关系'
  return item[key]||''
}
export function nodeTableMarkdown(table){
  const {entries,fields,pairs,example}=table
  const title=entries.length<=6?entries.map(e=>e.name).join('、'):'已选 '+entries.length+' 项技术'
  const md=['# '+title+' · 横向对比','']
  if(example)md.push('**同一案例**　修复一个失败的测试用例。四项技术分别说明怎样分解问题、查找依据、决定行动和执行修复。这是一种分工示例，可以按需组合。','')
  const row=(label,value)=>'| '+label+' | '+entries.map(col=>String(value(col)).replaceAll('|','／')).join(' | ')+' |'
  md.push(row('比较维度',c=>c.name+' · '+c.e.year),row('---',()=>'---'),row('定位',c=>c.role))
  for(const [key,caption] of fields){
    md.push(row(caption,col=>{
      if(key==='paper')return '['+col.source.title+']('+col.source.url+')　'+col.source.by+' · '+col.source.date+'（'+col.source.type+'）'
      if(key==='peers'&&entries.length>8)return col.pairs.length+' 组，见下方两两关系'
      return tableText(col,key,table)
    }))
  }
  if(pairs.length)md.push('','## 两两关系','','箭头按已收录技术的时间方向排列。虚线表示评测或对读。“互补”是应用组合建议，不表示直接继承。','')
  for(const p of pairs)md.push('- **'+p.kind+' · '+p.label+'**　'+p.why)
  md.push('','节点年份与代表资料的发表时间可能不同。优势、局限及场景是基于原文的学习归纳，效果仍取决于任务和评估条件。','')
  return md.join('\n')
}
