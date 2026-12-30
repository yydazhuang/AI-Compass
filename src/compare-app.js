// A comparison shares the original pair of endpoint controls and node annotations.
const comparison=$('#comparison'),cxLegend=$('#cxLegend'),cxPort=$('#cxPort'),cxCanvas=$('#cxCanvas'),cxReadout=$('#cxReadout')
const cx={pair:'',single:false,active:false,picks:[],pin:null,model:null,layout:null,fit:false,scale:1,restore:null}
const signature=(from,to)=>[from,to].sort().join('/')
const retainedTones=new Map()
function restoreComparison(key){
 cx.restore={single:key.get('view')==='one',picks:(key.get('routes')||'').split(',').filter(x=>/^\d+$/.test(x)).map(Number),locked:key.get('lock')==='1',tones:(key.get('inks')||'').split('').map(Number)}
}
function prepareComparison(result){
 const sig=signature(trip.start,trip.end),savedState=cx.restore
 if(sig!==cx.pair||savedState){
   cx.pair=sig;cx.picks=[];cx.pin=null;cx.fit=false
   retainedTones.clear()
   if(savedState?.tones.length===savedState?.picks.length&&savedState)savedState.picks.forEach((idx,i)=>retainedTones.set(idx,savedState.tones[i]))
   cx.single=!!savedState?.single
 }
 const count=result.paths.length
 if(savedState)cx.picks=savedState.picks
 cx.restore=null
 if(cx.picks.length<2||cx.picks.length>compareColors.length||cx.picks.some(i=>!Number.isInteger(i)||i<0||i>=count)||new Set(cx.picks).size!==cx.picks.length){
   cx.picks=Array.from({length:Math.min(compareColors.length,count)},(_,i)=>i)
 }
 cx.active=count>1&&!cx.single
 if(!cx.active){cx.pin=null;return}
 if(!cx.picks.includes(trip.variant)){
   if(!savedState&&Number.isInteger(trip.variant)&&result.paths[trip.variant]){
     cx.picks.splice(-1,1,trip.variant);cx.picks.sort((a,b)=>a-b)
   }else trip.variant=cx.picks[0]
 }
 cx.model=combineJourneys(result,E,cx.picks,retainedTones)
 retainedTones.clear()
 for(const r of cx.model.routes)retainedTones.set(r.idx,r.tone)
 if(savedState?.locked||cx.pin!==null)cx.pin=cx.picks.indexOf(trip.variant)
}
function comparisonHash(){
 const params=[]
 if(cx.single)params.push('view=one')
 if(cx.picks.length>1)params.push('routes='+cx.picks.join(','))
 if(cx.picks.some(k=>retainedTones.has(k)&&retainedTones.get(k)!==k))params.push('inks='+cx.picks.map(k=>retainedTones.get(k)).join(''))
 if(cx.active&&cx.pin!==null)params.push('lock=1')
 return params.length?'&'+params.join('&'):''
}
function comparisonToggle(){
 if(trip.result.paths.length<2)return ''
 return `<div class="cx-toggle" role="group" aria-label="路线显示方式"><button data-compare="map" aria-pressed="${cx.active}">${I('multi')}合并对比</button><button data-compare="one" aria-pressed="${!cx.active}">${I('route')}单条查看</button></div>`
}
function compareReadingMenu(){
 return `<select id="routeVariant" aria-label="选择精读路线">${opts('',cx.model.routes.map(r=>[r.i,esc(r.key+' · '+r.label)]),cx.picks.indexOf(trip.variant))}</select>`
}
function clearComparisonDrawing(){
 cxCanvas.replaceChildren();cxLegend.replaceChildren();cxReadout.replaceChildren()
 cx.layout=null;cx.model=null
}
function setCompareColors(){
 if(!cx.active||!cx.model)return
 const colors=comparePalette(root.classList.contains('dark'))
 for(const r of cx.model.routes)comparison.style.setProperty('--cr'+r.i,colors[r.tone])
}
function renderComparison(){
 setCompareColors()
 const {routes,nodes,shared}=cx.model
 const t=trip.result.total
 $('#journeySummary').innerHTML=`<div class="journey-type"><b class="pure">${cx.model.reverse?'逆向追溯':'多路线对比'}</b><span>${routes.length===t?t:routes.length+' / '+t} 条路线</span><i></i><span>${nodes.size} 个节点</span><i></i><span>${shared.length} 个共用</span><i></i><span>${cx.model.forks.length}${unit(cx.model.forks.length,' 处分叉')} · ${cx.model.merges.length}${unit(cx.model.merges.length,' 处汇合')}</span></div>
 <div class="cx-actions">${t>2?'<button class="control" data-compare="choose">自选路线'+I('chevron')+'</button>':''}
 <button class="control" data-compare="fit" aria-label="适应全图或还原大小">${I('fit')}<span>适应全图</span></button></div>`
 cxLegend.innerHTML=`<button class="cx-all" data-compare="all" aria-pressed="true">全部</button>`+
 routes.map(r=>`<button class="cx-chip cx-part cx-hit" style="--route:var(--cr${r.i})" data-routes="${r.i}" data-route-index="${r.i}" aria-pressed="false" aria-label="路线 ${r.key}，经 ${esc(r.label)}，${r.path.links.length} 步"><b>${r.key}</b><strong>${esc(r.label)}</strong><small>${r.path.links.length} 步</small></button>`).join('')
 cxPort.scrollLeft=0;cxPort.scrollTop=0
 drawComparison()
}
let comparisonWidth=0
function drawComparison(){
 if(journey.hidden||!cx.active||!cx.model||comparison.hidden||!cxPort.clientWidth)return
 comparisonWidth=cxPort.clientWidth
 const m=cx.model
 cx.layout=layoutComparison(m,comparisonWidth)
 cxCanvas.innerHTML=drawBundle(m,cx.layout)
 const svg=$('svg',cxCanvas)
 svg.removeAttribute('style')
 sizeComparison()
 paintRoutes()
}
function sizeComparison(){
 if(!cx.active||!cx.layout||journey.hidden)return
 const {vertical,width,height}=cx.layout
 const limit=vertical ? .88 : .8
 const fit=Math.min(1,(cxPort.clientWidth-1)/width)
 const base=Math.max(limit,fit)
 cxPort.style.setProperty('--chart-height',Math.ceil(base*height+3)+'px')
 const available=Math.min(1,Math.max(1,cxPort.clientHeight-1)/height)
 const allFit=Math.min(fit,available)
 const z=cx.fit?allFit:Math.max(limit,allFit)
 cx.scale=z
 const svg=$('svg',cxCanvas)
 svg.style.width=Math.floor(width*z)+'px'
 svg.style.height=Math.floor(height*z)+'px'
 const canFit=cx.fit||allFit<limit-.004
 const toggle=$('[data-compare="fit"]',journey)
 toggle.hidden=!canFit
 $('span',toggle).textContent=cx.fit?'还原大小':'适应全图'
 toggle.setAttribute('aria-pressed',String(cx.fit))
 cxPort.classList.toggle('scrollable',cxPort.scrollWidth>cxPort.clientWidth+1||cxPort.scrollHeight>cxPort.clientHeight+1)
}
new ResizeObserver(()=>{
 if(journey.hidden||!cx.active||comparison.hidden||!cxPort.clientWidth)return
 if(comparisonWidth!==cxPort.clientWidth)drawComparison()
 else sizeComparison()
}).observe(cxPort)
function describeRoute(which,el){
 const {routes,reverse}=cx.model
 const letter=i=>`<b class="cx-letter" style="--route:var(--cr${i})">${routes[i].key}</b>`
 const id=el?.dataset.cnode
 if(id){
   const v=cx.model.nodes.get(id)
   const label=junctionName(v.junction)||(v.members.length>1?'共用节点':'经过节点')
   return `<span class="cx-letters">${v.members.map(letter).join('')}</span><span><strong>${esc(v.event.short)}</strong> · ${label}　${v.junction?junctionHint(v):esc(v.event.advance)}</span>`
 }
 if(el?.dataset.track!==undefined){
   const {edge,i}=cx.layout.tracks[+el.dataset.track],link=edge.link
   return `${letter(i)}<span><strong>${esc(E[link.from].short)} → ${esc(E[link.to].short)}　·　${link.kind}</strong>　${esc(link.why)}</span>`
 }
 if(which?.length===1){
   const r=routes[which[0]]
   return `${letter(r.i)}<span class="cx-chain">${r.points.map((p,j)=>{
      const edge=r.path.links[j]
      const arrow=!edge?'':reverse?edge.solid?'←':'⇠':edge.solid?'→':'⇢'
      return `<span>${esc(p.event.short)}${arrow?' <i>'+arrow+'</i>':''}</span>`
   }).join('')}</span>`
 }
 return junctionJumpList(cx.model)
}
function paintRoutes(target=null){
 if(!cx.active||!cx.layout||journey.hidden)return
 const members=target?target.dataset.routes.split(' ').map(Number):(cx.pin==null?null:[cx.pin])
 const solo=members?.length===1
 const ink=solo?'var(--cr'+members[0]+')':'var(--cx-border,var(--soft))'
 comparison.style.setProperty('--focus-color',ink)
 for(const el of $$('.cx-part',comparison)){
   const yes=!!members&&el.dataset.routes.split(' ').some(i=>members.includes(+i))
   el.classList.toggle('cx-hot',yes)
   el.classList.toggle('cx-dim',!!members&&!yes)
   if(el.classList.contains('cx-chip'))el.setAttribute('aria-pressed',String(+el.dataset.routeIndex===cx.pin))
 }
 $('.cx-all',cxLegend).setAttribute('aria-pressed',String(!members))
 cxReadout.innerHTML=describeRoute(members,target)
}
function pinRoute(k,force=false){
 if(!cx.active||!cx.model)return
 const lane=cx.model.routes[k]
 if(!lane||(!force&&cx.pin===k))cx.pin=null
 else{
   cx.pin=k
   if(trip.variant!==lane.idx){
     const focused=$('#routeVariant')===document.activeElement
     trip.variant=lane.idx
     trip.path=lane.path
     trip.steps=journeySteps(lane.path,E,refs)
     trip.active=0
     renderReading()
     if(focused)$('#routeVariant')?.focus({preventScroll:true})
   }
 }
 paintRoutes()
 rememberTrace()
}
function clearComparisonFocus(){
 if(trace.mode!=='route'||!cx.active||cx.pin===null)return false
 pinRoute(-1)
 return true
}
function previewBundle(ev){
 if(!cx.active||ev.pointerType==='touch'||jointDialog.open||drawer.open||modal.open)return
 const target=ev.target.closest('.cx-hit')
 if(target)paintRoutes(target)
}
function leaveBundle(ev){
 if(!cx.active||!ev.target.closest('.cx-hit'))return
 const next=ev.relatedTarget?.closest?.('.cx-hit')
 if(!next||!comparison.contains(next))paintRoutes()
}
comparison.addEventListener('pointerover',previewBundle)
comparison.addEventListener('pointerout',leaveBundle)
comparison.addEventListener('pointerleave',()=>paintRoutes())
comparison.addEventListener('focusin',ev=>{if(ev.target.matches(':focus-visible'))previewBundle(ev)})
comparison.addEventListener('focusout',leaveBundle)
function pickDiagram(ev){
 const el=ev.target.closest('.cx-hit')
 if(!el||!cx.active)return
 if(el.dataset.routeIndex!==undefined){pinRoute(+el.dataset.routeIndex);return}
 const v=cx.model.nodes.get(el.dataset.cnode)
 if(v){
   paintRoutes()
   if(v.junction){openJunction(v.id,ev.target.closest('[data-joint-role]')?.dataset.jointRole);return}
   if(!v.members.includes(cx.picks.indexOf(trip.variant)))pinRoute(v.members[0],true)
   detail(v.id)
 }
}
cxCanvas.addEventListener('click',pickDiagram)
cxCanvas.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pickDiagram(ev)}
})
function openRoutePicker(){
 const max=compareColors.length,variant=trip.variant
 const opts=trip.result.paths
 modal.classList.add('route-picker')
 modal.setAttribute('aria-label','自选对比路线')
 const selected=new Set(cx.picks)
 const summaries=opts.map((p,i)=>{
   return {i,p,words:norm(p.ids.map(id=>E[id].short+' '+E[id].tag).join(' ')),text:p.ids.map(id=>E[id].short).join(trip.result.mode==='reverse'?' ← ':' → ')}
 })
 modal.innerHTML=`<div class="hrow"><h2>自选对比路线</h2><button data-act="close" aria-label="关闭" class="sq" autofocus>${I('close')}</button></div>
 <div class="pick-tools"><input type="search" aria-label="按途经节点筛选路线" placeholder="筛选途经节点，如 ReAct">
 <button class="control" data-pickset="default">默认</button><button class="control" data-pickset="none">清空</button></div>
 <div class="pick-options"></div>
 <div class="pick-status"><span aria-live="polite"></span><button class="primary" data-pickset="use">对比所选路线</button></div>`
 const list=$('.pick-options',modal),input=$('input',modal),apply=$('[data-pickset=use]',modal)
 function status(){
   const ok=selected.size>=2&&selected.size<=max
   apply.disabled=!ok
   $('.pick-status span',modal).textContent='已选 '+selected.size+' / '+opts.length+' 条　·　可选 2–'+Math.min(opts.length,max)+' 条'
   for(const box of $$('input',list)){
     box.checked=selected.has(Number(box.value))
     box.disabled=!box.checked&&selected.size>=max
   }
 }
 function renderOptions(){
   const tokens=input.value.trim().split(/\s+/).map(norm)
   const shown=summaries.filter(row=>tokens.every(q=>row.words.includes(q)))
   list.innerHTML=shown.length?shown.map(({i,p,text})=>`<label>
      <input type="checkbox" value="${i}"><span><b>路线 ${i+1} · ${p.links.length} 步</b>　${p.context?'含 '+p.context+' 处评测或对读':'技术传承'}<strong>${esc(text)}</strong></span>
   </label>`).join(''):'<div class="no-stop">没有经过这些节点的路线。</div>'
   list.scrollTop=0
   status()
 }
 input.addEventListener('input',renderOptions)
 list.addEventListener('change',e=>{
   if(e.target.checked)selected.add(+e.target.value)
   else selected.delete(+e.target.value)
   status()
 })
 $('[data-pickset=none]',modal).onclick=()=>{selected.clear();status()}
 $('[data-pickset=default]',modal).onclick=()=>{
   selected.clear()
   for(let i=0;i<Math.min(opts.length,max);i++)selected.add(i)
   input.value='';renderOptions()
 }
 apply.onclick=()=>{
   if(selected.size<2||selected.size>max)return
   cx.picks=[...selected].sort((a,b)=>a-b);cx.pin=null;cx.fit=false
   modal.close()
   openJourney(trip.start,trip.end,selected.has(variant)?variant:cx.picks[0])
 }
 modal.addEventListener('close',()=>{
   modal.classList.remove('route-picker');modal.setAttribute('aria-label','选编说明')
   modal.replaceChildren()
 },{once:true})
 renderOptions()
 modal.showModal()
}
function handleComparisonAction(b){
 if(trace.mode!=='route')return false
 if(b.dataset.openJoint){openJunction(b.dataset.openJoint,b.dataset.role);return true}
 const {compare,routeIndex}=b.dataset
 if(routeIndex!==undefined){pinRoute(+routeIndex);return true}
 if(!compare)return false
 if(compare==='all')pinRoute(-1)
 if(compare==='fit'){
   cx.fit=!cx.fit
   sizeComparison()
   cxPort.scrollTo(0,0)
 }
 if(compare==='choose')openRoutePicker()
 if(compare==='one'||compare==='map'){
   cx.single=compare==='one'
   cx.pin=null
   openJourney(trip.start,trip.end,trip.variant)
 }
 return true
}
