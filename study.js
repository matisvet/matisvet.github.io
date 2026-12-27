import {questions,categories} from './engine.js?v=31'

const quiz=document.querySelector('#quiz')
const formulas=document.querySelector('#formulas')
const groups=[
 ['Převody jednotek',[
 ['Délka','1 km = 1 000 m · 1 m = 100 cm = 1 000 mm','Při převodu z metrů na centimetry násob 100.','2,5 m = 250 cm'],
 ['Hmotnost','1 t = 1 000 kg · 1 kg = 1 000 g · 1 g = 1 000 mg','Z gramů na kilogramy vyděl hodnotu tisícem.','750 g = 0,75 kg'],
 ['Čas','1 h = 60 min · 1 min = 60 s','Minuty převádíš na hodiny dělením 60.','90 min = 1,5 h'],
 ['Obsah a objem','1 m² = 100 dm² · 1 m³ = 1 000 dm³','1 dm³ = 1 l a 1 cm³ = 1 ml. U obsahu převodní poměr umocni na druhou, u objemu na třetí.','2,5 dm³ = 2 500 cm³ = 2,5 l'],
 ['Rychlost','v = s / t','Dráhu s vyděl časem t. Z km/h na m/s děl 3,6.','72 km/h = 20 m/s']
 ]],
 ['Úhly',[
 ['Stupně, minuty a vteřiny','1° = 60′ = 3 600″','Každá úhlová minuta má 60 vteřin.','1,5° = 1° 30′'],
 ['Pravý a přímý úhel','α + β = 90° nebo 180°','Pro části pravého úhlu použij 90°, pro vedlejší úhly na přímce 180°.','Vedlejší úhel k 65° měří 180° − 65° = 115°.'],
 ['Vnitřní úhly trojúhelníku','α + β + γ = 180°','Vnější úhel se rovná součtu dvou nepřilehlých vnitřních úhlů.','γ = 180° − 50° − 60° = 70°']
 ]],
 ['Geometrie',[
 ['Čtverec','S = a²,  o = 4a','S je obsah, o obvod a a délka strany.','Pro a = 5 cm je S = 25 cm² a o = 20 cm.'],
 ['Obdélník','S = ab,  o = 2(a + b)','a a b jsou délky sousedních stran.','Pro strany 3 a 5 cm je S = 15 cm² a o = 16 cm.'],
 ['Trojúhelník','S = a · vₐ / 2','vₐ je výška kolmá na stranu a.','Pro a = 8 cm a vₐ = 3 cm je S = 12 cm².'],
 ['Pythagorova věta','a² + b² = c²','V pravoúhlém trojúhelníku jsou a, b odvěsny a c je přepona.','3² + 4² = 25, takže c = 5.'],
 ['Kruh a kružnice','S = πr²,  o = 2πr','r je poloměr. S vyjadřuje obsah kruhu a o délku kružnice.','Pro r = 3 cm je S = 9π cm² a o = 6π cm.'],
 ['Krychle','V = a³,  S = 6a²','a je délka hrany, V objem a S povrch tělesa.','Pro a = 2 cm je V = 8 cm³ a S = 24 cm².'],
 ['Kvádr','V = abc,  S = 2(ab + ac + bc)','a, b a c jsou délky hran vycházejících z jednoho vrcholu.','Pro hrany 2, 3 a 4 cm je V = 24 cm³ a S = 52 cm².'],
 ['Válec','V = πr²v,  S = 2πr(r + v)','r je poloměr podstavy, v výška válce.','Pro r = 2 cm a v = 5 cm je V = 20π cm³ a S = 28π cm².']
 ]]
]
function node(parent,tag,text,cls=''){
 const e=document.createElement(tag)
 e.textContent=text
 e.className=cls
 parent.append(e)
 return e
}
function button(parent,text,action){
 const e=node(parent,'button',text)
 e.onclick=action
 return e
}
const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const search=node(formulas,'input','')
search.type='search'
search.placeholder='Hledat vzorec, třeba objem nebo kruh'
search.setAttribute('aria-label','Hledat vzorec')
const matches=node(formulas,'div','')
function find(){
 const query=normalize(search.value.trim())
 matches.replaceChildren()
 for(const [group,rows] of groups){
   const filtered=rows.filter(row=>normalize([group,...row].join(' ')).includes(query))
   if(!filtered.length)continue
   node(matches,'h2',group)
   for(const [name,formula,desc,example] of filtered){
     const d=node(matches,'details','')
     const summary=node(d,'summary',name)
     node(summary,'span',formula)
     node(d,'p',desc)
     node(d,'div',example,'example')
   }
 }
 if(!matches.children.length)node(matches,'p','Nic jsme nenašli. Zkus kratší výraz.')
}
search.oninput=find
find()

