import {showLesson} from './teach.js?v=71'
import {enter} from './play.js?v=67'
import {parseCard,makeQR} from './cards.mjs?v=18'
const $ = selector => document.querySelector(selector)
const message = $('[role=alert]')
const video = $('#scanner video')
const detail = $('#detail')
const cards = new Map()
const galleries={}
const deckNames={'P':'Převody jednotek','U':'Úhly'}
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
// Tematické okruhy RVP ZV podle https://prohlednout.rvp.cz/zakladni-vzdelavani/vzdelavaci-oblasti/mat/mat
const schoolTopics=[
 ['cisla','Číslo a početní operace','±','Počítání, zlomky, desetinná čísla, mocniny a odmocniny'],
 ['mereni','Měření a výpočty','cm','Převody jednotek, čas, délka, obsah a objem'],
 ['geometrie','Geometrie v rovině a v prostoru','△','Úhly, rovinné útvary, konstrukce a tělesa'],
 ['statistika','Statistika a pravděpodobnost','%','Tabulky, grafy, průměr a pravděpodobnost jevů'],
 ['algebra','Algebra','x','Poměry, úměry, procenta, výrazy, rovnice, nerovnice a funkce']
]
const schoolPages=new Map()
const grades=$('#gradeList'),topics=$('#topicList'),high=$('#highGrades')
function schoolLink(list,key,title,symbol,i){
 const link=add(list,'a','')
 link.href='#'+key
 link.style.setProperty('--h',[164,216,265,24,342,192,246,141,310][i])
 const mark=add(link,'span',symbol)
 if(list===topics)mark.setAttribute('aria-hidden','true')
 add(link,'b',list===grades?'třída':list===high&&i<4?'ročník':title)
 link.setAttribute('aria-label',title)
 schoolPages.set(key,{title,list})
}
for(let i=6;i<=9;i++)schoolLink(grades,'vypisky-zs-'+i,i+'. třída',i+'.',i-6)
for(let i=1;i<=4;i++)schoolLink(high,'vypisky-ss-'+i,i+'. ročník',i+'.',i-1)
schoolLink(high,'vypisky-ss-maturita','Příprava k maturitě','✓',4)
schoolTopics.forEach(([key,title,symbol,examples],i)=>{
 schoolLink(topics,'vypisky-zs-'+key,title,symbol,i)
 const link=topics.lastElementChild
 const copy=add(link,'div','')
 copy.append(link.querySelector('b'))
 add(copy,'small',examples)
 link.removeAttribute('aria-label')
})
for(const [oldKey,key] of Object.entries({zlomky:'cisla',procenta:'algebra',prevody:'mereni',rovnice:'algebra',funkce:'algebra'})){
 schoolPages.set('vypisky-zs-'+oldKey,schoolPages.get('vypisky-zs-'+key))
}
function showSchool(id){
 const selected=schoolPages.get(id)
 if(id.startsWith('vypisky-ss')){
  const school=$('#vypisky-ss')
  school.querySelector('h1').textContent=selected?.title||'Střední škola'
  school.querySelector('.sectionPath').textContent=selected?'Výpisky · Střední škola':'Výpisky'
  school.querySelector('.back').href=selected?'#vypisky-ss':'#vypisky'
  high.hidden=!!selected
  $('#highEmpty').hidden=!selected
  return
 }
 const byTopic=id==='vypisky-zs-temata'||selected?.list===topics
 const box=$('#vypisky-zs')
 box.querySelector('h1').textContent=selected?.title||'Základní škola'
 box.querySelector('.sectionPath').textContent=selected?'Výpisky · Základní škola':'Výpisky'
 box.querySelector('.back').href=selected?(byTopic?'#vypisky-zs-temata':'#vypisky-zs'):'#vypisky'
 $('#schoolBrowse').hidden=!!selected
 $('#schoolEmpty').hidden=!selected
 grades.hidden=byTopic
 topics.hidden=!byTopic
 for(const a of box.querySelectorAll('.browseSwitch a'))a.setAttribute('aria-current',a.hash==='#'+id?'page':'false')
}

