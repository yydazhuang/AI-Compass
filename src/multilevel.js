// Multi-level graph: its traversal choices are independent of the single-hop view.
const multiView=$('#multiView'), port=$('#multiPort'), surface=$('#multiSurface'), scene=$('#multiScene')
const levelControls=$('#depthControls'), pathReader=$('#pathReader')
const levelDefaults=()=>({pre:5,post:2,direct:null})
let levelChoice=levelDefaults(), levelGraph=null, layout=null, magnification=1, zoomStyle='auto', inspected=null
const multiOnly=()=>levelChoice.direct??(trace.only||network.get(trace.id).some(r=>r.solid))
function downloadLineage(){
 const copy=collectLineage(trace.id,network,E,levelChoice,multiOnly())
 const svg=renderLineageSVG(copy)
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 link.download=E[trace.id].short+'-技术脉络-前'+copy.sides.pre.depth+'-后续-'+copy.sides.post.depth+'.svg'
 document.body.appendChild(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function resetLevels(){levelChoice=levelDefaults()}
function levelHash(){
 return '&pre='+levelChoice.pre+'&post='+levelChoice.post+'&direct='+Number(multiOnly())
}
function readLevelHash(params){
 resetLevels()
 for(const side of ['pre','post']){
  const n=params.get(side)
  if(n==='all')levelChoice[side]=n
  else if(n!==null&&/^\d{1,3}$/.test(n))levelChoice[side]=Math.min(all.length,+n)
 }
 if(params.has('direct'))levelChoice.direct=params.get('direct')==='1'
}
function clearLevelView(){
 if(!levelGraph)return
 levelGraph=null;layout=null;inspected=null
 scene.replaceChildren();pathReader.replaceChildren();levelControls.replaceChildren()
}
function centerPicker(e){
 return `<select id="centerPicker" aria-label="切换中心节点" title="切换中心节点">${themes.map(t=>`<optgroup label="${t.name}">${all.filter(n=>n.t===t.key).map(n=>`<option value="${n.id}" ${n.id===e.id?'selected':''}>${n.year}　${n.short}</option>`).join('')}</optgroup>`).join('')}</select>`
}
traceBar.addEventListener('change',ev=>{
 if(ev.target.id==='centerPicker'){visit(ev.target.value,'multi');$('#centerPicker').focus({preventScroll:true})}
})
function depthField(side,name){
 const {depth,max}=levelGraph.sides[side], disabled=!max?'disabled':''
 const setting=levelChoice[side]==='all'&&max?'all':depth
 const items=Array.from({length:max+1},(_,i)=>[i,i+' 层'])
 if(max)items.push(['all','全部'])
 return `<div class="depthField ${side}"><label for="depth-${side}">${name}</label>
  <div class="depthStep">
   <button data-step="${side}" data-by="-1" aria-label="减少${name}层级" ${depth?'':'disabled'}>−</button>
   <select id="depth-${side}" aria-label="${name}层级" data-depth="${side}" ${disabled}>${opts('',items,setting)}</select>
   <button data-step="${side}" data-by="1" aria-label="增加${name}层级" ${depth<max?'':'disabled'}>+</button>
  </div></div>`
}
function controls(){
 const {pre,post}=levelGraph.sides
 levelControls.innerHTML=depthField('pre','前置')+depthField('post','后续')+`<div class="levelPresets">
   <button data-range="all" title="按当前关系类型展开所有层级" ${(!pre.max||levelChoice.pre==='all')&&(!post.max||levelChoice.post==='all')?'disabled':''}>全部展开</button>
   <button data-range="one" title="只显示直接相邻的节点" ${pre.depth===Math.min(1,pre.max)&&post.depth===Math.min(1,post.max)&&levelChoice.pre!=='all'&&levelChoice.post!=='all'?'disabled':''}>仅一层</button>
 </div>`
 $('.sides',traceBar).innerHTML=`<span class="pre"><i></i>前置 <b>${pre.count}</b></span><span class="post"><i></i>后续 <b>${post.count}</b></span>`
 const legend=`<span><i class="solidLine"></i>采用或演进</span>${levelGraph.strict?'':'<span><i class="dashLine"></i>评测或对读</span>'}`
 const extra=levelGraph.strict&&network.get(trace.id).some(l=>!l.solid&&levelGraph.sides[l.side].max<=1)
 const hint=extra?'<button data-range="mixed" class="more-links">含评测与对读，查看更多分支</button>':'<span class="trail">拖动平移 · 点击连线看原因 · 点击节点换中心</span>'
 traceFoot.innerHTML=`<div class="trace-key">${legend}<button data-act="about" aria-label="多级脉络说明">${I('info')}</button></div><span class="levelCount" aria-live="polite">${levelGraph.nodes.size}${unit(levelGraph.nodes.size,' 个节点')} · ${levelGraph.edges.length}${unit(levelGraph.edges.length,' 条连线')}</span>${hint}<button class="control export-flow" data-export="flow" title="导出所有已展开的节点和连线">${I('down')}导出全图 SVG</button>`
}
function renderLevels(){
 levelGraph=collectLineage(trace.id,network,E,levelChoice,multiOnly())
 inspected=null; zoomStyle=levelChoice.pre==='all'&&levelChoice.post==='all'?'fit':'auto'
 controls()
 layoutLevels()
}
function changeLevels(changes,focus){
 Object.assign(levelChoice,changes)
 hideTip();renderLevels();rememberTrace()
 if(focus){
  const control=$(focus,levelControls)
  if(control?.disabled&&control.dataset.step)$('#depth-'+control.dataset.step).focus({preventScroll:true})
  else control?.focus({preventScroll:true})
 }
}
levelControls.addEventListener('change',ev=>{
 const side=ev.target.dataset.depth
 if(!side)return
 changeLevels({[side]:ev.target.value==='all'?'all':+ev.target.value},'#depth-'+side)
})
function handleLevelAction(button){
 if(trace.mode!=='multi'||!levelGraph)return false
 const {step,by,range,zoom,reroot,relKey}=button.dataset
 if(button.dataset.export==='flow'){downloadLineage();return true}
 if(step){
  const {max,depth}=levelGraph.sides[step]
  changeLevels({[step]:Math.max(0,Math.min(max,depth+Number(by)))},`[data-step="${step}"][data-by="${by}"]`)
  return true
 }
 if(range){
  if(range==='mixed'){
   levelChoice.direct=false
   visit(trace.id)
  }else{
   const value=range==='all'?'all':1
   changeLevels({pre:value,post:value},`[data-range="${range}"]`)
  }
  return true
 }
 if(zoom){zoomAction(zoom);return true}
 if(relKey){inspectEdge(relKey);return true}
 if(button.hasAttribute('data-unpin')){resetInspect();return true}
 if(reroot){
  if(reroot===trace.id)detail(reroot)
  else{
   const byKey=button.matches(':focus-visible')
   visit(reroot,'multi')
   if(byKey)$('.flow-node.focus',scene)?.focus({preventScroll:true})
  }
  return true
 }
 return false
}
function flowButton(v){
 const e=v.event, isCenter=v===levelGraph.center
 const badge=isCenter?'中心':(v.side==='pre'?'前':'后')+v.depth+' 层'
 return `<button class="flow-node ${v.side}" style="left:${v.x}px;top:${v.y}px" data-reroot="${v.id}" data-layer="${v.depth}" aria-label="${e.short}，${e.year}，${badge}，${isCenter?'打开详情':'设为中心'}">
  <span class="flow-meta"><time>${e.year}</time><span>${badge}</span></span><strong>${esc(e.short)}</strong></button>`
}
function edgeLabel(r){return E[r.from].short+' → '+E[r.to].short}
function flowSVG(){
 const {w,h}=layout
 return `<svg class="flow-links" width="${w}" height="${h}" aria-label="技术连接方向">
 <defs>${['pre','post'].map(side=>`<marker id="tip-${side}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path fill="var(--${side==='pre'?'before':'after'})" d="M0 1 9 5 0 9 2 5Z"/></marker>`).join('')}</defs>
 ${levelGraph.edges.map(e=>`<g class="flow-edge ${e.side}${e.link.solid?'':' indirect'}" data-edge="${e.key}" aria-label="${esc(edgeLabel(e.link))}，${e.link.kind}">
 <path class="flow-line" marker-end="url(#tip-${e.side})" d="${e.path}"/><path class="flow-hit" d="${e.path}" /></g>`).join('')}</svg>`
}
function layoutLevels(){
 if(!levelGraph||multiView.hidden||!multiView.clientWidth)return
 layout=positionLineage(levelGraph,multiView.clientWidth-2)
 const {w,h,width,height}=layout
 Object.assign(scene.style,{width:w+'px',height:h+'px'})
 scene.style.setProperty('--node-w',width+'px')
 scene.style.setProperty('--node-h',height+'px')
 port.style.setProperty('--ideal',h+4+'px')
 scene.innerHTML=flowSVG()+levelGraph.chronological.slice().sort((a,b)=>a.rank-b.rank||a.cross-b.cross).map(flowButton).join('')
 scene.querySelectorAll('.flow-node').forEach(b=>levelGraph.nodes.get(b.dataset.reroot).el=b)
 const drawnEdges=$$('.flow-edge',scene)
 levelGraph.edges.forEach((edge,i)=>edge.el=drawnEdges[i])
 levelGraph.byKey=new Map(levelGraph.edges.map(e=>[e.key,e]))
 levelGraph.best=studyRoute(levelGraph)
 markStudyPath(inspected||null)
 setScale(zoomStyle,true)
}
function setScale(value,center=false,origin=null){
 if(!layout)return
 const {w,h}=layout
 const vw=port.clientWidth,vh=port.clientHeight
 if(!vw||!vh)return
 const fit=Math.min(1,(vw-2)/w,(vh-2)/h)
 const z=value==='fit'?fit:value==='auto'?Math.max(layout.vertical ? .85 : .74,fit):
   Math.min(2.5,Math.max(Math.min(.18,fit),value))
 const [mx,my]=origin||[vw/2,vh/2]
 const old=scene.getBoundingClientRect(),box=port.getBoundingClientRect()
 const px=(mx+box.left-old.left)/magnification,py=(my+box.top-old.top)/magnification
 zoomStyle=value;magnification=z
 surface.style.width=Math.ceil(w*z)+'px'
 surface.style.height=Math.ceil(h*z)+'px'
 const ox=Math.max(0,(port.clientWidth-w*z)/2),oy=Math.max(0,(port.clientHeight-h*z)/2)
 scene.style.transform=`translate(${ox}px,${oy}px) scale(${z})`
 port.scrollLeft=center?ox+levelGraph.center.x*z-port.clientWidth/2:ox+px*z-mx
 port.scrollTop=center?oy+levelGraph.center.y*z-port.clientHeight/2:oy+py*z-my
 $('#zoomValue').textContent=Math.round(z*100)+'%'
 $('[data-zoom="out"]').disabled=z<=Math.min(.18,fit)+.001
 $('[data-zoom="in"]').disabled=z>=2.499
 port.classList.toggle('can-pan',port.scrollWidth>port.clientWidth+1||port.scrollHeight>port.clientHeight+1)
}
function zoomAction(action){
 hideTip()
 if(action==='center')setScale(Math.max(.92,magnification),true)
 else if(action==='fit')setScale('fit',true)
 else if(action==='reset')setScale(1,true)
 else setScale(magnification*(action==='out' ? .8 : 1.25))
}
// The reading strip and the highlighted arrows share an actual route through the pivot.
function markStudyPath(pick){
 if(!levelGraph?.best)return
 const route=pick?studyRoute(levelGraph,pick):levelGraph.best
 const segments=new Set(route.line),points=new Set(route.points)
 scene.classList.toggle('spotlight',!!pick)
 for(const v of levelGraph.nodes.values())v.el.classList.toggle('on-path',points.has(v))
 for(const edge of levelGraph.edges){
   edge.el.classList.toggle('on-path',segments.has(edge))
   edge.el.classList.toggle('chosen',edge===pick)
 }
 if(inspected){
   const r=inspected.link
   pathReader.innerHTML=`<div class="inspect-rel ${r.side}"><div><b>${esc(edgeLabel(r))}　·　${r.kind}</b><span>${esc(r.why)}</span></div><button class="sq" data-unpin aria-label="关闭连线说明">${I('close')}</button></div>`
   return
 }
 if(!route.line.length){
   pathReader.innerHTML=levelGraph.sides.pre.max||levelGraph.sides.post.max?
     '<span>前置和后续均已收起。选择层数，即可沿箭头展开。</span>':
     '<span>该节点暂未收录直接传承关系。</span><button class="more-links" data-range="mixed">查看评测与对读</button>'
   return
 }
 const chain=route.points.map((v,i)=>{
   const edge=route.line[i]
   const card=`<button data-reroot="${v.id}" class="path-stop ${v.side}" title="${v===levelGraph.center?'查看详情':'设为中心'}">${esc(v.event.short)}</button>`
   const join=edge?`<button class="path-link ${edge.link.solid?'':'dotted'}" data-rel-key="${edge.key}" aria-label="${esc(edgeLabel(edge.link))} 关系说明" title="${esc(edge.link.why)}">${edge.link.solid?'→':'⇢'}</button>`:''
   return `<span>${card}${join}</span>`
 }).join('')
 pathReader.innerHTML=`<span class="route-title">${I('book')}${pick?'当前路径':'学习路线'}</span><div class="chain">${chain}</div>`
}
function inspectEdge(key){
 const match=levelGraph?.byKey.get(key)
 if(!match)return
 hideTip()
 inspected=inspected===match?null:match
 markStudyPath(inspected)
}
function resetInspect(){
 inspected=null;hideTip()
 markStudyPath(null)
}
function flowTip(ref,edge,ev){
 if(hovered===ref||drawer.open||modal.open)return
 const v=levelGraph.nodes.get(ref.dataset.reroot)
 const r=ref.getBoundingClientRect(),link=edge?.link
 const x=link?ev.clientX:r.left+r.width/2,y=link?ev.clientY:r.top
 peek.className='theme'
 peek.style.cssText=link?'':color(v.event.t)
 peek.innerHTML=link?`<div class="whyTip ${link.side}"><b>${link.kind} · ${esc(edgeLabel(link))}</b>${esc(link.why)}</div><span class="muted">点击固定这条关系的说明</span>`:
   `<div class="hrow"><time>${date(v.event)}</time>${chip(v.event.t)}</div><h3>${esc(v.event.short)}</h3><p>${esc(v.event.summary)}</p><div class="tail">${v===levelGraph.center?'当前中心 · 点击查看详情':(v.side==='pre'?'前置':'后续')+' · 第 '+v.depth+' 层 · 点击设为中心'}</div>`
 hovered=ref;peek.hidden=false
 const box=peek.getBoundingClientRect()
 const upper=y-box.height-12,lower=(link?ev.clientY:r.bottom)+12
 const preferBelow=!link&&y>port.getBoundingClientRect().top+port.clientHeight/2&&lower+box.height<innerHeight-8
 peek.style.left=Math.max(9,Math.min(x-box.width/2,root.clientWidth-box.width-9))+'px'
 peek.style.top=Math.max(8,Math.min(innerHeight-box.height-8,upper<8||preferBelow?lower:upper))+'px'
}
let dragging=null
function showFlowTarget(ev){
 if(!levelGraph||dragging||ev.pointerType==='touch')return
 const ref=ev.target.closest('.flow-node,.flow-edge')
 if(!ref||hovered===ref)return
 const edge=levelGraph.byKey.get(ref.dataset.edge)
 if(!inspected)markStudyPath(edge||ref.dataset.reroot)
 flowTip(ref,edge,ev)
}
function clearFlowTarget(ev){
 if(!levelGraph)return
 const el=ev.target.closest('.flow-node,.flow-edge')
 if(!el||el.contains(ev.relatedTarget))return
 hideTip()
 if(!inspected)markStudyPath(null)
}
scene.addEventListener('pointerover',showFlowTarget)
scene.addEventListener('pointerout',clearFlowTarget)
scene.addEventListener('focusin',ev=>{
 if(ev.target.matches(':focus-visible'))showFlowTarget(ev)
})
scene.addEventListener('focusout',clearFlowTarget)
scene.addEventListener('click',ev=>{
 const edge=ev.target.closest('[data-edge]')
 if(edge)inspectEdge(edge.dataset.edge)
})
// Native scrolling for touch devices; dragging the background pans with a mouse.
port.addEventListener('pointerdown',ev=>{
 if(ev.button!==0||ev.pointerType==='touch'||ev.target.closest('button,[data-edge]')||!port.classList.contains('can-pan'))return
 if(ev.offsetX>=port.clientWidth&&ev.target===port||ev.offsetY>=port.clientHeight&&ev.target===port)return
 dragging={x:ev.clientX,y:ev.clientY,l:port.scrollLeft,t:port.scrollTop}
 port.setPointerCapture(ev.pointerId);port.classList.add('panning');hideTip()
})
port.addEventListener('pointermove',ev=>{
 if(!dragging)return
 port.scrollLeft=dragging.l+dragging.x-ev.clientX
 port.scrollTop=dragging.t+dragging.y-ev.clientY
})
port.addEventListener('lostpointercapture',()=>{dragging=null;port.classList.remove('panning')})
port.addEventListener('wheel',ev=>{
 if(!ev.ctrlKey&&!ev.metaKey)return
 ev.preventDefault();hideTip()
 const b=port.getBoundingClientRect()
 setScale(magnification*Math.exp(-ev.deltaY*.004),false,[ev.clientX-b.left,ev.clientY-b.top])
},{passive:false})
port.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.altKey)return
 const cmd=({'+':'in','=':'in','-':'out','0':'fit',Home:'center'})[ev.key]
 if(cmd){ev.preventDefault();zoomAction(cmd)}
})
let observedW=0, observedH=0
new ResizeObserver(()=>{
 if(multiView.hidden||!levelGraph)return
 const width=multiView.clientWidth,height=port.offsetHeight
 if(width!==observedW){observedW=width;layoutLevels()}
 else if(height!==observedH)setScale(zoomStyle,true)
 observedH=port.offsetHeight
}).observe(port)
