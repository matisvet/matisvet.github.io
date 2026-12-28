import {game,questions,categories,colors} from './engine.js?v=88'
const root=document.querySelector('#play')
let model,state,track,bank,localPlayer
const scoreTrack=[[0,182],[-35.676,182],[-71.351,182],[-106.766,178.885],[-139.042,164.135],[-164.135,139.042],[-178.885,106.766],[-182,71.351],[-182,35.676],[-182,0],[-182,-35.676],[-182,-71.351],[-178.885,-106.766],[-164.135,-139.042],[-139.042,-164.135],[-106.766,-178.885],[-71.351,-182],[-35.676,-182],[0,-182],[35.676,-182],[71.351,-182],[106.766,-178.885],[139.042,-164.135],[164.135,-139.042],[178.885,-106.766],[182,-71.351],[182,-35.676],[182,0],[182,35.676],[182,71.351],[178.885,106.766],[164.135,139.042],[139.042,164.135],[106.766,178.885],[71.351,182],[35.676,182]]
let names=[],palette=[]
function pickColor(parent,i){
  const field=el(parent,'select')
  field.setAttribute('aria-label','Barva figurky '+(i+1))
  ;['Červená','Modrá','Zelená','Fialová'].forEach((name,j)=>field.add(new Option(name,j)))
  field.selectedIndex=i
  field.onchange=()=>field.style.borderLeft='10px solid '+colors[field.selectedIndex]
  field.onchange()
  return field
}
function el(parent,tag,text='',cls=''){
  const node=document.createElement(tag)
  node.className=cls
  node.textContent=text
  parent.append(node)
  return node
}
function button(parent,text,fn,cls=''){
  const b=el(parent,'button',text,cls)
  b.onclick=fn
  return b
}
function input(parent,label,placeholder){
  const box=el(parent,'label',label)
  const field=el(box,'input')
  field.placeholder=placeholder
  field.maxLength=18
  field.autocomplete='off'
  return field
}
function title(text){
  root.replaceChildren()
  const row=el(root,'div','','row sectionHead purple compact')
  const heading=el(row,'div')
  el(heading,'span','Desková hra · Online verze','sectionPath')
  el(heading,'h2',text)
  button(row,model||state?'Ukončit hru':'Zpět',()=>{
    if(state&&state.phase!=='won'&&!confirm('Opravdu opustit hru?'))return
    location.hash='hra'
  })
}
function clear(){
  model=state=localPlayer=null
  palette=[]
  names=[]
}
let selected=[0,1,2]
function categoryPicker(parent){
  const area=el(parent,'fieldset','','topicPicker')
  el(area,'legend','Kategorie hry')
  const note=el(area,'p')
  note.setAttribute('aria-live','polite')
  const grid=el(area,'div','','topicChoices')
  const symbols=['⇄','∠','△','%','½','x','∶','x²']
  const choices=categories.map((name,k)=>{
    const choice=button(grid,'',()=>{
      if(selected.includes(k)){
        if(selected.length===1){note.textContent='Ve hře musí zůstat alespoň jedna kategorie.';return}
        selected=selected.filter(v=>v!==k)
      }else{
        if(selected.length===4){note.textContent='Už máš čtyři kategorie. Nejdřív jednu odeber.';return}
        selected=[...selected,k].sort((a,b)=>a-b)
      }
      refresh()
    })
    el(choice,'b',symbols[k]).setAttribute('aria-hidden','true')
    el(choice,'span',name)
    return choice
  })
  function refresh(){
    note.textContent='Vyber 1 až 4 témata. Vybráno '+selected.length+' ze 4.'
    choices.forEach((choice,k)=>choice.setAttribute('aria-pressed',String(selected.includes(k))))
  }
  refresh()
}
function setup(){
  clear()
  title('Na jednom zařízení')
  const box=el(root,'div','','playBox gameSetup')
  el(box,'p','Hrajte ve dvou až čtyřech. Každý si vybere jinou barvu figurky. Třetího a čtvrtého hráče přidáš vyplněním jména.')
  const team=el(box,'div','','teamGrid')
  const picks=[]
  const fields=colors.map((c,i)=>{
    const f=input(team,'Hráč '+(i+1)+(i>1?' · nepovinné':''),'Jméno nebo přezdívka')
    picks.push(pickColor(f.parentElement,i))
    return f
  })
  categoryPicker(box)
  const warning=el(box,'div')
  warning.setAttribute('role','status')
  button(box,'Začít hru',()=>{
    palette=picks.filter((_,i)=>i<2||fields[i].value.trim()).map(f=>colors[f.selectedIndex])
    if(new Set(palette).size!==palette.length){warning.textContent='Každý hráč potřebuje jinou barvu.';return}
    names=fields.map((f,i)=>f.value.trim()||(i<2?'Hráč '+(i+1):'')).filter(Boolean)
    start()
  },'primary')
  const help=el(box,'details')
  el(help,'summary','Jak se hraje?')
  el(help,'p','Nejvyšší úvodní hod určí začínajícího hráče. Na barevném poli řešíte stejný příklad. Hráč na tahu má přednost a získá 1 až 3 body. Když chybuje, boduje první další správná odpověď za 1, 1 nebo 2 body. Na vykřičníku platí pokyn události.')
  el(help,'p','Při hře na jednom zařízení vyber své jméno a zadej odpověď. V souboji vysvětlete postup spoluhráčům nahlas. Hra kontroluje výsledek. Po dosažení 35, 25 nebo 20 bodů podle počtu hráčů dohrajte kolo. Při více finalistech rozhodují dvě správné odpovědi.')
}
function start(){
  if(names.length<2||names.length>4)return
  names=names.map((name,i)=>names.indexOf(name)===names.lastIndexOf(name)?name:name+' '+(i+1))
  model=game(names,track,bank,selected)
  state=model.s
  draw()
}
function draw(){
  const s=state
  const send=(cmd,v,i=s.turn)=>{
    if(model.act(i,cmd,v,s.serial))draw()
  }
  const lastRoll=root.dataset.roll
  title(s.phase==='won'?'Konec hry':'Kolo '+s.round+' · '+(s.finalists?'Souboj':'Cíl '+s.target+' b.'))
  const scores=el(root,'div','','scores')
  const layout=el(root,'div','','arena')
  const board=el(layout,'div','','track')
  const panel=el(layout,'div','','playBox')
  s.players.forEach((p,i)=>{
    const chip=el(scores,'div',p.name+' · '+(s.finalists?p.wins:p.score)+' b.')
    chip.style.borderColor=palette[i]
    if(i===s.turn)chip.classList.add('current')
    const [x,y]=track[p.pos]
    const dot=el(board,'span',String(i+1))
    dot.style.background=palette[i]
    dot.style.left=(x+(i%2?11:-11))/8+'%'
    dot.style.top=(y+(i>1?11:-11))/8+'%'
    dot.title=p.name
    const [u,v]=scoreTrack[Math.min(p.score,35)]
    const marker=el(board,'span','','scoreMark')
    marker.style.background=palette[i]
    marker.style.left=50+(u+(i%2?6:-6))/9.6+'%'
    marker.style.top=50+(v+(i>1?6:-6))/9.6+'%'
    marker.title=p.name+' · '+p.score+' b.'
  })
  const phase=s.phase
  if(phase==='start')el(panel,'p',s.topics.map(k=>categories[k]).join(' · '),'topicList')
  if(phase==='start'&&s.topics.join(',')!=='0,1,2')el(panel,'small','Na barevných políčkách se vybraná témata střídají v náhodném pořadí bez ohledu na barvu.')
  el(panel,'h3',phase==='won'?'Vyhrává '+names[s.turn]+'!':s.finalists?'Rozhodující souboj':phase==='start'?'Kdo začne?':'Na tahu je '+names[s.turn])
  if(s.die && phase!=='roll' && !s.finalists){
    const dice=el(panel,'div','⚀⚁⚂⚃⚄⚅'[s.die-1],'dice')
    const key=s.round+'-'+s.turn+'-'+s.die
    if(lastRoll!==key)dice.classList.add('spinning')
    root.dataset.roll=key
  }else root.dataset.roll=''
  if(s.log)el(panel,'p',s.log)
  if(phase==='won'){
    button(panel,'Nová hra',()=>setup(),'primary')
    return
  }
  if(phase==='answer'||(phase==='result'&&s.q)){
    const q=s.q
    el(panel,'small',categories[q.k]+' · '+['','Lehká','Střední','Těžká'][q.d])
    el(panel,'h3',q.text)
    if(phase==='result'){
      el(panel,'output',q.solution)
      el(panel,'p','Správně odpověděli: '+(q.correct.map(i=>names[i]).join(', ')||'nikdo'))
      const d=el(panel,'details')
      el(d,'summary','Postup řešení')
      el(d,'p',q.hint)
    }else{
      if(s.event===7||s.finalists)el(panel,'p','Vysvětli postup nahlas. Rozhoduje první správný výsledek.')
      if(s.event===11)el(panel,'p','Počítejte spolu. Odpověď zadá hráč na tahu.')
      const remaining=s.active.filter(i=>!s.done.includes(i))
      if(!remaining.includes(localPlayer))localPlayer=undefined
      if(remaining.length>1&&localPlayer===undefined){
        el(panel,'p','Kdo má výsledek?')
        remaining.forEach(i=>button(panel,names[i],()=>{localPlayer=i;draw()}))
        return
      }
      const i=localPlayer??remaining[0]
      const field=input(panel,names[i]+' · výsledek '+q.unit,q.unit==='° ′ ″'?'Stupně minuty vteřiny':'Bez jednotky')
      field.className='answer'
      field.maxLength=60
      field.type='password'
      if(q.unit!=='° ′ ″' && !q.text.includes('ostrý'))field.inputMode='decimal'
      function submit(v){localPlayer=undefined;send('answer',v,i)}
      const ok=button(panel,'Odeslat odpověď',()=>{if(field.value.trim())submit(field.value.trim())},'primary')
      field.onkeydown=e=>{if(e.key==='Enter')ok.click()}
      button(panel,'Vzdát odpověď',()=>submit(''))
      return
    }
  }
  if(phase==='start'||phase==='roll')button(panel,phase==='start'?'Losovat pořadí':'Hodit kostkou',()=>send('roll'),'primary')
  if(phase==='partner'){
    el(panel,'p',s.event===11?'Vyber partnera.':'Vyber soupeře.')
    names.forEach((name,i)=>{if(i!==s.turn)button(panel,name,()=>send('partner',i))})
  }
  if(phase==='choose'){
    el(panel,'p',({2:'Běžné bodování.',3:'Dvojnásobný počet bodů.',7:'První správný výsledek za 2 body.',8:'Každý správný výsledek za 1 bod.',9:'Správně +3, chyba −1.',11:'Za správný výsledek oba získáte bod.'})[s.event]+' Vyber téma.')
    s.topics.forEach(k=>button(panel,categories[k],()=>send('choose',k)))
  }
  if(phase==='result')button(panel,'Pokračovat',()=>send('next'),'primary')
}
export function enter(id,cards){
  if(id!=='local'){clear();return}
  bank=questions(cards)
  track=[[181.353,46,0],[254.235,46,2],[327.118,46,1],[400,46,3],[472.882,46,0],[545.765,46,2],[618.647,46,1],[691.529,57.453,0],[742.547,108.471,1],[754,181.353,3],[754,254.235,2],[754,327.118,1],[754,400,0],[754,472.882,1],[754,545.765,2],[754,618.647,3],[742.547,691.529,1],[691.529,742.547,2],[618.647,754,0],[545.765,754,2],[472.882,754,0],[400,754,4],[327.118,754,0],[254.235,754,1],[181.353,754,2],[108.471,742.547,1],[57.453,691.529,0],[46,618.647,3],[46,545.765,2],[46,472.882,0],[46,400,1],[46,327.118,0],[46,254.235,2],[46,181.353,3],[57.453,108.471,1],[108.471,57.453,2]]
  setup()
}