function render() {
  if(/^#vypisky-zs-[1-5]$/.test(location.hash))history.replaceState(null,'','#vypisky-zs')
  const id=location.hash.slice(1)
  const card=cards.get(id)
  if (!video.hidden) stop()
  const sheet=id==='listy'||id==='listy-uhly'
  const routes=new Map([['vzorce','vzorce'],['hra','modes'],['digital','digital'],['fyzicka','home'],['local','play'],['online','play'],['prevody','units'],['uhly','uhly'],['telesa','telesa'],['vypisky','vypisky'],['vypisky-zs','vypisky-zs'],['vypisky-ss','vypisky-ss']])
  if(schoolPages.has(id)||id==='vypisky-zs-temata')routes.set(id,schoolPages.get(id)?.list===high?'vypisky-ss':'vypisky-zs')
  if(['vypisky-zs','vypisky-ss'].includes(routes.get(id)))showSchool(id)
  const page=card?'detail':sheet?'listy':routes.get(id)||'portal'
  for(const section of document.querySelectorAll('main>section')){
    section.hidden=section.id!==page && !(page==='home' && section.id==='game')
  }
  const heading=document.querySelector('#'+page+' .sectionHead')
  const label=card?deckNames[id[0]]+' · '+id:heading?.firstElementChild.innerText.replace(/\n+/g,' · ')
  document.title=page==='portal'?'Matematický svět':(page==='play'?'Desková hra · Online verze':label)+' | Matematický svět'
  $('header nav').hidden=!card && !['home','units','uhly','telesa'].includes(page)
  $('#printBtn').lastChild.textContent=card?'Tisk kartičky':['prevody','uhly'].includes(id)?'Tisk balíčku':'Tisk 12 kartiček s postupem'
  message.textContent=''
  enter(id,cards)
  window.scrollTo(0,0)
  if(page==='units'||page==='uhly')galleries[page].show()
  if (!card) { detail.replaceChildren();return }
  detail.replaceChildren()
  const context=add(detail,'div','','sectionHead compact '+(id.startsWith('U')?'mint':'gold'))
  add(context,'span','Desková hra · '+deckNames[id[0]],'cardSection')
  const row=add(detail,'div','','row')
  addLevel(row,card)
  add(row,'small','#'+id)
  add(detail,'h1',card.question)
  const lesson=add(detail,'div','')
  lesson.id='studySteps'
  showLesson(lesson,id,card.guide||card)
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

const codeInput = document.querySelector('form input')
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
  for(const c of catalog)cards.set(c.id,{...c,title:deckNames[c.id[0]],...solutions[c.id]})
  for(const id of ids){
    const original=cards.get(id)
    const solution=parseCard(id,await read('karty/'+id+'.md'))
    cards.set(id,{...original,...solution,guide:original,featured:true})
  }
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
  if (['#prevody','#uhly','#telesa'].includes(location.hash)) location.hash='fyzicka'
  else if(location.hash==='#digital')location.hash='hra'
  else if (schoolPages.has(location.hash.slice(1))) location.hash=$('main>section.study:not([hidden]) .back').hash
  else if (['#vypisky-zs-temata','#vypisky-zs','#vypisky-ss'].includes(location.hash)) location.hash='vypisky'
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
  for(const a of document.querySelectorAll('#portal nav a'))hit(a.querySelector('span').firstChild.textContent,a.hash.slice(1),'Hlavní nabídka',a.querySelector('small').textContent)
  if(!term)return
  hit('Online verze','digital','Desková hra','místnost')
  hit('Pravidla hry','fyzicka','Desková hra','bodování události',showRules)
  if(['hra','digital','fyzicka','uhly','prevody','telesa','local','online'].includes(location.hash.slice(1))||cards.has(location.hash.slice(1))){
    hit('Skener QR kódů','fyzicka','Fyzická verze','kartičky')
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
