const units=['km','m','dm','cm','mm']
const names=['kilometr','metr','decimetr','centimetr','milimetr']
const powers=[6,3,2,1,0]
const questions=[
 ['Kolik milimetrů měří 6 cm?','mm','60','V každém centimetru je deset malých dílků.','6 × 10 = 60'],
 ['Kolik centimetrů měří 2,35 m?','cm','235','Z metrů na centimetry udělej dva kroky doprava.','2,35 × 100 = 235'],
 ['Vyjádři 48 mm v centimetrech.','cm','4.8','Deset milimetrů tvoří jeden centimetr. Kolik jich tvoří 48 mm?','48 : 10 = 4,8'],
 ['Trasa měří 1 km a 75 m. Kolik metrů je to celkem?','m','1075','Převeď kilometr na metry a potom přidej 75 metrů.','1 000 + 75 = 1 075'],
 ['Ze stuhy dlouhé 3 m odstřihneš 45 cm. Kolik metrů zbude?','m','2.55','Nejdřív převeď 45 cm na metry. Pak tuto část odečti od 3 m.','45 cm = 0,45 m. 3 − 0,45 = 2,55']
]
// Move the decimal point in text to keep every digit exact.
export function shift(value,n=0){
 const clean=value.trim().replace(/(\d)[ \u00a0\u202f](?=\d{3}(?:[ \u00a0\u202f.,]|$))/g,'$1').replace(',','.')
 if(!/^(?:\d{1,12}(?:\.\d{1,9})?|\.\d{1,9})$/.test(clean))return null
 const [a,b='']=clean.split('.')
 const digits='0'.repeat(10)+a+b+'0'.repeat(9),i=10+a.length+n
 const decimals=digits.slice(i).replace(/0+$/,'')
 return digits.slice(0,i).replace(/^0+(?=\d)/,'')+(decimals?'.'+decimals:'')
}
export const cz=s=>String(s).replace('.',',').replace(/^\d+/,x=>x.replace(/\B(?=(\d{3})+(?!\d))/g,' '))
const ticks=Array.from({length:101},(_,i)=>{
 const x=20+5*i
 return '<path d="M'+x+' 79v'+(i%10===0?32:i%5===0?23:14)+'"/>'+(i%10?'':'<text x="'+x+'" y="136">'+i/10+'</text>')
}).join('')
const options=i=>units.map((u,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+u+'</option>').join('')
export function lengthLesson(main){
 const box=document.createElement('div')
 box.className='lengthNotes'
 main.append(box)
 box.innerHTML=`
 <div class="lenTop"><div><b>Procvičování <span id="lenCount"></span></b><progress aria-label="Správně vyřešené příklady" max="5" value="0"></progress></div><a href="delka.pdf?v=79" download="Delka.pdf">↓ Stáhnout PDF</a></div>
 <div class="lenPage">
 <section>
 <h2><i>1</i> Jedna délka, různá čísla</h2>
 <p>Polož tužku na pravítko tak, aby její levý konec ležel na nule. U hrotu můžeš číst centimetry nebo počítat malé milimetrové dílky. Tužka se přitom vůbec nezmění.</p>
 <div class="lenLab">
 <svg viewBox="0 0 540 154" role="img" aria-label="Tužka nad pravítkem od nuly do deseti centimetrů">
 <defs><pattern id="lenHatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M1 0V6" stroke="#748197" stroke-width="2"/></pattern></defs>
 <rect x="3" y="77" width="534" height="73" rx="8" fill="#ffdf8a"/>
 <rect id="lenBand" x="20" y="77" height="34" fill="#f3b834"/>
 <g stroke="#483623" stroke-width="1.7" fill="#372947" text-anchor="middle">${ticks}</g>
 <g transform="translate(20 20)">
 <rect width="25" height="34" rx="7" fill="#ef889f"/><rect x="19" width="17" height="34" fill="#bcc3d4"/><rect x="19" width="17" height="34" fill="url(#lenHatch)"/>
 <rect id="lenShaft" x="36" height="34" fill="#6846c6"/><rect id="lenLight" x="36" height="9" fill="#9978f2"/>
 <g id="lenTip"><path d="M-39 0L0 17L-39 34Z" fill="#eabb87"/><path d="M-13 11L0 17L-13 23Z" fill="#272443"/><path d="M0 19V89" stroke="#b42842" stroke-width="3" stroke-dasharray="5 4"/></g>
 </g></svg>
 <b id="lenReading"></b>
 <label for="lenRange" class="screenOnly">Posuň jezdec a změň délku tužky</label>
 <div class="lenSlider screenOnly"><button aria-label="Ubrat milimetr">−</button><input id="lenRange" type="range" min="20" max="100" value="74"><button aria-label="Přidat milimetr">+</button></div>
 <div id="lenExplain"></div>
 </div>
 <p><b>Proč číslo roste?</b> Menších dílků se na stejnou délku vejde víc. Jeden centimetr zabere deset milimetrů. Deset centimetrů pak tvoří jeden decimetr.</p>
 </section>
 <section><h2><i>2</i> Jak převádět jednotky</h2>
 <div class="lenSteps">${units.map((u,i)=>'<div><b>'+u+'</b><small>'+names[i]+'</small></div>'+(i===4?'':'<span>× '+(i?'10':'1 000')+'<br>→</span>')).join('')}</div>
 <p>Směrem doprava jdeš k menším jednotkám, proto <b>násobíš</b>. Zpátky doleva stejným číslem <b>dělíš</b>. Z metrů na centimetry jsou dva kroky po deseti, tedy 10 × 10 = 100.</p>
 <aside><b>Pozor na kilometry</b><br>Mezi km a m je v tomto přehledu jediná šipka, ale znamená tisícinásobek. Kilometr je 1 000 m. Například 1,5 km je 1 500 m.</aside>
 <div class="lenLab screenOnly">
 <h3>Vyzkoušej převod</h3>
 <div class="lenInputs"><input aria-label="Délka" inputmode="decimal" value="2,35" maxlength="24"><select aria-label="Z jednotky">${options(1)}</select><button aria-label="Prohodit jednotky">⇄</button><select aria-label="Na jednotku">${options(3)}</select></div>
 <div id="lenCalc" aria-live="polite"></div></div></section>
 </div>
 <div class="lenPage">
 <section><h2><i>3</i> Vyřešené příklady</h2>
 <h3>Kolik metrů měří 425 cm?</h3>
 <ol><li><b>Urči směr.</b> Metr je větší než centimetr. Výsledné číslo bude menší.</li><li><b>Seskup dílky.</b> V jednom metru je 100 cm. Ze 425 cm sestavíš 4 celé metry a zbude 25 cm.</li><li><b>Převeď zbytek.</b> 25 cm je 25 setin metru, tedy 0,25 m. Přičti je ke 4 m.</li></ol>
 <div class="lenMath">425 cm = 4 m + 0,25 m = 4,25 m</div>
 <h3>Kolik metrů ještě zbývá do cíle?</h3>
 <p>Výletní trasa měří 2,4 km. Už jsi ušel 850 m.</p>
 <ol><li><b>Sjednoť jednotky.</b> Každý kilometr má tisíc metrů. Celá trasa tedy měří 2,4 × 1 000 = 2 400 metrů.</li><li><b>Odečti ušlou část.</b> Z celku odeber to, co už máš za sebou.</li></ol>
 <div class="lenMath">2 400 m − 850 m = 1 550 m</div>
 <p>Do cíle zbývá <b>1 550 m</b>. Pro kontrolu sečti obě části. Dostaneš opět 2 400 m.</p>
 <aside><b>Častá chyba</b><br>3 m a 5 cm není 3,5 m. Pět centimetrů je pět setin metru, takže správně je <b>3,05 m</b>. Zápis 3,5 m by znamenal 3 m a 50 cm.</aside>
 </section>
 <section><h2><i>4</i> Vyzkoušej si to</h2><div class="screenOnly" id="lenQuiz"></div>
 <div class="printOnly"><ol>${questions.map(q=>'<li>'+q[0]+'</li>').join('')}</ol><p>Výsledky pro kontrolu · ${questions.map(q=>cz(q[2])+' '+q[1]).join(' · ')}</p></div>
 </section></div>`
 const get=s=>box.querySelector(s)
 const range=get('#lenRange'),buttons=box.querySelectorAll('.lenSlider button')
 function measure(){
  const n=+range.value,a=Math.floor(n/10),b=n%10
  get('#lenBand').setAttribute('width',5*n)
  for(const id of ['#lenLight','#lenShaft'])get(id).setAttribute('width',5*n-75)
  get('#lenTip').setAttribute('transform','translate('+5*n+' 0)')
  get('#lenReading').textContent=cz(n/10)+' cm = '+n+' mm'
  get('#lenExplain').textContent=a+' cm a '+b+' mm = '+(a*10)+' mm + '+b+' mm'
  range.setAttribute('aria-valuetext',get('#lenReading').textContent)
  buttons[0].disabled=n===20;buttons[1].disabled=n===100
 }
 range.oninput=measure
 buttons.forEach((b,i)=>b.onclick=()=>{range.value=+range.value+(i?1:-1);measure()})
 measure()
 setupPractice(get,units,powers,questions)
}
export function setupPractice(get,units,powers,questions){
 const [value,from,swap,to]=get('.lenInputs').children
 function calc(){
  const a=+from.value,b=+to.value,res=get('#lenCalc'),v=shift(value.value)
  res.replaceChildren()
  if(v===null){res.textContent='Zadej nezápornou hodnotu, například 0,75.';return}
  const out=shift(value.value,powers[a]-powers[b])
  const h=document.createElement('b')
  h.textContent=cz(v)+' '+units[a]+' = '+cz(out)+' '+units[b];res.append(h)
  const d=Math.sign(b-a)
  res.append(d===0?'Jednotka se nemění, číslo zůstává stejné.':d>0?'Jdeš k menším jednotkám. Násobíš.':'Jdeš k větším jednotkám. Dělíš.')
  for(let i=a;i!==b;i+=d){
   const row=document.createElement('div')
   const factor=10**Math.abs(powers[i]-powers[i+d])
   row.textContent=cz(shift(value.value,powers[a]-powers[i]))+(d>0?' × ':' : ')+cz(factor)+' = '+cz(shift(value.value,powers[a]-powers[i+d]))+'  ('+units[i]+' → '+units[i+d]+')'
   res.append(row)
  }
 }
 value.oninput=from.onchange=to.onchange=calc
 swap.onclick=()=>{const a=from.value;from.value=to.value;to.value=a;calc()}
 calc()
 setupQuiz(get,questions)
}
export function setupQuiz(get,questions){
 const quiz=get('#lenQuiz'),done=new Set()
 let current=0
 function exercise(){
  get('#lenCount').textContent=done.size+' / 5'
  get('progress').value=done.size
  const [q,u,answer,hint,why]=questions[current]
  quiz.innerHTML='<h3>'+(current+1)+'. '+q+'</h3><div class="lenEntry"><input aria-label="Tvůj výsledek v '+u+'" inputmode="decimal" maxlength="24" placeholder="Výsledek"><b>'+u+'</b><button>Ověřit</button></div><p role="status"></p><button class="lenHelp">Nápověda</button>'
  const input=quiz.querySelector('input'),check=quiz.querySelector('button'),msg=quiz.querySelector('p'),help=get('.lenHelp')
  help.onclick=()=>{msg.textContent=hint}
  input.onkeydown=e=>{if(e.key==='Enter')check.click()}
  check.onclick=()=>{
   const v=shift(input.value)
   if(v!==answer){msg.textContent=v===null?'Zadej pouze číslo.':('Zkus to ještě jednou. '+hint);input.select();return}
   done.add(current);input.disabled=true;help.hidden=true
   get('#lenCount').textContent=done.size+' / 5';get('progress').value=done.size
   msg.textContent=(done.size===5?'Všech pět příkladů máš správně! ':'Správně! ')+why+' → '+cz(answer)+' '+u
   check.textContent=done.size===5?'Znovu':'Další →'
   check.onclick=()=>{current=(current+1)%5;if(!current)done.clear();exercise();quiz.querySelector('input').focus()}
   check.focus()
  }
 }
 exercise()
}
