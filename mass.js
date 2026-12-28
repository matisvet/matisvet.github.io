import {cz,setupPractice} from './length.js?v=80'
const units=['t','kg','g','mg']
const names=['tuna','kilogram','gram','miligram']
const questions=[
 ['Kolik gramů jsou 4 kg?','g','4000','Jeden kilogram obsahuje tisíc gramů.','4 × 1 000 = 4 000'],
 ['Kolik kilogramů je 850 g?','kg','0.85','850 g je méně než kilogram. Vyděl počet gramů tisícem.','850 : 1 000 = 0,85'],
 ['Vyjádři 2,7 g v miligramech.','mg','2700','Miligram je tisícina gramu. Potřebuješ tedy větší číslo.','2,7 × 1 000 = 2 700'],
 ['Náklad váží 1 t a 65 kg. Kolik kilogramů váží celkem?','kg','1065','Za každou tunu počítej 1 000 kg.','1 000 + 65 = 1 065'],
 ['V sáčku je 1,2 kg mouky. Odebereš 350 g. Kolik gramů zbude?','g','850','Převeď 1,2 kg na gramy. Pak odečti odebranou mouku.','1 200 − 350 = 850']
]
const pan='<path d="M-89 111L0 0L89 111" stroke="#8478ad" stroke-width="3"/><path d="M-94 110H94Q84 134 50 134H-50Q-84 134 -94 110" fill="#6247a4"/><path d="M-90 111H90" stroke="#ab93f2" stroke-width="6"/>'
const weights=[500,250,100,50]
const convertUnits=["t","kg","dag","g","mg"]
const options=i=>convertUnits.map((u,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+u+'</option>').join('')
export function massLesson(main){
 const box=document.createElement('div')
 box.className='lengthNotes massNotes'
 main.append(box)
 box.innerHTML=`
 <div class="lenTop"><div><b>Procvičování <span id="lenCount"></span></b><progress aria-label="Správně vyřešené příklady" max="5" value="0"></progress></div><a href="hmotnost.pdf?v=80" download="Hmotnost.pdf">↓ Stáhnout PDF</a></div>
 <div class="lenPage">
 <section>

 <h2><i>1</i> Co ukazují váhy?</h2>
 <p>Na levé misce je balíček o hmotnosti <b>0,75 kg</b>. Na pravou misku patří závaží v gramech. Těžší strana klesne dolů. Když se rameno vah srovná, obě misky nesou stejnou hmotnost.</p>
 <div class="lenLab">
 <svg viewBox="0 0 540 252" role="img" aria-label="Rovnoramenné váhy s balíčkem a závažím">
 <path d="M270 50L242 225H298Z" fill="#9985d7"/><rect x="202" y="221" width="136" height="16" rx="8" fill="#6648af"/>
 <path id="beam" stroke="#886bd6" stroke-width="12" stroke-linecap="round"/>
 <circle cx="270" cy="50" r="13" fill="#efb43f" stroke="#714fae" stroke-width="4"/>
 <g id="leftPan">${pan}
 <rect x="-53" y="46" width="106" height="62" rx="7" fill="#efb346"/><path d="M-52 55H52" stroke="#bd7520" stroke-width="4"/><rect x="-10" y="46" width="20" height="22" fill="#ffe2a0"/>
 <text x="0" y="93" fill="#30203c">0,75 kg</text></g>
 <g id="rightPan">${pan}
 <g id="weightBlock"><rect x="-18" y="42" width="36" height="18" rx="8" fill="#37ae98"/><path d="M-45 60Q-44 55 -38 55H38Q44 55 45 60L57 108H-57Z" fill="#07735f"/>
 <text id="massReading" x="0" y="91" fill="white"></text></g></g>
 </svg>
 <b id="massMessage" aria-live="polite"></b>
 <div class="screenOnly"><p>Zkus vyvážit balíček bez závaží 500 g. Tlačítky + a − měň počet závaží. Na misku se vejdou nejvýše 2 kg.</p>
 <div class="weights">${weights.map(w=>'<div><b>'+w+' g</b><div><button aria-label="Odebrat '+w+' g">−</button><span></span><button aria-label="Přidat '+w+' g">+</button></div></div>').join('')}</div>
 <div id="weightSum"></div><button id="emptyPan">Vyprázdnit misku</button></div>
</div>
 <p><b>Proč je číslo v gramech větší?</b> Gram je menší jednotka. Jeden kilogram si představ jako čtyři stejně těžké sáčky po 250 g. Tři z nich váží 750 g, tedy tři čtvrtiny kilogramu.</p>
 </section>
 <section><h2><i>2</i> Jak převádět hmotnost</h2>
 <div class="lenSteps">${units.map((u,i)=>'<div><b>'+u+'</b><small>'+names[i]+'</small></div>'+(i===3?'':'<span>× 1 000<br>→</span>')).join('')}</div>
 <p>Za každou šipku doprava <b>násobíš tisícem</b>. Opačným směrem <b>dělíš tisícem</b>. Například z kilogramů na miligramy uděláš dva kroky.</p>
 <div class="lenMath">1 kg = 1 000 g = 1 000 000 mg</div>
 <aside><b>A co dekagramy?</b><br>V obchodě se setkáš také s dekagramem (dag). Jeden dekagram má 10 g. Když si řekneš o 20 „deka“ sýra, dostaneš 200 g.</aside>
 <div class="lenLab screenOnly">
 <h3>Vyzkoušej převod</h3>
 <div class="lenInputs"><input aria-label="Hmotnost" inputmode="decimal" value="0,75" maxlength="24"><select aria-label="Z jednotky">${options(1)}</select><button aria-label="Prohodit jednotky">⇄</button><select aria-label="Na jednotku">${options(3)}</select></div>
 <div id="lenCalc" aria-live="polite"></div></div></section>
 </div>
 <div class="lenPage">

 <section><h2><i>3</i> Vyřešené příklady</h2>
 <h3>Kolik kilogramů je 3 050 g?</h3>
 <ol><li><b>Najdi celé kilogramy.</b> Do 3 050 g se třikrát vejde 1 000 g. Máme tedy 3 kg a zbývá 50 g.</li>
 <li><b>Převeď zbytek.</b> Jeden gram je tisícina kilogramu. Padesát gramů proto odpovídá 50 : 1 000 = 0,05 kilogramu.</li>
 <li><b>Sečti obě části.</b> Ke třem celým kilogramům přidej 0,05 kg.</li></ol>
 <div class="lenMath">3 050 g = 3 kg + 0,05 kg = 3,05 kg</div>
 <h3>Kolik ovoce se ještě vejde do košíku?</h3>
 <p>Košík unese 2 kg ovoce. Už v něm je 850 g jablek a 0,4 kg hrušek.</p>
 <ol><li><b>Sjednoť jednotky.</b> Počítej v gramech. Nosnost je 2 × 1 000 = 2 000 g. Hrušky váží 0,4 × 1 000 = 400 g.</li>
 <li><b>Sečti ovoce.</b> Jablka i hrušky už v košíku jsou, proto jejich hmotnosti sečteme. 850 g + 400 g = 1 250 g.</li>
 <li><b>Odečti od nosnosti.</b> Od největší povolené hmotnosti odeber hmotnost ovoce, které už neseš.</li></ol>
 <div class="lenMath">2 000 g − 1 250 g = 750 g</div>
 <p>Do košíku můžeš přidat ještě <b>750 g ovoce</b>.</p>
 <aside><b>Častá chyba</b><br>0,5 kg není 5 g. Je to polovina z 1 000 g, tedy 500 g. Při převodu z kilogramů na gramy posuň desetinnou čárku o tři místa doprava.</aside>
 </section>
 <section><h2><i>4</i> Vyzkoušej si to</h2><div class="screenOnly" id="lenQuiz"></div>
 <div class="printOnly"><ol>${questions.map(q=>'<li>'+q[0]+'</li>').join('')}</ol><p>Výsledky pro kontrolu · ${questions.map(q=>cz(q[2])+' '+q[1]).join(' · ')}</p></div>
 </section></div>`
 const get=s=>box.querySelector(s)

 const counts=[1,1,0,0]
 const controls=[...box.querySelectorAll('.weights>div')]
 function balance(){
  const total=counts.reduce((sum,c,i)=>sum+c*weights[i],0)
  const dy=32*Math.tanh((750-total)/350),dx=Math.sqrt(154**2-dy**2)
  get('#beam').setAttribute('d','M'+(270-dx)+' '+(50+dy)+'L'+(270+dx)+' '+(50-dy))
  get('#leftPan').setAttribute('transform','translate('+(270-dx)+' '+(50+dy)+')')
  get('#rightPan').setAttribute('transform','translate('+(270+dx)+' '+(50-dy)+')')
  get('#weightBlock').style.display=total?'':'none'
  get('#massReading').textContent=cz(total)+' g'
  get('#massMessage').textContent=total===750?'Vyváženo! 0,75 kg = 750 g':total<750?'Vpravo chybí '+(750-total)+' g':'Vpravo přebývá '+cz(total-750)+' g'
  get('#weightSum').textContent=total?counts.map((c,i)=>c?c+' × '+weights[i]+' g':'').filter(Boolean).join(' + ')+' = '+cz(total)+' g':'Pravá miska je prázdná.'
  controls.forEach((el,i)=>{
   el.querySelector('span').textContent=counts[i]+'×'
   el.querySelector('button').disabled=!counts[i]
   el.querySelector('button:last-child').disabled=total+weights[i]>2000
  })
 }
 controls.forEach((el,i)=>el.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{counts[i]+=j?1:-1;balance()}))
 get('#emptyPan').onclick=()=>{counts.fill(0);balance()}
 balance()
 setupPractice(get,convertUnits,[9,6,4,3,0],questions)
}
