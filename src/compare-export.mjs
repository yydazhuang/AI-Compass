import {projectName} from './guide.mjs'
import {layoutComparison,compareColors,compareDark} from './compare.mjs'
import {junctionName,junctionNotes} from './junctions.mjs'

function diagramEscape(text){
 return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
function labelWidth(label){
 return [...label].reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1:/[WMQ]/.test(c) ? .92 : /[ilI. /-]/.test(c) ? .35 : .64),0)
}
function labelParts(label,capacity){
 if(labelWidth(label)<=capacity)return [label]
 const chunks=label.split(/(?<=-)|\s+/)
 if(chunks.length<2)return [label]
 let fit=Infinity, result=[]
 for(let i=1;i<chunks.length;i++){
   const join=a=>a.join(' ').replaceAll('- ','-')
   const parts=[join(chunks.slice(0,i)),join(chunks.slice(i))]
   const score=Math.max(...parts.map(labelWidth))
   if(score<fit){fit=score;result=parts}
 }
 return result
}
export function comparePalette(dark=false){
 return dark?compareDark:compareColors
}
function junctionBadge(v,w,h,print){
 const double=v.fork&&v.merge
 const width=double?(w>=131?116:88):print?104:w>=122?88:78
 const height=print?25:22
 const x=print?11:8
 const size=print?13:11.5
 const pill=role=>{
   const fork=role==='fork'
   const localW=double?(width-4)/2:width
   const label=double?(fork?'分叉':'汇合'):junctionName(role)
   const left=fork||!double?x:x+localW+4
   const shape=fork?'M1 7h4c4 0 3-5 7-5h2M5 7c4 0 3 5 7 5h2':'M1 2h2c4 0 3 5 8 5h3M1 12h2c4 0 3-5 8-5'
   const compact=double&&w<131
   const icon=compact?'':`<path transform="translate(6 ${height/2-7})" d="${shape}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`
   return `<g class="cx-junction cx-${role}" data-joint-role="${role}" transform="translate(${left} ${h-height-7})">
   <rect rx="5" width="${localW}" height="${height}"/>
   ${icon}<text x="${compact?localW/2:24}" y="${height/2+4.1}" font-weight="650" font-size="${size}" text-anchor="${compact?'middle':'start'}" fill="currentColor">${label}</text>
   ${!double&&!print?`<path d="M${localW-14} 14l7-7m-6 0h6v6" fill="none" stroke="currentColor" stroke-width="1.3"/>`:''}</g>`
 }
 return (v.fork?pill('fork'):'')+(v.merge?pill('merge'):'')
}
export function drawBundle(model,layout,print=false){
 const {width,height,cardW:w,cardH:h}=layout
 const esc=diagramEscape
 const style=model.routes.map(r=>`--cr${r.i}:${r.color}`).join(';')
 const marker=print?'lineageSheet':'lineageChart'
 const tags=model.routes.map(({i})=>`<marker id="${marker}End${i}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path fill="var(--cr${i})" d="M0 .8 9.7 5 0 9.2 2 5Z"/></marker>`).join('')
 const coords=model.ordered.map(v=>({x:v.x-w/2,y:v.y-h/2}))
 const trackLine=({edge:e,i,d},n)=>{
   const l=e.link,name=model.routes[i].key+' · '+(l.back?e.b.event.short:e.a.event.short)+' → '+(l.back?e.a.event.short:e.b.event.short)+' · '+l.kind
   const hit=e.members.length>1?9:16
   return `<g class="cx-line cx-part cx-hit${l.solid?'':' cx-dash'}" data-routes="${i}" data-route-index="${i}" data-track="${n}" style="--route:var(--cr${i})" aria-label="${esc(name)}">
    ${print?'<title>'+esc(name+'　'+l.why)+'</title>':''}
    <path class="cx-stroke" d="${d}" marker-end="url(#${marker}End${i})"/>
    <path d="${d}" fill="none" stroke="transparent" stroke-width="${hit}" pointer-events="stroke"/>
   </g>`
 }
 const card=(v,j)=>{
   const e=v.event,first=model.start===v,last=model.end===v, count=v.members.length
   const isEnd=first||last,mainRoute=v.members[0], narrow=w<117
   const bits=v.members.join(' '), desc=v.members.map(i=>model.routes[i].key).join('、')
   const dense=w<53+count*19
   const inset=narrow?8:12
   const font=print?17:narrow?12.5:14.3
   const lines=labelParts(e.short,(w-inset*2)/font)
   const header=print?23:19
   const raw=dense?e.year+' · '+e.tag:e.tag
   const sub=labelWidth(raw)*(narrow?11:12)<w-2*inset?raw:dense?String(e.year):e.tag
   const showSub=h>=88||lines.length===1
   const titleY=(lines.length===1?h/2+4:showSub?h/2-5:h/2+4)-(v.junction?5:0)
   const group=[first?'起点':last?'终点':'',junctionName(v.junction)||(count>1?'共用节点':'')].filter(Boolean).join('，')
   const caption=esc(e.short+'，'+e.year+'，'+group+'，路线 '+desc)
   const top=dense?'':`<text class="cx-date" x="${inset}" y="${header}" font-size="${print?14:11.5}">${e.year}</text>`
   const gap=Math.min(print?23:20,(w-2*inset-15)/Math.max(1,count-1))
   const dots=v.members.map((i,m)=>{
     const xx=dense?(w-(count-1)*gap)/2+gap*m:w-inset-8-gap*(count-1-m)
     return `<g class="cx-dot cx-part cx-hit" data-routes="${i}" data-route-index="${i}" transform="translate(${xx} ${header-4})" style="--route:var(--cr${i})">
        <circle r="${print?9.5:8.25}" fill="var(--route)"/>
        <text text-anchor="middle" y="3.5" font-size="${print?11.7:10.3}" font-weight="700" fill="var(--cx-letter)">${model.routes[i].key}</text>
       </g>`
   }).join('')
   const text=lines.map((s,k)=>{
     const available=w-2*inset
     const fit=labelWidth(s)*font>available?` textLength="${available}" lengthAdjust="spacingAndGlyphs"`:''
     return `<text x="${inset}" class="cx-name" y="${titleY+k*(font+2)}" font-size="${font}" font-weight="650"${fit}>${esc(s)}</text>`
   }).join('')
   const subSize=print?13.5:narrow?11:12
   const fitSub=labelWidth(sub)*subSize>w-2*inset?` textLength="${w-2*inset}" lengthAdjust="spacingAndGlyphs"`:''
   const subline=showSub?`<text x="${inset}" class="cx-sub" y="${h-(print?10:9)}" font-size="${subSize}"${fitSub}>${esc(sub)}</text>`:''
   const mark=v.junction?junctionBadge(v,w,h,print):subline
   const xy=coords[j]
   return `<g class="cx-node cx-part cx-hit${isEnd?' cx-terminus':count>1?' cx-shared':' cx-unique'}" data-cnode="${v.id}" ${v.junction?`data-junction="${v.junction}" aria-haspopup="dialog"`:''} data-routes="${bits}" style="--route:var(--cr${mainRoute})" transform="translate(${xy.x} ${xy.y})" aria-label="${caption}${v.junction&&!print?'，点击对比路线':''}" ${print?'':'role="button" tabindex="0"'}>
    ${print?'<title>'+caption+'　'+esc(e.problem+' '+e.advance)+'</title>':''}
    <rect class="cx-box" width="${w}" height="${h}" rx="${narrow?9:12}"/>
    ${top}${dots}${text}${mark}</g>`
 }
 const inside=`<defs>${tags}</defs>${layout.tracks.map(trackLine).join('')}${model.ordered.map(card).join('')}`
 return print?inside:`<svg class="cx-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="${style}" role="group" aria-label="合并路线图，共 ${model.nodes.size} 个节点">${inside}</svg>`
}

