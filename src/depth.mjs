export function indexRelations(events,relations) {
  const index=new Map(events.map(e=>[e.id,[]]))
  for(const r of relations){
    const solid=['演进','采用'].includes(r.kind)
    index.get(r.to).push({...r,solid,side:'pre',id:r.from})
    index.get(r.from).push({...r,solid,side:'post',id:r.to})
  }
  const dates=new Map(events.map(e=>[e.id,e.date]))
  for(const links of index.values())links.sort((a,b)=>Number(b.solid)-Number(a.solid)||dates.get(a.id).localeCompare(dates.get(b.id)))
  return index
}

// The editable edge list runs from an earlier event to a later one.
// Depth counts hops, including in a diamond where several paths reach the same event.
export function collectLineage(rootId, network, events, choice, strict) {
  const nodes = new Map(), edges = [], sides = {}
  function add(id, side, depth) {
    const v = {id, side, depth, event:events[id], incoming:[], outgoing:[], rank:0}
    nodes.set(id, v)
    return v
  }
  const center = add(rootId, 'focus', 0)
  for (const side of ['pre','post']) {
    const distances = new Map([[rootId,0]]), queue = [rootId], allowed = []
    let max = 0
    for (const id of queue) {
      const next = distances.get(id) + 1
      for (const link of network.get(id)) {
        if (link.side !== side || (strict && !link.solid)) continue
        allowed.push({link,next})
        if (distances.has(link.id)) continue
        distances.set(link.id, next)
        queue.push(link.id)
        max = next
      }
    }
    const depth = choice[side] === 'all' ? max : Math.max(0,Math.min(max,choice[side]))
    let count = 0
    for (const [id,steps] of distances) {
      if (!steps || steps>depth) continue
      add(id,side,steps)
      count++
    }
    // Keep every edge reached within the requested number of steps, not just a spanning tree.
    for (const {link,next} of allowed) {
      // Full expansion also retains edges between equally distant outermost nodes.
      if (choice[side]!=='all' && next>depth) continue
      const edge = {key:link.from+'-'+link.to, side, link, a:nodes.get(link.from), b:nodes.get(link.to)}
      edge.a.outgoing.push(edge)
      edge.b.incoming.push(edge)
      edges.push(edge)
    }
    sides[side]={count,max,depth}
  }
  const chronological = [...nodes.values()].sort((a,b)=>a.event.date.localeCompare(b.event.date))
  // Draw long alternate paths left-to-right, but label each card by its true minimum hop count.
  for (const v of chronological) if (v.side==='post') {
    v.rank=Math.max(...v.incoming.map(e=>e.a.rank))+1
  }
  for (const v of chronological.slice().reverse()) if (v.side==='pre') {
    v.rank=Math.min(...v.outgoing.map(e=>e.b.rank))-1
  }
  return {nodes, center, chronological, edges, sides, strict}
}

// Pick a continuous study route. Prefer technical inheritance to contextual links,
// and prefer the longer route when the number of contextual links is equal.
export function studyRoute(model, pick) {
  const {center, nodes} = model
  function best(start, sign, stop) {
    const cache=new Map()
    function walk(v) {
      if (v===stop) return {cost:0, line:[]}
      if (cache.has(v)) return cache.get(v)
      const candidates = sign>0 ? v.outgoing : v.incoming
      let winner = candidates.length || stop ? null : {cost:0,line:[]}
      for (const edge of candidates) {
        const next=sign>0?edge.b:edge.a
        const rest=walk(next)
        if (!rest) continue
        const cost=rest.cost+(edge.link.solid?0:1)
        const line=sign>0?[edge,...rest.line]:[...rest.line,edge]
        if (!winner || cost<winner.cost || (cost===winner.cost && line.length>=winner.line.length))
          winner={cost,line}
      }
      cache.set(v,winner)
      return winner
    }
    return walk(start)?.line || []
  }
  const chosen=pick && typeof pick==='object' && pick.link ? pick : null
  const before=chosen?.a || nodes.get(pick) || center
  const after=chosen?.b || before
  const viaPre = before.side==='pre'
  const viaPost = after.side==='post'
  const line=[
    ...best(viaPre?before:center,-1),
    ...(viaPre && after!==center ? best(after,1,center) : []),
    ...(viaPost && before!==center ? best(before,-1,center) : []),
    ...(chosen?[chosen]:[]),
    ...best(viaPost?after:center,1)
  ]
  // A selected edge on the earlier side belongs before the path from its target to the center.
  line.sort((a,b)=>a.a.rank-b.a.rank)
  return {line,points:line.length?[line[0].a,...line.map(x=>x.b)]:[center]}
}

