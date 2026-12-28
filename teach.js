import {lessons} from './lessons.js'
import {illustration,stepPicture,lessonPicture,helperPicture} from './figures.js?v=72'
const element=(parent,tag,text='',cls='')=>{
 const n=document.createElement(tag)
 n.className=cls
 n.textContent=text
 parent.append(n)
 return n
}
const fmt=t=>t.replace(/(\d) (?=\d{3}(?!\d)|(?:km\/h|m\/s|mm|dm|cm|km|kg|mg|ms|min|ha|ml|cl|dl|hl|m|s|h|t|l|g|a|%)($|[ ²³.,]))/g,'$1\u00a0')
export function showLesson(box,id,card,preview){
 const l=lessons[id]||card
 
 const text=(title,body,cls)=>{
  const area=element(box,'section','',cls)
  element(area,'h2',title)
  element(area,'p',fmt(body))
  return area
 }
 if(l.warning)text('Upřesnění zadání',l.warning,'memory')
 text('Co máme zjistit?',l.goal,'lessonGoal')
 const intro=text('Jak na to?',l.idea,'idea')
 if(preview)intro.append(preview)
 else intro.insertAdjacentHTML('beforeend',l.pic?lessonPicture(l.pic):illustration(id,fmt(l.caption)))
 element(box,'h2','Postup krok za krokem')
 const list=element(box,'ol')
 l.steps.forEach(([title,body,...lines],i)=>{
  const item=element(list,'li')
  const h=element(item,'h3')
  element(h,'span',String(i+1))
  h.append(title)
  element(item,'p',fmt(body))
  item.insertAdjacentHTML('beforeend',l.pic&&id.startsWith('P')?helperPicture(title,lines):stepPicture(id,i+1))
  const formula=element(item,'div','','formula')
  lines.forEach(line=>element(formula,'div',fmt(line)))
 })
 const answer=element(box,'section','','solution')
 element(answer,'h2','Výsledek')
 element(answer,'strong',fmt(l.result))
 if(l.answer)element(answer,'p',fmt(l.answer))
 text('Co si zapamatovat?',l.rule,'memory')
}
