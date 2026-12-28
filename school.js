// Pořadí je orientační. ZŠ: https://prohlednout.rvp.cz/zakladni-vzdelavani/vzdelavaci-oblasti/mat/mat
// SŠ: https://edu.gov.cz/wp-content/uploads/2021/09/001_RVP_GYM_uplne_zneni.pdf
// Každá položka je společná pro přehled podle ročníku i podle tématu.
const basic=[
 ['cisla','Číslo a početní operace','±',[
  [6,'Přirozená čísla','Číselná osa|Zaokrouhlování|Pořadí početních operací'],
  [6,'Desetinná čísla','Porovnávání|Sčítání a odčítání|Násobení a dělení'],
  [6,'Dělitelnost','Dělitelé a násobky|Znaky dělitelnosti|Prvočísla|Společný dělitel a násobek'],
  [6,'Základy zlomků','Část celku|Čitatel a jmenovatel|Zlomky na číselné ose'],
  [7,'Celá čísla','Záporná čísla|Absolutní hodnota|Počítání se znaménky'],
  [7,'Zlomky','Rozšiřování a krácení|Porovnávání|Smíšená čísla|Počítání se zlomky'],
  [7,'Racionální čísla','Zlomky a desetinný zápis|Porovnávání|Početní operace'],
  [8,'Mocniny','Druhá a třetí mocnina|Pravidla pro počítání s mocninami|Mocniny deseti'],
  [8,'Odmocniny','Druhá odmocnina|Odhad výsledku|Odmocniny na kalkulačce'],
  [9,'Reálná čísla','Iracionální čísla|Číselné obory|Přibližné hodnoty']
 ]],
 ['mereni','Měření a výpočty','cm',[
  [6,'Převody jednotek','Délka|Hmotnost|Obsah|Objem a litry'],
  [6,'Čas','Jednotky času|Časové intervaly|Jízdní řády'],
  [6,'Obvod a obsah','Čtverec|Obdélník|Složené obrazce'],
  [6,'Povrch a objem krychle a kvádru','Jednotky povrchu a objemu|Výpočet povrchu|Výpočet objemu'],
  [7,'Obsah trojúhelníků a čtyřúhelníků','Základna a výška|Trojúhelník|Rovnoběžník|Lichoběžník'],
  [7,'Povrch a objem hranolu','Podstava|Plášť|Povrch|Objem'],
  [8,'Pythagorova věta','Odvěsny a přepona|Výpočet délky strany|Úhlopříčky'],
  [8,'Délka kružnice a obsah kruhu','Číslo π|Délka kružnice|Obsah kruhu'],
  [8,'Povrch a objem válce','Obsah podstavy|Plášť válce|Objem válce'],
  [9,'Výpočty s tělesy','Jehlan|Kužel|Koule|Složená tělesa']
 ]],
 ['geometrie','Geometrie v rovině a v prostoru','△',[
  [6,'Bod, přímka a úsečka','Vzájemná poloha přímek|Kolmice a rovnoběžky|Osa úsečky'],
  [6,'Úhly','Druhy úhlů|Měření a rýsování|Stupně a minuty|Osa úhlu|Vedlejší a vrcholové úhly'],
  [6,'Trojúhelníky','Druhy trojúhelníků|Vnitřní a vnější úhly|Výšky a těžnice|Konstrukce'],
  [6,'Osová souměrnost','Osa souměrnosti|Obraz bodu|Souměrné útvary'],
  [6,'Krychle a kvádr','Vrcholy, hrany a stěny|Sítě|Pohledy na tělesa'],
  [7,'Shodnost','Shodné útvary|Věty o shodnosti trojúhelníků|Konstrukce'],
  [7,'Středová souměrnost','Střed souměrnosti|Obraz bodu a útvaru'],
  [7,'Čtyřúhelníky','Rovnoběžníky|Lichoběžníky|Vlastnosti a konstrukce'],
  [7,'Hranoly','Druhy hranolů|Sítě hranolů|Rozkládání těles'],
  [8,'Kruh a kružnice','Poloměr a průměr|Tečna a sečna|Thaletova kružnice'],
  [8,'Konstrukční úlohy','Množiny bodů daných vlastností|Rozbor a postup konstrukce|Počet řešení'],
  [8,'Válec','Podstavy a plášť|Síť válce'],
  [9,'Podobnost','Poměr podobnosti|Podobnost trojúhelníků|Zvětšování a zmenšování'],
  [9,'Jehlan, kužel a koule','Vlastnosti těles|Řezy těles|Sítě jehlanu a kužele']
 ]],
 ['statistika','Statistika a pravděpodobnost','%',[
  [6,'Tabulky a grafy','Sběr údajů|Čtení tabulek|Sloupcový diagram'],
  [7,'Diagramy a četnosti','Četnost a relativní četnost|Kruhový diagram|Porovnávání dat'],
  [8,'Statistické charakteristiky','Aritmetický průměr|Medián|Modus'],
  [9,'Kombinatorika','Výpis možností|Stromový diagram|Pravidlo součinu'],
  [9,'Pravděpodobnost','Náhodný pokus|Možné a příznivé výsledky|Výpočet pravděpodobnosti']
 ]],
 ['algebra','Algebra','x',[
  [6,'Číselné řady','Pravidelnosti|Doplňování řad|Hledání pravidla'],
  [7,'Poměry','Zápis a krácení poměru|Rozdělení celku|Změna v daném poměru|Měřítko mapy'],
  [7,'Úměry','Přímá úměrnost|Nepřímá úměrnost|Trojčlenka'],
  [7,'Procenta','Jedno procento|Základ|Procentová část|Počet procent|Slevy a zdražení'],
  [8,'Výrazy','Proměnná|Dosazování|Mnohočleny|Vytýkání|Vzorce pro úpravy výrazů'],
  [8,'Rovnice','Ekvivalentní úpravy|Lineární rovnice|Zkouška|Slovní úlohy'],
  [9,'Nerovnice','Znaky nerovnosti|Lineární nerovnice|Řešení na číselné ose'],
  [9,'Soustavy rovnic','Dosazovací metoda|Sčítací metoda|Slovní úlohy'],
  [9,'Funkce','Závislosti a grafy|Lineární funkce|Přímá a nepřímá úměrnost'],
  [9,'Finanční matematika','Úroky|Spoření|Porovnání nabídek']
 ]]
]
const secondary=[
 ['cisla','Číselné obory a výrazy','√',[
  [1,'Číselné obory','Reálná čísla|Dělitelnost|Absolutní hodnota'],
  [1,'Množiny a intervaly','Zápis množin|Průnik a sjednocení|Intervaly'],
  [1,'Mocniny a odmocniny','Celočíselný exponent|Racionální exponent|Úpravy odmocnin'],
  [1,'Algebraické výrazy','Mnohočleny|Rozklady|Lomené výrazy a podmínky'],
  [4,'Komplexní čísla','Imaginární jednotka|Algebraický tvar|Gaussova rovina']
 ]],
 ['algebra','Rovnice a nerovnice','x',[
  [1,'Lineární rovnice','Úpravy rovnic|Rovnice se zlomky|Slovní úlohy'],
  [1,'Lineární nerovnice','Změna směru nerovnosti|Intervaly řešení|Soustavy nerovnic'],
  [1,'Soustavy rovnic','Dosazovací metoda|Sčítací metoda|Grafické řešení'],
  [2,'Kvadratické rovnice','Diskriminant|Rozklad na součin|Vztahy mezi kořeny'],
  [2,'Kvadratické nerovnice','Nulové body|Znaménka na intervalech|Grafické řešení'],
  [2,'Rovnice s odmocninami','Podmínky|Umocnění|Zkouška']
 ]],
 ['funkce','Funkce a jejich grafy','ƒ',[
  [1,'Lineární funkce','Předpis a graf|Směrnice|Průsečíky s osami'],
  [2,'Vlastnosti funkcí','Definiční obor|Obor hodnot|Monotonie a extrémy'],
  [2,'Kvadratická funkce','Parabola|Vrchol|Nulové body'],
  [2,'Mocninné a lomené funkce','Mocninné funkce|Nepřímá úměrnost|Lineární lomená funkce'],
  [2,'Exponenciály a logaritmy','Exponenciální funkce|Logaritmy|Exponenciální a logaritmické rovnice'],
  [2,'Goniometrie','Sinus a kosinus|Tangens|Jednotková kružnice|Goniometrické rovnice']
 ]],
 ['geometrie','Planimetrie a stereometrie','△',[
  [1,'Planimetrie','Trojúhelníky|Mnohoúhelníky|Kružnice a kruh|Obvody a obsahy'],
  [2,'Shodnost a podobnost','Shodná zobrazení|Stejnolehlost|Konstrukční úlohy'],
  [2,'Trigonometrie','Pravoúhlý trojúhelník|Sinová věta|Kosinová věta'],
  [3,'Stereometrie','Přímky a roviny|Vzdálenosti a odchylky|Řezy těles'],
  [3,'Povrchy a objemy','Hranol a válec|Jehlan a kužel|Koule']
 ]],
 ['analytika','Analytická geometrie','↗',[
  [3,'Vektory','Souřadnice|Velikost vektoru|Skalární součin'],
  [3,'Přímka v rovině','Parametrické vyjádření|Obecná rovnice|Vzájemná poloha přímek'],
  [3,'Kuželosečky','Kružnice|Elipsa|Parabola|Hyperbola']
 ]],
 ['posloupnosti','Posloupnosti a finance','Σ',[
  [3,'Posloupnosti','N-tý člen|Rekurentní zadání|Vlastnosti posloupností'],
  [3,'Aritmetická posloupnost','Diference|Výpočet členu|Součet členů'],
  [3,'Geometrická posloupnost','Kvocient|Výpočet členu|Součet členů'],
  [4,'Finanční matematika','Procenta|Jednoduché a složené úročení|Spoření a úvěry']
 ]],
 ['statistika','Kombinatorika, pravděpodobnost a statistika','%',[
  [4,'Kombinatorika','Pravidla součtu a součinu|Permutace|Variace|Kombinace'],
  [4,'Pravděpodobnost','Náhodné jevy|Klasická pravděpodobnost|Nezávislé jevy'],
  [4,'Statistika','Četnosti|Průměr, medián a modus|Rozptyl a směrodatná odchylka']
 ]]
]

