import {tests} from './study.js?v=33'
import {enter} from './play.js?v=35'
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
      const row=add(tile,'div','','row')
      addLevel(row,c)
      add(row,'small','#'+c.id)
      const bottom=add(tile,'div','','row')
      add(bottom,'strong',c.question)
      add(bottom,'i','↗')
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
function worksheet(angles) {
  const box=$('#listy')
  const prefix=angles?'U-':'P-'
  box.querySelector('h2').textContent=angles?'Úhly':'Převody jednotek'
  for(const a of box.querySelectorAll('nav a')) a.setAttribute('aria-current',String(a.hash===location.hash))
  const [tasks,answers]=box.querySelectorAll('ol')
  tasks.replaceChildren()
  answers.replaceChildren()
  box.querySelector('details').open=false
  for(const card of cards.values()) if(card.featured && card.id.startsWith(prefix)){
    add(tasks,'li',card.question)
    const li=add(answers,'li',card.result+' ')
    add(li,'a','Postup').href='#'+card.id
  }
}
$('#printSheet').onclick=()=>window.print()
const examples={
 'U-033':'Značka ∠BAC označuje úhel u prostředního písmene A. Spojením A a C vznikne trojúhelník ABC. Které dvě jeho strany jsou zároveň stranami pravidelného pětiúhelníku?',
 'U-052':'Veď úhlopříčku z jednoho rohu do protějšího. Kolik trojúhelníků vznikne? Každý přispěje k součtu úhlů 180°.',
 'U-087':'Začni celým úhlem u A. Znáš jen jeho polovinu. Potom využij, že protější strany kosočtverce jsou rovnoběžné.',
 'U-103':'Znak ∥ znamená, že základny jsou rovnoběžné. Podél ramene AD mají proto oba úhly dohromady 180°. Úhel u A počítej jako jeden díl.',
 'U-122':'Zápis 2α znamená dvě kopie úhlu α. Spočítej, kolik takových kopií dohromady vyplní pravý úhel.',
 'U-188':'Vrať se od výsledku k původnímu úhlu. Přičtení zrušíš odečtením a půlení zrušíš násobením dvěma.',
 'U-200':'Představ si tři stejné úhly α. Ke druhému přidej 12° a ke třetímu 24°. Tyto dvě části navíc budeš muset od součtu odečíst.',
 'P-084':'Představ si pozemek rozdělený na dům a zbytek. Obě plochy vyjádři v metrech čtverečních, pak odeber plochu domu.',
 'P-002':'Hledáš, kolik celých hodin se vejde do 660 minut. Představ si, že minuty skládáš do skupin po šedesáti.',
 'P-004':'Na pravítku najdi 1 cm. Mezi jeho začátkem a koncem je deset milimetrových dílků. Stejně rozděl každý z 85 centimetrů.',
 'P-005':'Celý kilogram je 1 000 gramů. Balení váží méně než kilogram, takže očekávej méně než 1 000 g.',
 'P-006':'Od minut odečítáš sekundy. Čtvrt minuty je 15 sekund, proto má být výsledek jen o čtvrt minuty menší než 9 minut.',
 'P-021':'Představ si, že z nádrže pokaždé odebereš dva litry. Kolikrát to půjde? Počítej nejdřív v litrech.',
 'P-042':'Zjisti, kolik metrů urazí za jednu sekundu. Za každou další sekundu přibude stejná vzdálenost.',
 'P-097':'Obsah podlahy i dlaždice vyjádři ve stejné jednotce. Pak zjisti, kolikrát se plocha dlaždice vejde do plochy podlahy.',
 'P-120':'Každou minutu přiteče stejný počet litrů. Hledáš, kolik takových dávek naplní celou nádrž.',
 'P-142':'Každý sáček má stejnou hmotnost. Zjisti, kolik skupin po 125 gramech můžeš z celku vytvořit.',
 'P-157':'Nejdřív si představ všech osm odstřižených kousků položených za sebou. Jejich společnou délku pak odebereš z původní délky.',
 'P-201':'Představ si plochu rozdělenou na 18 čtverců po jednom metru čtverečním. Na každý potřebuješ stejnou dávku barvy.',
 'P-209':'Rychlost v km/h říká, kolik kilometrů bys stejným tempem urazil za 60 minut. Přes jednu minutu se k hodině dostaneš snadno.',
 'P-210':'Potřebuješ celé kusy po 35 cm. Zbytek kratší než 35 cm už na další kus nestačí, takže počet kusů nezaokrouhluj nahoru.',
 'U-007':'Nakresli si ciferník. V šest hodin míří dlouhá ručička na 12 a krátká na 6. Jakou čáru tvoří dohromady?',
 'U-022':'Ve tři hodiny míří jedna ručička nahoru a druhá doprava. Porovnej jejich rozevření s rohem papíru.',
 'U-102':'Pozor na rozdíl mezi α a velikostí úhlu. Nejdřív najdi číslo, pro které mají oba výrazy stejnou hodnotu. Pak ho do nich dosaď.',
 'U-138':'Zaměř se na menší trojúhelník AIB. U vrcholů A a B v něm zůstala vždy jen polovina původního úhlu.',
 'U-175':'Hodinová ručička se pohybuje i mezi celými hodinami. Ve 3:40 už urazila dvě třetiny cesty od trojky ke čtyřce.',
 'U-195':'Zadaný úhel leží vně trojúhelníku. Než využiješ shodné úhly při základně, potřebuješ znát úhel uvnitř.'
}

