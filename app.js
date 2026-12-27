import {tests} from './study.js?v=33'
import {enter} from './play.js?v=35'
import {parseCard,makeQR} from './cards.mjs?v=18'
const $ = selector => document.querySelector(selector)
const message = $('[role=alert]')
const video = $('video')
const detail = $('#detail')
const cards = new Map()
const galleries={}
const deckNames={'P':'Převody jednotek','U':'Úhly'}
function gallery(box,prefix){
  const grid=box.querySelector('.card-list')
  grid.className='gallery'
  const controls=document.createElement('div')
  controls.className='deckControls'
  grid.before(controls)
  const filter=add(controls,'select','')
  filter.setAttribute('aria-label','Obtížnost')
  for(const label of ['Všechny obtížnosti','Lehká','Střední','Těžká'])filter.add(new Option(label,label.toUpperCase()))
  const count=add(controls,'span','')
  const pager=add(box,'div','','pageControls')
  const prev=add(pager,'button','Předchozí')
  const pages=add(pager,'select','')
  pages.setAttribute('aria-label','Stránka kartiček')
  const next=add(pager,'button','Další')
  let page=0,visible=[]
  function show(){
    const items=[...cards.values()].filter(c=>c.id.startsWith(prefix)&&(!filter.selectedIndex||c.level===filter.value))
    const total=Math.ceil(items.length/12)
    page=Math.min(Math.max(0,page),total-1)
    visible=items.slice(page*12,page*12+12)
    count.textContent=(page*12+1)+'–'+(page*12+visible.length)+' z '+items.length
    pages.replaceChildren()
    for(let i=0;i<total;i++)pages.add(new Option((i+1)+' / '+total,i))
    pages.selectedIndex=page
    prev.disabled=!page
    next.disabled=page===total-1
    grid.replaceChildren()
    for(const c of visible){
      const link=add(grid,'a','')
      link.href='#'+c.id
      const img=add(link,'img','')
      img.loading='lazy'
      img.src='karty/svg/'+c.id+'.svg'
      img.alt=c.id+' · '+c.level+' · '+c.question
      if(c.steps)add(link,'span','S postupem')
    }
  }
  function change(n){page=n;show();box.scrollIntoView()}
  filter.onchange=()=>change(0)
  pages.onchange=()=>change(pages.selectedIndex)
  prev.onclick=()=>change(page-1)
  next.onclick=()=>change(page+1)
  return {show,items:()=>visible}
}
const fallback = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'
function add(parent,tag,text,cls='') {
  const node=document.createElement(tag)
  node.className=cls
  node.textContent=text
  parent.append(node)
  return node
}
async function read(path) {
  const response=await fetch(path)
  if (!response.ok) throw Error(path)
  return response.text()
}
function worksheet(angles) {
  const box=$('#listy')
  const prefix=angles?'U-':'P-'
  box.querySelector('h2').textContent=angles?'Úhly':'Převody jednotek'
  for(const a of box.querySelectorAll('nav a')) a.setAttribute('aria-current',String(a.hash===location.hash))
  const [tasks,answers]=box.querySelectorAll('ol')
  tasks.replaceChildren()
  answers.replaceChildren()
  box.querySelector('details').open=false
  for(const card of cards.values()) if(card.result && card.id.startsWith(prefix)){
    add(tasks,'li',card.question)
    const li=add(answers,'li',card.result+' ')
    add(li,'a','Postup').href='#'+card.id
  }
}
$('#printSheet').onclick=()=>window.print()
function render() {
  const id=location.hash.slice(1)
  const card=cards.get(id)
  if (!video.hidden) stop()
  const sheet=id==='listy'||id==='listy-uhly'
  const routes=new Map([['testy','testy'],['vzorce','vzorce'],['hra','modes'],['digital','digital'],['fyzicka','home'],['local','play'],['online','play'],['prevody','units'],['uhly','uhly'],['telesa','telesa'],['vypisky','vypisky']])
  const page=card?'detail':sheet?'listy':routes.get(id)||'portal'
  for(const section of document.querySelectorAll('main>section')){
    section.hidden=section.id!==page && !(page==='home' && section.id==='game')
  }
  $('header nav').hidden=!card && !['home','units','uhly','telesa'].includes(page)
  $('#printBtn').lastChild.textContent=card?'Tisk kartičky':['prevody','uhly'].includes(id)?'Tisk stránky':'Tisk 12 kartiček s postupem'
  message.textContent=''
  enter(id,cards)
  if(id==="testy")tests(cards)
  if(sheet) worksheet(id==='listy-uhly')
  window.scrollTo(0,0)
  if(page==='units'||page==='uhly')galleries[page].show()
  if (!card) { detail.replaceChildren();return }
  detail.replaceChildren()
  const row=add(detail,'div','','row')
  add(row,'b',card.title)
  add(row,'small','#'+id)
  const front=add(detail,'img','','front')
  front.src='karty/svg/'+id+'.svg'
  front.alt=card.question
  if(card.steps){
  add(detail,'h1',card.question)
  add(detail,'h2','Postup řešení')
  const list=add(detail,'ol','')
  for (const [label,...lines] of card.steps) {
    const item=add(list,'li',label)
    for (const line of lines) add(item,'code',line.replace(/^`|`$/g,''))
  }
  add(detail,'h2','Výsledek')
  add(detail,'output',card.result)
  }
  add(detail,'a','Zpět do balíčku','deckBack').href=id.startsWith('P-')?'#prevody':'#uhly'
  add(detail,'a','Zpět na domovskou stránku','primary').href='#'
  window.scrollTo(0,0)
}

