(()=>{
'use strict'
const $=(q,scope=document)=>scope.querySelector(q), $$=(q,scope=document)=>[...scope.querySelectorAll(q)]
const {events:all,projectName,refs,themes,chapters,routes,asOf,note}=JSON.parse($('#content').textContent)
const E=Object.fromEntries(all.map(e=>[e.id,e])), T=Object.fromEntries(themes.map(t=>[t.key,t]))
const icons={
 checkBox:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3.5 3.5 6.5-7"/>',
 matrix:'<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M3 9h18M9 4v16M15 4v16"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 route:'<circle cx="5" cy="6" r="2.6"/><circle cx="19" cy="18" r="2.6"/><path d="M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10"/>',
 swap:'<path d="M3 7h17l-4-4m5 14H4l4 4"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 multi:'<path d="M3 5h5m0 0 6 7-6 7H3M14 12h7M3 12h5"/><circle cx="3" cy="5" r="1.5"/><circle cx="3" cy="19" r="1.5"/><circle cx="14" cy="12" r="2"/><circle cx="21" cy="12" r="1.5"/>',
 fit:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><rect x="7" y="8" width="10" height="8" rx="1"/>',
 timeline:'<path d="M2 12h3m5 0h4m5 0h3M7 9V5m10 10v4"/><circle cx="7.5" cy="12" r="2.5"/><circle cx="16.5" cy="12" r="2.5"/>',
 fork:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12H9c5 0 2-7 7.5-7M9 12c5 0 2 7 7.5 7"/>',
 nodes:'<path d="m7 6 10 5M7 18l10-5M5 8v8M10 4l6 2M10 20l6-2"/><circle cx="5" cy="5" r="2.6"/><circle cx="5" cy="19" r="2.6"/><circle cx="19" cy="12" r="2.7"/>',
 tree:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
 target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.1"/>',
 chat:'<path d="M6 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-5 4zM7 8h10M7 12h6"/>',
 picture:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m3.5 17 5-5 3 3 4.5-5 5 5"/><circle cx="8" cy="8" r="1.5"/>',
 bot:'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 7V3H9M2 12v4m20-4v4m-13-4v3m6-3v3"/>',
 bars:'<path d="M4 3v17h17M9 15v-5m5 5V5m5 10V8"/>',
 bookmark:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
 moon:'<path d="M20.5 14.2A9 9 0 0 1 9.8 3.5 8.95 8.95 0 1 0 20.5 14.2Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
 mouse:'<path d="M5 4 9 20l3-7 7-3zM13 14l6 6"/>',
 expand:'<path d="M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 up:'<path d="m5 12 7-7 7 7m-7-7v15"/>',
 right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',
 down:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 out:'<path d="M6 18 18 6M7 6h11v11"/>',
 sort:'<path d="M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4"/>',
 tick:'<path d="m4 12 5 5L20 6"/>',round:'<circle cx="12" cy="12" r="9"/>',yes:'<path d="M21 12a9 9 0 1 1-5.5-8.3M8 11.5l4 4L22 5"/>',
 book:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 paper:'<path d="M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6M9 16h6"/>',
 pen:'<path d="m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
 bulb:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4"/>'
}
function I(key,cl=''){return `<svg aria-hidden="true" class="ic ${cl}" viewBox="0 0 24 24">${icons[key]||icons.paper}</svg>`}
$$('[data-icon]').forEach(el=>el.outerHTML=I(el.dataset.icon))
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const pad=n=>String(n).padStart(2,'0'), norm=s=>s.toLowerCase().normalize('NFKC').replace(/[\s\-.–—_·‑]/g,'')
let persistent=true
const storageKey='ai-lineage:v1:',legacyKey='ai-atlas:v1:'
function read(k,d){
 try{
  const value=localStorage.getItem(storageKey+k)??localStorage.getItem(legacyKey+k)
  return JSON.parse(value??'null')??d
 }catch{persistent=false;return d}
}
function write(k,v){try{localStorage.setItem(storageKey+k,JSON.stringify(v))}catch{persistent=false}}
const loadSet=k=>new Set([].concat(read(k,[])).filter(x=>Object.hasOwn(E,x)))
const saved=loadSet('saved'),done=loadSet('done'),root=document.documentElement
const state={page:'map',t:'',era:-1,query:'',desc:false,kind:'',route:Math.max(0,Math.min(routes.length-1,Number(read('path',0))||0))}
const chart=$('#chart'), overview=$('#overview'), peek=$('#peek'), drawer=$('#drawer'), modal=$('#modal'), view=$('#bodyView'), search=$('#search')
let filtered=all, detailId='', sequence=[], stack=[], timer=0, lastWidth=0
function theme(dark){
 root.classList.toggle('dark',dark)
 for(const t of themes)root.style.setProperty('--t-'+t.key,dark?t.dark:t.color)
 $('#theme').innerHTML=I(dark?'sun':'moon')
 $('#theme').title=dark?'切换浅色':'切换深色'
}
theme(read('dark',false))
const color=t=>`--c:var(--t-${t})`, chip=t=>`<span class="chip theme" style="${color(t)}">${T[t].name}</span>`
const isPaper=s=>s.url.startsWith('https://arxiv.org/')
const stamp=s=>isPaper(s)?'预印本':s.type
const date=e=>e.date.replaceAll('-','.')
const topics=[...new Set(Object.values(refs).map(r=>r.type))]
function unit(n,label){return root.lang==='en'&&n===1?label.replace(/s$/,''):label}
const mainKey=e=>norm([e.short,e.title,T[e.t].name,e.alias,e.date,e.t==='l'?'大语言模型LLM自然语言处理NLP':e.t==='r'?'RL':e.t==='a'?'Agent工具调用':e.t==='b'?'评测基准评估Benchmark':e.t==='g'?'多模态视觉生成':e.t==='m'?'机器学习ML':'神经网络深度学习DL'].join(' '))
const refText=s=>norm([s.title,s.by,s.type,s.key,s.url].join(' '))
const keys=Object.fromEntries(all.map(e=>[e.id,mainKey(e)])), corpus=Object.fromEntries(all.map(e=>[e.id,norm([keys[e.id],e.summary,e.detail,...e.ref.map(k=>refText(refs[k]))].join(' '))]))
function match(e){return (!state.t||e.t===state.t)&&(state.era<0||state.era===e.era)&&corpus[e.id].includes(norm(state.query))}
function toast(str){const el=$('#toast');el.textContent=str;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2000)}
// The header illustration is a projected lattice. Each small disk is a sampled intersection.
function art(){
 const S=$('#art'), sin=Math.sin, cos=Math.cos, pi=Math.PI
 let buf=`<defs>
 <linearGradient id="ink"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".18" stop-color="currentColor" stop-opacity=".44"/><stop offset=".56" stop-color="currentColor" stop-opacity=".91"/><stop offset=".86" stop-color="currentColor" stop-opacity=".72"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
 <radialGradient id="fog"><stop stop-color="currentColor" stop-opacity=".105"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
 <pattern id="mesh" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".83" fill="currentColor" opacity=".24"/></pattern>
 </defs><ellipse cx="390" cy="99" rx="288" ry="90" fill="url(#fog)"/><rect width="560" height="151" x="80" y="16" fill="url(#mesh)" opacity=".6"/>`
 const pos=(t,s)=>{
  const a=t*2*pi
  const y=99+30*sin(a*1.55-1.5+s*1.45)+32*cos(a*1.02-0.15+s*1.14)+s*20+11*sin(3*a-1.3+s*1.9)
  return [t*680,y].map(v=>+v.toFixed(2))
 }
 for(let j=0;j<=34;j++){
  const s=j/17-1, path=[]
  for(let i=0;i<=128;i++)path.push(pos(i/128,s))
  buf+=`<path stroke="url(#ink)" fill="none" d="M${path.join('L')}" stroke-width="${j%5===0?1.15:.72}" opacity="${.41+.39*Math.abs(s)}"/>`
 }
 for(let i=1;i<49;i++){
  let x=i/50, opacity=Math.pow(sin(x*pi),.65), path=[]
  for(let j=0;j<=34;j++)path.push(pos(x,j/17-1))
  buf+=`<path stroke="currentColor" stroke-width=".6" opacity="${.35*opacity}" d="M${path.join('L')}" fill="none"/>`
  for(let j=0;j<35;j+=2){
   let [cx,cy]=path[j], mag=(i*13+j*7)%31
   if(mag%3===1)continue
   buf+=`<circle cx="${cx}" cy="${cy}" r="${mag===0?3.5:mag%9===0?1.9:1}" fill="currentColor" opacity="${opacity*(mag%9===0?1:.78)}" ${mag===0?'stroke="var(--bg)" stroke-width="1.4"':''}/>`
  }
 }
 S.innerHTML=buf
}
art()
const mapName=e=>({mp:'神经元',dart:'达特茅斯',astra:'GPT-6.3',robot:'机器人',codex:'Codex',senior:'Senior SWE',pro:'SWE Pro',epoch:'端侧模型',tiny:'模型压缩'})[e.id]||e.short
/*RELATIONS*/
function makeChart(){
 let buffer=`<div class="axis">技术主线</div><div class="periods">${chapters.map((c,i)=>`<button data-era="${i}" aria-label="${c.period} ${c.name}">${c.period}</button>`).join('')}</div><div class="guides">${chapters.map(()=>'<i></i>').join('')}</div>`
 for(const t of themes){
   const pts=chapters.flatMap((c,k)=>{
    let v=all.filter(e=>e.era===k&&e.t===t.key)
    return v.map((e,j)=>({e,p:(k+(j+.5)/v.length)*100/chapters.length}))
   })
   buffer+=`<button class="lane theme" data-lane="${t.key}" style="${color(t.key)}"><span class="sym">${I(t.icon)}</span>${t.name}</button>
   <div class="track theme" data-track="${t.key}" style="${color(t.key)};--start:${pts[0].p}%;--end:${100-pts.at(-1).p}%">${pts.map(({e,p})=>`<button class="dot" data-id="${e.id}" aria-label="${e.date} ${e.short} · ${e.title}" style="left:${p}%"><span hidden data-year="${e.year}">${mapName(e)}</span></button>`).join('')}</div>`
 }
 chart.innerHTML=buffer
 place()
}
function place(force=false){
 const sample=$('.track',chart)
 if(!sample||!sample.clientWidth)return
 const w=sample.clientWidth
 if(!force&&w===lastWidth)return
 lastWidth=w
 const ctx=document.createElement('canvas').getContext('2d'),css=getComputedStyle($('.dot span'))
 ctx.font=css.fontWeight+' '+css.fontSize+' '+css.fontFamily
 const active=!!norm(state.query)
 for(const track of $$('.track')){
  const t=T[track.dataset.track], placed=[], pts=$$('.dot',track).map(el=>({el,e:E[el.dataset.id],x:parseFloat(el.style.left)*w/100}))
  const visible=pts.filter(p=>bench.selecting||trace.near.has(p.e.id)||p.e.id===trace.id||t.labels.includes(p.e.id)||(active||state.era!==-1||state.t===t.key)&&match(p.e))
  const rank=p=>p.e.id===trace.id?-500:trace.near.has(p.e.id)?-400:(active||state.era!==-1)&&match(p.e)?(keys[p.e.id].includes(norm(state.query))?-200:-100):0
  visible.sort((a,b)=>rank(a)-rank(b)||(t.labels.indexOf(a.e.id)+101)%101-(t.labels.indexOf(b.e.id)+101)%101)
  const loc=new Map(), tiers=[placed], lift=new Map()
  const focused=pts.some(p=>p.e.id===trace.id)
  const expanded=overview.classList.contains('expanded')
  const rise=n=>n*(expanded?30:27)+(focused&&n?11:0)
  // Give clustered relatives their own label tiers without moving their dates.
  if(trace.id||bench.selecting)for(const {e,x} of visible){
    if(!bench.selecting&&e.id!==trace.id&&!trace.near.has(e.id))continue
    const width=ctx.measureText(mapName(e)).width*1.05+15
    const left=Math.max(2,Math.min(w-width-2,x-width/2))
    let level=tiers.findIndex(group=>group.every(([a,b])=>a>left+width+3||b<left-3))
    if(level<0){level=tiers.length;tiers.push([])}
    tiers[level].push([left,left+width])
    lift.set(e.id,rise(level))
    loc.set(e.id,left+width/2-x)
  }
  const extra=(rise(tiers.length-1)+(focused?(expanded?10:5):0))+'px'
  track.style.setProperty('--extra',extra)
  track.previousElementSibling.style.setProperty('--extra',extra)
  for(const {x,e} of visible){
   if(loc.has(e.id))continue
   const width=ctx.measureText(mapName(e)).width+5
   let left=Math.max(4,Math.min(w-width-4,x-width/2))
   const gap=8
   const orig=left
   for(const [lo,hi] of placed){
    if(lo<left+width+gap&&hi>left-gap)left=lo+hi>2*x?lo-gap-width:hi+gap
   }
   if(left<3||left+width>w-3||Math.abs(orig-left)>Math.min(13,width*.3)||placed.some(v=>v[0]+.01<left+width+gap&&v[1]-.01>left-gap))continue
   placed.push([left,left+width])
   loc.set(e.id,left+width/2-x)
  }
  pts.forEach(({el,e,x},i)=>{
    const k=loc.has(e.id)
    el.classList.toggle('key',k)
    el.classList.toggle('raised',!!lift.get(e.id))
    el.style.setProperty('--lift',(lift.get(e.id)||0)+'px')
    $('span',el).hidden=!k
    el.style.setProperty('--shift',(loc.get(e.id)||0)+'px')
    el.style.setProperty('--hit',Math.min(32,(pts[i+1]?.x??w*2)-x,x-(pts[i-1]?.x??-w))+'px')
  })
 }
 if(trace.id)drawTimeEdges()
}
function dim(){
 for(const b of $$('[data-era]',chart)){const yes=+b.dataset.era===state.era;b.classList.toggle('sel',yes);b.setAttribute('aria-pressed',yes)}
 $$('.guides i').forEach((el,i)=>el.classList.toggle('active',i===state.era))
 for(const b of $$('.lane')){const key=b.dataset.lane,yes=key===state.t,dim=!!state.t&&!yes;b.classList.toggle('sel',yes);b.setAttribute('aria-pressed',yes);b.classList.toggle('dim',dim);b.nextElementSibling.classList.toggle('dim',dim)}
 for(const el of $$('.dot'))el.classList.toggle('miss',!match(E[el.dataset.id]))
 $('#clearMap').hidden=!state.t&&state.era<0&&!state.query
 place(true)
}
function star(id){
 const yes=saved.has(id)
 return `<button class="sq ${yes?'fav':''}" aria-label="${yes?'取消收藏':'收藏'} ${E[id].short}" aria-pressed="${yes}" data-save="${id}" title="${yes?'取消收藏':'加入收藏'}">${I('bookmark')}</button>`
}
function mark(id,compact=false){
 const yes=done.has(id)
 return `<button class="${compact?'sq mark':yes?'control on':'primary'} ${yes?'yes':''}" aria-label="${yes?'撤销已学':'标记已学'} ${E[id].short}" data-done="${id}" aria-pressed="${yes}" title="${yes?'撤销已学':'标记已学'}">${I(yes?'yes':'round')}${compact?'':yes?'已学完':'标记已学'}</button>`
}
function story(e,i=-1){
 const step=i!==-1
 return `<div class="story theme" style="${color(e.t)}">
 <button class="story-main" data-id="${e.id}"><i class="vline"></i>${step?`<span class="stepno">${pad(i+1)}</span>`:`<time>${date(e)}</time>`}<i class="joint"></i>
 <span class="story-body"><span class="storymeta"><strong>${e.short}</strong>${chip(e.t)}${step?`<time>${e.year}</time>`:done.has(e.id)?I('yes','done'):''}</span>
 <span class="brief">${e.summary}</span></span></button>
 ${step?mark(e.id,true):''}${benchCheck(e.id)}${star(e.id)}<button class="sq go" data-trace="${e.id}" aria-label="查看 ${e.short} 技术脉络" title="查看技术脉络">${I('fork')}</button></div>`
}
function source(r,e,inList=false){
 return `<div class="sourcerow theme" style="${color(e.t)}"><span class="sym">${I(({博客:'pen',史料:'book',教程:'book',项目:'code',发布:'out'})[r.type]||'paper')}</span>
 <a class="src" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><span class="title">${esc(r.title)}${I('out')}</span><span class="source-info"><span>${stamp(r)}</span><span>${esc(r.by)}</span>${r.date?`<time>${r.date}</time>`:''}</span></a>${inList?`<button class="linknode" data-id="${e.id}">${e.short}${I('right')}</button>`:''}</div>`
}
function empty(title,desc,action='reset',btn='清除筛选'){
 return `<div class="empty">${I(action==='home'?'bookmark':'search')}<h3>${title}</h3><p>${desc}</p><button class="control" data-act="${action}">${btn}</button></div>`
}
function opts(title,items,v){return (title?`<option value="">${title}</option>`:'')+items.map(([key,name])=>`<option value="${key}" ${key===v?'selected':''}>${name}</option>`).join('')}
const toc=()=>`<select id="mobileEra" aria-label="筛选年代">${opts('',[[-1,'全部年代'],...chapters.map((c,i)=>[i,c.period])],state.era)}</select>
<select id="topic" aria-label="筛选技术主线">${opts('全部主线',themes.map(t=>[t.key,t.name]),state.t)}</select>`
const sortBtn=()=>`<button class="control" data-act="sort" aria-label="切换排列顺序">${I('sort')}${state.desc?'最新优先':'从早到晚'}</button>`
function directory(){
 const rows=chapters.map((c,i)=>[c,i])
 return `<aside class="directory" aria-label="按时期浏览"><button data-era="-1" class="${state.era<0?'on':''}">${I('grid')}全部年代<span class="cnum">${all.length}</span></button><div class="line"></div>${(state.desc?rows.reverse():rows).map(([c,i])=>`<button data-era="${i}" class="${state.era===i?'on':''}"><span class="mono">${c.period}</span>${c.name.replace('Transformer 与预训练','预训练').replace('统计学习与神经网络','统计学习').replace('深度学习的突破','深度学习').replace('生成模型与指令对齐','生成与对齐').replace('推理与长程任务','长程任务').replace('系统效率与评测','前沿研究').replace('工具使用与推理','工具与推理')}</button>`).join('')}</aside>`
}
function bar(title,n,tools){
 return `<div class="bar"><div class="flex"><h2>${title}</h2><span class="count" aria-live="polite">${n}</span></div><div class="toolset">${tools}</div></div>`
}
function listView(savedPage=false){
 const q=norm(state.query)
 filtered=all.filter(e=>(!savedPage||saved.has(e.id))&&match(e))
 if(state.desc)filtered.reverse()
 if(savedPage&&!saved.size)return empty('还没有收藏','在节点旁点击书签，即可把想重读的资料放在这里。','home','浏览时间线')
 let head=bar(q?'搜索结果':savedPage?'已收藏节点':'里程碑详解',filtered.length,toc()+sortBtn()+(state.era<0&&!state.t&&!q?'':'<button class="control on" data-act="reset">清除筛选</button>'))
 let body=''
 if(q){
   filtered.sort((a,b)=>Number(keys[b.id].includes(q))-Number(keys[a.id].includes(q)))
   body=`<section class="panel">${filtered.map(e=>story(e)).join('')}</section>`
 }else{
  for(const i of new Set(filtered.map(e=>e.era))){
   const c=chapters[i]
   body+=`<section class="panel"><div class="section"><div><div class="flex"><time>${c.period}</time><h3>${c.name}</h3></div>${savedPage||state.t?'':`<p class="summary">${c.summary}</p>`}</div></div>${filtered.filter(e=>e.era===i).map(e=>story(e)).join('')}</section>`
  }
 }
 return head+`<div class="layout">${directory()}<div>${filtered.length?body:empty('没有匹配的节点','可以更换关键词、主线或年代。')}</div></div>`
}
function learning(){
 const r=routes[state.route],completed=r.ids.filter(id=>done.has(id)).length,progress=Math.round(100*completed/r.ids.length)
 filtered=r.ids.map(k=>E[k])
 return bar('选择路径',routes.length,`<select id="mobilePath" aria-label="选择学习路径">${opts('',routes.map((p,i)=>[i,p.name]),state.route)}</select>`)+
 `<div class="layout"><aside class="directory learnmenu">${routes.map((p,i)=>`<button data-path="${i}" class="${i===state.route?'on':''}"><span class="mono">${pad(i+1)}</span>${p.name}</button>`).join('')}</aside>
 <article class="path"><div class="readhead"><h2>${r.name}</h2><span class="muted">已有 ${completed} / ${r.ids.length} 个节点学完</span></div><p>${r.goal}</p>
 <div class="progress" role="progressbar" aria-label="学习进度" aria-valuenow="${progress}" aria-valuemax="100" aria-valuemin="0"><i style="width:${progress}%"></i></div>
 <div>${filtered.map((e,i)=>story(e,i)).join('')}</div><div class="exercise"><h3 class="flex">${I('pen')}动手练习</h3><p>${r.exercise}</p></div></article></div>`
}
function library(){
 const q=norm(state.query)
 const entries=new Map()
 for(const e of all)for(const k of e.ref){
  const s=refs[k]
  if(state.t&&state.t!==e.t||state.era!==-1&&e.era!==state.era||state.kind&&state.kind!==s.type)continue
  if(q&&!keys[e.id].includes(q)&&!refText(s).includes(q))continue
  if(!entries.has(k)||e.ref[0]===k)entries.set(k,{s,e})
 }
 const items=[...entries.values()].sort((a,b)=>(a.s.date||a.e.date).localeCompare(b.s.date||b.e.date))
 if(state.desc)items.reverse()
 filtered=[...new Set(items.map(r=>r.e))]
 return bar('原始资料',entries.size,toc()+sortBtn()+(state.t||state.era!==-1||state.kind||state.query?'<button class="control on" data-act="reset">清除筛选</button>':''))+
 `<div class="tags">${['',...topics].map(k=>`<button class="pill ${state.kind===k?'on':''}" data-kind="${k}">${k||'全部类型'}</button>`).join('')}</div>`+
 (items.length?`<div class="refblock">${items.map(({s,e})=>source(s,e,true)).join('')}</div>`:empty('没有找到资料','可以尝试作者、技术名称或论文标题。'))
}
function render(){
 hideTip()
 $('#savedNum').textContent=saved.size||''
 const p=state.page
 for(const b of $$('[data-page]')){b.classList.toggle('on',b.dataset.page===p);if(b.dataset.page===p)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 const intro={
  map:['1943 — 2026','人工智能发展史',`<span><b>${all.length}</b> 个关键节点</span><i></i><span><b>${themes.length}</b> 条技术主线</span><i></i><span><b>${Object.keys(refs).length}</b> 份资料</span>`],
  learn:['LEARNING PATHS','学习路径',`<span>已学完 <b>${done.size}</b>${unit(done.size,' 个节点')}</span><i></i><span>按主题循序学习，进度在各路径间共享</span>`],
  saved:['BOOKMARKS','我的收藏',`<span>已收藏 <b>${saved.size}</b>${unit(saved.size,' 个节点')}</span><i></i><span>${persistent?'收藏和进度保存在当前浏览器':'浏览器未开放本地存储，仅本次有效'}</span>`],
  refs:['READING INDEX','资料库','<span>论文、报告、项目与技术博客</span><i></i><span>点击标题打开原文</span>']
 }[p]
 $('#intro').innerHTML=`<div class="eyebrow">${intro[0]}</div><h1>${intro[1]}</h1><div class="meta">${intro[2]}</div>`
 overview.hidden=p!=='map'
 if(!overview.hidden)dim()
 const active=document.activeElement?.id
 view.innerHTML=p==='learn'?learning():p==='refs'?library():listView(p==='saved')
 if(['topic','mobileEra','mobilePath'].includes(active))document.getElementById(active)?.focus({preventScroll:true})
}
function reset(clear=true){
 if(trace.id)stopTrace()
 state.t='';state.era=-1;state.kind=''
 if(clear){state.query='';search.value=''}
}
function toTop(){scrollTo(0,0)}
function navigate(page){
 if(bench.selecting&&page!=='map')setPicking(false)
 reset();state.page=page;render();toTop()
 if(page==='map')$('#scroller').scrollLeft=0
}
function setPath(i){state.route=i;write('path',i);render();toTop()}
function filterEra(num,flip=false){stopTrace();state.era=flip&&state.era===num?-1:num;render()}
function jumpToBody(){view.scrollIntoView({block:'start'})}
let hovered=null
function hideTip(){hovered=null;peek.hidden=true}
function showTip(el,focus=false){
 const e=E[el?.dataset?.id]
 if(!e||drawer.open||modal.open||el.closest('.sourcerow')||!el.classList.contains('dot')&&!el.classList.contains('story-main'))return
 if(!focus&&!matchMedia('(any-hover:hover)').matches)return
 if(hovered===el)return
 hovered=el
 const r=el.getBoundingClientRect(), x=el.classList.contains('dot')?r.left+r.width/2:Math.min(r.left+300,r.right-100)
 peek.className='theme'
 peek.style.cssText=color(e.t)
 peek.innerHTML=`<div class="hrow"><time>${date(e)}</time>${chip(e.t)}</div><h3>${e.short}</h3><p>${e.summary}</p><div class="tail"><span>${esc(refs[e.ref[0]].by)}</span><span class="flex">${e.ref.length}${unit(e.ref.length,' 份资料')} ${I('right')}</span></div>`
 if(el.classList.contains('dot'))appendReason(e)
 peek.hidden=false
 const rect=peek.getBoundingClientRect()
 const top=(el.classList.contains('key')?$('span',el).getBoundingClientRect().top:r.top)-rect.height-10
 peek.style.left=Math.max(10,Math.min(x-rect.width/2,document.documentElement.clientWidth-rect.width-10))+'px'
 peek.style.top=Math.max(9,Math.min(innerHeight-rect.height-9,top<10?r.bottom+11:top))+'px'
}
function detail(id,mode='start'){
 const e=E[id]
 if(!e)return
 hideTip()
 if(mode==='start'){
  stack=[]
  sequence=trace.mode==='route'&&trip.path?.ids.includes(id)?trip.path.ids:(filtered.includes(e)?filtered:all).map(x=>x.id)
 }else if(mode==='related'){
  stack.push({id:detailId,sequence})
  sequence=all.map(x=>x.id)
 }
 detailId=id
 const i=sequence.indexOf(id),r=refs[e.ref[0]]
 drawer.style.cssText=color(e.t)
 drawer.className='theme'
 drawer.setAttribute('aria-label',e.short+' · 节点详情')
 drawer.innerHTML=`<div class="dialoghead"><div class="flex">${stack.length?`<button class="sq" data-act="back" aria-label="返回关联节点">${I('left')}</button>`:''}<time>${e.date}</time>${chip(e.t)}<span class="muted">${stamp(r)}</span></div><div class="flex">${benchCheck(id,true)}${star(id)}<button data-act="close" class="sq" aria-label="关闭详情" autofocus>${I('close')}</button></div></div>
 <article class="dscroll"><h2>${e.short}</h2><p class="subtitle">${e.title}</p><p>${e.summary}</p>${jumpButton(e)}<button data-bench="view" class="drawer-bn-num">${bench.ids.length?`查看对比 (${bench.ids.length})`:''}</button><p class="explain">${e.detail}</p>
 <details class="tradeNote"><summary>优势、局限与适用场景</summary><p><b>优势　</b>${esc(e.trade.strength)}</p><p><b>局限　</b>${esc(e.trade.limit)}</p><p><b>适用场景　</b>${esc(e.trade.scene)}</p></details>
 <div class="quiz"><div class="flex">${I('bulb')}想一想</div><p>${e.q}</p><details><summary>查看参考答案</summary><p>${e.a}</p></details></div>
 <h3>原文与延伸阅读<small>${e.ref.length}${unit(e.ref.length,' 份资料')}</small></h3><div>${e.ref.map(k=>source(refs[k],e)).join('')}</div>
 ${readingLinks(e)}</article>
 <div class="dfooter">${mark(id)}<div class="flex"><button class="control" data-act="prev" ${i<=0?'disabled':''}>${I('left')}上一个</button><button class="control" data-act="next" ${i>=sequence.length-1?'disabled':''}>下一个${I('right')}</button></div></div>`
 if(!drawer.open)drawer.showModal()
 else $('[data-act="close"]',drawer).focus({preventScroll:true})
 $('.dscroll',drawer).scrollTop=0
}
function move(d){detail(sequence[sequence.indexOf(detailId)+d],'move')}
function about(){
 hideTip()
 modal.innerHTML=`<div class="hrow"><h2>选编说明</h2><button class="sq" data-act="close" aria-label="关闭">${I('close')}</button></div>
 <p>这是一份截至 ${asOf} 的学习选编。收录改变研究方法、评测或应用方式的工作，近期侧重编程智能体与实证研究。最后一个节点是 ${all.at(-1).date} 的端侧运行更新。</p>
 <p>${note}</p><p>空心圆标出本视图中的代表节点，实心点也可以打开。点击技术主线或年代可筛选，再次点击可取消。手机可以左右滑动图表，或在下方按年代浏览。</p>
 <h3>节点横向对比</h3><p>开启“勾选对比”后，点击任意图上的技术节点即可增删表格列。勾选期间仍可搜索、筛选或切换视图。退出勾选即可恢复普通点击。也可在“节点对比”中按关键词添加，或载入 CoT、RAG、ReAct 和 SWE-agent 示例。</p>
 <h3>技术脉络</h3><p>${relationNote}</p><p>时间轴高亮直接关联，再点选中节点打开详情。“相邻关系”解释每一条连线。“多级脉络”可分别展开前置与后续。选择 0 层可隐藏一侧，选择全部可看到这个方向所有可达的节点。</p>
 <p>多级图按从中心出发的最少步数标注层数。每个节点只显示一次，位置按箭头方向排布。同一技术有时可经多条路径到达。悬停节点可追踪路线，点击连线可查看关系依据。勾选“仅看技术传承”就只沿实线展开。</p>
 <h3>两点路径</h3><p>选择起点和终点后，优先推荐只含采用或演进的路线，再按虚线数量和步数排序。可自选 2 至 6 条路线同时比较，或切换到单线精读。没有单向链时，提供一条最短对读路线。箭头保留原始方向。</p>
 <p>相同的节点只显示一次。颜色和字母标识各条路线。悬停彩线或字母可突出整条路线，悬停共用节点可看到所有经过它的路线。点击图例可锁定并切换下方精读内容，点“全部”恢复总览。</p>
 <p>分叉点有至少两个不同去向，汇合点有至少两个不同来源。标记按当前所选路线和原始箭头计算。点击标记节点可并排比较各支，切换技术重点或阅读对应论文。重合的区段会合并。对读与评测也参与图形分支，但不作为直接技术继承的证据。</p>
 <p>每一站列出问题、改进与代表原文。史料、规范、报告和产品发布按实际类型标注。节点年份与论文发表年份可能不同。</p>
 <h3>资料与本地记录</h3><p>原文链接需联网，部分期刊仅开放摘要。收藏与学习进度保存在当前浏览器的本地存储中，移动文件或清理浏览数据可能使记录不可见。</p>
 <p>按 / 搜索，方向键切换已打开的节点，Esc 关闭弹窗。</p>`
 modal.showModal()
}
function expand(){
 const yes=overview.classList.toggle('expanded')
 $('#expand').innerHTML=I(yes?'close':'expand')
 $('#expand').title=yes?'收起全景图':'展开全景图'
 $('#expand').setAttribute('aria-label',$('#expand').title)
 document.querySelector('header').inert=yes
 for(const el of [$('#bodyView'),$('footer'),$('#up')])el.inert=yes
 hideTip();place(true);drawBranches()
}
function toggle(id,isMark){
 const set=isMark?done:saved
 if(set.has(id))set.delete(id);else set.add(id)
 write(isMark?'done':'saved',[...set])
 if(drawer.open){
  const el=$(isMark?'[data-done]':'[data-save]',drawer)
  el.outerHTML=isMark?mark(id):star(id)
  $(isMark?'[data-done]':'[data-save]',drawer).focus({preventScroll:true})
 }
 render()
 if(trace.mode==='route')syncJourneyMarks(id)
 if(!drawer.open){
  const selector=isMark?'data-done':'data-save'
  $(`[${selector}="${id}"]`,trace.mode==='route'?journey:view)?.focus({preventScroll:true})
  toast((set.has(id)?isMark?'已标记为学完':'已加入收藏':isMark?'已撤销标记':'已取消收藏')+(persistent?'':'（仅本次有效）'))
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button')
 if(!b){
  if(ev.target===drawer||ev.target===modal){
   const r=ev.target.getBoundingClientRect()
   if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close()
  }
  return
 }
 if(b.dataset.bench){benchCommand(b);return}
 const {page,id,act,save,done:did,lane,era,path,kind}=b.dataset
 if(page)return navigate(page)
 if(handleTrace(b))return
 if(id)return detail(id,drawer.open?'related':'start')
 if(save||did)return toggle(save||did,!!did)
 if(lane){stopTrace();state.t=state.t===lane?'':lane;render();return}
 if(era!==undefined){filterEra(+era,!!b.closest('#chart'));if(b.closest('aside'))jumpToBody();return}
 if(path!==undefined)return setPath(+path)
 if(kind!==undefined){state.kind=kind;render();return}
 switch(act){
 case 'theme':theme(!root.classList.contains('dark'));setCompareColors();write('dark',root.classList.contains('dark'));break
 case 'reset':reset();render();if(!b.closest('#overview'))jumpToBody();break
 case 'top':toTop();break
 case 'sort':state.desc=!state.desc;render();break
 case 'home':state.desc=false;navigate('map');break
 case 'close':b.closest('dialog').close();break
 case 'back':{const p=stack.pop();sequence=p.sequence;detail(p.id,'move');break}
 case 'prev':move(-1);break
 case 'next':move(1);break
 case 'about':about();break
 case 'expand':expand();break
 }
})
document.addEventListener('change',e=>{
 if(e.target.id==='topic'){stopTrace();state.t=e.target.value;render()}
 if(e.target.id==='mobileEra')filterEra(+e.target.value)
 if(e.target.id==='mobilePath')setPath(+e.target.value)
})
let composing=false
function query(){
 if(composing)return
 stopTrace()
 if(state.page==='learn'){state.page='map';reset(false)}
 state.query=search.value.trim()
 render();toTop()
 if(state.page==='map'&&filtered.length&&state.query){
   const el=$(`[data-id="${filtered[0].id}"]`,chart)
   if(el){const w=$('#scroller');const a=el.getBoundingClientRect(),r=w.getBoundingClientRect()
   if(a.left<r.left+116||a.right>r.right-20)w.scrollLeft+=a.x-r.x-r.width*.57}
 }
}
search.addEventListener('compositionstart',()=>composing=true)
search.addEventListener('compositionend',()=>{composing=false;query()})
search.addEventListener('input',query)
document.addEventListener('keydown',e=>{
 if(benchPicker.open||benchDialog.open)return
 if(e.target.closest?.('.stop-field'))return
 if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return
 if(drawer.open){
  if(e.key==='ArrowRight')move(1)
  if(e.key==='ArrowLeft')move(-1)
  return
 }
 if(modal.open||jointDialog.open)return
 if(e.key==='Escape'&&bench.selecting){e.preventDefault();setPicking(false);return}
 if(e.key==='Escape'&&clearComparisonFocus()){e.preventDefault();return}
 if(e.key==='Escape'){hideTip();if(overview.classList.contains('expanded'))expand();else if(trace.id)stopTrace()}
 if(e.key==='/'&&e.target!==search&&!overview.classList.contains('expanded')){e.preventDefault();search.focus();search.select()}
 if(e.key==='Enter'&&e.target===search&&filtered.length){e.preventDefault();detail(filtered[0].id)}
})
document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch')return
 const el=e.target.closest('[data-id]')
 if(el)showTip(el)
})
document.addEventListener('pointerout',e=>{if(hovered&&!hovered.contains(e.relatedTarget))hideTip()})
document.addEventListener('focusin',e=>{if(e.target.matches('[data-id]:focus-visible'))showTip(e.target,true)})
document.addEventListener('focusout',hideTip)
document.addEventListener('scroll',()=>{hideTip();$('#up').hidden=scrollY<550},{capture:true,passive:true})
window.addEventListener('blur',hideTip)
drawer.addEventListener('close',()=>{if(!drawer.open){detailId='';drawer.replaceChildren();hideTip()}})
window.addEventListener('resize',()=>{hideTip();place(true);drawBranches();responsive()})
function responsive(){search.placeholder=innerWidth<365?'搜索':innerWidth<490||root.lang==='en'&&search.offsetWidth<185?'搜索节点':'搜索技术、论文或作者'}
// The URL carries graph selections. Save the other controls just for the
// language change, scoped to this tab and file, then consume them once.
const language=$('#language'), switchKey=storageKey+'switch:'+location.pathname
language.value=root.lang
language.addEventListener('change',()=>{
 const next=language.value
 const url=new URL(location.href)
 url.searchParams.set('lang',next)
 try{localStorage.setItem(storageKey+'language',next)}catch{}
 try{
   sessionStorage.setItem(switchKey,JSON.stringify({next,...state,kind:topics.indexOf(state.kind),
     y:scrollY,x:scroller.scrollLeft,selecting:bench.selecting,ids:bench.ids,saved:[...saved],done:[...done]}))
 }catch{}
 location.replace(url.href)
})
let previous
try{
 const s=JSON.parse(sessionStorage.getItem(switchKey))
 sessionStorage.removeItem(switchKey)
 if(s&&s.next===root.lang&&['map','learn','saved','refs'].includes(s.page)){
   state.page=s.page
   state.t=Object.hasOwn(T,s.t)?s.t:''
   state.era=Number.isInteger(s.era)&&chapters[s.era]?s.era:-1
   state.query=search.value=String(s.query||'')
   state.desc=!!s.desc
   state.kind=topics[s.kind]||''
   if(Number.isInteger(s.route)&&routes[s.route])state.route=s.route
   for(const id of s.saved)if(Object.hasOwn(E,id))saved.add(id)
   for(const id of s.done)if(Object.hasOwn(E,id))done.add(id)
   bench.ids=s.ids.filter(id=>Object.hasOwn(E,id))
   previous=s
 }
}catch{}
responsive()
makeChart()
render()
restoreTrace()
initNodeCompare()
if(previous?.selecting)setPicking(true)
if(previous)requestAnimationFrame(()=>{
 scroller.scrollLeft=previous.x
 window.scrollTo({top:previous.y,behavior:'instant'})
})
document.fonts.ready.then(()=>{place(true);drawBranches()})
})()