export function positionLineage(model, viewportWidth, forPrint=false) {
  const {nodes,edges,center}=model
  const vertical=viewportWidth<680
  const min=Math.min(...[...nodes.values()].map(v=>v.rank))
  const max=Math.max(...[...nodes.values()].map(v=>v.rank))
  const groups=Array.from({length:max-min+1},()=>[])
  const count=groups.length
  const gap=vertical?28:count>=7?38:count>=5?48:66
  const width=forPrint?190:vertical ? Math.min(172,Math.max(118,Math.floor((viewportWidth-42)/2))) :
    Math.max(128,Math.min(count>=5?158:192,Math.floor((viewportWidth-44-(count-1)*gap)/count)))
  const height=vertical?70:width<146?76:80
  const primary=vertical?height:width, cross=vertical?width:height
  function attach(v){
    v.left=[];v.right=[]
    groups[v.rank-min].push(v)
    return v
  }
  model.chronological.forEach(attach)
  // An edge that skips a column gets a private lane through that column.
  for(const e of edges){
    const route=[e.a]
    for(let r=e.a.rank+1;r<e.b.rank;r++)route.push(attach({rank:r,dummy:true}))
    route.push(e.b)
    for(let i=1;i<route.length;i++){
      route[i-1].right.push(route[i])
      route[i].left.push(route[i-1])
    }
    e.route=route
  }
  const reverse=groups.slice().reverse()
  const average=(list,prop)=>list.reduce((s,v)=>s+v[prop],0)/list.length
  const setOrder=g=>g.forEach((v,i)=>v.order=(i+.5)/g.length)
  groups.forEach(setOrder)
  for(let pass=0;pass<8;pass++){
    const dir=pass%2?'right':'left'
    for(const g of pass%2?reverse:groups){
      for(const v of g)v.weight=v[dir].length?average(v[dir],'order'):v.order
      g.sort((a,b)=>a.weight-b.weight||a.order-b.order)
      setOrder(g)
    }
  }
  const sparse=groups.every(g=>g.length<=3)
  const separation=vertical?14:sparse?55:20
  for(const g of groups){
    let total=0
    for(const v of g){
      const span=v.dummy?18:cross+separation
      v.offset=total+span/2
      total+=span
    }
    for(const v of g)v.cross=v.base=v.offset-total/2
  }
  // Project the preferred neighbor coordinates onto non-overlapping slots.
  for(let pass=0;pass<8;pass++){
    for(const group of pass%2?reverse:groups){
      if(group[0]===center)continue
      const pool=[]
      for(let i=0;i<group.length;i++){
        const v=group[i], near=v.left.concat(v.right)
        const target=.84*average(near,'cross')+.16*v.base-v.offset
        pool.push({first:i,last:i,n:1,y:target})
        while(pool.length>1&&pool.at(-1).y<pool.at(-2).y){
          const b=pool.pop(),a=pool.at(-1)
          a.y=(a.y*a.n+b.y*b.n)/(a.n+b.n)
          a.n+=b.n;a.last=b.last
        }
      }
      for(const band of pool)for(let i=band.first;i<=band.last;i++)group[i].cross=group[i].offset+band.y
    }
  }
  const points=groups.flat()
  const margin=vertical?14:22
  const bound=Math.max(...points.map(v=>Math.abs(v.cross)+(v.dummy?2:cross/2))) + margin
  const extent=(primary+gap)*count-gap+2*margin
  const w=Math.max(vertical?Math.ceil(bound*2):extent,viewportWidth-2)
  const h=Math.max(vertical?extent:Math.ceil(bound*2),vertical?260:294)
  for(const v of points){
    const a=(v.rank-min-(count-1)/2)*(primary+gap)
    v.x=w/2+(vertical?v.cross:a)
    v.y=h/2+(vertical?a:v.cross)
  }
  function port(v,dir,neighbor){
    const group=dir>0?v.right:v.left
    const i=group.slice().sort((a,b)=>a.cross-b.cross).indexOf(neighbor)
    const spread=(i-(group.length-1)/2)*Math.min(13,(cross-30)/Math.max(1,group.length-1))
    const d=dir*primary/2
    return vertical?[v.x+spread,v.y+d]:[v.x+d,v.y+spread]
  }
  for (const e of edges){
    let path=''
    for(let i=1;i<e.route.length;i++){
      const p=e.route[i-1],q=e.route[i]
      const [x,y]=port(p,1,q),[u,v]=port(q,-1,p)
      const u2=u-(!vertical&&!q.dummy?2:0),v2=v-(vertical&&!q.dummy?2:0)
      path+=(i===1?'M':'L')+x+' '+y
      path+=vertical?`C${x} ${(y+v)/2} ${u2} ${(y+v)/2} ${u2} ${v2}`:
                     `C${(x+u)/2} ${y} ${(x+u)/2} ${v2} ${u2} ${v2}`
    }
    e.path=path
  }
  return {vertical,width,height,w,h}
}