function shuffle(items){
 for(let i=items.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}
function options(q){
 if(q.result==='ostrý')return shuffle(['ostrý','pravý','tupý'])
 if(q.unit==='° ′ ″'){
   const [d,m,s]=q.result.split(' ').map(Number)
   return shuffle([d,d+1,d-1]).map(n=>n+'° '+m+'′ '+s+'″')
 }
 const n=Number(q.result.replace(',','.'))
 const gap=Math.max(1,Math.round(n/6))
 return shuffle([n,n+gap,n-gap]).map(x=>x.toLocaleString('cs-CZ')+(q.unit==='°'?'':' ')+q.unit)
}
export function tests(cards){
 const bank=questions(cards)
 function menu(){
   quiz.replaceChildren()
   node(quiz,'p','Vyber téma. Čeká tě pět otázek a na konci uvidíš výsledky i postupy.')
   const grid=node(quiz,'div','','quizGrid')
   ;[...categories,'Smíšený test'].forEach((name,k)=>button(grid,name,()=>run(k)))
 }
 function run(k){
   const pool=k===3?bank.flat():bank[k]
   const items=[]
   for(const q of shuffle([...pool])){
     if(items.filter(x=>x.k===q.k&&x.d===q.d).length>=2)continue
     items.push(q)
     if(items.length===5)break
   }
   const answers=[]
   function step(){
     quiz.replaceChildren()
     const index=answers.length
     const panel=node(quiz,'div','','sheet')
     node(panel,'small',(categories[k]||'Smíšený test')+' · '+(index+1)+' / 5')
     const progress=node(panel,'progress','')
     progress.max=5
     progress.value=index+1
     const q=items[index]
     node(panel,'h2',q.text)
     const choices=options(q)
     const correct=q.unit==='° ′ ″'?q.result.replace(/^(\d+) (\d+) (\d+)$/,'$1° $2′ $3″'):q.result==='ostrý'?'ostrý':Number(q.result.replace(',','.')).toLocaleString('cs-CZ')+(q.unit==='°'?'':' ')+q.unit
     const grid=node(panel,'div','','quizGrid')
     let selected
     for(const label of choices){
       const b=button(grid,label,()=>{
         selected=label
         for(const child of grid.children)child.setAttribute('aria-pressed',String(child===b))
         next.disabled=false
       })
       b.setAttribute('aria-pressed','false')
     }
     const next=button(panel,index===4?'Vyhodnotit test':'Další otázka',()=>{
       answers.push({correct,selected,q})
       if(answers.length===5)results()
       else step()
     })
     next.className='primary'
     next.disabled=true
   }
   function results(){
     quiz.replaceChildren()
     const count=answers.filter(a=>a.correct===a.selected).length
     node(quiz,'h2','Správně '+count+' z 5 · '+count*20+' %')
     const grid=node(quiz,'div','','quizGrid')
     button(grid,'Nový test',()=>run(k))
     button(grid,'Změnit téma',menu)
     for(const {q,correct,selected} of answers){
       const d=node(quiz,'details','')
       const summary=node(d,'summary',q.text)
       node(summary,'span',correct===selected?'✓ Správně · '+correct:'Chyba · tvoje odpověď: '+selected,correct===selected?'good':'bad')
       node(d,'p','Správná odpověď: '+correct)
       node(d,'div',q.hint,'example')
       d.open=correct!==selected
     }
     window.scrollTo(0,0)
   }
   step()
 }
 menu()
}
