import {showLesson} from './teach.js?v=73'
import {enter} from './play.js?v=93'
import {parseCard,makeQR} from './cards.mjs?v=18'
const $ = selector => document.querySelector(selector)
const message = $('[role=alert]')
const video = $('#scanner video')
const detail = $('#detail')
const cards = new Map()
const galleries={}
const deckNames={'G':'Geometrie','P':'Převody jednotek','U':'Úhly'}
function addLevel(row,card){
  add(row,'b',card.level,'difficulty').dataset.level=card.level
}
function gallery(box,prefix){
  const grid=box.querySelector('.card-list')
  const controls=document.createElement('div')
  controls.className='deckControls'
  grid.before(controls)
  const filter=add(controls,'select','')
  filter.setAttribute('aria-label','Obtížnost')
  for(const label of ['Všechny obtížnosti','Lehká','Střední','Těžká'])filter.add(new Option(label,label.toUpperCase()))
  const count=add(controls,'span','')
  let visible=[],lastTile=null
  function show(){
    if(visible.length){
      if(lastTile)lastTile.scrollIntoView({block:'center'})
      lastTile=null
      return
    }
    visible=[...cards.values()].filter(c=>c.id.startsWith(prefix)&&(!filter.selectedIndex||c.level===filter.value))
    count.textContent=visible.length+' kartiček'
    grid.replaceChildren()
    for(const c of visible){
      const tile=add(grid,'a','','tile')
      tile.href='#'+c.id
      tile.onclick=()=>{lastTile=tile}
      add(tile,'strong',c.id)
      addLevel(tile,c)
    }
  }
  filter.onchange=()=>{visible=[];lastTile=null;show()}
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
let onlineOpen=false
const entry=$('#onlineEntry')
const pin=$('#onlinePin')
const pinMessage=$('#pinMessage')
pin.oninput=()=>{pinMessage.textContent=''}
entry.onsubmit=async event=>{
  event.preventDefault()
  const route=location.hash
  const value=pin.value
  const encode=s=>new TextEncoder().encode(s)
  try {
    const key=await crypto.subtle.importKey('raw',encode(value),'PBKDF2',false,['deriveBits'])
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode('6c7566167450b6bc439ccc96b73d44b3'),iterations:120000},key,256)
    if(route!==location.hash||pin.value!==value||$('#onlineGate').hidden)return
    const check=Array.from(new Uint8Array(bits),b=>b.toString(16).padStart(2,'0')).join('')
    if(check!=='ae9beaf786ece2610d3cb7d32c66271778c78740a71fbebb0093706dac1e6ff8'){
      pinMessage.textContent='Kód není správný. Zkus to znovu.'
      pin.select()
      return
    }
    onlineOpen=true
    render()
  }catch{
    pinMessage.textContent='Ověření se nezdařilo. Otevři web přes HTTPS a zkus to znovu.'
  }
}
function render() {
  if(location.hash==='#online')history.replaceState(null,'','#digital')
  if(/^#(?:vypisky|listy|vzorce)(?:-|$)/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)
  const id=location.hash.slice(1)
  const card=cards.get(id)
  if (!video.hidden) stop()
  const routes=new Map([['hra','modes'],['fyzicka','home'],['digital','digital'],['solo','play'],['local','play'],['prevody','units'],['uhly','uhly'],['telesa','telesa']])
  if(/^trida(-[0-9]{6})?$/.test(id))routes.set(id,'play')
  const destination=card?'detail':routes.get(id)||'modes'
  const online=destination==='digital'||destination==='play'
  if(!online)onlineOpen=false
  const page=online&&!onlineOpen?'onlineGate':destination
  entry.reset()
  pinMessage.textContent=''
  for(const section of document.querySelectorAll('main>section')){
    section.hidden=section.id!==page && !(page==='home' && section.id==='game')
  }
  const heading=document.querySelector('#'+page+' .sectionHead')
  const label=card?deckNames[id[0]]+' · '+id:heading?.firstElementChild.innerText.replace(/\n+/g,' · ')
  document.title=page==='modes'?'Desková hra | Matematický svět':(page==='play'?'Desková hra · Online verze':label)+' | Matematický svět'
  $('header nav').hidden=!card && !['units','uhly','telesa'].includes(page)
  $('#printBtn').lastChild.textContent=card?'Tisk kartičky':'Tisk balíčku'
  message.textContent=''
  enter(page==='onlineGate'?'':id,cards)
  window.scrollTo(0,0)
  if(page==='onlineGate')pin.focus({preventScroll:true})
  if(galleries[page])galleries[page].show()
  if (!card) { detail.replaceChildren();return }
  detail.replaceChildren()
  const context=add(detail,'div','','sectionHead compact '+(id.startsWith('U')?'mint':id.startsWith('G')?'blue':'gold'))
  add(context,'span','Desková hra · '+deckNames[id[0]],'cardSection')
  const row=add(detail,'div','','row')
  addLevel(row,card)
  add(row,'small','#'+id)
  add(detail,'h1',card.question)
  const lesson=add(detail,'div','')
  lesson.id='studySteps'
  if(id.startsWith('G-')){
    context.style.setProperty('--deck','#103F8C')
    context.style.setProperty('--wave','#C9E4FA')
    showLesson(lesson,id,card)
    add(lesson,'a','Zpět na geometrii').href='#telesa'
  }else showLesson(lesson,id,card.guide||card)
  const actions=add(detail,'div','','cardActions')
  add(actions,'a','Zpět na fyzickou hru').href='#fyzicka'
  add(actions,'button','SKENOVAT').onclick=openScanner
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

const codeInput = $('#number')
codeInput.oninvalid = () => {
  message.textContent='Zadej celé číslo kartičky včetně velkého písmene, pomlčky a tří číslic, například U-001 nebo P-001.'
}
codeInput.oninput = () => { message.textContent='' }
function openCard(value, scanned=false) {
  let id=value
  if (scanned) {
    try { id=decodeURIComponent(value.trim()).split('#').pop().trim().toUpperCase() }
    catch { id='' }
  }
  if (!cards.has(id)) {
    if (scanned) { scanStatus.textContent=/^[PUG]-[0-9]{3}$/.test(id) ? 'Kartička '+id+' není v načtené sadě.' : 'QR kód neobsahuje celé číslo kartičky, například U-007.'; return }
    message.textContent='Neznámá kartička. Zkontroluj její číslo.'
    return
  }
  message.textContent=''
  if (scanned) { stop(); playChime().catch(()=>{}) }
  if (scanned && location.hash==='#'+id) window.scrollTo(0,0)
  else if (scanned && !detail.hidden) location.replace('#'+id)
  else location.hash=id
  codeInput.form.reset()
}
codeInput.form.onsubmit=e=>{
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
    if(!card.featured)continue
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
$('#scan').onclick=openScanner
function openScanner(){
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
  const catalog=JSON.parse(await read('karty/catalog.json?v=44'))
  const solutions=JSON.parse(await read('karty/guided.json?v=71'))
  const geometry=JSON.parse(await read('karty/geometry.json?v=2'))
  for(const c of geometry)cards.set(c.id,{...c,title:deckNames.G})
  for(const c of catalog)cards.set(c.id,{...c,title:deckNames[c.id[0]],...solutions[c.id]})
  for(const id of ids){
    const original=cards.get(id)
    const solution=parseCard(id,await read('karty/'+id+'.md'))
    cards.set(id,{...original,...solution,guide:original,featured:true})
  }
  galleries.telesa=gallery($('#telesa'),'G-')
  galleries.units=gallery($('#units'),'P-')
  galleries.uhly=gallery($('#uhly'),'U-')
  for(const [index,slot] of document.querySelectorAll('#game .categories small').entries()){
    const n=[...cards.keys()].filter(id=>id.startsWith(['P-','U-','G-'][index])).length
    slot.textContent=n===0?'Připravujeme':n+' '+(n===1?'kartička':n<5?'kartičky':'kartiček')
  }
  $('#scan').disabled=false
  window.addEventListener('hashchange',render)
  render()
} catch(error) {
  message.textContent='Nepodařilo se načíst sadu kartiček. Zkontroluj připojení a soubory s příklady.'
  console.error(error)
}

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return
  if (!$('#onlineGate').hidden) location.hash='hra'
  else if (['#prevody','#uhly','#telesa'].includes(location.hash)) location.hash='fyzicka'
  else if(['#digital','#fyzicka'].includes(location.hash))location.hash='hra'
})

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
function showHits(query=$('#finder input'),hits=$('#hits')){
  const raw=query.value.trim(), term=fold(raw)
  hits.replaceChildren()
  function hit(title,hash,category,extra='',action){
    if(!fold(title+' '+category+' '+extra).includes(term))return
    const a=add(hits,'a',title)
    a.href='#'+hash
    add(a,'small',category)
    a.onclick=()=>{
      if(hits===homeHits)clearHomeSearch()
      else finder.close()
      if(action)requestAnimationFrame(action)
    }
  }
  hit('Fyzická verze','fyzicka','Desková hra','kartičky')
  hit('Hra ve třídě','trida','Online verze','tabule připojit kód místnost učitel')
  hit('Proti počítači','solo','Online verze','sám soupeř')
  hit('Na jednom zařízení','local','Online verze','hráči kategorie')
  if(!term)return
  {
    hit('Skener QR kódů','fyzicka','Fyzická verze','kartičky')
    hit('Geometrie','telesa','Kartičky')
    hit('Úhly','uhly','Kartičky')
    hit('Převody jednotek','prevody','Kartičky')
    for(const card of cards.values()){
      if(raw===card.id||(!/\d/.test(raw)&&fold((card.featured?card.title:'')+' '+card.question).includes(term))){
        hit(card.id+' · '+(card.featured?card.title:card.question),card.id,'Kartička',card.question)
      }
    }
  }
  if(!hits.children.length)add(hits,'p','Nic jsme nenašli. Zkus jiné slovo.')
}
$('#searchBtn').onclick=()=>{
  query.value=''
  showHits()
  finder.showModal()
  query.focus()
}
$('#finder button').onclick=()=>finder.close()
query.oninput=()=>showHits()
query.onkeydown=e=>{if(e.key==='Enter')$('#hits a')?.click()}

const homeQuery=$('#homeSearch input'),homeHits=$('#homeHits')
function clearHomeSearch(){
  homeQuery.value=''
  homeHits.hidden=true
  homeHits.replaceChildren()
}
function updateSearch(){
  homeHits.hidden=!homeQuery.value.trim()
  if(!homeHits.hidden)showHits(homeQuery,homeHits)
  else homeHits.replaceChildren()
}
function submitSearch(){
  if(!homeQuery.value.trim()){homeQuery.focus();return}
  updateSearch()
  homeHits.querySelector('a')?.click()
}
homeQuery.oninput=updateSearch
homeQuery.onfocus=updateSearch
homeQuery.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing)submitSearch()
  if(e.key==='Escape')clearHomeSearch()
  if(e.key==='ArrowDown'&&!homeHits.hidden){e.preventDefault();homeHits.querySelector('a')?.focus()}
}
$('#homeSearch button').onclick=submitSearch
document.addEventListener('click',e=>{if(!e.target.closest('#homeSearch'))homeHits.hidden=true})
window.addEventListener('hashchange',clearHomeSearch)
