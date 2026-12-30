import {projectName} from './guide.mjs'
import {tableTones,tableText} from './node-table.mjs'

// An offline vector handout. Large comparisons are paginated vertically to keep columns readable.
export function renderStudySheet(table){
 const {entries,pairs,fields,example}=table
 const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const W=1630,margin=44,stub=152,area=W-2*margin-stub
 const ink='#18333b',soft='#526b74',line='#d9e5e6',accent='#066b59'
 const parts=[]
 function txt(x,y,s,sz=18,fill=ink,bold=440,other=''){
   return `<text x="${x}" y="${y}" font-size="${sz}" fill="${fill}" font-weight="${bold}" ${other}>${esc(s)}</text>`
 }
 function rect(x,y,w,h,fill,r=0){
   return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
 }
 function rule(x,y,x1,y1){return `<path d="M${x} ${y}L${x1} ${y1}" stroke="${line}" fill="none"/>`}
 function wrap(text,px,size){
   const lines=[]
   let w=0,row=''
   for(const term of text.match(/[A-Za-z0-9]+(?:[.’_-][A-Za-z0-9]+)*|./gu)||[]){
     const unit=[...term].reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1.02:/[il .]/.test(c)?0.34:/[MW]/.test(c)?0.95:0.65),0)*size
     if(row&&w+unit>px&&!/^[。；，、！？）”]/.test(term)){
       lines.push(row.trim());row='';w=0
     }
     w+=unit;row+=term
   }
   if(row.trim())lines.push(row.trim())
   return lines
 }
 const head=example?'CoT、RAG、ReAct 与 SWE-agent':entries.length+' 个技术节点'
 parts.push(txt(margin,51,projectName+'     /     节点对比',17,accent,650,'letter-spacing="1"'),
   txt(margin,110,head+' · 横向对比',38,ink,680),
   txt(W-margin,51,entries.length+' 个节点　·　'+pairs.length+' 组关系',17,soft,550,'text-anchor="end"'),
   txt(margin,151,example?'以修复同一个测试失败为例，比较问题分解、检索证据、行动决策和仓库操作。各项技术可组合使用。':'按所选顺序比较。节点按事件或论文公开时间标年，代表原文按实际类型标注。',18,soft))
 let y=180
 const pageCount=Math.ceil(entries.length/4),batch=Math.ceil(entries.length/pageCount)
 for(let i=0;i<entries.length;i+=batch){
   const cols=entries.slice(i,i+batch),colW=area/cols.length,base=margin+stub
   const top=y
   const color=k=>tableTones[(i+k)%tableTones.length]
   parts.push(rect(margin,y,stub,90,'#edf3f2'),txt(margin+18,y+51,'对比维度',21,accent,650))
   cols.forEach((c,j)=>{
     const x=base+j*colW
     parts.push(rect(x,y,colW,90,color(j)+'10'),rect(x,y,colW,4,color(j)),
       txt(x+17,y+40,c.name,23,color(j),680),txt(x+17,y+68,c.e.year+'   ·   '+c.role,16,soft))
   })
   y+=90
   for(const [key,caption] of fields){
     const paper=key==='paper',sz=paper?16:18
     const rows=cols.map(c=>wrap(paper?c.source.title:key==='peers'&&entries.length>6?'请查阅对比笔记中的 '+c.pairs.length+' 组关系':tableText(c,key,table),colW-46,sz))
     const H=27*Math.max(...rows.map(l=>l.length))+34+(paper?26:0)
     const name=key==='example'?'同一缺陷修复':key==='paper'?'代表原文':caption
     parts.push(rect(margin,y,stub,H,'#f3f7f6'),rule(margin,y,W-margin,y),
       txt(margin+18,y+34,name,18,key==='limit'?'#af551b':key==='strength'?accent:soft,640))
     if(key==='example')parts.push(rect(base,y,area,H,'#f5fbf9'))
     cols.forEach((c,j)=>{
       const x=base+j*colW+17
       const text=rows[j].map((s,k)=>txt(x,y+33+k*27,s,sz,paper?color(j):ink,paper?570:440)).join('')
       if(!paper)parts.push(text)
       else parts.push(`<a href="${esc(c.source.url)}" target="_blank"><title>${esc(c.source.title)}</title>${text}${txt(x,y+34+27*rows[j].length,c.source.by+' · '+c.source.date.slice(0,4)+' · '+c.source.type+' ↗',15,soft)}</a>`)
     })
     y+=H
   }
   for(let k=0;k<=cols.length;k++)parts.push(rule(base+k*colW,top,base+k*colW,y))
   parts.push(rule(margin,y,W-margin,y))
   y+=38
 }
 if(pairs.length&&entries.length<=6){
   parts.push(txt(margin,y+12,'两两关系',24,ink,670),
     txt(margin+137,y+12,'实线表示技术采用或演进，虚线表示对读或评测。互补关系是学习建议。',16,soft))
   y+=34
   for(const p of pairs){
     const label=wrap(p.label,410,17),desc=wrap(p.why,965,17)
     const h=25*Math.max(label.length,desc.length)+24
     parts.push(rule(margin,y,W-margin,y),txt(margin+12,y+29,p.kind,16,accent,620))
     label.forEach((s,k)=>parts.push(txt(margin+108,y+29+k*25,s,17,ink,580)))
     desc.forEach((s,k)=>parts.push(txt(margin+551,y+29+k*25,s,17,soft)))
     y+=h
   }
   parts.push(rule(margin,y,W-margin,y))
 }
 parts.push(txt(margin,y+39,'在浏览器中打开本图，点击彩色论文标题可阅读原文。',15,soft),
   txt(W-margin,y+39,projectName+'　/　人工智能发展史',15,accent,530,'text-anchor="end"'))
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y+66}" viewBox="0 0 ${W} ${y+66}" font-family="Segoe UI, PingFang SC, Microsoft YaHei, sans-serif">
 <title>${esc(head)} · 横向对比</title><rect width="100%" height="100%" fill="#ffffff"/>${parts.join('')}</svg>`
}