// Native media playback on mobile. Unlock the same element on the scan gesture.
const rate=24000
const samples=9600
const wav=new ArrayBuffer(44+samples*2)
const view=new DataView(wav)
for(const [offset,label] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]){
  for(let i=0;i<label.length;i++) view.setUint8(offset+i,label.charCodeAt(i))
}
for(const [offset,value] of [[4,36+samples*2],[16,16],[24,rate],[28,rate*2],[40,samples*2]]) view.setUint32(offset,value,true)
for(const [offset,value] of [[20,1],[22,1],[32,2],[34,16]]) view.setUint16(offset,value,true)
for(let i=0;i<samples;i++){
  const t=i/rate
  const x=t<0.15?t:t-0.15
  const gain=Math.min(1,x/0.006)*Math.exp(-15*x)*Math.min(1,(0.4-t)/0.02)
  view.setInt16(44+2*i,27000*gain*Math.sin(2*Math.PI*(t<0.15?880:1320)*x),true)
}
const chime=new Audio(URL.createObjectURL(new Blob([wav],{type:'audio/wav'})))
chime.preload='auto'
let audio
function enableSound() {
  chime.muted=true
  chime.play().then(()=>{
    if(chime.muted){ chime.pause(); chime.currentTime=0; chime.muted=false }
  }).catch(()=>{chime.muted=false})

  // Mobilní prohlížeče povolují zvuk po interakci uživatele.
  const Context=window.AudioContext || window.webkitAudioContext
  if (!Context) return
  try {
    if (!audio || audio.state==="closed") audio=new Context()
    const pulse=audio.createBufferSource()
    pulse.buffer=audio.createBuffer(1,1,audio.sampleRate)
    pulse.connect(audio.destination)
    pulse.start()
    audio.resume().catch(()=>{})
  } catch {
    // Skener funguje i bez zvuku.
  }
}

async function playChime() {
  try {
    chime.muted=false
    chime.currentTime=0
    await chime.play()
    return
  } catch {
    // Fall back to Web Audio if media playback is blocked.
  }

  if (audio && audio.state!=='running') await audio.resume()
  if (audio?.state!=='running') return
  const now=audio.currentTime
  for (const [frequency,delay,peak] of [[880,0,0.32],[1320,0.12,0.28]]) {
    const tone=audio.createOscillator()
    const gain=audio.createGain()
    const start=now+delay
    tone.frequency.value=frequency
    gain.gain.setValueAtTime(0,start)
    gain.gain.linearRampToValueAtTime(peak,start+0.009)
    gain.gain.exponentialRampToValueAtTime(0.0001,start+0.30)
    tone.connect(gain).connect(audio.destination)
    tone.start(start)
    tone.stop(start+0.31)
  }
}

