// One vertex per technology, one colored track per route on each edge.
// Positions in "layers" run from the selected start to the finish, including
// reverse reading. Each actual arrow still points from the earlier work to the later work.
export const compareColors=['#067f70','#395fd1','#ca5b17','#9250b6','#b5396a','#267a99']
export const compareDark=['#51dac0','#91b0ff','#ffad70','#cf9af7','#ff8db5','#66d5f5']
export function combineJourneys(result,events,selection,previous=new Map()){
  const picks=selection??result.paths.slice(0,compareColors.length).map((_,i)=>i)
  if(picks.length<2||picks.length>compareColors.length||new Set(picks).size!==picks.length)
    throw new Error('Choose two to six distinct routes')
  const nodes=new Map(),bundles=new Map(), reverse=result.mode==='reverse'
  // Keep a retained route's letter and color when the reader changes the group.
  const spare=new Set(compareColors.keys()),tones=new Map()
  for(const idx of picks){
    const prior=previous.get(idx)
    if(spare.delete(prior))tones.set(idx,prior)
  }
  for(const idx of picks)if(!tones.has(idx)&&spare.delete(idx))tones.set(idx,idx)
  const free=[...spare]
  const routes=picks.map((idx,i)=>{
    const path=result.paths[idx]
    if(!path)throw new Error('Unknown route')
    const tone=tones.get(idx)??free.shift()
    const lane={i,idx,path,tone,key:String.fromCharCode(65+tone),color:compareColors[tone],points:[],segments:[]}
    for(const [n,id] of path.ids.entries()){
      if(!nodes.has(id))nodes.set(id,{id,event:events[id],members:[],incoming:[],outgoing:[],before:0,after:0})
      const v=nodes.get(id)
      v.members.push(i)
      lane.points.push(v)
      if(!n)continue
      const prev=lane.points[n-1],key=prev.id+'>'+id
      if(!bundles.has(key)){
        const edge={key,a:prev,b:v,link:path.links[n-1],members:[]}
        prev.outgoing.push(edge)
        v.incoming.push(edge)
        bundles.set(key,edge)
      }
      const edge=bundles.get(key)
      edge.members.push(i);lane.segments.push(edge)
    }
    return lane
  })
  const start=routes[0].points[0],end=routes[0].points.at(-1)
  const ordered=[...nodes.values()].sort((a,b)=>a.event.date.localeCompare(b.event.date)*(reverse?-1:1))
  for(const v of ordered)for(const {b} of v.outgoing)b.before=Math.max(v.before+1,b.before)
  for(const v of ordered.slice().reverse())for(const {a} of v.incoming)a.after=Math.max(v.after+1,a.after)
  const last=end.before
  for(const v of ordered)v.rank=Math.round(last*v.before/(v.before+v.after))
  const labels=new Set(), frequency=new Map()
  for(const path of result.paths)for(const id of path.ids)frequency.set(id,(frequency.get(id)||0)+1)
  for(const route of routes){
    const inner=route.points.slice(1,-1)
    const unique=inner.filter(v=>frequency.get(v.id)===1)
    const own=unique.length?unique:inner.filter(v=>v.members.length===1)
    const names=own.length?own:inner.slice().sort((a,b)=>a.members.length-b.members.length||frequency.get(a.id)-frequency.get(b.id))
    let short=names.length?names[0].event.short:'直接相连'
    if(own.length>=2&&short.length+own[1].event.short.length<21)short+=' / '+own[1].event.short
    if(labels.has(short))short=inner.length?inner[0].event.short+' · '+inner.at(-1).event.short:short
    labels.add(short)
    route.label=short
  }
  const edges=[...bundles.values()]
  // Parallel strokes in a shared bundle have only one distinct neighbour.
  // Keep fork/merge meanings in chronological order even on a reverse journey.
  const junctions=[],forks=[],merges=[]
  for(const v of ordered){
    v.afterEdges=reverse?v.incoming:v.outgoing
    v.beforeEdges=reverse?v.outgoing:v.incoming
    v.fork=v.afterEdges.length>=2
    v.merge=v.beforeEdges.length>=2
    v.junction=v.fork?(v.merge?'both':'fork'):(v.merge?'merge':'')
    if(v.fork)forks.push(v)
    if(v.merge)merges.push(v)
    if(v.junction)junctions.push(v)
  }
  return {nodes,ordered,start,end,edges,routes,last,reverse,shared:ordered.filter(v=>v.members.length>1),junctions,forks,merges}
}

