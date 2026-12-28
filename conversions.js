import {cz,shift,setupQuiz} from './length.js?v=81'
const notes={
 cas:{
 title:'Čas',units:['d','h','min','s','ms'],factors:[86400000,3600000,60000,1000,1],initial:['1,5',1,2],
 intro:'Jak dlouho trvá cesta?',
 lead:'Autobus vyjíždí v 8:00. Posuň čas na hodinách a sleduj obě ručičky. Dlouhá zelená ukazuje minuty. Krátká fialová se mezi hodinami posouvá postupně.',
 action:'Doba jízdy v minutách',range:[0,180,1,90],
 try:'Nastav 90 minut. Dlouhá ručička ukazuje na šestku, tedy na 30 minut. Krátká je v polovině mezi devítkou a desítkou. Uplynula hodina a půl.',
 rule:'Jeden den (d) počítáme jako 24 hodin. Hodina má 60 minut a každá minuta 60 sekund. Při převodu na menší jednotky násobíme počtem dílků. Zpět stejným číslem dělíme.',
 key:'1 h = 60 min = 3 600 s',
 tip:'Půl hodiny je 30 minut. Proto 1,5 h znamená 1 h 30 min. Číslo za čárkou vyjadřuje část hodiny.',
 examples:[
 ['Kolik hodin a minut je 145 minut?','Do hodiny se vejde 60 minut. Hledej celé skupiny po šedesáti.','Dvě hodiny jsou 2 × 60 = 120 minut. Tři by už měly 180 minut.','Odečti celé hodiny od původní doby. Zůstane 145 − 120 = 25 minut.','145 min = 2 h 25 min'],
 ['Vlak odjíždí v 9:48 a přijede v 11:07. Jak dlouho jede?','Od 9:48 do 10:00 chybí 60 − 48 = 12 minut.','Od 10:00 do 11:00 uplyne celá hodina, tedy 60 minut. Do příjezdu zbývá ještě 7 minut.','Sečti všechny úseky. Vlak jede 12 + 60 + 7 = 79 minut.','79 min = 1 h 19 min']],
 mistake:'Zápis 2:15 na hodinách znamená dvě hodiny a patnáct minut po půlnoci. Doba 2,15 h ale trvá 2 h a 0,15 × 60 = 9 min.',
 quiz:[
 ['Kolik minut mají 3 hodiny?','min','180','Každá hodina má 60 minut.','3 × 60 = 180'],
 ['Převeď 150 sekund na minuty.','min','2.5','Počet sekund vyděl šedesáti.','150 : 60 = 2,5'],
 ['Kolik hodin mají 2 dny?','h','48','Jeden den počítej jako 24 hodin.','2 × 24 = 48'],
 ['Kolik sekund má čtvrt hodiny?','s','900','Čtvrt hodiny je 15 minut.','15 × 60 = 900'],
 ['Film začal v 17:45 a skončil v 19:10. Kolik minut trval?','min','85','Rozděl dobu v 18:00 a 19:00.','15 + 60 + 10 = 85']]
 },
 obsah:{
 title:'Obsah',units:['km²','ha','a','m²','dm²','cm²','mm²'],factors:[1e12,1e10,1e8,1e6,1e4,100,1],initial:['1,25',3,4],
 intro:'Kolik čtverečků pokryje plochu?',
 lead:'Obsah říká, jak velkou plochu zakryjeme. Čtverec má stranu 1 dm, tedy 10 cm. Malá políčka mají stranu 1 cm. Vybarvuj celé řady a sleduj, kolik plochy zabírají.',
 action:'Počet vybarvených řad',range:[1,10,1,6],
 try:'V jedné řadě je deset čtverečků o obsahu 1 cm². Deset takových řad pokryje celý čtverec. Proto je v 1 dm² celkem 10 × 10 = 100 cm².',
 rule:'Obsah obdélníku označujeme S. Vynásobíme délku (a) šířkou (b). U čtverce jsou obě strany stejné. Když měříš každou stranu v desetkrát menších jednotkách, počítáš desetkrát víc políček v každém ze dvou směrů.',
 key:'S = a × b  ·  1 m² = 100 dm² = 10 000 cm²',
 tip:'Na pozemky používáme ary a hektary. Jeden ar (a) je 100 m², jeden hektar (ha) má 100 arů. Do 1 km² se vejde 100 hektarů.',
 examples:[
 ['Kolik metrů čtverečních je 2,5 ha?','Jeden hektar je čtverec o straně 100 m. Pokryje 100 × 100 = 10 000 m².','Na menší jednotku násobíme. Dva hektary mají 20 000 m².','Polovina hektaru má 5 000 m². Obě části sečteme.','2,5 ha = 20 000 m² + 5 000 m² = 25 000 m²'],
 ['Deska měří 80 cm na 5 dm. Jaký má obsah v m²?','Nejdřív sjednoť délky stran. Jeden decimetr je 10 cm, takže 5 dm = 50 cm.','V každé z 50 řad je 80 čtverečků. S = 80 cm × 50 cm = 4 000 cm².','Jeden metr čtvereční má 10 000 cm². Při převodu na větší jednotku dělíme.','4 000 : 10 000 = 0,4  ·  Deska má obsah 0,4 m².']],
 mistake:'Obvod měří okraj a jeho jednotkou je například metr. Obsah měří vnitřní plochu v metrech čtverečních. Z m² na cm² násobíš 100 × 100, nikoli jen 100.',
 quiz:[
 ['Kolik cm² tvoří 3 dm²?','cm²','300','V každém dm² je 10 řad po 10 cm².','3 × 100 = 300'],
 ['Převeď 650 cm² na dm².','dm²','6.5','Počítej skupiny po stovce.','650 : 100 = 6,5'],
 ['Kolik m² má 0,7 ha?','m²','7000','Hektar má 10 000 m².','0,7 × 10 000 = 7 000'],
 ['Kolik arů má 350 m²?','a','3.5','Jeden ar má 100 m².','350 : 100 = 3,5'],
 ['Papír měří 2 dm na 15 cm. Urči obsah v cm².','cm²','300','Dva decimetry převeď na 20 cm.','20 × 15 = 300']]
 },
 objem:{
 title:'Objem',units:['m³','dm³','cm³','mm³'],factors:[1e9,1e6,1000,1],initial:['0,45',0,1],
 intro:'Postav krychli po vrstvách',
 lead:'Objem popisuje, kolik místa těleso zabírá. Představ si deset kostek v řadě, každou o hraně 1 cm. Deset řad vedle sebe tvoří vrstvu. Přidávej vrstvy nad sebe.',
 action:'Počet vrstev',range:[1,10,1,4],
 try:'Každá vrstva má 10 × 10 = 100 kostiček. Deset vrstev vytvoří krychli s hranou 10 cm, tedy 1 dm. Celá krychle obsahuje tisíc kostiček po 1 cm³.',
 rule:'Objem kvádru označujeme V. Písmenem a značíme délku, b je šířka a c je výška. Vynásobením délky a šířky dostaneme obsah dna. Ten pak vynásobíme výškou. Délky musejí mít stejnou jednotku.',
 key:'V = a × b × c  ·  1 dm³ = 1 000 cm³',
 tip:'Z m³ na dm³, z dm³ na cm³ i z cm³ na mm³ násobíme tisícem. Zpět dělíme tisícem. Z m³ na cm³ jsou to dva kroky, tedy 1 000 × 1 000.',
 examples:[
 ['Jaký objem má 3 600 cm³ v dm³?','Jeden dm³ tvoří 1 000 cm³. Hledáme počet skupin po tisíci.','Ze 3 000 cm³ získáme 3 celé dm³. Zbývá 600 cm³.','Zbytek je 600 : 1 000 = 0,6 dm³. Připočítáme ho ke třem celým.','3 600 cm³ = 3,6 dm³'],
 ['Krabice má uvnitř rozměry 4 dm × 30 cm × 20 cm. Kolik dm³ pojme?','Délky převedeme na decimetry. 30 cm = 3 dm a 20 cm = 2 dm.','Dno má obsah 4 dm × 3 dm = 12 dm². Do první vrstvy se vejde 12 krychlí po 1 dm³.','Výška je 2 dm. Dvě vrstvy mají 2 × 12 = 24 krychlí.','V = 4 dm × 3 dm × 2 dm = 24 dm³']],
 mistake:'Při převodu objemu se mění počet dílků ve třech směrech. Proto 1 m³ odpovídá 10 × 10 × 10 = 1 000 dm³. Stovka by stačila jen pro obsah jedné stěny.',
 quiz:[
 ['Převeď 2 dm³ na cm³.','cm³','2000','Jedna krychle obsahuje tisíc kostiček.','2 × 1 000 = 2 000'],
 ['Kolik cm³ je 750 mm³?','cm³','0.75','Na větší jednotku děl tisícem.','750 : 1 000 = 0,75'],
 ['Kolik dm³ je 0,08 m³?','dm³','80','Vynásob 0,08 tisícem.','0,08 × 1 000 = 80'],
 ['Krychle má hranu 5 cm. Urči objem v cm³.','cm³','125','Vynásob všechny tři stejné délky.','5 × 5 × 5 = 125'],
 ['Kolik m³ je 250 000 cm³?','m³','0.25','Cestou přes dm³ děl dvakrát tisícem.','250 000 : 1 000 : 1 000 = 0,25']]
 },
 litry:{
 title:'Litry',units:['hl','l','dl','cl','ml','m³','dm³','cm³'],factors:[100000,1000,100,10,1,1000000,1000,1],initial:['0,75',1,4],
 intro:'Přelij vodu mezi nádobami',
 lead:'V první nádobě byl na začátku jeden litr vody. Přelévej vodu do druhé nádoby po 50 ml. Sleduj, jak hladina v jedné nádobě klesá a ve druhé stoupá.',
 action:'Přelité množství v mililitrech',range:[0,1000,50,350],
 try:'Nastav 500 ml. V obou nádobách je půl litru. Zkus jiné rozdělení a sečti údaje pod nádobami. Celkové množství vody se nemění.',
 rule:'Litr je jednotka objemu. Jeden decilitr je desetina litru, centilitr setina a mililitr tisícina. Jeden hektolitr má naopak 100 litrů.',
 key:'1 l = 10 dl = 100 cl = 1 000 ml',
 tip:'Do krychle s vnitřní hranou 1 dm se vejde právě 1 litr. Platí tedy 1 dm³ = 1 l a 1 cm³ = 1 ml. Jeden metr krychlový pojme 1 000 litrů.',
 examples:[
 ['Kolik sklenic po 250 ml naplníme z 1,5 l vody?','Každý litr má 1 000 ml. Jeden a půl litru tedy představuje 1 500 ml.','Do každé sklenice přijde stejná dávka. Počet dávek získáme dělením 1 500 : 250 = 6.','Ověř násobením. Šest sklenic po 250 ml pojme celkem 1 500 ml.','Naplníme přesně 6 sklenic.'],
 ['Kolik litrů vody je v akváriu o dně 50 × 20 cm při výšce vody 30 cm?','Počítáme s vnitřními rozměry a bez předmětů ve vodě. Převeď každou délku na decimetry. Získáš 5 dm, 2 dm a 3 dm.','Objem vody vypočítáme jako obsah dna krát výška vody. Dno má 5 × 2 = 10 dm².','Výška je 3 dm, takže voda zabírá 10 dm² × 3 dm = 30 dm³. Každý dm³ je jeden litr.','V akváriu je 30 l vody.']],
 mistake:'Značky dl a cl vypadají podobně. Jeden decilitr má 100 ml, zatímco jeden centilitr má 10 ml. Například 2 dl je desetkrát více než 2 cl.',
 quiz:[
 ['Převeď 3 l na ml.','ml','3000','V litru je tisíc mililitrů.','3 × 1 000 = 3 000'],
 ['Kolik dl je 450 ml?','dl','4.5','Jeden decilitr je 100 ml.','450 : 100 = 4,5'],
 ['Převeď 25 cl na litry.','l','0.25','Jeden centilitr je setina litru.','25 : 100 = 0,25'],
 ['Kolik litrů je 0,06 m³?','l','60','V metru krychlovém je 1 000 litrů.','0,06 × 1 000 = 60'],
 ['Kolik ml zbude z 1 l po odlití 3 dl?','ml','700','Od tisíce mililitrů odeber 300 ml.','1 000 − 300 = 700']]
 },
 rychlost:{
 title:'Rychlost',units:['km/h','m/s','m/min','km/min'],factors:[50,180,3,3000],initial:['72',0,1],
 intro:'Jak daleko dojede auto?',
 lead:'Rychlost říká, jakou dráhu urazíme za jednotku času. Auto jede stále stejně rychle. Nastav rychlost a sleduj jeho polohu během pěti sekund.',
 action:'Rychlost v km/h',range:[0,108,9,36],
 try:'Při 36 km/h ujede auto za jednu sekundu 10 m. Při 72 km/h ujede za stejný čas dvakrát tolik. Dvojnásobná rychlost tedy za stejnou dobu znamená dvojnásobnou dráhu.',
 rule:'Dráhu označujeme s, čas t a rychlost v. Rychlost zjistíš dělením celkové dráhy časem. Když hledáš dráhu, násob rychlost časem. Dobu jízdy při nenulové rychlosti vypočítáš dělením dráhy rychlostí.',
 key:'v = s : t  ·  s = v × t  ·  t = s : v',
 tip:'Jeden kilometr má 1 000 metrů a hodina 3 600 sekund. Proto 1 m/s = 3 600 m/h = 3,6 km/h. Z km/h na m/s děl číslem 3,6. Opačným směrem jím násob.',
 examples:[
 ['Jak daleko ujede cyklista za 25 sekund při 18 km/h?','Máme čas v sekundách. Převeď rychlost na metry za sekundu. 18 : 3,6 = 5, takže cyklista ujede 5 m za sekundu.','Za 25 sekund se tato vzdálenost zopakuje 25krát. Použij vztah s = v × t.','Dosadíme s = 5 m/s × 25 s. Sekundy se vykrátí a zůstanou metry.','Cyklista ujede 125 m.'],
 ['Vlak ujel 60 km za 45 minut. Jaká byla průměrná rychlost v km/h?','Pro km/h potřebujeme čas v hodinách. Vydělíme minuty šedesáti. 45 : 60 = 0,75.','Použijeme celou dráhu a celý čas včetně případných zastávek. Průměrná rychlost je v = s : t.','Dosadíme v = 60 km : 0,75 h = 80 km/h. Ověření zpět dává 80 km/h × 0,75 h = 60 km.','Průměrná rychlost byla 80 km/h.']],
 mistake:'Při rychlosti v km/h nemůžeš do vzorce rovnou dosadit počet minut. Například 30 minut je půl hodiny. Při 60 km/h za tu dobu ujedeš 30 km.',
 quiz:[
 ['Převeď 36 km/h na m/s.','m/s','10','Děl číslem 3,6.','36 : 3,6 = 10'],
 ['Kolik km/h je 15 m/s?','km/h','54','Násob číslem 3,6.','15 × 3,6 = 54'],
 ['Běžec běží rychlostí 4 m/s po dobu 20 s. Kolik metrů uběhne?','m','80','Dráhu získáš násobením rychlosti časem.','4 × 20 = 80'],
 ['Cyklista ujede 18 km za 1,5 h. Urči průměrnou rychlost.','km/h','12','Vyděl dráhu celkovým časem.','18 : 1,5 = 12'],
 ['Za kolik minut ujede auto 30 km při 90 km/h?','min','20','30 km je třetina hodinové dráhy.','60 : 3 = 20']]
 }
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,size=17)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#262041" style="font:700 ${size}px Arial">${t}</text>`
const svg=(body,name)=>`<svg role="img" aria-label="${name}" viewBox="0 0 420 224">${body}</svg>`
const purple='#6949bd',green='#10856e'
function model(key,n,time=5){
 if(key==='cas'){
  const hand=(angle,length,color,width)=>`<path d="M118 109v-${length}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" transform="rotate(${angle} 118 109)"/>`
  const h=8+Math.floor(n/60),m=n%60,clock=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')
  const face='<circle cx="118" cy="109" r="103" fill="white" stroke="#cbc3ed" stroke-width="5"/>'+
   repeat(60,i=>hand(i*6,99,i%5?'#b9b1d5':purple,i%5?1:3).replace('109v-99','10v'+(i%5?5:10)))+
   repeat(12,i=>text(118+76*Math.sin(i*Math.PI/6),115-76*Math.cos(i*Math.PI/6),i||12))+
   hand(240+n/2,44,purple,7)+hand(n*6,65,green,5)+'<circle cx="118" cy="109" r="6" fill="#302956"/>'+
   text(315,66,'Odjezd 8:00')+text(315,110,'Příjezd')+text(315,150,clock,32)
  return [svg(face,'Hodiny ukazují '+clock),n+' min = '+Math.floor(n/60)+' h '+m+' min']
 }
 if(key==='obsah'){
  const squares=repeat(100,i=>`<rect x="${16+i%10*20}" y="${193-Math.floor(i/10)*20}" width="19" height="19" rx="2" fill="${i<n*10?i<10?purple:green:'#ded9f3'}"/>`)
  return [svg(squares+text(316,65,'1 políčko = 1 cm²')+text(316,111,n+' × 10',26)+text(316,154,'= '+n*10+' cm²',22),'Čtverec s vybarvenými řadami'),n*10+' cm² = '+cz(n/10)+' dm²']
 }
 if(key==='objem'){
  const face=(matrix,rows,color)=>`<g transform="matrix(${matrix})">${repeat(rows*10,i=>`<rect x="${i%10*13}" y="${Math.floor(i/10)*13}" width="13" height="13" fill="${color}" stroke="white" stroke-width=".85"/>`)}</g>`
  const y=202-n*13
  const body=face('1 0 0 1 19 '+y,n,purple)+face('.55 -.38 0 1 149 '+y,n,'#483288')+face('1 0 .55 -.38 19 '+y,10,green)
  return [svg(body+text(320,61,'1 vrstva = 100 cm³')+text(320,111,n+' × 100',26)+text(320,155,'= '+cz(n*100)+' cm³',21),'Kvádr ze '+n+' vrstev kostiček'),cz(n*100)+' cm³ = '+cz(n/10)+' dm³']
 }
 if(key==='litry'){
  const tank=(x,v,col)=>`<g transform="translate(${x} 12)"><rect x="0" y="${160-v*.16}" width="128" height="${v*.16}" fill="${col}"/><path d="M0 0V160H128V0" stroke="#403565" stroke-width="4"/>${repeat(10,i=>'<path stroke="#403565" stroke-width="2" d="M0 '+i*16+'h'+(i%5?14:32)+'"/>')}${text(64,194,cz(v)+' ml',22)}</g>`
  return [svg(tank(34,1000-n,'#82c4ff')+tank(258,n,'#68dcc1')+text(210,101,'⇄',34),'Dvě litrové nádoby'),cz((1000-n)/1000)+' l + '+cz(n/1000)+' l = 1 l']
 }
 const shownTime=Math.round(time*10)/10
 const meters=n*5/18*shownTime
 const x=36+meters*2.32
 const car=`<g transform="translate(${x} 109)"><path fill="${purple}" d="M-31 0v-17l10 -3 9 -15H9l12 15 11 4V0Z"/><path d="M-15 -20l6 -11H7l9 11Z" fill="#d2f3ff"/><circle cx="-19" cy="0" r="8" fill="#282541"/><circle cx="19" cy="0" r="8" fill="#282541"/><path stroke="#f3bd37" stroke-width="3" d="M27 -11h5"/></g>`
 return [svg(text(210,32,cz(n)+' km/h = '+cz(n*5/18)+' m/s',21)+'<path d="M12 119H408" stroke="#817ba0" stroke-width="5"/>'+car+
  repeat(6,i=>'<path stroke="#534279" stroke-width="2" d="M'+(36+i*69.6)+' 124v10"/>'+text(36+i*69.6,155,i*30+' m',15))+
  '<path d="M36 181H'+x+'" stroke="'+green+'" stroke-width="7"/>'+text(210,214,'Čas '+cz(shownTime)+' s',18),'Auto na dráze dlouhé 150 metrů'),cz(n*5/18)+' m/s × '+cz(shownTime)+' s = '+cz(Math.round(meters*100)/100)+' m']
}
// Store a conversion as an exact rational, even for recurring decimals.
function ratio(a,b){
 let x=a,y=b
 while(y){[x,y]=[y,x%y]}
 a/=x;b/=x
 let d=b
 while(d%2n===0n)d/=2n
 while(d%5n===0n)d/=5n
 if(d!==1n){
  const approx=((a*1000000n+b/2n)/b).toString().padStart(7,'0')
  return cz(a)+'/'+cz(b)+' ≈ '+cz(approx.slice(0,-6))+','+approx.slice(-6)
 }
 let rest=a%b,t=cz(a/b)
 if(rest)t+=','
 while(rest){rest*=10n;t+=String(rest/b);rest%=b}
 return t
}
function conversion(get,key,data){
 const {units,factors}=data
 const [input,from,swap,to]=get('.lenInputs').children
 const output=get('#lenCalc')
 function update(){
  const raw=shift(input.value)
  output.replaceChildren()
  if(raw===null){output.textContent='Zadej nezáporné číslo, například 0,25.';return}
  const a=+from.value,b=+to.value
  const [whole,decimal='']=raw.split('.')
  const v=BigInt(whole+decimal),scale=10n**BigInt(decimal.length)
  const calc=i=>ratio(v*BigInt(factors[a]),scale*BigInt(factors[i]))
  const h=document.createElement('b')
  h.textContent=cz(raw)+' '+units[a]+' = '+calc(b)+' '+units[b];output.append(h)
  const row=s=>{const el=document.createElement('div');el.textContent=s;output.append(el)}
  if(a===b){row('Stejná jednotka, stejná hodnota.');return}
  if(key==='rychlost'){
   row('1 h = 3 600 s  ·  1 km = 1 000 m')
   const factor=ratio(BigInt(factors[a]),BigInt(factors[b]))
   row('1 '+units[a]+' = '+factor+' '+units[b])
   row(a===0&&b===1?'Dělíme 3,6, protože 3 600 : 1 000 = 3,6.':a===1&&b===0?'Násobíme 3,6, protože 3 600 : 1 000 = 3,6.':'Rychlost vynásobíme převodním poměrem '+factor+'.')
  }else{
   const step=Math.sign(b-a)
   let i=a
   while(i!==b){
    const j=key==='litry'?b:i+step
    const f=factors[i],g=factors[j],k=Math.max(f,g)/Math.min(f,g)
    row('1 '+units[f>=g?i:j]+' = '+cz(k)+' '+units[f>=g?j:i])
    row((calc(i).split(' ≈ ')[0])+(k===1?'':(f>g?' × ':' : ')+cz(k))+' = '+calc(j)+' ('+units[i]+' → '+units[j]+')')
    i=j
   }
  }
  if(output.textContent.includes('≈'))row('Zlomek je přesný. Za znakem ≈ je hodnota zaokrouhlená na šest desetinných míst.')
 }
 input.oninput=from.onchange=to.onchange=update
 swap.onclick=()=>{const old=from.value;from.value=to.value;to.value=old;update()}
 update()
}
export function unitLesson(main,key){
 const data=notes[key]
 const {title,units,initial,quiz,range}=data
 const box=document.createElement('div')
 box.className='lengthNotes conversionNotes'
 main.append(box)
 const options=i=>units.map((u,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+u+'</option>').join('')
 const pages='Matematický svět   /   Převody jednotek   /   '+title
 box.innerHTML=`
 <div class="lenTop"><div><b>Procvičování <span id="lenCount"></span></b><progress aria-label="Správně vyřešené příklady" max="5" value="0"></progress></div><a href="${key}.pdf?v=81" download="${title}.pdf">↓ Stáhnout PDF</a></div>
 <div class="lenPage" data-title="${pages}">
 <section><h2><i>1</i> ${data.intro}</h2><p>${data.lead}</p>
 <div class="lenLab"><div class="visual81"></div><b id="modelValue"></b>
 <label for="modelRange" class="screenOnly">${data.action}</label>
 <div class="lenSlider screenOnly"><button aria-label="Snížit hodnotu">−</button><input id="modelRange" type="range" min="${range[0]}" max="${range[1]}" step="${range[2]}" value="${range[3]}"><button aria-label="Zvýšit hodnotu">+</button></div>
 ${key==='rychlost'?'<button class="screenOnly drive81">Spustit jízdu na 5 s</button>':''}</div>
 <p>${data.try}</p></section>
 <section><h2><i>2</i> Jak na to?</h2><p>${data.rule}</p><div class="lenMath">${data.key}</div><aside>${data.tip}</aside>
 <div class="lenLab screenOnly"><h3>Vyzkoušej převod</h3>
 <div class="lenInputs"><input aria-label="Hodnota" inputmode="decimal" value="${initial[0]}" maxlength="24"><select aria-label="Z jednotky">${options(initial[1])}</select><button aria-label="Prohodit jednotky">⇄</button><select aria-label="Na jednotku">${options(initial[2])}</select></div>
 <div id="lenCalc" aria-live="polite"></div></div></section></div>
 <div class="lenPage" data-title="${pages}"><section><h2><i>3</i> Vyřešené příklady</h2>
 ${data.examples.map(([q,a,b,c,r])=>'<h3>'+q+'</h3><ol><li>'+a+'</li><li>'+b+'</li><li>'+c+'</li></ol><div class="lenMath">'+r+'</div>').join('')}
 <aside><b>Častá chyba</b><br>${data.mistake}</aside></section>
 <section><h2><i>4</i> Vyzkoušej si to</h2><div class="screenOnly" id="lenQuiz"></div>
 <div class="printOnly"><ol>${quiz.map(q=>'<li>'+q[0]+'</li>').join('')}</ol><p>Výsledky pro kontrolu · ${quiz.map(q=>cz(q[2])+' '+q[1]).join(' · ')}</p></div></section></div>`
 const get=s=>box.querySelector(s)
 const control=get('#modelRange'),buttons=box.querySelectorAll('.lenSlider button'),drive=get('.drive81')
 let frame
 function draw(t=5){
  const n=+control.value
  const [graphic,reading]=model(key,n,t)
  get('.visual81').innerHTML=graphic
  get('#modelValue').textContent=reading
  buttons[0].disabled=n===range[0];buttons[1].disabled=n===range[1]
 }
 function reset(){
  cancelAnimationFrame(frame)
  if(drive)drive.textContent='Spustit jízdu na 5 s'
  draw()
 }
 control.oninput=reset
 buttons.forEach((b,i)=>b.onclick=()=>{i?control.stepUp():control.stepDown();reset()})
 if(drive)drive.onclick=()=>{
  cancelAnimationFrame(frame)
  const start=performance.now()
  drive.textContent='Spustit znovu'
  function tick(now){
   if(!box.isConnected||box.closest('[hidden]'))return
   const elapsed=Math.max(0,Math.min(5,(now-start)/1000))
   draw(elapsed)
   if(elapsed<5)frame=requestAnimationFrame(tick)
   else drive.textContent='Spustit jízdu na 5 s'
  }
  tick(start)
 }
 draw()
 conversion(get,key,data)
 setupQuiz(get,quiz)
}