function plan(card){
 const q=card.question.replaceAll('\u00a0',' ')
 if(examples[card.id])return examples[card.id]
 if(card.id[0]==='P'){
  if(['P-050','P-104','P-154','P-173','P-208'].includes(card.id))return 'Údaj je zapsaný ve dvou částech. Obě vyjádři v požadované jednotce a pak je sečti.'
  if(q.includes('%'))return 'Celé množství představuje 100 %. Představ si ho rozdělené na 100 stejných částí. Potřebuješ jen 15 z nich.'
  if(q.includes('? ')&&q.startsWith('Doplň'))return q.includes('4 ×')?'Čtyři stejné neznámé části a jedna známá část tvoří celek. Nejprve odděl známou část.':'Otazník zastupuje chybějící část. Zjisti, kolik z celku zbude po odečtení známé části.'
  if(q.includes('třetinu'))return 'Hledáš třetinu obou množství dohromady. Nejdřív je vyjádři ve stejné jednotce a spoj je. Až pak rozděl celý součet na tři stejné části.'
  if(q.includes('dvojnásobek'))return 'Dvojnásobek znamená dvě stejné dávky. Od první hodnoty budeš odečítat druhou hodnotu dvakrát. Nejdřív sjednoť jednotky.'
  if(q.includes('čtvrtinu'))return 'První množství rozděl na dvě stejné části a druhé na čtyři. Z každého vezmi jednu část. Aby šly sečíst, potřebuješ stejnou jednotku.'
  if(q.includes('chybí'))return 'Představ si prázdné místo mezi tím, co už máš, a cílem. Jeho velikost zjistíš odečtením. Obě hodnoty nejdřív napiš ve stejné jednotce.'
  if(q.includes('liší'))return 'Hledáš vzdálenost mezi dvěma hodnotami. Teprve po převodu do stejné jednotky poznáš, která je větší.'
  if(q.includes('+')||q.includes('−')||q.includes('odečti'))return 'Čísla můžeš přímo sčítat nebo odčítat, jen když počítají stejně velké díly. Proto nejdřív sjednoť jednotky.'
  if(/km\/h|m\/s/.test(q))return 'Rychlost spojuje vzdálenost a čas. Při převodu se tedy mění dvě jednotky zároveň.'
  const conversion=card.steps.find(s=>s[0].startsWith('Převádíš'))
  const line=conversion?.[2]
  if(line){
   const [from,to]=line.split(' = ').map(v=>v.split(/\s/).at(-1))
   return 'Převádíš z '+from+' na '+to+'. '+(conversion[0].includes('menší')?'Menších dílků se do stejného celku vejde víc. Číselná hodnota se tedy zvětší.':'Větší dílky potřebuješ v menším počtu. Číselná hodnota se tedy zmenší.')
  }
  return 'Porovnej velikost obou jednotek. Pokud představují stejně velké množství, mění se pouze značka za číslem.'
 }
 if(/poměru/.test(q))return 'Čísla v poměru neudávají stupně. Říkají, kolik stejně velkých dílů patří každému úhlu. Součet úhlů proto vyděl součtem těchto čísel.'
 if(/β = 2γ/.test(q))return 'Písmeno γ představuje jeden díl. Úhel β je stejně velký jako dva takové díly. Když oddělíš známý úhel α, zůstanou celkem tři díly.'
 if(/vnější/i.test(q))return 'Vnější úhel doplňuje vnitřní úhel u stejného vrcholu do 180°. V trojúhelníku proto měří stejně jako součet vnitřních úhlů u zbývajících dvou vrcholů.'
 if(/vrcholov/i.test(q))return 'Představ si dvě přímky jako písmeno X. Když obrázek otočíš o půl otáčky, protější úhly se přesně překryjí.'
 if(/vedlejší|sousední úhel/i.test(q)&&!q.includes('rovnoběžníku'))return 'Představ si přímku a z jednoho bodu na ní nakresli šikmý paprsek. Rozdělí půlotáčku na dvě části. Čím větší je jedna, tím menší je druhá.'
 if(/× α|3α −/.test(q))return 'Představ si rovnici jako vyvážené váhy. Když na obou stranách odebereš totéž, rovnost zůstane zachovaná. Cílem je dostat na jedné straně jediné α.'
 if(/liší|větší než α/.test(q)&&q.includes('pravoúhlém'))return 'Když od většího úhlu odebereš rozdíl, zůstanou dva stejně velké úhly. Každý bude polovinou zbývajícího součtu.'
 if(/rovnoramenném|hlavním vrcholu/i.test(q))return 'Představ si trojúhelník přeložený podél osy souměrnosti. Úhly při základně se překryjí, a proto měří stejně.'
 if(/′|″|vteřin|sekund|minuty/.test(q))return 'Značka ° znamená stupeň, ′ minutu a ″ vteřinu. Počítáš po šedesáti. Například 1° 30′ je jeden a půl stupně, protože 30 minut je polovina ze 60.'
 if(/ostrý|tupý|pravý|přímý|druh úhlu|nazývá/i.test(q)&&!/rozděl|dělí/i.test(q))return 'Použij jako měřítko roh papíru (90°) a rovnou čáru (180°). Porovnej s nimi rozevření úhlu.'
 if(/trojúhelník/i.test(q))return 'Kdybys oddělil všechny tři rohy trojúhelníku a přiložil je vedle sebe, vytvořily by přímý úhel. Proto máš na všechny tři dohromady 180°.'
 if(/rovnoběž/.test(q))return 'Představ si dvě rovnoběžné koleje a přímku, která je protíná. U obou průsečíků se stejné úhly opakují ve stejné poloze.'
 if(/osa rozdělí/i.test(q))return 'Osa vede přesně středem úhlu. Při přeložení podle osy se obě ramena překryjí.'
 if(/pravidelného|pravidelný/i.test(q))return 'Představ si cestu po obvodu. V každém rohu zabočíš o stejný úhel. Za celý obvod uděláš jednu plnou otáčku.'
 if(/ručičk/.test(q))return 'Celý ciferník má 360°. Pro hodiny ho rozděl na 12 dílů, pro minuty na 60 dílů.'
 if(/kolmými|čtverce/.test(q))return 'Podívej se na roh obdélníkového papíru. Jeho hrany jsou na sebe kolmé. Stejný úhel hledáš v zadání.'
 if(/prav[ýé]|90°|čtvrtotáčky/i.test(q))return 'Roh papíru představuje 90°. Představ si, že jednu část rohu zakryješ. Hledáš, kolik z něj ještě zbývá.'
 return 'Představ si otáčení na místě. Po celé otáčce míříš stejným směrem (360°), po půlotáčce přesně opačně (180°).'
}