const codeInput = document.querySelector('form input')
codeInput.oninvalid = () => {
  message.textContent='Zadej celé číslo kartičky včetně velkého písmene, pomlčky a tří číslic, například U-001 nebo P-001.'
}
codeInput.oninput = () => { message.textContent='' }
function openCard(value, scanned=false) {
  const id=scanned ? value.trim().split('#').pop() : value
  if (!cards.has(id)) {
    if (scanned) { scanStatus.textContent='Neznámý QR kód. Zkus jinou kartičku.'; return }
    message.textContent='Neznámá kartička. Zkontroluj její číslo.'
    return
  }
  message.textContent=''
  if (scanned) { stop(); playChime().catch(()=>{}) }
  if (scanned && !detail.hidden) location.replace('#'+id)
  else location.hash=id
  $('form').reset()
}
$('form').onsubmit=e=>{
  e.preventDefault()
  openCard($('#number').value)
}
$('#printBtn').onclick=async()=>{
  const paper=$('#paper')
  paper.replaceChildren()
  const key=location.hash.slice(1)
  const selected=cards.has(key)?[cards.get(key)]:galleries[key==='prevody'?'units':key]?.items()
  paper.classList.toggle('frontPrint',!!selected)
  if(selected){
    for(const c of selected){
      const img=add(paper,'img','')
      img.src='karty/svg/'+c.id+'.svg'
    }
    await Promise.all([...paper.children].map(img=>img.decode()))
    window.print()
    return
  }
  for (const card of cards.values()) {
    if(!card.steps)continue
    const article=add(paper,'article','Matematický svět  •  '+card.title+'  #'+card.id)
    add(article,'strong',card.question)
    const img=add(article,'img','')
    img.src=makeQR(card.id)
    await img.decode()
  }
  window.print()
}
const scanner=$('#scanner')
const scanStatus=$('#scanStatus')
let session=0, facing='user'
function releaseCamera() {
  session++
  video.srcObject?.getTracks().forEach(track=>track.stop())
  video.srcObject=null
}
function stop() {
  releaseCamera()
  video.hidden=true
  scanner.close()
}
scanner.oncancel=e=>{e.preventDefault();stop()}
$('#cancelScan').onclick=stop
$('#flip').onclick=()=>startCamera(facing==='user'?'environment':'user')
$('#scan').onclick=()=>{
  enableSound()
  message.textContent=''
  scanner.showModal()
  startCamera('user')
}
async function decoder() {
  try {
    if ((await window.BarcodeDetector?.getSupportedFormats())?.includes('qr_code')) {
      const reader=new BarcodeDetector({formats:['qr_code']})
      return async()=> (await reader.detect(video))[0]?.rawValue
    }
  } catch {}
  if (!window.jsQR) await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=fallback
    script.crossOrigin='anonymous'
    script.onload=resolve
    script.onerror=reject
    document.head.append(script)
  })
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  canvas.width=Math.min(video.videoWidth,960)
  canvas.height=canvas.width*video.videoHeight/video.videoWidth
  const {width,height}=canvas
  return ()=>{
    ctx.drawImage(video,0,0,width,height)
    return window.jsQR(ctx.getImageData(0,0,width,height).data,width,height)?.data
  }
}
async function startCamera(mode) {
  releaseCamera()
  const current=session
  facing=mode
  video.style.transform=mode==='user'?'scaleX(-1)':'none'
  $('#flip span').textContent=mode==='user'?'Zadní fotoaparát':'Přední fotoaparát'
  scanStatus.textContent='Spouštím fotoaparát…'
  video.hidden=false
  try {
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:mode}},audio:false})
    if (current!==session) return stream.getTracks().forEach(t=>t.stop())
    video.srcObject=stream
    const actual=stream.getVideoTracks()[0].getSettings().facingMode
    if (actual && actual!==mode) throw new DOMException('Kamera','OverconstrainedError')
    await video.play()
    if (current!==session) return
    const detect=await decoder()
    if (current!==session) return
    scanStatus.textContent=''
    while (current===session) {
      const value=await detect()
      if (current!==session) return
      if (value) openCard(value,true)
      await new Promise(resolve=>setTimeout(resolve,150))
    }
  } catch (error) {
    if (current!==session) return
    scanStatus.textContent=['OverconstrainedError','NotFoundError'].includes(error.name)
      ? 'Tento fotoaparát není dostupný. Zkus druhý.'
      : video.srcObject ? 'Čtečka není dostupná. Zadej číslo kartičky ručně.' :
      'Povol přístup k fotoaparátu nebo zadej číslo kartičky ručně.'
    releaseCamera()
  }
}
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error)
try {
  const ids=JSON.parse(await read('karty/index.json'))
  const catalog=JSON.parse(await read('karty/catalog.json'))
  for(const c of catalog)cards.set(c.id,{...c,title:deckNames[c.id[0]]})
  for(const id of ids){
    const original=cards.get(id)
    const solution=parseCard(id,await read('karty/'+id+'.md'))
    cards.set(id,{...original,...solution})
  }
  galleries.units=gallery($('#units'),'P-')
  galleries.uhly=gallery($('#uhly'),'U-')
  for(const [index,slot] of document.querySelectorAll('#game .categories small').entries()){
    const n=[...cards.keys()].filter(id=>id.startsWith(['P-','U-','G-'][index])).length
    slot.textContent=n===0?'Připravujeme':n+' '+(n===1?'kartička':n<5?'kartičky':'kartiček')
  }
  window.addEventListener('hashchange',render)
  render()
} catch(error) {
  message.textContent='Nepodařilo se načíst sadu kartiček. Zkontroluj připojení a soubory s příklady.'
  console.error(error)
}