export const bundleStyles=`
.cx-svg{--cx-bg:#fff;--cx-text:#162b35;--cx-secondary:#57707c;--cx-border:#86a2ac;--cx-letter:#fff;--cx-cap:#133d40;font-family:"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;user-select:none}
.cx-svg text{pointer-events:none}
.cx-fork{color:#804407}.cx-fork rect{fill:#ffe7bf;stroke:#efc588;stroke-width:.6}
.cx-merge{color:#3d409c}.cx-merge rect{fill:#e5e5ff;stroke:#b9bcea;stroke-width:.6}
.cx-junction rect{pointer-events:all}
.cx-node:hover .cx-junction rect{stroke:currentColor;stroke-width:1.2}
.cx-stroke{fill:none;stroke:var(--route);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;transition:stroke-width .12s}
.cx-dash .cx-stroke{stroke-dasharray:5 5}
.cx-hit{cursor:pointer}
.cx-node{color:var(--cx-text)}
.cx-box{fill:var(--cx-bg);stroke:var(--cx-border);stroke-width:1.35}
.cx-unique .cx-box{stroke:var(--route);fill:color-mix(in srgb,var(--route) 4%,var(--cx-bg))}
.cx-node .cx-date{font-family:Consolas,ui-monospace,monospace;fill:var(--cx-secondary)}
.cx-node .cx-sub{fill:var(--cx-secondary)}
.cx-node .cx-name{letter-spacing:-.17px;fill:var(--cx-text)}
.cx-terminus .cx-box{fill:var(--cx-cap);stroke:var(--cx-cap)}
.cx-terminus .cx-name{fill:#fff}
.cx-terminus .cx-sub,.cx-terminus .cx-date{fill:#d3edeb}
.cx-terminus circle{stroke:#ffffff99;stroke-width:.9}
.cx-part{transition:opacity .14s}
.cx-dot:hover circle{stroke:var(--cx-text);stroke-width:1.5}
.cx-node:focus-visible{outline:none}
.cx-node:is(:hover,:focus-visible) .cx-box{stroke:var(--cx-text);stroke-width:2.2}
.cx-dim{opacity:.15}
.cx-line.cx-hot .cx-stroke{stroke-width:4.2}
.cx-node.cx-hot:not(.cx-terminus) .cx-box{stroke:var(--focus-color,var(--route));stroke-width:2}
.cx-node.cx-unique.cx-hot .cx-box{stroke:var(--route)}
@media(prefers-reduced-motion:reduce){.cx-part,.cx-stroke{transition:none}}
`

