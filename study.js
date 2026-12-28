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