const boardView = document.querySelector('#boardView')
const boardLink = document.querySelector('#openBoard')
const closeBoardButton = boardView.querySelector('button')
function hideBoard() {
  boardView.hidden = true
  boardLink.focus()
}
boardLink.addEventListener('click', event => {
  event.preventDefault()
  boardView.hidden = false
  closeBoardButton.focus()
  boardView.requestFullscreen?.().catch(() => {})
})
function closeBoard() {
  if (document.fullscreenElement === boardView) document.exitFullscreen().catch(hideBoard)
  else hideBoard()
}
closeBoardButton.addEventListener('click', closeBoard)
document.addEventListener('fullscreenchange', () => {
  if (!boardView.hidden && !document.fullscreenElement) hideBoard()
})
document.addEventListener('keydown', event => {
  if (boardView.hidden) return
  if (event.key === 'Escape') closeBoard()
  if (event.key === 'Tab') event.preventDefault()
})

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !boardView.hidden || document.querySelector('dialog[open]')) return
  if (['#prevody','#uhly','#telesa'].includes(location.hash)) location.hash='fyzicka'
  else if(location.hash==='#digital')location.hash='hra'
  else if (['#hra','#vypisky','#listy','#listy-uhly'].includes(location.hash)) location.hash=''
})

function dailyChallenge(){
  const today=new Date()
  const day=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000
  let step=0
  const fmt=n=>n.toLocaleString('cs-CZ')
  function show(){
    const seed=day+step
    const a=3+(seed*13)%17, b=2+(seed*7)%11
    const [question,result,unit,method]=[
      ['Kolik minut je '+a+' h a '+b+' min?',a*60+b,' min',a+' × 60 + '+b],
      ['Dva úhly trojúhelníku měří '+(a+30)+'° a '+(b+45)+'°. Kolik měří třetí?',105-a-b,'°','180° − '+(a+30)+'° − '+(b+45)+'°'],
      ['Čtverec má stranu '+a+' cm. Jaký je jeho obsah?',a*a,' cm²',a+' × '+a],
      ['Kolik je 25 % z '+(a*12)+'?',a*3,'',a*12+' ÷ 4'],
      ['Kolik centimetrů je '+a+' m a '+b+' cm?',100*a+b,' cm',a+' × 100 + '+b],
      ['Krychle má hranu '+b+' cm. Jaký má objem?',b**3,' cm³',b+' × '+b+' × '+b]
    ][seed%6]
    $('#dayName').textContent=step?'Procvičování':'Výzva dne'
    $('.dayTitle time').textContent=step?'Příklad '+(step+1):today.toLocaleDateString('cs-CZ',{day:'numeric',month:'long'})
    $('#task').textContent=question
    const options=$('#options'),feedback=$('#feedback'),methodBox=$('#method')
    options.replaceChildren()
    feedback.textContent=''
    methodBox.textContent=method+' = '+fmt(result)+unit
    function reveal(open){
      methodBox.hidden=!open
      $('#explain').textContent=open?'Skrýt postup':'Ukázat postup'
      $('#explain').setAttribute('aria-expanded',String(open))
    }
    reveal(false)
    $('#explain').onclick=()=>reveal(methodBox.hidden)
    const gap=Math.max(2,Math.round(result/8))
    const choices=[result-gap,result+gap]
    choices.splice((a*2+b)%3,0,result)
    for(const choice of choices){
      const option=add(options,'button',fmt(choice)+unit)
      option.onclick=()=>{
        if(choice===result){
          option.classList.add('right')
          feedback.textContent='Správně!'
          for(const btn of options.children)btn.disabled=true
          reveal(true)
        }else{
          option.classList.add('wrong')
          option.disabled=true
          feedback.textContent='Zkus to ještě jednou nebo si odkryj postup.'
        }
      }
    }
  }
  $('#another').onclick=()=>{step++;show()}
  show()
}
dailyChallenge()