// Try the at most 720 lane permutations. Keep common stretches contiguous
// and keep the preferred route central when several permutations are equivalent.
function laneOrder(model){
  const n=model.routes.length
  const weights=new Map()
  for(const x of model.ordered.concat(model.edges))if(x.members.length>1&&x.members.length<n){
    const key=x.members.join(',')
    if(!weights.has(key))weights.set(key,{members:x.members,w:0})
    weights.get(key).w++
  }
  const grouped=[...weights.values()]
  let best=Infinity,order=[]
  const used=new Set(),slots=Array(n)
  function visit(k){
    if(k===n){
      let score=0
      for(const {members,w} of grouped){
        let lo=n,hi=-1
        for(const i of members){lo=Math.min(lo,slots[i]);hi=Math.max(hi,slots[i])}
        score+=w*(hi-lo+1-members.length)*100
      }
      score+=Math.abs(slots[0]-(n-1)/2)*5
      if(slots[1]>slots[0])score+=.2
      if(score<best){best=score;order=slots.slice()}
      return
    }
    for(let i=0;i<n;i++)if(!used.has(i)){
      slots[k]=i;used.add(i);visit(k+1);used.delete(i)
    }
  }
  visit(0)
  return order
}

export function layoutComparison(model,viewport=1200,print=false){
  const n=model.routes.length,cols=model.last+1
  const vertical=!print&&viewport<720
  const pad=print?32:vertical?13:20
  const gap=print?74:vertical?46:cols<=4?66:cols<=6?52:42
  const available=(viewport-2*pad-gap*(cols-1))/cols
  const cardW=print?177:vertical?Math.max(100,Math.min(163,Math.floor((viewport-2*pad-14*(Math.min(n,3)-1))/Math.min(n,3)))):Math.max(125,Math.min(183,Math.floor(available)))
  const cardH=print?104:vertical&&cardW<122?103:96
  const main=vertical?cardH:cardW, across=vertical?cardW:cardH
  const step=across+(print?47:vertical?16:n<=3?41:25)
  const order=laneOrder(model)
  const groups=Array.from({length:cols},()=>[])
  for(const v of model.ordered)groups[v.rank].push(v)
  // Pass-through lanes occupy their own slot so a long edge never cuts through a node.
  for(const edge of model.edges){
    edge.route=[edge.a]
    for(let rank=edge.a.rank+1;rank<edge.b.rank;rank++){
      const point={rank,members:edge.members,pass:true}
      edge.route.push(point)
      groups[rank].push(point)
    }
    edge.route.push(edge.b)
  }
  const mean=members=>members.reduce((sum,i)=>sum+order[i],0)/members.length
  const spacing=p=>p.pass?Math.max(13,p.members.length*8+6):across
  const span=2*pad+main*cols+gap*(cols-1)
  let low=Infinity,high=-Infinity
  for(const g of groups){
    g.sort((a,b)=>mean(a.members)-mean(b.members))
    let cursor=0
    const blocks=[]
    // Isotonic projection maintains minimum separation even for non-contiguous memberships.
    for(let k=0;k<g.length;k++){
      const v=g[k]
      v.offset=cursor+spacing(v)/2
      cursor+=spacing(v)+(vertical?13:16)
      blocks.push({i:k,j:k,count:1,center:step*mean(v.members)-v.offset})
      while(blocks.length>1&&blocks.at(-2).center>blocks.at(-1).center){
        const b=blocks.pop(),a=blocks.at(-1)
        a.center=(a.center*a.count+b.center*b.count)/(a.count+b.count)
        a.count+=b.count;a.j=b.j
      }
    }
    for(const block of blocks)for(let k=block.i;k<=block.j;k++){
      const v=g[k]
      v.cross=v.offset+block.center
      low=Math.min(low,v.cross-spacing(v)/2)
      high=Math.max(high,v.cross+spacing(v)/2)
    }
  }
  const crossSize=Math.ceil(high-low+2*pad)
  const width=vertical?Math.max(viewport-1,crossSize):Math.max(span,viewport-1)
  const height=vertical?span:Math.max(print?290:250,crossSize)
  for(const g of groups)for(const v of g){
    const axis=(v.rank-(cols-1)/2)*(main+gap)
    const offset=v.cross-(high+low)/2
    v.x=width/2+(vertical?offset:axis)
    v.y=height/2+(vertical?axis:offset)
    v.lanes=v.members.slice().sort((a,b)=>order[a]-order[b])
  }
  function port(v,side,lane,inset){
    const members=v.lanes
    const delta=members.indexOf(lane)-(members.length-1)/2
    const stride=v.pass?8:Math.min(print?24:21,(across-22)/Math.max(1,members.length-1))
    const offset=delta*stride
    const d=side*(main/2+inset)
    return [v.x+(vertical?offset:d),v.y+(vertical?d:offset)]
  }
  const tracks=[]
  for(const edge of model.edges)for(const i of edge.members){
    const backwards=edge.link.back
    const dir=backwards?-1:1
    const parts=backwards?edge.route.slice().reverse():edge.route
    let d=''
    for(let k=1;k<parts.length;k++){
      const a=parts[k-1],b=parts[k]
      const [x,y]=port(a,dir,i,a.pass?0:1)
      const [u,v]=port(b,-dir,i,b.pass?0:2.5)
      d+=(k===1?'M':'L')+x+' '+y
      d+=vertical?`C${x} ${(y+v)/2} ${u} ${(y+v)/2} ${u} ${v}`:`C${(x+u)/2} ${y} ${(x+u)/2} ${v} ${u} ${v}`
    }
    tracks.push({i,d,edge})
  }
  return {width,height,vertical,cardW,cardH,tracks}
}
