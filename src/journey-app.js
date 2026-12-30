// Point-to-point route view. It reuses the same curated nodes and edge directions as the timeline.
const journey=$('#journeyView'), choices=$('#journeyChoose'), road=$('#journeyRoad'), lessons=$('#journeyLessons')
const trip={start:'tr',end:'sweagent',variant:0,result:null,path:null,steps:[],active:0}
const routeTokens=new Map(all.map(e=>[e.id,norm(e.short+' '+e.tag+' '+e.title+' '+e.alias+' '+T[e.t].name+' '+e.year+' '+e.ref.map(k=>refs[k].title+' '+refs[k].by).join(' '))]))
let stopMenu=null
function journeyHash(){return '&to='+trip.end+(trip.variant?'&alt='+trip.variant :'')+comparisonHash()}
function openJourney(start,end,variant=0){
 if(!network.has(start)||!network.has(end))return
 closeStopList();hideTip()
 if(drawer.open)drawer.close()
 if(state.page!=='map')navigate('map')
 Object.assign(trip,{start,end,variant,active:0})
 visit(start,'route',false)
}
function lookupField(key,name){
 const current=E[trip[key]]
 return `<div class="stop-field ${key}" data-endpoint="${key}">
   <label for="find-${key}">${name}</label>
   <div class="stop-input"><input type="text" role="combobox" id="find-${key}" aria-label="${name}" aria-autocomplete="list" aria-controls="pick-${key}" aria-expanded="false" autocomplete="off" spellcheck="false" value="${esc(current.short)}" placeholder="输入关键词搜索">
     <time>${current.year}</time>${I('chevron')}</div>
   <div class="stop-options" id="pick-${key}" role="listbox" aria-label="${name}候选" hidden></div></div>`
}
function closeStopList(){
 if(!stopMenu)return
 const {input,field,list,key}=stopMenu
 stopMenu=null
 field.classList.remove('open');input.value=E[trip[key]].short;list.hidden=true
 input.setAttribute('aria-expanded','false')
 input.removeAttribute('aria-activedescendant')
}
function pointAt(n){
 if(!stopMenu||!stopMenu.shown.length)return
 const m=stopMenu
 m.pos=Math.max(0,Math.min(n,m.shown.length-1))
 const old=$('[aria-selected="true"]',m.list)
 if(old)old.setAttribute('aria-selected','false')
 const row=m.list.children[m.pos]
 row.setAttribute('aria-selected','true')
 m.input.setAttribute('aria-activedescendant',row.id)
 if(row.offsetTop<m.list.scrollTop)m.list.scrollTop=row.offsetTop
 else if(row.offsetTop+row.offsetHeight>m.list.scrollTop+m.list.clientHeight)
   m.list.scrollTop=row.offsetTop+row.offsetHeight-m.list.clientHeight
}
function populateStops(){
 if(!stopMenu)return
 const m=stopMenu,q=norm(m.input.value.trim())
 function score(e){
  const name=norm(e.short)
  return name===q?0:name.startsWith(q)?1:name.includes(q)?2:keys[e.id].includes(q)?3:4
 }
 const found=q?all.filter(e=>routeTokens.get(e.id).includes(q)).sort((a,b)=>score(a)-score(b)):all
 m.shown=found
 m.list.innerHTML=found.length?found.map(e=>`<button type="button" role="option" tabindex="-1" class="theme" style="${color(e.t)}" data-pick="${e.id}" data-end="${m.key}" id="choice-${m.key}-${e.id}" aria-selected="false">
   <time>${e.year}</time><strong>${esc(e.short)}</strong><span>${T[e.t].name}</span></button>`).join(''):'<div class="no-stop">没有匹配节点，试试英文简称或年份</div>'
 m.list.scrollTop=0
 if(found.length)pointAt(q?0:found.findIndex(e=>e.id===trip[m.key]))
 else m.input.removeAttribute('aria-activedescendant')
}
function openStopList(input){
 if(stopMenu?.input===input)return
 closeStopList()
 const field=input.closest('.stop-field'),key=field.dataset.endpoint,list=$('.stop-options',field)
 stopMenu={key,input,field,list,shown:[],pos:0}
 input.value='';field.classList.add('open');list.hidden=false;input.setAttribute('aria-expanded','true')
 populateStops()
}
function setStop(key,id){
 if(!network.has(id))return
 const keyboard=stopMenu?.input.matches(':focus-visible')
 openJourney(key==='start'?id:trip.start,key==='end'?id:trip.end)
 if(keyboard)$(cx.active?'#cxLegend button':'#journeyRoad .j-card')?.focus({preventScroll:true})
}
choices.addEventListener('focusin',ev=>{if(ev.target.matches('input[role=combobox]'))openStopList(ev.target)})
choices.addEventListener('click',ev=>{
 const field=ev.target.closest('.stop-field')
 if(!field||ev.target.closest('.stop-options'))return
 const input=$('input',field)
 input.focus({preventScroll:true});openStopList(input)
})
choices.addEventListener('input',ev=>{if(ev.target===stopMenu?.input)populateStops()})
choices.addEventListener('pointerdown',ev=>{if(ev.target.closest('[data-pick]')&&ev.pointerType!=='touch')ev.preventDefault()})
choices.addEventListener('keydown',ev=>{
 if(!stopMenu||ev.target!==stopMenu.input||ev.isComposing)return
 const m=stopMenu,k=ev.key
 if(k==='Tab'){closeStopList();return}
 if(k==='Escape'){ev.preventDefault();closeStopList();m.input.blur();return}
 if(k==='Enter'){ev.preventDefault();if(m.shown[m.pos])setStop(m.key,m.shown[m.pos].id);return}
 if(k==='ArrowDown'||k==='ArrowUp'){ev.preventDefault();pointAt(m.pos+(k==='ArrowDown'?1:-1))}
})
document.addEventListener('pointerdown',ev=>{if(stopMenu&&!stopMenu.field.contains(ev.target))closeStopList()},true)
document.addEventListener('focusin',ev=>{if(stopMenu&&!stopMenu.field.contains(ev.target))closeStopList()},true)
journey.addEventListener('change',ev=>{
 if(ev.target.id==='routeVariant'){
  if(cx.active){pinRoute(Number(ev.target.value),true);return}
  openJourney(trip.start,trip.end,Number(ev.target.value))
  $('#routeVariant')?.focus({preventScroll:true})
 }
})
function routeMenu(){
 const {paths,total}=trip.result
 if(paths.length<2)return ''
 const frequency=new Map()
 for(const p of paths)for(const id of p.ids)frequency.set(id,(frequency.get(id)||0)+1)
 const entries=paths.map((p,i)=>{
   const names=p.ids.slice(1,-1).filter(id=>frequency.get(id)===1)
   const via=names[0]||p.ids.find(k=>!paths[0].ids.includes(k))||p.ids[1]
   return [i,(i===0?'推荐路线':`路线 ${i+1} · 经 ${E[via].short}`)+' · '+p.links.length+' 步']
 })
 return `<div class="variant"><label for="routeVariant">路线</label><select id="routeVariant" aria-label="选择路线" title="共 ${total} 条，按技术传承优先排列">${opts('',entries,trip.variant)}</select></div>`
}
function renderJourney(){
 const result=resolveJourney(trip.start,trip.end,E,network,Infinity)
 prepareComparison(result)
 const variant=Number.isSafeInteger(trip.variant)&&result.paths[trip.variant]?trip.variant:0
 const path=result.paths[variant], mode=result.mode
 Object.assign(trip,{result,variant,path,steps:path?journeySteps(path,E,refs):[],active:0})
 choices.innerHTML=`<div class="stop-controls">${lookupField('start','起点')}
   <button class="sq swap-stops" data-journey="swap" aria-label="交换起点和终点" title="交换起点和终点">${I('swap')}</button>${lookupField('end','终点')}</div>${comparisonToggle()}
   <div class="export-journey"><button class="control" data-journey="svg" ${path?'':'disabled'}>${I('down')}${cx.active?'对比图':'路径图'} SVG</button>
   <button class="control" data-journey="md" ${path?'':'disabled'}>${I('book')}笔记 MD</button></div>`
 road.hidden=cx.active
 comparison.hidden=!cx.active
 if(cx.active){
   road.replaceChildren()
   renderComparison()
   renderReading()
   return
 }
 clearComparisonDrawing()
 const pure=path&&!path.context&&mode==='forward'
 const summary=$('#journeySummary')
 const paperCount=trip.steps.filter(s=>s.source.type==='论文').length
 const docs=paperCount===trip.steps.length?paperCount+unit(paperCount,' 篇论文'):trip.steps.length+unit(trip.steps.length,' 份原文')+(paperCount?'（含 '+paperCount+unit(paperCount,' 篇论文')+'）':'')
 const details=path&&path.ids.length>1?`<span>${path.ids.length} 个节点</span><i></i><span>${docs}</span>${result.total>1?`<i></i><span>${result.total>result.paths.length?'列出前 '+result.paths.length+' 条 / ':''}共 ${result.total} 条路线</span>`:''}`:''
 summary.innerHTML=`<div class="journey-type"><b class="${pure?'pure':''}">${journeyType(mode,path)}</b>${details}</div>
  ${routeMenu()}<span class="j-description">${pure?'悬停预览 · 点击节点跳到问题、改进与原文':journeyExplanation(mode,path)}</span>`
 if(!path){road.replaceChildren();lessons.replaceChildren();$('#journeyGuide').replaceChildren();return}
 drawRoad()
 renderReading()
}
function renderReading(){
 $('#journeyGuide').innerHTML=`<div class="flex"><h3>逐节点精读</h3>${cx.active?compareReadingMenu():''}<span class="read-total"></span></div><button data-journey="top">${I('up')}回到选点区</button>`
 lessons.innerHTML=trip.steps.map(stepArticle).join('')
 syncJourneyMarks()
}
function connector(link,i,where){
 const back=link.back,description=E[link.from].short+' → '+E[link.to].short+' · '+link.why
 return `<button class="j-join ${where} ${back?'backwards':''} ${link.solid?'':'comparison'}" data-jump="${i+1}" title="${esc(description)}" aria-label="${link.kind}，${esc(description)}"><span>${link.kind}</span><i></i></button>`
}
let roadWidth=0
function drawRoad(){
 if(journey.hidden||!trip.path||!road.clientWidth)return
 const w=roadWidth=road.clientWidth
 const vertical=w<440, n=trip.steps.length, max=vertical?1:Math.max(2,Math.floor((w-4)/152))
 const rows=Math.ceil(n/max), cols=Math.ceil(n/rows)
 road.classList.toggle('vertical',vertical)
 road.style.setProperty('--jcols',cols)
 road.innerHTML=trip.steps.map(({e,i})=>{
   const r=Math.floor(i/cols), j=i%cols, rtl=r%2===1
   const col=rtl?cols-j:j+1
   const next=trip.path.links[i]
   return `<div class="j-slot" style="grid-row:${r+1};grid-column:${col}">
    <button class="j-card ${i===0?'first':i===n-1?'last':'middle'}" data-jump="${i}" aria-label="第 ${i+1} 站 ${esc(e.short)}，${e.tag}">
     <span class="j-year"><span>${pad(i+1)}</span><time>${e.year}</time></span>
     <strong>${esc(e.short)}</strong><span class="j-tag">${e.tag}</span></button>
    ${next?connector(next,i,j===cols-1?'south':rtl?'west':'east'):''}</div>`
 }).join('')
}
new ResizeObserver(()=>{if(road.clientWidth&&road.clientWidth!==roadWidth)drawRoad()}).observe(road)
function stepArticle({e,i,source:s,incoming:rel}){
 const badge=rel?`<div class="bridge ${rel.solid?'':'contrast'}"><span class="bridge-kind">${rel.kind}</span>
    <b>${esc(E[rel.from].short)} → ${esc(E[rel.to].short)}</b><span>${esc(rel.why)}</span></div>`:''
 return `<article class="j-article theme" style="${color(e.t)}" id="station-${i}" aria-labelledby="stage-${e.id}">
   <div class="j-rail"><span>${pad(i+1)}</span></div>
   <div class="j-content">
    <div class="j-head"><div><h3 id="stage-${e.id}">${esc(e.short)}</h3>${chip(e.t)}<time>${e.date}</time></div>
     <div class="j-actions">${star(e.id)}${mark(e.id,true)}<button class="j-more" data-id="${e.id}">详情${I('right')}</button></div>
    </div>
    ${badge}
    <div class="j-columns">
     <div><h4>要解决的问题</h4><p>${esc(e.problem)}</p></div>
     <div><h4>改进与贡献</h4><p>${esc(e.advance)}</p></div>
    </div>
    <a class="j-ref" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
     <span class="j-paper">${I(s.type==='论文'?'paper':'book')}${s.type}</span><span><strong>${esc(s.title)} ${I('out')}</strong><small>${esc(s.by)}　·　${s.date}${isPaper(s)&&s.type==='论文'?'　·　arXiv 预印本':''}</small></span>
    </a>
   </div></article>`
}
function syncJourneyMarks(id){
 if(!trip.path||journey.hidden)return
 const keys=trip.path.ids
 if(id&&keys.includes(id)){
   const card=$('#station-'+keys.indexOf(id))
   $('[data-save]',card).outerHTML=star(id);$('[data-done]',card).outerHTML=mark(id,true)
 }
 const count=keys.filter(k=>done.has(k)).length
 $('.read-total',journey).textContent='已学 '+count+' / '+keys.length
}
function showStopPreview(button){
 if(hovered===button||!trip.path||drawer.open||modal.open)return
 const {e,source}=trip.steps[Number(button.dataset.jump)]
 const rect=button.getBoundingClientRect()
 hovered=button
 peek.className='theme j-tip';peek.style.cssText=color(e.t)
 peek.innerHTML=`<div class="hrow"><time>${date(e)}</time>${chip(e.t)}</div><h3>${esc(e.short)}</h3>
 <p><b>问题　</b>${esc(e.problem)}</p><p><b>改进　</b>${esc(e.advance)}</p>
 <div class="tail">${source.type}　${esc(source.title)}</div>`
 peek.hidden=false
 const frame=peek.getBoundingClientRect()
 const x=Math.max(8,Math.min(root.clientWidth-frame.width-8,rect.left+(rect.width-frame.width)/2))
 const y=rect.bottom+frame.height+14<innerHeight?rect.bottom+9:rect.top-frame.height-9
 peek.style.left=x+'px';peek.style.top=Math.max(8,y)+'px'
}
road.addEventListener('pointerover',ev=>{
 const button=ev.target.closest('.j-card')
 if(button&&ev.pointerType!=='touch')showStopPreview(button)
})
road.addEventListener('focusin',ev=>{if(ev.target.matches('.j-card:focus-visible'))showStopPreview(ev.target)})
function downloadJourney(type){
 const svg=type==='svg', {steps,result,path}=trip
 const doc=cx.active?(svg?comparisonSVG(cx.model):comparisonMarkdown(cx.model,refs)):
  (svg?journeySVG(steps,result.mode,path):journeyMarkdown(steps,result.mode,path))
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([doc],{type:svg?'image/svg+xml;charset=utf-8':'text/markdown;charset=utf-8'}))
 a.download=(E[trip.start].short+'到'+E[trip.end].short+'-'+(cx.active?'多路线对比':journeyType(result.mode,path)+'-'+(trip.variant+1))+'.'+type).replace(/[\\/:*?"<>|]/g,'-')
 document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function scrollToStop(target){
 hideTip()
 const full=overview.classList.contains('expanded')
 const box=target.getBoundingClientRect()
 if(full)overview.scrollTop=target===overview?0:overview.scrollTop+box.top-overview.getBoundingClientRect().top-12
 else window.scrollTo(0,Math.max(0,window.scrollY+box.top-$('#top').offsetHeight-12))
}
function handleJourneyAction(b){
 const {mode,from,to,pick,end,journey:action,jump}=b.dataset
 if(mode==='route'){
  if(trace.mode!=='route'){
   const id=trace.id||((state.query||state.t||state.era!==-1)&&filtered[0]?.id)||trip.start
   openJourney(id,trip.end,id===trip.start?trip.variant:0)
  }
  return true
 }
 if(from||to){
   openJourney(from||trip.start,to||trip.end)
   return true
 }
 if(pick){setStop(end,pick);return true}
 if(trace.mode!=='route')return false
 if(handleComparisonAction(b))return true
 if(action==='swap'){openJourney(trip.end,trip.start,trip.variant);return true}
 if(action==='md'||action==='svg'){downloadJourney(action);return true}
 if(action==='top'){scrollToStop(overview);return true}
 if(jump!==undefined){
   trip.active=Number(jump)
   const next=$('#station-'+trip.active)
   $$('.j-article',lessons).forEach(row=>row.classList.toggle('current',row===next))
   if(b.matches(':focus-visible'))$('.j-more',next).focus({preventScroll:true})
   scrollToStop(next)
   return true
 }
 return false
}
