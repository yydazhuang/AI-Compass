import {projectName} from './guide.mjs'
import {positionLineage,studyRoute} from './depth.mjs'

// Export the entire graph independently of the visible viewport, including off-screen paths.
export function renderLineageSVG(model) {
  const layout=positionLineage(model,1240,true)
  const W=Math.ceil(layout.w)+76, H=Math.ceil(layout.h)+180
  const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const palette={pre:'#345db7',post:'#b85622',focus:'#076957'}
  const colors={pre:'#f3f7ff',post:'#fff6ed',focus:palette.focus}
  const center=model.center.event
  const best=studyRoute(model)
  const doc=[`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, PingFang SC, Microsoft YaHei, sans-serif">
  <title>${safe(center.short)} · 多级技术脉络</title>
  <desc>图中箭头由早到晚。前置与后续层数按离中心的最少步数计算。${model.nodes.size} 个节点，${model.edges.length} 条关系。</desc>
  <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.8" fill="#dfe8e8"/></pattern>
  ${['pre','post'].map(s=>`<marker id="arrow-${s}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path fill="${palette[s]}" d="M0 1 9 5 0 9 2 5Z"/></marker>`).join('')}
  </defs>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <text x="48" y="51" font-size="29" font-weight="700" fill="#142e33">${safe(center.short)} · 多级技术脉络</text>
  <text x="48" y="84" font-size="16" fill="#4d6570">前置 ${model.sides.pre.depth} 层　·　后续 ${model.sides.post.depth} 层　　${model.nodes.size} 个节点　·　${model.edges.length} 条连线</text>
  <text x="${W-48}" y="51" font-size="20" fill="#007965" font-weight="600" text-anchor="end">${projectName}</text>
  <text x="${W-48}" y="84" font-size="15" fill="#4d6570" text-anchor="end">${model.strict?'技术传承':'技术传承、评测与对读'}　/　层数按离中心的最少步数计算</text>
  <rect x="36" y="108" width="${W-72}" height="${layout.h}" rx="14" fill="#fafcfc" stroke="#dce7e7"/>
  <rect x="36" y="108" width="${W-72}" height="${layout.h}" fill="url(#dots)"/>
  <g transform="translate(38 108)">`]
  for(const edge of model.edges){
    const r=edge.link
    doc.push(`<path fill="none" stroke="${palette[edge.side]}" d="${edge.path}" stroke-width="${best.line.includes(edge)?2.7:1.7}" ${r.solid?'':'stroke-dasharray="6 5"'} marker-end="url(#arrow-${edge.side})"><title>${r.kind} · ${safe(r.why)}</title></path>`)
  }
  for(const v of model.nodes.values()){
    const focus=v===model.center,ink=focus?'#ffffff':palette[v.side]
    const label=focus?'中心':(v.side==='pre'?'前置':'后续')+' '+v.depth+' 层'
    const {width,height}=layout
    doc.push(`<g transform="translate(${v.x-width/2} ${v.y-height/2})">
     <title>${safe(v.event.date+'　'+v.event.summary)}</title>
     <rect width="${width}" height="${height}" rx="12" fill="${colors[v.side]}" stroke="${palette[v.side]}" stroke-width="1.4"/>
     <text x="15" y="27" font-size="14" fill="${ink}">${v.event.year}</text>
     <text x="${width-15}" y="27" font-size="13" fill="${ink}" text-anchor="end">${label}</text>
     <text x="15" y="57" fill="${focus?ink:'#142e33'}" font-weight="650" font-size="${v.event.short.length>16?15:17}">${safe(v.event.short)}</text></g>`)
  }
  doc.push(`</g><g transform="translate(50 ${H-32})" font-size="15" fill="#49616b">
    <circle fill="${palette.pre}" cy="-5" r="5"/><text x="13">前置与背景</text>
    <circle fill="${palette.focus}" cx="139" cy="-5" r="5"/><text x="152">当前节点</text>
    <circle fill="${palette.post}" cx="263" cy="-5" r="5"/><text x="276">后续与应用</text>
    <text x="${W-100}" text-anchor="end">实线表示采用或演进${model.strict?'':'　·　虚线表示评测或对读，不能据此推断直接继承'}</text>
    </g></svg>`)
  return doc.join('')
}