function more(label,lines){
 const [first,second]=lines
 if(label.startsWith('Převádíš')&&second){
  const [a,op,b,,c]=first.split(' ')
  const [start,end]=second.split(' = ')
  return ['Zkus převod obráceně. Když se vrátíš k původní hodnotě, použil jsi správný směr převodu.',c+' '+(op==='×'?':':'×')+' '+b+' = '+a,end+' = '+start]
 }
 if(label.startsWith('U obsahu')||label.startsWith('U objemu')){
  const power=label.startsWith('U obsahu')?2:3
  const factor=Number(first.split(' = ')[1].match(/^[0-9\s]+/)[0].replace(/\s/g,''))
  const n=Math.round(factor**(1/power))
  if(n**power!==factor)return
  return [power===2?'Představ si čtverec rozdělený do řádků a sloupců. Počet políček v řádku násobíš počtem řádků.':'Představ si krychli složenou z malých kostek. Nejprve spočítej kostky ve spodní vrstvě, pak výsledek vynásob počtem vrstev.',Array(power).fill(n).join(' × ')+' = '+factor.toLocaleString('cs-CZ')]
 }
 if(label.startsWith('Celé stupně')&&second){
  const [total,deg,rest]=first.split(/ = | × 3 600″ \+ /)
  const [,min,sec]=second.split(/ = | × 60″ \+ /)
  return ['Nejdřív zjisti, kolik celých skupin po 3 600 vteřinách můžeš vytvořit. Každá tvoří stupeň. Ze zbytku vytvoř skupiny po 60 vteřinách. To jsou minuty.',total.slice(0,-1)+' : 3 600 → '+deg+'° a zbývá '+rest,rest.slice(0,-1)+' : 60 → '+min+'′ a zbývá '+sec]
 }
 if(label.startsWith('Převeď úhly na vteřiny')||label.startsWith('Počítej ve vteřinách'))return ['Každý stupeň má 60 minut a každá minuta má 60 vteřin. Proto za každý stupeň počítáš 60 × 60 vteřin. Například u 2° 3′ 4″ dostaneš','2 × 3 600″ + 3 × 60″ + 4″ = 7 384″']
 if(first?.includes(' − ')&&first.includes('°')&&first.includes(' = ')&&!second&&/^\d+° − \d+° = \d+°$/.test(first)){
  const [a,,b,,c]=first.split(' ')
  return ['Přidej vypočtený rozdíl zpátky k menšímu úhlu. Měl by vyjít původní větší úhel.',b+' + '+c+' = '+a]
 }
}