const themeButton=$('#theme')
function applyTheme(){
  const dark=document.documentElement.classList.contains('dark')
  themeButton.title=dark?'Světlý režim':'Tmavý režim'
  themeButton.setAttribute('aria-pressed',String(dark))
  $('meta[name=theme-color]').content=dark?'#141322':'#f8f8fc'
}
applyTheme()
themeButton.onclick=()=>{
  const dark=document.documentElement.classList.toggle('dark')
  try{localStorage.setItem('ms-theme',dark?'dark':'light')}catch{}
  applyTheme()
}
const finder=$('#finder'), query=$('#finder input')
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function showHits(){
  const raw=query.value.trim(), term=fold(raw)
  const hits=$('#hits')
  hits.replaceChildren()
  function hit(title,hash,category,extra='',action){
    if(!fold(title+' '+category+' '+extra).includes(term))return
    const a=add(hits,'a',title)
    a.href='#'+hash
    add(a,'small',category)
    a.onclick=()=>{
      finder.close()
      if(action)requestAnimationFrame(action)
    }
  }
  for(const a of document.querySelectorAll('#portal nav a'))hit(a.querySelector('span').firstChild.textContent,a.hash.slice(1),'Hlavní nabídka',a.querySelector('small').textContent)
  if(!term)return
  hit('Online verze','digital','Desková hra','místnost')
  hit('Pravidla hry','fyzicka','Desková hra','bodování události',showRules)
  hit('Skener QR kódů','fyzicka','Fyzická verze','kartičky')
  hit('Úhly','uhly','Kartičky')
  hit('Převody jednotek','prevody','Kartičky')
  for(const card of cards.values()){
    if(raw===card.id||(!/\d/.test(raw)&&fold((card.steps?card.title:'')+' '+card.question).includes(term))){
      hit(card.id+' · '+(card.steps?card.title:card.question),card.id,'Kartička',card.question)
    }
  }
  const filter=$('#formulas input')
  for(const d of formulaIndex){
    hit(d.title,'vzorce','Vzorce',d.text,()=>{
      filter.value=d.title
      filter.dispatchEvent(new Event('input'))
      const target=$('#formulas details')
      if(target)target.open=true
    })
  }
  if(!hits.children.length)add(hits,'p','Nic jsme nenašli. Zkus jiné slovo nebo celý kód kartičky.')
}
const formulaIndex=Array.from(document.querySelectorAll('#formulas details'),d=>({title:d.querySelector('summary').firstChild.textContent,text:d.textContent}))
$('#searchBtn').onclick=()=>{
  query.value=''
  showHits()
  finder.showModal()
  query.focus()
}
$('#finder button').onclick=()=>finder.close()
query.oninput=showHits
query.onkeydown=e=>{if(e.key==='Enter')$('#hits a')?.click()}

function showRules(){
  const rules=$('#rules')
  rules.tabIndex=-1
  rules.focus({preventScroll:true})
  rules.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
$('#ruleLink').onclick=showRules
document.querySelectorAll('#players button').forEach((btn,i)=>{
  btn.onclick=()=>{
    for(const child of btn.parentElement.children)child.setAttribute('aria-pressed',String(btn===child))
    $('#target').textContent=[35,25,20][i]+' bodů'
  }
})
