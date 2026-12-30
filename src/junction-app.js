// The junction panel stays local to the selected comparison, including for reverse reading.
const jointDialog=$('#jointDialog')
let junction=null, selectedProfiles=[]
function jIcon(role){
 const split=role==='fork'
 return `<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 10h5c4 0 2-6 8-6h3M7 10c4 0 2 6 8 6h3" transform="${split?'':'translate(20 0) scale(-1 1)'}"/></svg>`
}
function junctionJumpList(model){
 return `<div class="joint-jumps">${['fork','merge'].map(role=>`<div class="joint-jump"><span class="jr-type jr-${role}">${jIcon(role)}${junctionName(role)}</span>${(role==='fork'?model.forks:model.merges).map(v=>`<button data-open-joint="${v.id}" data-role="${role}">${esc(v.event.short)}</button>`).join('')}</div>`).join('')}</div>`
}
function junctionHint(v){
 const roles=[]
 if(v.fork)roles.push(v.afterEdges.length+' 个去向')
 if(v.merge)roles.push(v.beforeEdges.length+' 个来源')
 return roles.join('，')+'。点击对比各条路线的技术、优势、局限和适用场景。'
}
function memberKeys(members){
 return members.map(i=>cx.model.routes[i].key).join('、')
}
function jrPills(members){
 return `<span class="jr-letters">${members.map(i=>`<b style="--tint:var(--cr${i})">${cx.model.routes[i].key}</b>`).join('')}</span>`
}
function jrChoices(state){
 return junctionOptions(cx.model).map(o=>`<option value="${o.id}/${o.role}" ${o.id===state.v.id&&o.role===state.role?'selected':''}>${junctionName(o.role)} · ${esc(E[o.id].short)}</option>`).join('')
}
function openJunction(id,kind){
 const model=cx.model
 if(!cx.active||!model?.nodes.has(id))return
 const node=model.nodes.get(id)
 const role=kind??(node.fork?'fork':'merge')
 const state=junctionStudy(model,id,role)
 if(!state)return
 hideTip()
 junction=state
 selectedProfiles=state.groups.map(()=>null)
 const {v,a,b,groups,branches,tip}=state
 const fork=role==='fork'
 model.routes.forEach(r=>jointDialog.style.setProperty('--cr'+r.i,'var(--j-tone'+r.tone+')'))
 const arms=branches.map(arm=>{
  const here=esc(arm.node.event.short)
  const rel=arm.edge.link
  return `<span class="jr-arm" title="${esc(rel.why)}">${jrPills(arm.members)}${fork?'去往':'来自'} <b>${here}</b><small class="${rel.solid?'':'context'}">${rel.kind}</small></span>`
 }).join('')
 jointDialog.style.setProperty('--alternatives',groups.length)
 const dual=v.fork&&v.merge
 const toggle=dual?`<div class="jr-dual">${['merge','fork'].map(k=>`<button data-role-switch="${k}" aria-pressed="${k===role}">${k==='fork'?'查看分叉':'查看汇合'}</button>`).join('')}</div>`:''
 jointDialog.innerHTML=`<div class="jr-top">
   <div class="jr-title"><span class="jr-type jr-${role}">${jIcon(role)}${junctionName(role)}</span><h2 id="jointHeading">${esc(v.event.short)}</h2>
     <button class="jr-view" data-jr-detail="${v.id}">节点详情 ${I('right')}</button></div>
   <div class="jr-controls">${toggle}<div class="jr-shift" hidden><button class="sq" aria-label="查看左侧路线" data-pan="-1">${I('left')}</button><button class="sq" aria-label="查看右侧路线" data-pan="1">${I('right')}</button></div><select aria-label="切换分叉点或汇合点" id="jrChoose">${jrChoices(state)}</select>
   <button class="sq" aria-label="关闭路线对比" data-jr-close autofocus>${I('close')}</button></div></div>
   <div class="jr-scroll">
    <section class="jr-summary"><div class="jr-where"><b>${esc(a.event.short)} <span>→</span> ${esc(b.event.short)}</b>
      <span>${v.members.length} 条路线 · ${branches.length} 个${fork?'去向':'来源'}</span>
      ${v.members.length>groups.length?`<span>相同区段合并为 ${groups.length} 列</span>`:''}</div>
      <div class="jr-arms">${arms}</div>
      <p>${esc(tip)}</p>
    </section>
    <div id="jrMatrix"></div>
    <div class="jr-explanation"><span>${groups.some(g=>g.comparative.length)?'实线箭头表示采用或演进，虚线箭头表示评测或对读。':''} 优势与局限按所选技术归纳，适用场景为学习建议。</span><button class="control" data-jr-export>${I('down')}导出本次对比</button></div>
   </div>`
 renderJunctionMatrix()
 if(!jointDialog.open)jointDialog.showModal()
 else $('#jrChoose',jointDialog).focus({preventScroll:true})
 const scroll=$('.jr-scroll',jointDialog)
 scroll.scrollTop=0
 scroll.scrollLeft=0
 scroll.addEventListener('scroll',junctionPaging,{passive:true})
 junctionPaging()
}
function junctionPaging(){
 if(!jointDialog.open)return
 const nav=$('.jr-shift',jointDialog),port=$('.jr-scroll',jointDialog)
 nav.hidden=port.scrollWidth<=port.clientWidth+2
 $('[data-pan="-1"]',nav).disabled=port.scrollLeft<1
 $('[data-pan="1"]',nav).disabled=port.scrollLeft+port.clientWidth>=port.scrollWidth-2
}
window.addEventListener('resize',junctionPaging)
function focusFor(group,i){
 const key=selectedProfiles[i]
 return key?singleProfile(cx.model.nodes.get(key)):group.profile
}
function roleSelector(g,i){
 const active=selectedProfiles[i],p=g.profile
 const desc=g.scope==='直接关联'||g.scope==='技术对照'?g.scope:p.ids.length>1?'关键组合':'重点'
 const options=`<option value="">${desc} · ${esc(p.title)}</option>`+g.points.filter(v=>p.ids.length!==1||v.id!==p.ids[0]).map(v=>`<option value="${v.id}" ${active===v.id?'selected':''}>${v.event.year} · ${esc(v.event.short)}</option>`).join('')
 return `<select class="jr-focus" title="切换本列重点技术" aria-label="路线 ${memberKeys(g.members)} 的对比重点" data-focus-col="${i}">${options}</select>`
}
function segmentLine(g,profile){
 return `<div class="jr-chain">${g.points.map((v,j)=>{
   const link=g.links[j]
   return `<span class="jr-term"><button class="${profile.ids.includes(v.id)?'jr-current':''}" data-jr-detail="${v.id}" title="查看 ${esc(v.event.short)} 的节点资料">${esc(v.event.short)}</button>${!link?'':`<i class="${link.solid?'':'dotted'}" title="${link.kind} · ${esc(link.why)}">${link.solid?'→':'⇢'}</i>`}</span>`
 }).join('')}</div>`
}
function jrSources(profile){
 return `<div class="jr-sources">${profile.ids.map(k=>{
  const e=E[k],s=refs[e.primary]
  return `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.title)} · ${esc(s.by)} · ${s.date}">${esc(e.short)} · ${s.type} ${I('out')}</a>`
 }).join('')}</div>`
}
function renderJunctionMatrix(){
 const {groups}=junction
 const mark=g=>`style="--accent-route:var(--cr${g.members[0]})"`
 const head=groups.map((g,i)=>{
    const profile=focusFor(g,i)
    return `<th scope="col" ${mark(g)}><div class="jr-col-title">${jrPills(g.members)}<strong>${esc(profile.title)}</strong></div></th>`
 }).join('')
 const row=(id,label,value)=>`<tr class="jr-${id}"><th scope="row">${label}</th>${groups.map((g,i)=>`<td ${mark(g)}><div class="jr-cell"><span class="jr-repeat">${jrPills(g.members)}</span><div>${value(g,i,focusFor(g,i))}</div></div></td>`).join('')}</tr>`
 $('#jrMatrix').innerHTML=`<table aria-label="${junctionName(junction.role)}路线比较"><thead><tr><th scope="col">比较路线</th>${head}</tr></thead><tbody>
   ${row('segments','技术路径',(g,i,p)=>segmentLine(g,p))}
   ${row('select','对比重点',(g,i)=>roleSelector(g,i))}
   ${row('problem','解决的问题',(g,i,p)=>esc(p.problem))}
   ${row('method','技术做法',(g,i,p)=>esc(p.method))}
   ${row('strength','优势',(g,i,p)=>esc(p.strength))}
   ${row('limit','局限',(g,i,p)=>esc(p.limit))}
   ${row('scene','适用场景',(g,i,p)=>esc(p.scene))}
   ${row('refs','重点原文',(g,i,p)=>jrSources(p))}
   ${row('read','继续学习',g=>`<div class="jr-link-set">${g.members.map(i=>`<button data-jr-read="${i}" style="--accent-route:var(--cr${i})">精读路线 ${cx.model.routes[i].key}${I('right')}</button>`).join('')}</div>`)}
  </tbody></table>`
}
function downloadJunction(){
 const {v,a,b,groups,role}=junction
 const title=v.event.short+' · '+junctionName(role)+'对比'
 const notes=['# '+title,'',a.event.short+' → '+b.event.short,'',junction.tip,'']
 for(const [i,g] of groups.entries()){
   const profile=focusFor(g,i)
   notes.push('## 路线 '+memberKeys(g.members)+' · '+profile.title,'',
     g.points.map((p,k)=>p.event.short+(g.links[k]?(g.links[k].solid?' → ':' ⇢ '):'')).join(''),'',
     '**解决的问题**　'+profile.problem,'','**技术做法**　'+profile.method,'',
     '**优势**　'+profile.strength,'','**局限**　'+profile.limit,'','**适用场景**　'+profile.scene,'',
     '**重点原文**　'+profile.ids.map(k=>{const s=refs[E[k].primary];return '['+s.title+']('+s.url+')'}).join(' · '),'')
 }
 notes.push('虚线表示对读或评测。场景建议用于学习，实际表现需在同一任务和预算下验证。')
 const download=document.createElement('a')
 download.href=URL.createObjectURL(new Blob([notes.join('\n')],{type:'text/markdown;charset=utf-8'}))
 download.download=title+'.md'
 document.body.appendChild(download);download.click();download.remove()
 setTimeout(()=>URL.revokeObjectURL(download.href),30000)
}
jointDialog.addEventListener('change',ev=>{
 const el=ev.target
 if(el.id==='jrChoose'){openJunction(...el.value.split('/'));return}
 if(!el.hasAttribute('data-focus-col'))return
 const col=+el.dataset.focusCol
 const panel=$('.jr-scroll',jointDialog)
 const {scrollTop,scrollLeft}=panel
 selectedProfiles[col]=el.value||null
 renderJunctionMatrix()
 panel.scrollTop=scrollTop;panel.scrollLeft=scrollLeft
 $('[data-focus-col="'+col+'"]',jointDialog).focus({preventScroll:true})
})
jointDialog.addEventListener('click',ev=>{
 ev.stopPropagation()
 const b=ev.target.closest('button')
 if(!b){
   if(ev.target===jointDialog){
    const r=jointDialog.getBoundingClientRect()
    if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)jointDialog.close()
   }
   return
 }
 if(b.dataset.pan){
   const port=$('.jr-scroll',jointDialog)
   port.scrollLeft+=Number(b.dataset.pan)*$('#jrMatrix thead th:nth-child(2)',jointDialog).getBoundingClientRect().width
   junctionPaging()
   return
 }
 if(b.hasAttribute('data-jr-close')){jointDialog.close();return}
 if(b.hasAttribute('data-jr-export')){downloadJunction();return}
 if(b.dataset.roleSwitch){openJunction(junction.v.id,b.dataset.roleSwitch);return}
 if(b.dataset.jrDetail){
   jointDialog.close();detail(b.dataset.jrDetail)
 }else if(b.hasAttribute('data-jr-read')){
   jointDialog.close();pinRoute(+b.dataset.jrRead,true)
   scrollToStop($('#journeyGuide'))
 }
})
jointDialog.addEventListener('close',()=>{if(!jointDialog.open){jointDialog.replaceChildren();junction=null;selectedProfiles=[]}})