function teach(detail,card,add){
 const intro=add(detail,'div','','guide')
 add(intro,'strong','Jak na to?')
 add(intro,'p',plan(card))
 const ratio=card.question.match(/poměru\s+(\d+)\s*:\s*(\d+)(?:\s*:\s*(\d+))?/)
 if(ratio){
  const strip=add(intro,'div','','parts')
  strip.setAttribute('aria-hidden','true')
  const amounts=ratio.slice(1).filter(Boolean).map(Number)
  amounts.forEach((n,j)=>{for(let i=0;i<n;i++)add(strip,'span','','part'+j)})
  add(intro,'b',amounts.join(' + ')+' = '+amounts.reduce((x,y)=>x+y)+' dílů')
 }
 add(detail,'h2','Postup řešení')
 const list=add(detail,'ol','','walkthrough')
 for(const [label,...raw] of card.steps){
  const lines=raw.map(x=>x.replace(/^`|`$/g,''))
  const item=add(list,'li','')
  let text=label
  if(label==='Použij převodní vztah.'){
   const [unit,amount]=lines[0].split(' = ')
   text='Za '+unit+' můžeš dosadit '+amount+'. Oba zápisy vyjadřují stejné množství.'
  }
  add(item,'p',text)
  if(label!=='Použij převodní vztah.')for(const line of lines)add(item,'code',line)
  const extra=more(label,lines)
  if(extra){
   const box=add(item,'details','')
   add(box,'summary',label.startsWith('Převádíš')||extra[0].startsWith('Přidej')?'Jak si to ověřím?':'Vysvětlit podrobněji')
   add(box,'p',extra[0])
   for(const line of extra.slice(1))add(box,'code',line)
  }
 }
 const answer=add(detail,'div','','answer')
 add(answer,'h2','Výsledek')
 add(answer,'output',card.result)
}