// Use the same geometry as the app. CSS alone enables hover in standalone browsers.
export function comparisonSVG(model){
 const layout=layoutComparison(model,Math.max(1360,(model.last+1)*245),true)
 const W=layout.width+80,H=layout.height+210+model.routes.length*49
 const esc=diagramEscape
 const palette=model.routes.map(r=>`--cr${r.i}:${r.color}`).join(';')
 const start=model.start.event.short,finish=model.end.event.short
 const rules=[]
 const memberships=new Set([...model.nodes.values()].map(v=>v.members.join(' ')))
 for(const r of model.routes)memberships.add(String(r.i))
 for(const members of memberships){
   const targets=members.split(' ').map(i=>`[data-routes~="${i}"]`)
   const hover=`.cx-svg:has(.cx-hit[data-routes="${members}"]:hover)${targets.length>1?':not(:has(.cx-dot:hover))':''}`
   rules.push(`${hover} .cx-part:not(${targets.join(',')}){opacity:.13}${hover} .cx-line:is(${targets.join(',')}) .cx-stroke{stroke-width:4.4}`)
 }
 const title=start+' 到 '+finish
 const note=(model.reverse?'逆向追溯　·　':'')+'实线为采用或演进，虚线为评测或对读。分叉、汇合按箭头方向标注。悬停字母可高亮路线。'
 const lanes=model.routes.map((route,i)=>{
   const caption=route.points.map(p=>p.event.short).join(model.reverse?'  ←  ':'  →  ')
   const fit=labelWidth(caption)*17>W-230?` textLength="${W-230}" lengthAdjust="spacingAndGlyphs"`:''
   return `<g class="cx-hit cx-part" data-routes="${i}" transform="translate(44 ${layout.height+187+49*i})">
     <rect x="0" y="-22" width="${W-88}" height="43" rx="9" fill="${route.color}" fill-opacity=".06"/>
     <rect x="12" y="-14" width="28" height="28" rx="7" fill="${route.color}"/>
     <text x="26" y="6" text-anchor="middle" font-weight="700" font-size="17" fill="white">${route.key}</text>
     <text x="54" y="6" fill="#213a45" font-size="17" font-weight="530"${fit}>${esc(caption)}</text>
     <text x="${W-104}" y="6" font-size="15" text-anchor="end" fill="${route.color}">${route.path.links.length} 步</text></g>`
 }).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" class="cx-svg" style="${palette}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
 <title>${esc(title)} · 多路线对比</title>
 <desc>${esc(note)}</desc><style>${bundleStyles}${rules.join('')}</style>
 <rect width="100%" height="100%" fill="#fff"/>
 <text x="47" y="54" font-size="31" font-weight="680" fill="#18303a">${esc(title)} · 多路线对比</text>
 <text x="47" y="92" font-size="16" fill="#536975">${esc(note)}</text>
 <text x="${W-46}" y="50" text-anchor="end" font-size="20" font-weight="670" fill="#057967">${projectName}</text>
 <text x="${W-46}" y="89" text-anchor="end" font-size="16" fill="#526875">${model.routes.length} 条路线　·　${model.nodes.size} 个节点　·　${model.shared.length} 个共用节点　·　${model.forks.length} 处分叉　·　${model.merges.length} 处汇合</text>
 <rect x="40" y="120" width="${layout.width}" height="${layout.height}" rx="17" fill="#f6f9fa" stroke="#e0e9e8"/>
 <g transform="translate(40 120)">${drawBundle(model,layout,true)}</g>
 ${lanes}</svg>`
}

export function comparisonMarkdown(model,refs){
 const title=model.start.event.short+' 到 '+model.end.event.short
 const list=['# '+title+' · 多路线对比','',model.routes.length+' 条路线，合并为 '+model.nodes.size+' 个节点，其中 '+model.shared.length+' 个由多条路线共用。','',
   '按所选起点到终点的顺序阅读。箭头保留时间方向，虚线表示评测或对读关系。','']
 for(const route of model.routes){
   const row=route.points.map((v,k)=>{
     const e=route.path.links[k]
     return '['+v.event.short+'](#step-'+v.id+')'+(!e?'':e.back?(e.solid?' ← ':' ⇠ '):(e.solid?' → ':' ⇢ '))
   }).join('')
   list.push('## '+route.key+'　'+route.label+'　·　'+route.path.links.length+' 步','',row,'')
   for(const edge of route.segments){
     const e=edge.link
     list.push('- '+model.nodes.get(e.from).event.short+' → '+model.nodes.get(e.to).event.short+'（'+e.kind+'）　'+e.why)
   }
   list.push('')
 }
 list.push(...junctionNotes(model,refs))
 list.push('## 节点与原文','')
 for(const v of model.ordered){
   const e=v.event,s=refs[e.primary]
   list.push('<a id="step-'+e.id+'"></a>','','### '+e.year+'　'+e.short+'　·　'+v.members.map(i=>model.routes[i].key).join(' / '),'',
     '**问题**　'+e.problem,'','**改进与贡献**　'+e.advance,'','**'+s.type+'**　['+s.title+']('+s.url+')　'+s.by+' · '+s.date,'')
 }
 return list.join('\n')
}