const pages=new Map()
const hues=[164,216,265,24,342,192,246]
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
for(const [code,groups] of [['zs',basic],['ss',secondary]]){
 const root='vypisky-'+code
 const school=code==='zs'?'Základní škola':'Střední škola'
 const gradeName=g=>g+(code==='zs'?'. třída':'. ročník')
 const grades=Array.from({length:4},(_,i)=>(code==='zs'?6:1)+i)
 const page=(id,title,back,extra={})=>pages.set(id,{root,school,groups,title,back,grades,gradeName,...extra})
 page(root,school,'vypisky')
 page(root+'-temata',school,'vypisky',{topics:true})
 for(const g of grades)page(root+'-'+g,gradeName(g),root,{grade:g})
 if(code==='ss')page(root+'-maturita','Příprava k maturitě',root,{review:true})
 for(const group of groups){
  const [key,title,,items]=group
  const topic=root+'-'+key
  page(topic,title,root+'-temata',{group})
  for(const entry of items){
   const [g,name]=entry
   const parents=[topic,root+'-'+g]
   if(code==='ss')parents.push(root+'-maturita')
   for(const parent of parents)page(parent+'-'+slug(name),name,parent,{entry,group,parents})
  }
 }
}
const aliases={zlomky:'cisla-zlomky',procenta:'algebra-procenta',prevody:'mereni-prevody-jednotek',rovnice:'algebra-rovnice',funkce:'algebra-funkce'}
for(const [key,path] of Object.entries(aliases))pages.set('vypisky-zs-'+key,pages.get('vypisky-zs-'+path))
function node(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 e.className=cls;e.textContent=text;parent.append(e)
 return e
}
function tile(parent,target,symbol,name,hue,examples){
 const a=node(parent,'a')
 a.href='#'+target
 a.style.setProperty('--h',hue)
 node(a,'span',symbol).setAttribute('aria-hidden','true')
 const copy=node(a,'div')
 node(copy,'b',name)
 if(examples)node(copy,'small',examples)
 return a
}
export function schoolRoute(id){
 const data=pages.get(id)
 if(!data)return
 const {root,school,groups,title,back,grades,gradeName,grade,topics,group,entry,review,parents}=data
 const box=document.getElementById(root)
 const main=box.querySelector('.schoolContent')
 main.replaceChildren()
 box.querySelector('h1').textContent=title
 box.querySelector('.sectionPath').textContent=['Výpisky',back!=='vypisky'&&school,entry&&pages.get(back).title].filter(Boolean).join(' · ')
 box.querySelector('.back').href='#'+back
 if(back==='vypisky'){
  const nav=node(main,'nav','','browseSwitch')
  nav.setAttribute('aria-label','Řazení výpisků')
  for(const [suffix,label] of [['','Podle ročníku'],['-temata','Podle tématu']]){
   const link=node(nav,'a',label)
   link.href='#'+root+suffix
   if(root+suffix===id)link.setAttribute('aria-current','page')
  }
  const list=node(main,'div','','schoolList '+(topics?'topicList':'gradeList'))
  if(topics)groups.forEach(([key,name,symbol,items],i)=>{
   const preview=items.slice(0,3).map(item=>item[1]).join(', ')
   tile(list,root+'-'+key,symbol,name,hues[i],preview+(items.length>3?'…':''))
  })
  else{
   grades.forEach((g,i)=>tile(list,root+'-'+g,g+'.',root.endsWith('zs')?'třída':'ročník',hues[i]).setAttribute('aria-label',gradeName(g)))
   if(root.endsWith('ss'))tile(list,root+'-maturita','✓','Příprava k maturitě',hues[4]).className='reviewLink'
   node(main,'p','Rozdělení do ročníků je orientační. Každá škola může učivo probírat v jiném pořadí.','schoolNote')
  }
 }else if(entry){
  const list=node(main,'ul','','chapterOutline')
  for(const part of entry[2].split('|'))node(list,'li',part)
  node(main,'p','Podrobné výpisky k těmto částem připravujeme.','schoolNote')
  const links=node(main,'div','','relatedChapters')
  for(const parent of parents.slice(0,2))if(parent!==back)node(links,'a',pages.get(parent).title+' →').href='#'+parent
 }else{
  if(review)node(main,'p','Opakování středoškolské matematiky podle témat. Rozsah učiva se liší podle typu školy.','schoolNote')
  groups.forEach((current,i)=>{
   if(group&&current!==group)return
   const items=current[3].filter(([g])=>!grade||grade===g)
   if(!items.length)return
   const area=node(main,'section','','chapterGroup')
   area.style.setProperty('--h',hues[i])
   if(!group)node(area,'h2',current[1])
   const list=node(area,'div','','chapterGrid')
   for(const [g,name] of items){
    const link=node(list,'a')
    link.href='#'+id+'-'+slug(name)
    const copy=node(link,'div')
    node(copy,'b',name)
    if(!grade)node(copy,'small',gradeName(g))
    node(link,'span','→').setAttribute('aria-hidden','true')
   }
  })
 }
 return root
}