function render() {
  detail.querySelector('video')?.pause()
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
  $('#printBtn').lastChild.textContent=card?'Tisk kartičky':['prevody','uhly'].includes(id)?'Tisk balíčku':'Tisk 12 kartiček s postupem'
  message.textContent=''
  enter(id,cards)
  if(id==="testy")tests(cards)
  if(sheet) worksheet(id==='listy-uhly')
  window.scrollTo(0,0)
  if(page==='units'||page==='uhly')galleries[page].show()
  if (!card) { detail.replaceChildren();return }
  detail.replaceChildren()
  const row=add(detail,'div','','row')
  addLevel(row,card)
  add(row,'small','#'+id)
  add(detail,'h1',card.question)
  if(card.steps && /^[PU]-\d{3}$/.test(id)){
    const demo=id==='P-004'
    const source=demo?id:'lekce/'+id
    const caption='▶  Přehrát vysvětlení na tabuli'+(demo?' · 38 s':'')
    const toggle=add(detail,'button',caption,'lessonToggle')
    const film=add(detail,'video','','lessonFilm')
    film.id='lessonFilm'
    film.controls=true
    film.playsInline=true
    film.preload='none'
    if(demo)film.poster='P-004-poster.jpg?v=49'

    film.hidden=true
    film.setAttribute('aria-label','Vysvětlení příkladu '+id)
    const track=add(film,'track','')
    track.kind='captions'
    track.srclang='cs'
    track.label='Čeština'
    const warning=add(detail,'p','Video se nepodařilo načíst. Zkontroluj připojení nebo použij postup níže.')
    warning.hidden=true
    film.onerror=()=>{warning.hidden=film.hidden}
    toggle.setAttribute('aria-controls',film.id)
    toggle.setAttribute('aria-expanded','false')
    toggle.onclick=()=>{
      film.hidden=!film.hidden
      toggle.setAttribute('aria-expanded',String(!film.hidden))
      toggle.textContent=film.hidden?caption:'Skrýt video'
      warning.hidden=true
      if(film.hidden)film.pause()
      else {
        if(!film.hasAttribute('src') || film.error){
          const version=demo?'?v=49':'?v=1'
          track.src=source+'.vtt'+version
          film.src=source+'.mp4'+version
        }
        film.play().catch(()=>{})
        film.scrollIntoView({block:'nearest'})
      }
    }
  }
  if(card.steps)teach(detail,card,add)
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
  detail.querySelector('video')?.pause()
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
  const solutions=JSON.parse(await read('karty/solutions.json?v=44'))
  for(const c of catalog)cards.set(c.id,{...c,title:deckNames[c.id[0]],...solutions[c.id]})
  for(const id of ids){
    const original=cards.get(id)
    const solution=parseCard(id,await read('karty/'+id+'.md'))
    cards.set(id,{...original,...solution,featured:true})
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
    if(raw===card.id||(!/\d/.test(raw)&&fold((card.featured?card.title:'')+' '+card.question).includes(term))){
      hit(card.id+' · '+(card.featured?card.title:card.question),card.id,'Kartička',card.question)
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
