// Each link is editorially assigned. Do not derive prerequisites by sorting the reading list.
const {relations,relationNote}=JSON.parse($('#content').textContent)
const network=indexRelations(all,relations)
const trace={id:'',mode:'time',only:false,past:[],near:new Map()}
const traceBar=$('#traceBar'), traceFoot=$('#traceFoot'), scroller=$('#scroller'), graph=$('#lineage')
const smallMap=()=>root.clientWidth<=900
const traceDot=id=>$('.dot[data-id="'+id+'"]',chart)
function jumpButton(e){
 const links=network.get(e.id),n=links.filter(r=>r.side==='pre').length
 return `<button class="jumpTrace" data-trace="${e.id}">${I('multi')}多级脉络<span>相邻前置 ${n}　相邻后续 ${links.length-n}</span>${I('right')}</button><div class="endpoint-actions"><button class="control" data-from="${e.id}">${I('route')}设为起点</button><button class="control" data-to="${e.id}">${I('target')}设为终点</button></div>`
}
function readingLinks(e){
 const links=network.get(e.id),more=e.rel.filter(k=>!links.some(r=>r.id===k))
 return ['pre','post'].map(side=>{
   const a=links.filter(r=>r.side===side)
   if(!a.length)return ''
   return `<h3 class="${side} side-head">${side==='pre'?'前置与背景':'后续与应用'}</h3>
    <div class="relReading">${a.map(r=>`<button data-id="${r.id}" class="${side}"><strong>${E[r.id].short}</strong><small>${r.kind}</small><span>${r.why}</span>${I('right')}</button>`).join('')}</div>`
 }).join('')+(more.length?`<h3>相关阅读</h3><div class="tags">${more.map(k=>`<button class="pill" data-id="${k}">${E[k].short}${I('right')}</button>`).join('')}</div>`:'')
}
function appendReason(e){
 const link=trace.near.get(e.id)
 if(link){
   $('.tail',peek).insertAdjacentHTML('beforebegin',`<div class="whyTip ${link.side}"><b>${link.kind} · ${E[link.from].short} → ${E[link.to].short}</b>${link.why}</div>`)
 }else if(trace.id===e.id){
   $('.tail',peek).lastElementChild.textContent='再次点击看详情'
 }
}
// The URL can reopen a view without changing the user's bookmarks or progress.
function rememberTrace(){
 try{
  const options=trace.mode==='route'?journeyHash():trace.mode==='multi'?levelHash():(trace.only?'&direct=1':'')
  const hash=trace.id?'#'+trace.mode+'='+trace.id+options:''
  if(location.hash!==hash)history.replaceState(null,'',location.href.split('#')[0]+hash)
 }catch{}
}
function restoreTrace(){
 const key=new URLSearchParams(location.hash.slice(1))
 if(key.has('route')&&network.has(key.get('route'))){
   restoreComparison(key)
   openJourney(key.get('route'),network.has(key.get('to'))?key.get('to'):'sweagent',Number(key.get('alt')))
   return
 }
 const mode=key.has('multi')?'multi':key.has('graph')?'graph':'time',id=key.get(mode)
 if(!network.has(id)){stopTrace();return}
 if(state.page!=='map')navigate('map')
 if(mode==='multi')readLevelHash(key)
 else trace.only=key.get('direct')==='1'
 visit(id,mode,false)
}
window.addEventListener('hashchange',restoreTrace)
function stopTrace(){
 if(!trace.id)return
 trace.id='';trace.mode='time';trace.only=false;trace.past=[];trace.near.clear()
 resetLevels()
 drawTrace()
 rememberTrace()
}
function visit(id,mode=trace.mode,push=true){
 if(!network.has(id))return
 if(push&&trace.id&&id!==trace.id)trace.past.push({id:trace.id,mode:trace.mode,only:trace.only,levels:{...levelChoice}})
 if(trace.past.length>80)trace.past.shift()
 trace.id=id;trace.mode=mode
 const links=network.get(id).filter(r=>r.solid||!(mode==='multi'?multiOnly():trace.only))
 trace.near=new Map(links.map(r=>[r.id,r]))
 drawTrace()
 rememberTrace()
 const expanded=overview.classList.contains('expanded')
 if(expanded)overview.scrollTop=0
 if(mode==='time'&&scroller.scrollWidth>scroller.clientWidth){
   const rect=traceDot(id).getBoundingClientRect(),frame=scroller.getBoundingClientRect()
   scroller.scrollLeft+=(rect.left+rect.right)/2-frame.left-(frame.width+$('.lane',chart).offsetWidth)/2
 }
 const y=overview.getBoundingClientRect(),h=$('#top').offsetHeight
 if(!expanded&&(y.top<h||y.bottom>innerHeight-6))scrollTo(0,Math.max(0,scrollY+y.top-h-12))
}
function handleTrace(button){
 const {trace:target,mode,hop,act,id}=button.dataset
 if(handleJourneyAction(button))return true
 if(handleLevelAction(button))return true
 if(target){
   if(drawer.open)drawer.close()
   if(state.page!=='map')navigate('map')
   visit(target,'multi')
   return true
 }
 if(mode){
   if(mode==='time'&&!trace.id)return true
   if(!trace.id&&!filtered.length){toast('当前没有匹配的节点，请调整筛选条件');return true}
   const first=trace.id||(state.query||state.t||state.era!==-1?filtered[0].id:'react')
   visit(first,mode)
   return true
 }
 if(hop){
   const keyboard=button.matches(':focus-visible')
   visit(hop)
   if(keyboard)$('#lineage .core-title')?.focus({preventScroll:true})
   return true
 }
 if(act==='exit-trace'){stopTrace();return true}
 if(act==='trace-back'){
   if(trace.past.length){
      const prior=trace.past.pop()
      levelChoice=prior.levels
      trace.only=prior.only
      visit(prior.id,prior.mode,false)
   }
   return true
 }
 if(act==='restore-links'){trace.only=false;visit(trace.id);return true}
 if(button.classList.contains('dot')&&id&&id!==trace.id){
   visit(id,!trace.id&&smallMap()?'graph':'time')
   return true
 }
 return false
}
traceBar.addEventListener('change',event=>{
 if(event.target.id!=='traceOnly')return
 if(trace.mode==='multi')levelChoice.direct=event.target.checked
 else trace.only=event.target.checked
 visit(trace.id)
 $('#traceOnly').focus({preventScroll:true})
})
function drawTrace(){
 hideTip()
 const active=!!trace.id, branch=trace.mode==='graph',multi=trace.mode==='multi'
 overview.classList.toggle('tracing',active)
 overview.classList.toggle('branching',branch)
 $$('.map-mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===trace.mode))
 overview.classList.toggle('multilevel',multi)
 const isRoute=trace.mode==='route'
 overview.classList.toggle('navigating',isRoute)
 $('.map-heading h2',overview).textContent=isRoute?'技术演进路径':'技术演进全景'
 view.hidden=isRoute
 journey.hidden=!isRoute
 if(bench.selecting)placeInline()
 if(!isRoute)closeStopList()
 scroller.hidden=branch||multi||isRoute
 multiView.hidden=!multi
 if(!multi)clearLevelView()
 graph.hidden=!branch
 traceBar.hidden=traceFoot.hidden=!active||isRoute
 $('.map-foot').hidden=active
 $('.tip',overview).hidden=active
 if(isRoute){renderJourney();return}
 const marks=$$('.dot',chart)
 for(const el of marks){
   const k=el.dataset.id,r=trace.near.get(k)
   el.classList.toggle('focus-dot',k===trace.id)
   el.classList.toggle('pre',r?.side==='pre')
   el.classList.toggle('post',r?.side==='post')
   el.classList.toggle('peer',!!r)
   el.classList.toggle('indirect',!!r&&!r.solid)
   el.setAttribute('aria-pressed',k===trace.id)
   el.setAttribute('aria-label',[(k===trace.id?'当前节点':r?(r.side==='pre'?'前置与背景':'后续与应用')+' · '+r.kind:''),E[k].date,E[k].short,r?.why||E[k].title].filter(Boolean).join(' · '))
 }
 $('.wires',chart)?.remove()
 if(!active){
   traceBar.replaceChildren();graph.replaceChildren();traceFoot.replaceChildren()
   dim()
   return
 }
 const e=E[trace.id], pre=[...trace.near.values()].filter(r=>r.side==='pre'), post=[...trace.near.values()].filter(r=>r.side==='post')
 const prev=E[trace.past.at(-1)?.id]
 traceBar.innerHTML=`<div class="trace-left">
   <button class="sq trace-back" aria-label="返回上一个节点" data-act="trace-back" title="${prev?'返回 '+prev.short:'暂无上一个节点'}" ${prev?'':'disabled'}>${I('left')}</button>
   ${multi?centerPicker(e):`<button class="active-name" data-id="${e.id}" title="打开节点详情"><time>${e.year}</time>${e.short}</button>`}
   <div class="sides" aria-live="polite"><span class="pre"><i></i>前置与背景 <b>${pre.length}</b></span><span class="post"><i></i>后续与应用 <b>${post.length}</b></span></div>
  </div><div class="trace-ops">
   <label class="only"><input type="checkbox" id="traceOnly" ${(multi?multiOnly():trace.only)?'checked':''}>仅看技术传承</label>
   <button class="control trace-detail" data-id="${e.id}">节点详情 ${I('right')}</button>
   <button class="sq exit" data-act="exit-trace" title="退出追踪 (Esc)" aria-label="退出追踪">${I('close')}</button>
  </div>`
 if(multi){
    graph.replaceChildren()
    renderLevels()
    return
 }
 const names=trace.past.slice(-3).map(k=>esc(E[k.id].short))
 const legend=`<span><i class="solidLine"></i>采用或演进</span>${trace.only?'':'<span><i class="dashLine"></i>评测或对读</span>'}`
 traceFoot.innerHTML=`<div class="trace-key">${legend}<button data-act="about" aria-label="关系说明">${I('info')}</button></div>${!trace.near.size?'<button class="more-links" data-act="restore-links">这里仅有评测或对读关系，显示全部</button>':names.length?`<span class="trail">最近浏览　${names.join('　/　')}</span>`:`<span class="trail">${branch?'点击两侧节点，继续沿线学习':'悬停看关联原因，点击节点继续追踪'}</span>`}`
 if(branch)renderBranches(e,pre,post)
 else{graph.replaceChildren();place(true)}
}
function sideColumn(side,links){
 const before=side==='pre'
 const missing=network.get(trace.id).some(e=>e.side===side)
 const message=missing?'<button data-act="restore-links" class="more-links">显示评测与对读</button>':'本图暂无'+(before?'更早的关联节点':'后续关联节点')
 return `<div class="branch-list ${side}">
   <h3>${before?'前置与背景':'后续与应用'} <b>${links.length}</b></h3>
   ${links.length?links.map(r=>{
      const peer=E[r.id]
      return `<button class="branch-item${r.solid?'':' indirect'}" data-hop="${peer.id}" aria-label="${peer.short}，${r.kind}，${r.why}"><span class="branch-label">
      <time>${peer.year}</time><strong>${peer.short}</strong><small>${r.kind}</small></span><span class="branch-why">${r.why}</span></button>`
    }).join(''):`<div class="empty-rel">${message}</div>`}
  </div>`
}
function renderBranches(e,pre,post){
 graph.innerHTML=`${sideColumn('pre',pre)}
   <div class="core-wrap"><article class="core">
    <div class="core-type">${I(T[e.t].icon)}${T[e.t].name}<time>${date(e)}</time></div>
    <button class="core-title" data-id="${e.id}">${e.short}</button>
    <p>${e.summary}</p>
    <button class="core-read" data-id="${e.id}">学习这个节点 ${I('right')}</button>
   </article></div>
   ${sideColumn('post',post)}`
 drawBranches()
}
function wire(key,link,path,tip,angle,halo){
 const [x,y]=tip
 const attr='d="'+path+'" fill="none" stroke-linecap="round"'
 const under=halo?`<path ${attr} stroke="var(--paper)" stroke-width="5.5" opacity=".94"/>`:''
 return `<g data-peer="${key}" class="${link.side}${link.solid?'':' indirect'}">${under}
   <path ${attr} stroke="currentColor" stroke-width="${link.solid?2.15:1.8}" ${link.solid?'':'stroke-dasharray="5 5"'}/>
   <path d="M1 0 -8 -4 -6 0 -8 4Z" fill="currentColor" transform="translate(${x} ${y}) rotate(${angle})"/>
  </g>`
}
function renderWires(host,paths){
 $('.wires',host)?.remove()
 if(paths.length)host.insertAdjacentHTML('afterbegin',`<svg class="wires" aria-hidden="true" width="${host.clientWidth}" height="${host.clientHeight}">${paths.join('')}</svg>`)
}
function drawBranches(){
 if(graph.hidden||!trace.id||!$('.core',graph))return
 if(graph.clientWidth<760){renderWires(graph,[]);return}
 const center=$('.core',graph).getBoundingClientRect(), rect=graph.getBoundingClientRect()
 const paths=[]
 for(const side of ['pre','post']){
   const peers=$$('.'+side+' .branch-item',graph)
   const before=side==='pre', pitch=Math.min(22, (center.height-42)/Math.max(1,peers.length-1))
   peers.forEach((b,i)=>{
     const link=trace.near.get(b.dataset.hop), pt=b.getBoundingClientRect()
     const edge=center.top+center.height/2+pitch*(i-(peers.length-1)/2)
     const x1=(before?pt.right:center.right)-rect.left+1, x2=(before?center.left:pt.left)-rect.left-2
     const y1=(before?pt.top+pt.height/2:edge)-rect.top, y2=(before?edge:pt.top+pt.height/2)-rect.top
     const d=.47*(x2-x1)
     paths.push(wire(link.id,link,`M${x1} ${y1} C${x1+d} ${y1} ${x2-d} ${y2} ${x2} ${y2}`,[x2,y2],0,false))
   })
 }
 renderWires(graph,paths)
}
function drawTimeEdges(){
 if(!trace.id||scroller.hidden||!chart.offsetWidth)return
 const frame=chart.getBoundingClientRect(),paths=[]
 const at=k=>{
   const el=traceDot(k).getBoundingClientRect()
   return [el.left+el.width/2-frame.left,el.top+el.height/2-frame.top]
 }
 const vector=(x,y)=>{const d=Math.hypot(x,y)||1;return [x/d,y/d]}
 const nodes=[...trace.near.values()].sort((a,b)=>Number(a.solid)-Number(b.solid))
 const clearance=34
 for(const r of nodes){
   const [x,y]=at(r.from),[tx,ty]=at(r.to)
   const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy)
   const same=Math.abs(dy)<1
   const height=same?Math.min(32,9+Math.abs(dx)*.096):0
   const sign=dx<0?-1:1
   const side=sign*Math.max(clearance,Math.abs(dx)*.36)
   const [sx,sy]=same?vector(dx*.23,height):dy<0?vector(side,-7):vector(dx*.34,dy*.28)
   const [ex,ey]=same?vector(dx*.23,-height):dy>0?vector(side,7):vector(dx*.34,dy*.28)
   const p=x+sx*(r.side==='pre'?8:11),q=y+sy*(r.side==='pre'?8:11)
   const x2=tx-ex*(r.side==='pre'?12:9),y2=ty-ey*(r.side==='pre'?12:9)
   const len=same?Math.max(9,Math.hypot(dx*.23,height)-6):Math.max(24,Math.min(dist*.42,Math.hypot(dx*.34,dy*.31)))
   const path=`M${p} ${q} C${p+len*sx} ${q+len*sy} ${x2-len*ex} ${y2-len*ey} ${x2} ${y2}`
   paths.push(wire(r.id,r,path,[x2,y2],Math.atan2(ey,ex)*180/Math.PI,true))
 }
 renderWires(chart,paths)
}
// Follow the active edge on hover and keyboard focus, including when several branches cross.
function followEdge(el){
 const k=el?.closest?.('.dot,.branch-item'), id=k?.dataset.hop||k?.dataset.id
 for(const w of $$('.wires',overview)){
   w.classList.toggle('spot',trace.near.has(id))
   for(const line of $$('g',w))line.classList.toggle('lit',line.dataset.peer===id)
 }
}
for(const type of ['pointerover','focusin'])overview.addEventListener(type,e=>{if(trace.id)followEdge(e.target)})
for(const type of ['pointerleave','focusout'])overview.addEventListener(type,()=>{if(trace.id)followEdge(null)})
const reflow=new ResizeObserver(()=>{
 if(!trace.id)return
 if(trace.mode==='graph')drawBranches()
 else if(chart.clientWidth)place(true)
})
reflow.observe(graph)
reflow.observe(chart)
