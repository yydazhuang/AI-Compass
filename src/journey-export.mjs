import {projectName} from './guide.mjs'
import {journeyType,journeyExplanation} from './journey.mjs'

// Vector handout: text is selectable, and each paper title is a link.
export function journeySVG(steps,mode,path){
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 function wrap(s,limit){
   const list=[],units=s.match(/[A-Za-z0-9_]+(?:[.\/-][A-Za-z0-9_]+)*|./gu)||[]
   let line='',used=0
   for(const word of units){
     const length=[...word].reduce((sum,c)=>sum+(/^[ -~]$/.test(c)?/[ MW]/.test(c)?(c===' ' ? .34 : .92) : .61:1.03),0)
     if(line&&used+length>limit&&!/^[，。！？、；：）”》]/.test(word)){
       list.push(line.trim());line='';used=0
     }
     line+=word;used+=length
   }
   if(line.trim())list.push(line.trim())
   return list
 }
 const ink='#172f38', teal='#006d5f',gray='#516873',line='#dbe6e7', W=1500
 const txt=(x,y,s,sz=18,color=ink,weight=400,other='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${weight}" fill="${color}" ${other}>${esc(s)}</text>`
 const textBlock=(x,y,lines,size,lh,color=ink,weight=400)=>lines.map((s,k)=>txt(x,y+k*lh,s,size,color,weight)).join('')
 const title=steps[0].e.short+(steps.length===1?'':' 到 '+steps.at(-1).e.short)
 const type=journeyType(mode,path)
 const parts=[txt(54,48,projectName+'     /     两点路径',16,teal,640,'letter-spacing="2"'),
  txt(52,105,title,38,ink,700),txt(1446,51,type,21,teal,640,'text-anchor="end"'),
  txt(1446,97,steps.length+' 个节点　·　'+path.links.length+' 条关系',17,gray,500,'text-anchor="end"'),
  txt(54,149,journeyExplanation(mode,path),17,gray),
  `<rect x="39" y="176" width="1422" height="51" rx="10" fill="#eaf4f2"/>`,
  txt(70,208,'技术节点',18,teal,650),txt(387,208,'要解决的问题',18,teal,650),txt(836,208,'改进与贡献',18,teal,650)]
 const rail=[],marks=[]
 let top=236,previous=0
 for(const {e,i,source,incoming} of steps){
   const isEnd=i===0||i===steps.length-1
   const questions=wrap(e.problem,21),ideas=wrap(e.advance,30),name=wrap(e.short,10.8)
   const titles=wrap(source.title,87)
   const body=Math.max(2,questions.length,ideas.length)
   const refTop=top+body*29+46
   const height=Math.max(refTop-top+(titles.length-1)*24+57,150+(name.length-1)*25)
   const cy=top+38
   if(i){
     const rev=incoming.back,mid=Math.round((cy+previous)/2),linkColor=incoming.solid?teal:'#a36521'
     rail.push(`<g><title>${esc(incoming.why)}</title>
      <path d="M79 ${previous+20} V${cy-20}" stroke="${linkColor}" stroke-width="2.2" fill="none" ${incoming.solid?'':'stroke-dasharray="6 5"'}/>
      <path d="M-6 0 0 9 6 0" fill="none" stroke="${linkColor}" stroke-width="2.6" transform="translate(79 ${rev?previous+36:cy-36}) rotate(${rev?180:0})"/>
      <rect rx="6" x="31" y="${mid-16}" width="96" height="32" fill="${incoming.solid?'#e4f5ef':'#fbefdf'}"/>
      ${txt(79,mid+5,incoming.kind,13,linkColor,600,'text-anchor="middle"')}</g>`)
   }
   marks.push(`<circle cx="79" cy="${cy}" r="19" fill="${isEnd?teal:'#ffffff'}" stroke="${teal}" stroke-width="2.2"/>`,txt(79,cy+6,String(i+1).padStart(2,'0'),16,isEnd?'#ffffff':teal,650,'text-anchor="middle"'))
   previous=cy
   parts.push(txt(127,cy+5,e.date.replaceAll('-','.'),16,teal,640),
     textBlock(126,cy+44,name,22,28,ink,680),txt(127,cy+73+(name.length-1)*28,e.tag,16,gray,540),
     textBlock(387,cy+5,questions,18,29),textBlock(836,cy+5,ideas,18,29),
     `<a href="${esc(source.url)}" target="_blank"><title>${esc(source.title)} · ${esc(source.by)}</title>
      <rect x="387" y="${refTop-18}" width="71" height="25" rx="5" fill="#e9f1fc"/>
      ${txt(422.5,refTop,source.type,14,'#315c93',640,'text-anchor="middle"')}
      ${textBlock(472,refTop,titles,16,24,'#295c98',570)}
      ${txt(472,refTop+24*titles.length,source.by+'　·　'+source.date,14,gray)}
      <path d="M1415 ${refTop}l10-10m-10 0h10v10" stroke="#295c98" stroke-width="2" fill="none"/></a>`)
   top+=height
   parts.push(`<path d="M126 ${top}H1450" stroke="${line}"/>`)
 }
 parts.push(txt(53,top+40,'编号表示阅读顺序　·　点击蓝色标题查阅原文',15,gray),
   txt(1447,top+40,projectName+'    /    人工智能发展史',15,teal,600,'text-anchor="end"'))
 const height=top+70
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 0 ${W} ${height}" font-family="Segoe UI, PingFang SC, Microsoft YaHei, sans-serif">
  <title>${esc(title)} · ${type}</title>
  <desc>${esc(journeyExplanation(mode,path))}</desc>
  <rect width="100%" height="100%" fill="#ffffff"/>
  ${parts.join('')}${rail.join('')}${marks.join('')}
 </svg>`
}
