import {parseCard,makeQR} from './cards.mjs?v=18'
const $ = selector => document.querySelector(selector)
const message = $('[role=alert]')
const video = $('video')
const detail = $('#detail')
const cards = new Map()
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
function updateLayout() {
  $('#home').hidden=!detail.hidden && video.hidden
  document.body.classList.toggle('scanning',!video.hidden)
  $('#home').classList.toggle('compact',!video.hidden)
  $('#home').classList.toggle('showing-detail',!detail.hidden)
}
function render() {
  const id=location.hash.slice(1)
  const card=cards.get(id)
  detail.hidden=!card
  updateLayout()
  message.textContent=id && !card ? 'Kartičku s tímto číslem tu nemáme.' : ''
  const unitsOpen=id==='prevody'
  document.querySelector('#uhly').hidden=id!=='uhly'
  document.querySelector('#telesa').hidden=id!=='telesa'
  const gameOpen=id==='hra'
  const inMenu=gameOpen || unitsOpen || id==='uhly' || id==='telesa'
  if (inMenu && !video.hidden) stop()
  document.querySelector('#game').hidden=!gameOpen
  document.querySelector('#units').hidden=!unitsOpen
  if (inMenu) {
    message.textContent=''
    document.querySelector('#home').hidden=true
    window.scrollTo(0,0)
  }
  if (!card) return
  detail.replaceChildren()
  const row=add(detail,'div','','row')
  add(row,'b',card.title)
  add(row,'small','#'+id)
  add(detail,'h1',card.question)
  add(detail,'h2','Postup řešení')
  const list=add(detail,'ol','')
  for (const [label,...lines] of card.steps) {
    const item=add(list,'li',label)
    for (const line of lines) add(item,'code',line.replace(/^`|`$/g,''))
  }
  add(detail,'h2','Výsledek')
  add(detail,'output',card.result)
  const angle=id.startsWith('U-')
  add(detail,'a',angle ? '← Úhly' : '← Převody jednotek','primary').href=angle ? '#uhly' : '#prevody'
  window.scrollTo(0,0)
}
const mirror=$('#mirror')
mirror.onclick=()=>mirror.setAttribute('aria-pressed',String(video.classList.toggle('mirrored')))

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
    message.textContent='Neznámá kartička. Zkontroluj její číslo.'
    return
  }
  message.textContent=''
  if (scanned) playChime().catch(()=>{})
  if (scanned && !detail.hidden) location.replace('#'+id)
  else location.hash=id
  $('form').reset()
}
$('form').onsubmit=e=>{
  e.preventDefault()
  openCard($('input').value)
}
$('#printBtn').onclick=async()=>{
  const paper=$('#paper')
  paper.replaceChildren()
  for (const card of cards.values()) {
    const article=add(paper,'article','Matematický svět  •  '+card.title+'  #'+card.id)
    add(article,'strong',card.question)
    const img=add(article,'img','')
    img.src=makeQR(card.id)
    await img.decode()
  }
  window.print()
}
let session=0
function stop() {
  session++
  video.srcObject?.getTracks().forEach(track=>track.stop())
  video.srcObject=null
  video.hidden=true
  updateLayout()
  $('.art img').hidden=false
  $('#scan span').textContent='Spustit skener'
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
const camera=$('#camera')
const rear=/back|rear|environment|zadní/i
const front=/front|user|přední|selfie|facetime/i

async function listCameras(current) {
  if (!navigator.mediaDevices?.enumerateDevices) return
  const devices=await navigator.mediaDevices.enumerateDevices().catch(()=>[])
  if (current!==session) return
  const selected=camera.value
  camera.length=1
  for (const device of devices.filter(d=>d.kind==='videoinput' && d.deviceId)) {
    camera.add(new Option(device.label || 'Kamera '+camera.length,device.deviceId))
  }
  camera.value=selected
  camera.hidden=camera.length<2
}

async function startCamera(current) {
  const selected=camera.value
  const request=video=>navigator.mediaDevices.getUserMedia({video})
  let stream
  try {
    stream=await request(selected ? {deviceId:{exact:selected}} : {facingMode:{exact:'user'}})
  } catch (error) {
    if (current!==session) return
    await listCameras(current)
    throw error
  }
  const release=()=>stream.getTracks().forEach(track=>track.stop())
  if (current!==session) return release()
  const track=stream.getVideoTracks()[0]
  const settings=track.getSettings()
  const wrongCamera=selected
    ? settings.deviceId && settings.deviceId!==selected
    : settings.facingMode==='environment' || rear.test(track.label)
  if (wrongCamera) release()
  else video.srcObject=stream
  await listCameras(current)
  if (current!==session) return release()
  if (wrongCamera) throw new DOMException('Kamera','OverconstrainedError')
  if (!selected && settings.facingMode!=='user' && !front.test(track.label)) {
    message.textContent='Prohlížeč nepotvrdil orientaci kamery. Zkontroluj náhled.'
  }
  return stream
}

camera.onchange=()=>{
  stop()
  $('#scan').click()
}
$('#scan').onclick=async()=>{
  if (!video.hidden) return stop()
  enableSound()
  const current=++session
  message.textContent=''
  video.hidden=false
  updateLayout()
  window.scrollTo(0,0)
  $('.art img').hidden=true
  $('#scan span').textContent='Zastavit skener'
  try {
    const stream=await startCamera(current)
    if (!stream) return
    if (current!==session) return stream.getTracks().forEach(t=>t.stop())
    video.srcObject=stream
    await video.play()
    const detect=await decoder()
    let lastValue, lastSeen=0
    while (current===session) {
      const value=await detect()
      if (current!==session) return
      if (value) {
        const now=performance.now()
        if (value!==lastValue || now-lastSeen>1200) openCard(value,true)
        lastValue=value
        lastSeen=now
      }
      await new Promise(resolve=>setTimeout(resolve,150))
    }
  } catch (error) {
    if (current!==session) return
    message.textContent=['OverconstrainedError','NotFoundError'].includes(error.name)
      ? 'Požadovaná kamera není dostupná. '+(camera.hidden?'Zadej číslo kartičky.':'Vyber kameru ze seznamu.')
      : video.srcObject ? 'Čtečka není dostupná. Zadej číslo kartičky.' :
      'Kamera není dostupná. Zkontroluj HTTPS a povolení kamery nebo zadej číslo.'
    stop()
  }
}
window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error)
try {
  const ids=JSON.parse(await read('karty/index.json'))
  for (const card of await Promise.all(ids.map(async id=>parseCard(id,await read('karty/'+id+'.md'))))) {
    cards.set(card.id,card)
    const tile=add($(card.id.startsWith('U-') ? '#anglesList' : '#list'),'a','','tile')
    tile.href='#'+card.id
    const row=add(tile,'div','','row')
    add(row,'b',card.title)
    add(row,'small','#'+card.id)
    const bottom=add(tile,'div','','row')
    add(bottom,'strong',card.question)
    add(bottom,'i','↗')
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
  if (event.key !== 'Escape' || !boardView.hidden) return
  if (['#prevody','#uhly','#telesa'].includes(location.hash)) location.hash='hra'
  else if (location.hash === '#hra') location.hash=''
})
