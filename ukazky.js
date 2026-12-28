import {lessons} from './lessons.js'
import {illustration,stepPicture} from './figures.js?v=2'
const root=document.documentElement
const theme=document.querySelector('#theme')
function updateTheme(){
 theme.title=root.classList.contains('dark')?'Světlý režim':'Tmavý režim'
 theme.setAttribute('aria-label',theme.title)
}
theme.onclick=()=>{root.classList.toggle('dark'); updateTheme()}
updateTheme()
const ids=Object.keys(lessons)
const panel=document.querySelector('#sample')
const menu=document.querySelector('#samples')
const category={U:'Úhly',P:'Převody jednotek'}
const levels={'LEHKÁ':'Lehká','STŘEDNÍ':'Střední','TĚŽKÁ':'Těžká'}
const element=(parent,tag,text='',cls='')=>{
 const n=document.createElement(tag)
 n.className=cls
 n.textContent=text
 parent.append(n)
 return n
}
const fmt=t=>t.replace(/(\d) (?=\d{3}(?!\d)|(?:dm|cm|kg|m|g|a|%)($|[ ²³.,]))/g,'$1\u00a0')
export function showLesson(box,id){
 const l=lessons[id]
 const text=(title,body,cls)=>{
  const area=element(box,'section','',cls)
  element(area,'h2',title)
  element(area,'p',fmt(body))
  return area
 }
 text('Co máme zjistit?',l.goal,'lessonGoal')
 const intro=text('Jak na to?',l.idea,'idea')
 intro.insertAdjacentHTML('beforeend',illustration(id,fmt(l.caption)))
 element(box,'h2','Postup krok za krokem')
 const list=element(box,'ol')
 l.steps.forEach(([title,body,...lines],i)=>{
  const item=element(list,'li')
  const h=element(item,'h3')
  element(h,'span',String(i+1))
  h.append(title)
  element(item,'p',fmt(body))
  item.insertAdjacentHTML('beforeend',stepPicture(id,i+1))
  const formula=element(item,'div','','formula')
  lines.forEach(line=>element(formula,'div',fmt(line)))
 })
 const answer=element(box,'section','','solution')
 element(answer,'h2','Výsledek')
 element(answer,'strong',fmt(l.result))
 if(l.answer)element(answer,'p',fmt(l.answer))
 text('Co si zapamatovat?',l.rule,'memory')
}
async function init(){
 const catalog=await (await fetch('karty/catalog.json?v=44')).json()
 const cards=Object.fromEntries(catalog.map(c=>[c.id,c]))
 for(const prefix of ['U','P']){
  const group=element(menu,'div','',prefix)
  element(group,'h2',category[prefix])
  for(const id of ids.filter(key=>key[0]===prefix)){
   const a=element(group,'a')
   a.href='#'+id
   element(a,'strong',id)
   element(a,'small',levels[cards[id].level])
  }
 }
 function render(){
  const id=ids.includes(location.hash.slice(1))?location.hash.slice(1):ids[0]
  const c=cards[id]
  document.title=id+' · '+category[id[0]]+' | Matematický svět'
  for(const a of menu.querySelectorAll('a'))a.setAttribute('aria-current',a.hash==='#'+id?'page':'false')
  panel.replaceChildren()
  panel.className=id[0]
  const info=element(panel,'div','','meta')
  element(info,'b',category[id[0]]+' · '+id)
  element(info,'b',c.level,'difficulty').dataset.level=c.level
  element(panel,'h1',c.question)
  showLesson(panel,id)
  const links=element(panel,'div','','move')
  element(links,'button','↑ Výběr ukázek').onclick=()=>{window.scrollTo(0,0);menu.querySelector('[aria-current=page]').focus({preventScroll:true})}
  const next=ids[(ids.indexOf(id)+1)%ids.length]
  element(links,'a','Další · '+next+' →').href='#'+next
  window.scrollTo(0,0)
 }
 window.addEventListener('hashchange',()=>{if(location.hash!=='#samples') render()})
 render()
}
init().catch(e=>{panel.textContent='Zadání se nepodařilo načíst. Obnov stránku.';console.error(e)})
