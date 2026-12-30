// A selection survives chart changes, searches, drawer opens, and page reloads.
const benchDialog=$('#benchDialog'), benchPicker=$('#benchPicker'), benchStrip=$('#benchStrip'), benchInline=$('#benchInline')
const bench={ids:[...loadSet('node-compare')],selecting:false,model:null,tab:'table',anchor:'',pair:'',undo:null,limit:30,sampleUsed:false}
const markTargets='.dot[data-id],.branch-item[data-hop],.core-title[data-id],.core-read[data-id],.flow-node[data-reroot],.cx-node[data-cnode],.j-card[data-jump]'
function pickId(el){
 return el.dataset.id||el.dataset.hop||el.dataset.reroot||el.dataset.cnode||trip.steps[Number(el.dataset.jump)]?.e?.id
}
function benchCheck(id,wide=false){
 const has=bench.ids.includes(id)
 return `<label class="bn-check${wide?' bn-wide':''}" title="勾选对比 · ${esc(E[id].short)}"><input type="checkbox" aria-label="对比 ${esc(E[id].short)}" data-compare-node="${id}" ${has?'checked':''}>${wide?'<span>对比</span>':''}</label>`
}
function updatePickMarks(){
 for(const el of $$(markTargets,overview)){
   const id=pickId(el),has=bench.ids.includes(id)
   if(!bench.selecting){
     if(el.classList.contains('bn-target')){
       el.classList.remove('bn-target','bn-marked')
       el.removeAttribute('aria-checked')
       if(el.dataset.prevRole)el.setAttribute('role',el.dataset.prevRole)
       else el.removeAttribute('role')
       if(el.dataset.wasPressed!=null)el.setAttribute('aria-pressed',String(el.dataset.id===trace.id))
       delete el.dataset.prevRole;delete el.dataset.wasPressed
       $('.bn-svg-check',el)?.remove()
     }
     continue
   }
   if(!el.classList.contains('bn-target')){
     el.dataset.prevRole=el.getAttribute('role')||''
     el.classList.add('bn-target')
     el.setAttribute('role','checkbox')
   }
   if(el.hasAttribute('aria-pressed')){
     el.dataset.wasPressed=el.getAttribute('aria-pressed')
     el.removeAttribute('aria-pressed')
   }
   el.classList.toggle('bn-marked',has)
   el.setAttribute('aria-checked',String(has))
   if(el.classList.contains('cx-node')&&!$('.bn-svg-check',el)){
     const group=document.createElementNS('http://www.w3.org/2000/svg','g')
     group.setAttribute('class','bn-svg-check')
     group.setAttribute('transform','translate(-6 -7)')
     group.setAttribute('aria-hidden','true')
     group.innerHTML='<rect width="19" height="19" rx="5"/><path d="m4.5 9.4 3.3 3.4 6.9-7.2"/>'
     el.appendChild(group)
   }
 }
}
function setPicking(active){
 bench.selecting=active
 $('.tip span',overview).textContent=active?'点击方框或技术名勾选，再点一次取消':'悬停预览，点击节点追踪技术脉络'
 overview.classList.toggle('bn-selecting',active)
 const mode=$('#chooseMode')
 mode.innerHTML=I(active?'tick':'checkBox')+(active?'完成勾选':'勾选对比')
 mode.setAttribute('aria-pressed',String(active))
 hideTip()
 updatePickMarks()
 refreshBenchUI()
 place(true)
}
function interceptSelection(ev){
 if(!bench.selecting)return
 const el=ev.target.closest(markTargets)
 if(!el||!network.has(pickId(el)))return
 if(ev.type==='keydown'&&(!el.classList.contains('cx-node')||!['Enter',' '].includes(ev.key)))return
 ev.stopImmediatePropagation()
 ev.preventDefault()
 hideTip()
 toggleColumn(pickId(el))
}
overview.addEventListener('click',interceptSelection,true)
overview.addEventListener('keydown',interceptSelection,true)
function setColumns(ids){
 const before=bench.ids.length
 bench.ids=[...new Set(ids)].filter(id=>network.has(id))
 if(bench.ids.length&&!before)bench.tab='table'
 if(bench.ids.length<2)bench.tab='table'
 if(!bench.ids.includes(bench.anchor))bench.anchor=''
 bench.pair=''
 bench.model=nodeTable(bench.ids,E,refs,network)
 bench.sampleUsed=true
 write('node-compare',bench.ids)
 refreshBenchUI()
}
function toggleColumn(id){
 if(!network.has(id))return
 const had=bench.ids.includes(id)
 setColumns(had?bench.ids.filter(k=>k!==id):[...bench.ids,id])
 if(!bench.selecting&&!benchDialog.open&&!benchPicker.open&&!drawer.open)toast(had?'已移出对比':'已加入对比 · 共 '+bench.ids.length+unit(bench.ids.length,' 个节点'))
}
function benchStripHTML(){
 const n=bench.ids.length
 const pills=bench.ids.map(id=>`<button data-bench="remove" data-col="${id}" title="移除 ${esc(E[id].short)}">${esc(E[id].short)}${I('close')}</button>`).join('')
 const hint='<span class="bn-hint">在图上点选任意节点，可跨主线选择</span>'
 return `<div class="bn-current"><b aria-live="polite">已选 ${n} 项</b><div class="bn-pills">${pills||hint}</div></div>
 <div class="bn-strip-actions"><button data-bench="pick" class="control">${I('search')}查找添加</button>
 ${n?'<button data-bench="clear" class="bn-reset">清空</button>':'<button data-bench="example" class="bn-reset">载入示例</button>'}
 <button class="primary" data-bench="view" ${n<2?'disabled':''}>查看对比表 ${I('right')}</button></div>`
}
function refreshBenchUI(){
 const n=bench.ids.length
 $('.bench-num').textContent=n||''
 $('#benchOpen').title=n?'查看已选的 '+n+unit(n,' 个节点'):'打开节点对比与四项示例'
 for(const box of $$('[data-compare-node]'))box.checked=bench.ids.includes(box.dataset.compareNode)
 for(const count of $$('.drawer-bn-num'))count.textContent=n?'查看对比 ('+n+')':''
 benchStrip.hidden=!bench.selecting
 if(bench.selecting){
  benchStrip.innerHTML=benchStripHTML()
  const pills=$('.bn-pills',benchStrip)
  pills.scrollLeft=pills.scrollWidth
  updatePickMarks()
 }
 refreshInline()
 if(benchDialog.open)drawBenchDialog()
 if(benchPicker.open)refreshPicker()
}
function placeInline(){
 const at=trace.mode==='route'?$('#journeyGuide'):null
 if(at&&benchInline.nextElementSibling!==at)at.before(benchInline)
 else if(!at&&benchInline.parentElement!==overview)overview.appendChild(benchInline)
}
function refreshInline(){
 if(!bench.selecting||bench.ids.length<2){
   benchInline.hidden=true
   benchInline.replaceChildren()
   return
 }
 placeInline()
 benchInline.hidden=false
 const old=$('.bn-grid',benchInline)
 const left=old?.scrollLeft||0
 benchInline.innerHTML=`<div class="bn-inline-head"><h3>横向对比 <small>${bench.ids.length} 个节点</small></h3>
 <button class="control" data-bench="view">${I('expand')}打开大表</button></div>${benchMatrix(true)}`
 $('.bn-grid',benchInline).scrollLeft=left
}
function benchTone(i){
 return `--bn-shade:${tableTones[i%tableTones.length]};--bn-night:${tableDark[i%tableDark.length]}`
}
function benchPeerList(col){
 const lines=col.pairs.slice(0,3).map(({other,relation:r})=>{
   const name=bench.model.byId.get(other).name
   return `<button data-bench="link" data-pair="${r.key}" title="${esc(r.why)}">${esc(peerLabel(r,other,name))}${I('right')}</button>`
 }).join('')
 return `<div class="bn-peer-list">${lines||'<span class="muted">再添加一项，查看关联</span>'}${col.pairs.length>3?`<button class="bn-more-links" data-bench="anchor" data-col="${col.id}">全部 ${col.pairs.length} 组关系</button>`:''}</div>`
}
function benchCell(c,key){
 if(key==='peers')return benchPeerList(c)
 if(key==='paper'){
   const s=c.source
   return `<a class="bn-ref" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(s.title)} ${I('out')}</strong>
   <span>${esc(s.by)} · ${s.date} · ${s.type}</span></a>`
 }
 return esc(c[key])
}
function benchMatrix(inline=false){
 const {entries,fields}=bench.model
 const head=entries.map((c,i)=>`<th scope="col" class="bn-tone" style="${benchTone(i)}">
   <div class="bn-col-heading"><button data-bench="detail" data-col="${c.id}" title="打开节点详情">${esc(c.name)}</button>
   <button data-bench="remove" data-col="${c.id}" class="bn-x" aria-label="移除 ${esc(c.name)}">${I('close')}</button></div>
   <div class="bn-col-sub"><span>${c.e.year} · ${esc(c.role)}</span>
   ${inline?'':`<div class="bn-move">
   <button data-bench="left" data-col="${c.id}" title="左移" aria-label="左移 ${esc(c.name)}" ${i===0?'disabled':''}>${I('left')}</button>
   <button data-bench="right" data-col="${c.id}" title="右移" aria-label="右移 ${esc(c.name)}" ${i===entries.length-1?'disabled':''}>${I('right')}</button></div>`}</div>
   </th>`).join('')
 const rows=fields.map(([key,title])=>`<tr data-field="${key}"><th scope="row">${key==='example'?'同一案例<br><small>修复测试失败</small>':key==='paper'?'代表论文<br>与原文':title}</th>
  ${entries.map((c,i)=>`<td class="bn-tone" style="${benchTone(i)}"><button class="bn-mobile-name" data-bench="detail" data-col="${c.id}">${esc(c.name)}</button>${benchCell(c,key)}</td>`).join('')}</tr>`).join('')
 return `<div class="bn-grid" tabindex="0" aria-label="横向对比表，可滚动浏览" style="--bn-n:${entries.length}">
 <table class="bn-table" aria-label="技术节点横向对比"><thead><tr><th scope="col">对比维度</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`
}
function benchPairs(){
 const {pairs,entries}=bench.model
 const matches=pairs.filter(p=>bench.pair?p.key===bench.pair:!bench.anchor||p.a===bench.anchor||p.b===bench.anchor)
 const selected=entries.map(c=>[c.id,esc(c.name)])
 return `<div class="bn-link-bar"><label>按节点筛选 <select id="bnAnchor">${opts('全部节点',selected,bench.anchor)}</select></label>
 ${bench.pair?'<button class="control" data-bench="pairs">显示全部关系</button>':''}
 <span>${matches.length} 组 · 实线表示采用或演进，虚线表示评测或对读</span></div>
 <div class="bn-pair-list">${matches.slice(0,bench.limit).map(p=>{
   const source=k=>`<a href="${esc(refs[E[k].primary].url)}" target="_blank" rel="noopener noreferrer">${esc(bench.model.byId.get(k).name)} 原文 ${I('out')}</a>`
   return `<article class="bn-pair">
     <div class="bn-pair-cap"><span class="bn-kind">${p.kind}</span><h3>${esc(p.label)}</h3></div>
     ${p.topic?`<h4>${esc(p.topic)}</h4>`:''}<p>${esc(p.why)}</p>
     <div class="bn-refs">${source(p.a)}${source(p.b)}
     <button data-bench="journey" data-a="${p.a}" data-b="${p.b}">查看路径 ${I('right')}</button></div>
   </article>`
 }).join('')}${matches.length>bench.limit?`<button class="control bn-next-links" data-bench="more">继续显示（剩 ${matches.length-bench.limit} 组）</button>`:''}</div>`
}
function openBench(initial=false){
 hideTip()
 if(initial&&!bench.ids.length&&!bench.sampleUsed&&!bench.selecting){
   bench.ids=exampleNodes.slice()
   bench.sampleUsed=true
   bench.model=nodeTable(bench.ids,E,refs,network)
   refreshBenchUI()
 }
 if(!benchDialog.open){
   drawBenchDialog()
   benchDialog.showModal()
 }else drawBenchDialog()
 benchPaging()
}
function benchPaging(){
 if(!benchDialog.open)return
 const nav=$('.bn-pan',benchDialog),grid=$('.bn-grid',benchDialog)
 if(!nav||!grid)return
 nav.hidden=grid.scrollWidth<=grid.clientWidth+2
 $('button:first-child',nav).disabled=grid.scrollLeft<1
 $('button:last-child',nav).disabled=grid.scrollWidth-grid.scrollLeft-grid.clientWidth<2
}
function drawBenchDialog(){
 const n=bench.ids.length,info=bench.model, example=info?.example
 const previous=$('.bn-grid',benchDialog)
 const x=previous?.scrollLeft||0,y=previous?.scrollTop||0
 const table=bench.tab==='table'
 benchDialog.innerHTML=`<div class="bn-heading">
   <div class="bn-heading-title">${I('matrix')}<h2 id="benchTitle">节点横向对比</h2><b aria-live="polite">${n} 项</b></div>
   <div class="bn-head-tools">
     <button class="control" data-bench="graph">${I('checkBox')}图上勾选</button>
     <button class="primary" data-bench="pick">${I('plus')}增删节点</button>
     <button class="sq" data-bench="close" aria-label="关闭对比表" autofocus>${I('close')}</button>
   </div>
 </div>
 <div class="bn-tools">
   <div class="bn-switch">
     <button data-bench="table" aria-pressed="${table}">对比表</button>
     <button data-bench="pairs" aria-pressed="${!table}" ${n<2?'disabled':''}>两两关系 ${info.pairs.length||''}</button>
   </div>
   <div class="bn-pan" hidden><button class="sq" data-bench="prev" aria-label="向左滚动">${I('left')}</button><button class="sq" data-bench="next" aria-label="向右滚动">${I('right')}</button></div>
   <div class="bn-edit">${!example?'<button data-bench="example">载入四项示例</button>':''}
   ${n?'<button data-bench="clear">清空</button>':''}${bench.undo?'<button data-bench="undo">恢复上次选择</button>':''}</div>
   <div class="bn-download">${n?`<button class="control" data-bench="svg">${I('down')}表格 SVG</button><button class="control" data-bench="md">${I('book')}笔记 MD</button>`:''}</div>
 </div>
 <div class="bn-center ${table?'bn-body-table':'bn-body-pairs'}">
 ${!n?`<div class="bn-empty">${I('matrix')}<h3>从任意技术节点开始</h3><p>选择“增删节点”搜索全部 ${all.length} 项，或回到图上直接勾选。</p>
   <button class="control" data-bench="example">示例 · CoT、RAG、ReAct、SWE-agent</button></div>`:table?benchMatrix():benchPairs()}
 </div>
 <div class="bn-bottom">${n===1?'再加入一项，即可对照阅读并查看相互关系。':table?'点技术名称看详情，点关系标签看依据。适用场景是学习建议，实际效果需结合任务验证。':'技术关系来自本图已收录的连线。互补关系是可选的组合建议，不代表直接继承。'}</div>`
 const grid=$('.bn-grid',benchDialog)
 if(grid){
   grid.scrollLeft=x;grid.scrollTop=y
   grid.addEventListener('scroll',benchPaging,{passive:true})
   benchPaging()
 }
}
function renderPickerRows(){
 const input=$('#bnFind'),q=norm(input.value),t=$('#bnTopic').value,only=$('#bnChosen').checked
 const score=e=>[e.short,e.tag,e.alias].some(k=>norm(k||'').startsWith(q))?0:keys[e.id].includes(q)?1:2
 const found=all.filter(e=>(!only||bench.ids.includes(e.id))&&(!t||t===e.t)&&(!q||routeTokens.get(e.id).includes(q)))
 if(q)found.sort((a,b)=>score(a)-score(b))
 $('#bnResults').innerHTML=found.length?found.map(e=>`<label class="bn-result theme" style="${color(e.t)}">
   <input type="checkbox" data-compare-node="${e.id}" aria-label="选择 ${esc(e.short)}" ${bench.ids.includes(e.id)?'checked':''}>
   <span><strong>${esc(e.short)}</strong><small>${e.year} · ${esc(e.tag)}</small></span>${chip(e.t)}</label>`).join(''):'<div class="bn-empty">没有匹配的节点，请调整筛选条件。</div>'
 $('#bnFound').textContent='匹配 '+found.length+' 个结果'
 $('#bnResults').scrollTop=0
}
function refreshPicker(){
 $('#bnSelected').textContent='已选 '+bench.ids.length+' 项'
 $('#bnPickClear').disabled=!bench.ids.length
 $('#bnPickFinish').textContent=bench.ids.length>=2?'查看对比表':'完成'
 if($('#bnChosen').checked)renderPickerRows()
}
function openBenchPicker(){
 hideTip()
 benchPicker.innerHTML=`<div class="bn-heading"><h2 id="benchPickerTitle">选择技术节点</h2><button class="sq" data-bench="close" aria-label="关闭节点选择">${I('close')}</button></div>
 <div class="bn-find">
   <label>${I('search')}<input type="search" placeholder="搜索节点、缩写、年份或作者" id="bnFind" aria-label="搜索可选节点" autocomplete="off" autofocus></label>
   <select id="bnTopic" aria-label="筛选技术主线">${opts('全部主线',themes.map(t=>[t.key,t.name]),'')}</select></div>
 <div class="bn-pick-tools"><span id="bnFound"></span><label><input id="bnChosen" type="checkbox">仅看已选</label>
 <button data-bench="example">载入四项示例</button><button id="bnPickClear" data-bench="clear">清空</button></div>
 <div id="bnResults"></div>
 <div class="bn-pick-foot"><b id="bnSelected" aria-live="polite"></b><button class="primary" id="bnPickFinish" data-bench="finish">完成</button></div>`
 $('#bnFind').addEventListener('input',renderPickerRows)
 $('#bnTopic').addEventListener('change',renderPickerRows)
 $('#bnChosen').addEventListener('change',renderPickerRows)
 renderPickerRows();refreshPicker();benchPicker.showModal()
}
function saveBench(type){
 const svg=type==='svg'
 const raw=svg?renderStudySheet(bench.model):nodeTableMarkdown(bench.model)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([raw],{type:svg?'image/svg+xml;charset=utf-8':'text/markdown;charset=utf-8'}))
 const title=bench.model.example?'CoT-RAG-ReAct-SWE-agent':bench.ids.length<=5?bench.model.entries.map(c=>c.name).join('-'):bench.ids.length+'个节点'
 a.download=(title+'-横向对比.'+type).replace(/[\\/:*?"<>|]/g,'-')
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function benchCommand(b){
 const {bench:action,col,pair,a,b:to}=b.dataset
 const owner=b.closest('dialog')
 if(action==='open'||action==='view'){
   bench.tab='table';bench.anchor='';bench.pair=''
   openBench(action==='open');return
 }
 if(action==='mode'||action==='graph'){
   if(benchDialog.open)benchDialog.close()
   if(drawer.open)drawer.close()
   if(state.page!=='map')navigate('map')
   setPicking(action==='graph'||!bench.selecting)
   if(action==='mode'&&!bench.selecting&&bench.ids.length>=2){bench.tab='table';openBench()}
   if(action==='graph')scrollToStop(overview)
 }else if(action==='close')owner?.close()
 else if(action==='pick')openBenchPicker()
 else if(action==='finish'){
   benchPicker.close()
   if(bench.ids.length>=2||benchDialog.open){bench.tab='table';openBench()}
   else if(!benchDialog.open&&bench.ids.length)refreshBenchUI()
 }else if(action==='remove')toggleColumn(col)
 else if(action==='clear'||action==='example'||action==='undo'){
   const next=action==='undo'?bench.undo:action==='clear'?[]:exampleNodes
   bench.undo=action==='undo'||!bench.ids.length?null:bench.ids.slice()
   bench.tab='table'
   setColumns(next||[])
 }else if(action==='left'||action==='right'){
   const i=bench.ids.indexOf(col),j=i+(action==='left'?-1:1)
   if(i<0||j<0||j>=bench.ids.length)return
   const next=bench.ids.slice()
   next.splice(j,0,next.splice(i,1)[0])
   setColumns(next)
   const column=owner===benchDialog?benchDialog:benchInline
   const moving=$('button[data-col="'+col+'"][data-bench="'+action+'"]',column)
   moving?.focus({preventScroll:true})
   const grid=$('.bn-grid',column),cell=moving?.closest('th')
   if(grid&&cell)grid.scrollLeft=cell.offsetLeft-grid.clientWidth/2+cell.offsetWidth/2
 }else if(action==='table'||action==='pairs'||action==='anchor'||action==='link'){
   bench.tab=action==='table'?'table':'pairs'
   bench.pair=pair||'';bench.anchor=action==='anchor'?col:''
   bench.limit=30
   openBench()
 }else if(action==='next'||action==='prev'){
   const grid=$('.bn-grid',benchDialog),first=$('thead th:nth-child(2)',grid)
   grid.scrollLeft+=first.offsetWidth*(action==='next'?1:-1)
   benchPaging()
 }else if(action==='detail'){
   if(benchDialog.open)benchDialog.close()
   detail(col)
 }else if(action==='journey'){
   benchDialog.close()
   if(bench.selecting)setPicking(false)
   openJourney(a,to)
 }else if(action==='more'){
   const prev=$('.bn-pair-list',benchDialog).scrollTop
   bench.limit+=60;drawBenchDialog();$('.bn-pair-list',benchDialog).scrollTop=prev
 }else if(action==='svg'||action==='md')saveBench(action)
}
function initNodeCompare(){
 bench.limit=30
 bench.model=nodeTable(bench.ids,E,refs,network)
 bench.sampleUsed=read('node-compare',null)!==null
 refreshBenchUI()
 document.addEventListener('change',ev=>{
   if(ev.target.dataset.compareNode)toggleColumn(ev.target.dataset.compareNode)
   if(ev.target.id==='bnAnchor'){
     bench.anchor=ev.target.value;bench.limit=30;bench.pair='';drawBenchDialog()
     $('#bnAnchor')?.focus()
   }
 })
 for(const dlg of [benchPicker,benchDialog])dlg.addEventListener('click',ev=>{
   if(ev.target!==dlg)return
   const r=dlg.getBoundingClientRect()
   if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()
 })
 window.addEventListener('resize',benchPaging)
 const changed=new MutationObserver(records=>{
   if(!bench.selecting)return
   if(records.some(record=>[...record.addedNodes].some(el=>el.nodeType===1&&(el.matches(markTargets)||el.querySelector(markTargets)))))updatePickMarks()
 })
 changed.observe(overview,{subtree:true,childList:true})
}
