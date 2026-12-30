// The data is acyclic in publication order. Preserve each edge's original
// orientation even if a reader follows the route backwards.
export function resolveJourney(start,end,events,index,limit=6) {
  if (!index.has(start)||!index.has(end)) throw Error('Unknown route endpoint')
  if(start===end)return {mode:'same',total:1,paths:[{ids:[start],links:[],context:0}]}
  const reverse=events[start].date>events[end].date
  const [a,b]=reverse?[end,start]:[start,end]
  const memo=new Map()
  function rank(x,y) {
    return x.context-y.context || x.links.length-y.links.length ||
      x.ids.join('/').localeCompare(y.ids.join('/'))
  }
  function directed(here) {
    if(here===b)return {count:1,paths:[{ids:[here],links:[],context:0}]}
    if(memo.has(here))return memo.get(here)
    let count=0
    const paths=[]
    for(const edge of index.get(here)){
      if(edge.side!=='post'||events[edge.id].date>events[b].date)continue
      const next=directed(edge.id)
      count+=next.count
      for(const item of next.paths){
        paths.push({ids:[here,...item.ids],links:[edge,...item.links],context:item.context+Number(!edge.solid)})
      }
    }
    const result={count,paths:paths.sort(rank).slice(0,limit)}
    memo.set(here,result)
    return result
  }
  const direct=directed(a)
  const orient=path=>{
    const ids=reverse?path.ids.slice().reverse():path.ids
    const sequence=reverse?path.links.slice().reverse():path.links
    const links=sequence.map((e,i)=>({...e,back:e.from!==ids[i]}))
    return {ids,links,context:path.context}
  }
  if(direct.count)return {
    mode:reverse?'reverse':'forward',
    total:direct.count,paths:direct.paths.map(orient)
  }
  // No directed chain in either direction. Minimize hops for a reading comparison,
  // then prefer fewer changes of direction and fewer contextual links.
  const hops=new Map([[b,0]]),queue=[b]
  for(const id of queue)for(const e of index.get(id)){
    if(!hops.has(e.id)){hops.set(e.id,hops.get(id)+1);queue.push(e.id)}
  }
  if(!hops.has(a))return {mode:'missing',total:0,paths:[]}
  const byDir=new Map()
  function bridge(id,prev){
    if(id===b)return {ids:[b],links:[],turns:0,context:0}
    const key=id+'/'+prev
    if(byDir.has(key))return byDir.get(key)
    const candidates=[]
    for(const edge of index.get(id)){
      if(hops.get(edge.id)!==hops.get(id)-1)continue
      const rest=bridge(edge.id,edge.side)
      candidates.push({ids:[id,...rest.ids],links:[edge,...rest.links],
        turns:rest.turns+Number(!!prev&&prev!==edge.side),
        context:rest.context+Number(!edge.solid)})
    }
    const pick=candidates.sort((x,y)=>x.turns-y.turns||rank(x,y))[0]
    byDir.set(key,pick)
    return pick
  }
  return {mode:'compare',total:1,paths:[orient(bridge(a,''))]}
}
export function journeyType(mode,path){
  if(mode==='reverse')return path.context?'逆向对读':'逆向追溯'
  if(mode==='compare')return '跨分支对读'
  if(mode==='same')return '单点学习'
  if(mode==='missing')return '暂无记录'
  return path.context?'关联路线':'技术传承'
}
export function journeyExplanation(mode,path){
  if(mode==='compare')return '已收录的关系中没有贯通两点的单向演进链。下图是用于对比学习的最短关联路线，箭头仍按技术的原始关联方向绘制。'
  if(mode==='reverse')return '这是从晚到早的回溯路线。按编号往前读，箭头保留原始方向。'+(path.context?'虚线表示评测或对读。':'')
  if(mode==='same')return '起点和终点相同。可以先读这个节点，或选择另一个终点继续探索。'
  if(mode==='missing')return '已收录的关系无法连接这两个节点。'
  if(path.context)return '这条路线含有评测或对读关系。虚线表示学习上的关联，不能据此推断直接继承。'
  return '实线表示采用或演进。节点年份取所列事件或论文首次公开时间。'
}
export function journeySteps(path,events,refs){
  return path.ids.map((k,i)=>{
    const e=events[k], incoming=path.links[i-1]
    return {e,i,source:refs[e.primary],incoming,
      bridge:incoming?events[incoming.from].short+' → '+events[incoming.to].short+'　'+incoming.why:''}
  })
}
export function journeyMarkdown(steps,mode,path){
  const title=steps[0].e.short+(steps.length>1?' 至 '+steps.at(-1).e.short:'')
  const md=['# '+title+' · 学习路线','',journeyType(mode,path)+'　｜　'+steps.length+' 个节点','',journeyExplanation(mode,path),'',
    steps.map(s=>'['+s.e.short+'](#n-'+s.e.id+')').join('　/　'),'']
  for(const {e,i,source,incoming,bridge} of steps){
    md.push('<a id="n-'+e.id+'"></a>','','## '+(i+1)+'　'+e.short+' · '+e.year,'')
    if(incoming)md.push('**'+incoming.kind+'**　'+bridge,'')
    md.push('**要解决的问题**　'+e.problem,'','**改进与贡献**　'+e.advance,'',
      '**'+source.type+'**　['+source.title+']('+source.url+')　'+source.by+' · '+source.date,'',
      '**自测**　'+e.q,'','<details><summary>展开参考答案</summary>','',e.a,'','</details>','')
  }
  return md.join('\n')
}
