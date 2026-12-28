import {mountLab} from './live.js?v=85'
import {topics} from './topics.js?v=84'
const fmt=x=>typeof x==='number'?Number(x.toFixed(7)).toString().replace('.',',').replace('-','−'):x
function example([id,lines,calc],n){
 const values=calc(n)
 const fill=s=>s.replace(/@(\d)|(?<!\p{L})[ABCn](?!\p{L})/gu,(key,k)=>fmt(k!==undefined?values[k]:key==='n'?n:values['ABC'.indexOf(key)]??key))
 return [...lines.slice(-3).map(fill),Number(values.at(-1).toFixed(7))]
}
function visual(i,n){
 const rect=(x,y,w,h,c='#9872eb')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'"/>'
 const circle=(x,y,r,c='#9872eb')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>'
 const line=(x,y,a,b,c='currentColor')=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="2"/>'
 const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" text-anchor="middle" font-size="12">'+s+'</text>'
 const many=(count,draw)=>Array.from({length:count},(_,j)=>draw(j)).join('')
 const teal='#169e90'
 let art='',desc=''
 if([3,8,49,53,54,59,60].includes(i)){
 const count=i===53?10:i===54?20:i===59?5:i===60?0:12
 if(!count)return ''
 const filled=i===3?9:i===8?n+4:i===54?n+10:i===59?4:n
 art=many(count,j=>rect(10+j*280/count,24,280/count-2,46,j<filled?(i===8&&j>=n?teal:'#9872eb'):'#bec3d2'))
 desc=i===3?'Každá čtvrtina má '+n+' dílků. Tři fialové čtvrtiny tvoří devět z dvanácti částí kresby.':i===8?'Fialová ukazuje první zlomek, zelená další třetinu.':i===59?'Šedá pětina je sleva, fialová část se platí.':filled+' zvýrazněných z '+count+' stejných částí.'
 if(i===3)art=many(4,j=>rect(12+j*70,24,65,46,j<3?'#9872eb':'#bec3d2')+label(44+j*70,88,n))
 if(i===3)desc='Každé políčko je jedna čtvrtina. Sečti čísla pod fialovými políčky.'
 }else if([7,10,30,34,37,66].includes(i)){
 let a=i===7?-4:i===30?-n:i===34?n+1:i===66?n:-2,b=i===7?n-4:i===34?1-n:i===37?n-2:i===66?7:n
 let x=v=>150+18*v
 art=line(24,52,276,52)+many(15,j=>line(x(j-7),48,x(j-7),56)+label(x(j-7),75,j-7))+line(x(a),35,x(b),35,teal)+circle(x(a),35,4)+circle(x(b),35,4,teal)
 desc=i===30?'Osa prochází nulou. Oba body jsou od ní stejně daleko.':i===34?'Střed mezi body je na jedničce.':i===66?'Řešení začínají vlevo na vyznačené hranici a pokračují doprava bez konce.':'Zvýrazněný úsek spojuje výchozí a cílovou polohu.'
 }else if([12,16,19,22,44,46].includes(i)){
 if(i===12||i===16){
 const w=i===12?n:8
 art=many(n,j=>many(w,k=>rect(150-w*6+12*k,50-n*6+j*12,11,11)))
 desc='Jeden čtvereček představuje 1 m². Po obvodu počítej jen vnější hrany.'
 }else if(i===19){
 let d=12*n
 art=line(78,82,222,82)+line(78,82,150-d,10)+line(150-d,10,150+d,10)+line(150+d,10,222,82)+line(150,10,150,82,teal)+label(165,52,4)+label(150,97,8)+label(125-d,18,n)
 desc='Zelená výška je kolmá k oběma základnám.'
 }else{
 let w=i===22?54:i===44?144:72,h=72
 art=line(96,10,96,82,teal)+line(96,82,96+w,82)+line(96,10,96+w,82,'#9872eb')+label(96+w/2,97,i===22?3*n:i===44?2*n:n)+label(76,45,'?')+(i===22?label(150,40,5*n):'')
 desc=i===46?'Zeleně je převýšení od úrovně očí. Výšku očí ještě přičti.':i===44?'Vodorovně měříme stín, svisle výšku stromu.':'Šikmá přepona je žebřík, zelená odvěsna hledaná výška.'
 }
 }else if([23,24,40,42,43].includes(i)){
 let r=i===43?40:[40,42].includes(i)?n*6:n*7
 art=circle(130,50,r)+line(130,50,130+r,50,teal)
 if(i===43)art+=circle(130+n*10,50,10,teal)
 if(i===40)art+=line(130+r,4,130+r,96,teal)
 desc=i===43?'Sleduj, kdy se obě kružnice dotknou a kdy se protnou dvakrát.':i===40?'Tečna je kolmá k poloměru v bodě dotyku.':'Zelená úsečka měří jeden poloměr. Průměr je dvojnásobný.'
 }else if([28,38].includes(i)){
 let a=n*(i===28?10:15)*Math.PI/180
 art=line(38,88,262,88)+line(150,88,150+80*Math.cos(a),88-80*Math.sin(a),teal)
 desc='Zelené rameno dělí přímý úhel na dvě části. Jejich součet je 180°.'
 }else if([0,2,11,17,31,36,47,52,57,58,65].includes(i)){
 let count=({0:n,2:n,11:n,17:6,31:3,36:3,47:n,52:n,57:5,58:n,65:2})[i]
 let v=({0:5,2:'2 + 3',11:n*n,17:n*n,31:4,36:n+1,47:5,52:6,57:10*n,58:60/n,65:n})[i]
 art=many(count,j=>rect(12+j*276/count,18,276/count-4,38,i===57&&j>=2?teal:'#9872eb')+label(10+(j+.5)*276/count,76,v))
 desc=({0:'Jedno pole je jedna řada. Tři původní místa přičti zvlášť.',2:'Každý sáček dostane dva červené a tři modré korálky.',11:'Každé pole je vrstva. Číslo udává počet kostek ve vrstvě.',17:'Jedno pole pro každou stěnu. Pod ním je její obsah.',31:'Horní, dolní a svislé hrany. V každé skupině jsou čtyři hrany.',36:'Dvě podstavy a spojovací hrany.',47:'Každý dílek zastupuje pět návštěv.',52:'Ke každému tričku šest kombinací kalhot a čepic.',57:'Dva díly pro první podíl a tři pro druhý.',58:'Celkem 60 hodin práce rozdělených mezi stroje.',65:'Každý kohoutek pracuje stejnou dobu. Oba běží současně.'})[i]
 }else return ''
 return '<figure><svg viewBox="0 0 300 102" role="img" aria-label="'+desc+'">'+art+'</svg><figcaption>'+desc+'</figcaption></figure>'
}
const challenge=[
 [
  "Kolik je (3 + 5) · 4?",
  "Závorka mění pořadí počítání.",
  "3 + 5 = 8. Celou osmičku vezmi čtyřikrát, 8 · 4 = 32.",
  32
 ],
 [
  "Kolik lahví po 0,3 l naplníš z 2,1 l?",
  "Přepiš oba objemy na desetiny litru.",
  "2,1 : 0,3 = 21 : 3 = 7 lahví.",
  7
 ],
 [
  "Zvony zvoní po 6 a 8 minutách. Zvoní právě spolu. Za kolik minut se to poprvé zopakuje?",
  "Hledej první společný kladný násobek.",
  "Násobky šesti jsou 6, 12, 18, 24. U osmi 8, 16, 24. Poprvé za 24 minut.",
  24
 ],
 [
  "Dvě pětiny cesty měří 8 km. Kolik km měří celá cesta?",
  "Vrať se k jednomu dílu.",
  "8 : 2 = 4 km za pětinu. 5 · 4 = 20 km.",
  20
 ],
 [
  "Přečti letopočet MCMXLVIII.",
  "Vyhledej dvojice CM a XL.",
  "1 000 + 900 + 40 + 8 = 1 948.",
  1948
 ],
 [
  "Zaokrouhli 9,96 na desetiny.",
  "Rozhodují setiny.",
  "Šest setin přidá desetinu. Deset desetin dá jednotku, vyjde 10,0.",
  10
 ],
 [
  "Podíl je 14, dělitel 6 a zbytek 5. Jaký byl dělenec?",
  "Slož všechny skupiny a přidej zbytek.",
  "14 · 6 + 5 = 84 + 5 = 89.",
  89
 ],
 [
  "Kolik je −5 − (−8)?",
  "Odčítání záporného čísla obrátí směr.",
  "−5 + 8 = 3.",
  3
 ],
 [
  "Kolik čtvrtlitrových sklenic naplníš z 1,5 litru?",
  "V jednom litru jsou čtyři čtvrtiny.",
  "Celý litr dá 4 sklenice, půl litru 2. Dohromady 6.",
  6
 ],
 [
  "Zapiš −7/8 desetinným číslem.",
  "Vyděl sedm osmi a zachovej znaménko.",
  "7 : 8 = 0,875, proto −7/8 = −0,875.",
  -0.875
 ],
 [
  "Jak daleko jsou na ose −11 a −4?",
  "Obě čísla jsou vlevo od nuly.",
  "Od −11 jdi sedm kroků doprava. −4 − (−11) = 7.",
  7
 ],
 [
  "Kolik je (−3)² · 2³?",
  "Znaménko minus je uvnitř závorky.",
  "(−3) · (−3) = 9 a 2 · 2 · 2 = 8. Součin je 72.",
  72
 ],
 [
  "Kolik je √(36 + 64)?",
  "Nejdřív sečti vše pod odmocninou.",
  "36 + 64 = 100. Hledáš nezápornou hodnotu, √100 = 10.",
  10
 ],
 [
  "Zapiš 5,2 · 10⁻³ bez mocniny.",
  "Záporný exponent značí dělení.",
  "5,2 : 1 000 = 0,0052.",
  0.0052
 ],
 [
  "Zaokrouhli √7 na desetiny.",
  "Porovnej výsledek s 2,65.",
  "2,6² = 6,76 a 2,65² = 7,0225. Odmocnina leží těsně pod 2,65, vyjde 2,6.",
  2.6
 ],
 null,
 [
  "Z obdélníku 8 × 6 cm vystřihni čtverec o straně 3 cm. Kolik cm² zůstane?",
  "Odečti obsah otvoru.",
  "8 · 6 − 3 · 3 = 48 − 9 = 39 cm².",
  39
 ],
 [
  "Krabička bez víka má dno 4 × 3 cm a výšku 2 cm. Kolik cm² kartonu potřebuješ bez přesahů?",
  "Počítej dno jen jednou.",
  "Dno má 12 cm² a boky 2 · (4 + 3) · 2 = 28 cm². Celkem 40 cm².",
  40
 ],
 [
  "Mezi 10 a 12 cm je osm stejných mezer. Kolik mm měří jedna?",
  "Převeď celý úsek na mm.",
  "2 cm = 20 mm. 20 : 8 = 2,5 mm.",
  2.5
 ],
 [
  "Trojúhelník má obsah 35 cm² a základnu 10 cm. Kolik cm měří výška?",
  "Dvě kopie vytvoří rovnoběžník.",
  "2 · 35 = 70 cm². Výška je 70 : 10 = 7 cm.",
  7
 ],
 [
  "Kolmý hranol má podstavu o obsahu 8 cm² a obvodu 14 cm. Výška je 5 cm. Kolik cm² má povrch?",
  "Sečti dvě podstavy a plášť.",
  "2 · 8 + 14 · 5 = 16 + 70 = 86 cm².",
  86
 ],
 [
  "Kolik cm měří stěna dlouhá 6 m na plánu 1 ∶ 25?",
  "Skutečnou délku zmenši.",
  "6 m = 600 cm. 600 : 25 = 24 cm.",
  24
 ],
 [
  "Kolik cm měří úhlopříčka obdélníku 5 × 12 cm?",
  "Hledáš přeponu, proto sčítej.",
  "5² + 12² = 25 + 144 = 169. √169 = 13 cm.",
  13
 ],
 [
  "Obvod kruhu je 18π cm. Kolik cm má poloměr?",
  "Po vydělení číslem π získáš průměr.",
  "18π : π = 18 cm. Poloměr je 18 : 2 = 9 cm.",
  9
 ],
 [
  "Válec má objem 72π cm³ a poloměr 3 cm. Kolik cm měří výška?",
  "Vyděl objem obsahem podstavy.",
  "P = 9π cm². Výška je 72π : (9π) = 8 cm.",
  8
 ],
 [
  "Poloměry mezikruží jsou 6 a 4 cm. Jaké číslo stojí u π v obsahu v cm²?",
  "Odečti obsahy, ne poloměry.",
  "6² − 4² = 36 − 16 = 20. Obsah je 20π cm².",
  20
 ],
 [
  "Kolikrát se zvětší objem koule při zdvojnásobení poloměru?",
  "Poloměr se ve vzorci násobí třikrát.",
  "2 · 2 · 2 = 8. Objem bude osminásobný.",
  8
 ],
 [
  "Bod na ose úsečky je od prvního konce 9 cm. Kolik cm je od druhého?",
  "Využij vlastnost všech bodů osy.",
  "Od obou konců je stejně daleko, tedy 9 cm.",
  9
 ],
 [
  "Kolik minut má úhel 2° 15′?",
  "Stupeň vyměň za 60 minut.",
  "2 · 60 + 15 = 135 minut.",
  135
 ],
 [
  "Dva vnitřní úhly mají 41° a 72°. Kolik stupňů má vnější úhel u třetího vrcholu?",
  "Vnější úhel doplňuje třetí vnitřní do 180°.",
  "Třetí je 180 − 41 − 72 = 67°. Vnější je 180 − 67 = 113°.",
  113
 ],
 [
  "Kolik os souměrnosti má obdélník se stranami 3 a 7 cm?",
  "Zkus přehnout obdélník podél úhlopříčky.",
  "Dlouhá strana se na krátkou nepřekryje. Zbývají dvě osy protějších stran.",
  2
 ],
 [
  "Kolik vrcholů má kvádr?",
  "Počítej rohy dolní a horní stěny.",
  "4 dole a 4 nahoře dávají 8 vrcholů.",
  8
 ],
 [
  "Kolik hran krychle je rovnoběžných s vybranou hranou, když ji samotnou nepočítáš?",
  "Najdi všechny hrany stejného směru.",
  "V jednom směru jsou 4 hrany. Vynech vybranou, 4 − 1 = 3.",
  3
 ],
 [
  "Trojúhelník má strany 5, 6 a 8 cm. Jaký obvod v cm má jeho shodný obraz?",
  "Shodnost zachovává všechny délky.",
  "5 + 6 + 8 = 19 cm.",
  19
 ],
 [
  "Bod 7 se na ose zobrazil na −3. Jakou souřadnici má střed souměrnosti?",
  "Hledej půlku mezi oběma body.",
  "Vzdálenost je 10. Od −3 přičti polovinu, −3 + 5 = 2.",
  2
 ],
 [
  "V rovnoběžníku má jeden úhel 68°. Kolik stupňů má sousední?",
  "Sousední úhly se doplňují do 180°.",
  "180 − 68 = 112°.",
  112
 ],
 [
  "Kolik stěn má osmiboký hranol?",
  "Každé straně podstavy odpovídá jeden bok.",
  "8 boků a dvě podstavy dávají 10 stěn.",
  10
 ],
 [
  "Z (4, −3) jdi 5 jednotek dolů. Jaké bude y?",
  "Při pohybu dolů druhá souřadnice klesá.",
  "−3 − 5 = −8.",
  -8
 ],
 [
  "Příčka svírá s první rovnoběžkou úhel 63°. Kolik stupňů má jeho střídavý úhel?",
  "Najdi tvar písmene Z.",
  "Střídavé úhly jsou shodné, tedy 63°.",
  63
 ],
 [
  "Kolik úhlopříček má osmiúhelník?",
  "Každá úhlopříčka má dva konce.",
  "Z každého vrcholu jich vede 8 − 3 = 5. Celkem 8 · 5 : 2 = 20.",
  20
 ],
 [
  "Bod C leží na kružnici mimo konce průměru AB. Kolik stupňů má úhel ACB?",
  "Která strana je průměrem?",
  "Podle Thaletovy věty je proti průměru pravý úhel 90°.",
  90
 ],
 [
  "Kolik trojúhelníků lze sestrojit ze stran 3, 5 a 8 cm?",
  "Porovnej součet kratších délek s nejdelší.",
  "3 + 5 = 8. Body by ležely na přímce. Nevznikne žádný trojúhelník.",
  0
 ],
 [
  "Kolem válce přesně pasuje obdélník délky 12π cm bez přesahu. Kolik cm má průměr válce?",
  "Délka se rovná obvodu podstavy.",
  "πd = 12π. Po vydělení π zbývá d = 12 cm.",
  12
 ],
 [
  "Dvě kružnice mají společný střed a poloměry 3 a 5 cm. Kolik mají společných bodů?",
  "Porovnej vzdálenosti od středu.",
  "Žádný bod nemůže být současně 3 i 5 cm od stejného středu. Počet je 0.",
  0
 ],
 [
  "Všechny délky zvětšíš třikrát. Kolikrát se zvětší obsah?",
  "Mění se oba rozměry.",
  "3 · 3 = 9. Obsah bude devítinásobný.",
  9
 ],
 [
  "Kolik bočních trojúhelníků obsahuje síť šestibokého jehlanu?",
  "Ke každé straně podstavy patří jeden.",
  "Podstava má 6 stran, tedy 6 trojúhelníků.",
  6
 ],
 [
  "Přepona měří 16 cm. Kolik cm má odvěsna proti úhlu 30°?",
  "Sinus 30° je jedna polovina.",
  "Délka je 16 · sin 30° = 16 · 0,5 = 8 cm.",
  8
 ],
 [
  "Počet návštěv za pondělí, úterý a středu byl 12, 19 a 15. O kolik překonalo úterý pondělí?",
  "Středu k porovnání nepotřebuješ.",
  "19 − 12 = 7 návštěv.",
  7
 ],
 [
  "Teplota klesla ze 4 °C na −3 °C. O kolik stupňů klesla?",
  "Rozděl sestup u nuly.",
  "Čtyři stupně k nule a tři pod ni dávají pokles o 7 °C.",
  7
 ],
 [
  "Z 25 žáků jich 8 hraje na klavír. Kolik je to procent?",
  "Rozšiř zlomek na setiny.",
  "8/25 = 32/100, tedy 32 %.",
  32
 ],
 [
  "Najdi medián hodnot 9, 2, 20, 5.",
  "Seřaď je a vezmi průměr prostředních dvou.",
  "2, 5, 9, 20. Medián je (5 + 9) : 2 = 7.",
  7
 ],
 [
  "Obsazenost klesla z 80 % na 65 %. O kolik procentních bodů klesla?",
  "Zajímají nás body, ne relativní změna.",
  "80 − 65 = 15 procentních bodů.",
  15
 ],
 [
  "Kolika způsoby vybereš kapitána a jeho zástupce z pěti lidí, když funkce musí mít různí lidé?",
  "Po výběru kapitána zbudou čtyři možnosti.",
  "5 · 4 = 20 dvojic. Na pořadí záleží, protože role se liší.",
  20
 ],
 [
  "Jaká je v procentech šance, že na spravedlivé kostce padne číslo větší než 3?",
  "Vypiš příznivé možnosti.",
  "4, 5, 6 jsou tři ze šesti. 3/6 = 1/2 = 50 %.",
  50
 ],
 [
  "Při nezávislých hodech spravedlivou mincí padla třikrát hlava. Kolik procent je šance na hlavu příště?",
  "Má mince paměť?",
  "Předchozí hody další hod neovlivní. Jedna ze dvou stejně možných stran znamená 50 %.",
  50
 ],
 [
  "Řada 3, 6, 12, 24 vzniká násobením stále stejným číslem. Co následuje?",
  "Vyděl sousední čísla.",
  "24 : 12 = 2. Další člen je 24 · 2 = 48.",
  48
 ],
 [
  "Rozděl 84 listů rovnoměrně mezi 7 skupin. Kolik dostane každá?",
  "Hledáš velikost jednoho dílu.",
  "84 : 7 = 12. Kontrola je 7 · 12 = 84.",
  12
 ],
 [
  "Na 2 díly sirupu připadá 7 dílů vody. Kolik ml vody přidáš ke 100 ml sirupu?",
  "100 ml jsou dva díly, ne celý nápoj.",
  "Jedna odměrka má 100 : 2 = 50 ml. Voda zabere 7 · 50 = 350 ml.",
  350
 ],
 [
  "Za 4 stejné kusy platíš 52 Kč. Kolik Kč dáš za 7 kusů?",
  "Zjisti cenu jednoho kusu.",
  "52 : 4 = 13 Kč. 7 · 13 = 91 Kč.",
  91
 ],
 [
  "Po slevě 25 % stojí kniha 150 Kč. Kolik Kč stála před slevou?",
  "150 Kč odpovídá 75 % původní ceny.",
  "150 : 75 = 2 Kč za procento. Původní cena je 2 · 100 = 200 Kč.",
  200
 ],
 [
  "Kolik promile je 3,6 %?",
  "Jedna setina má deset tisícin.",
  "3,6 · 10 = 36 ‰.",
  36
 ],
 [
  "Jaký koeficient má x po úpravě 3(x + 2) + 2x?",
  "Rozevři závorku a seskup členy s x.",
  "3x + 6 + 2x = 5x + 6. Před x stojí 5.",
  5
 ],
 [
  "Vyřeš 5x − 3 = 2x + 18.",
  "Odečti 2x na obou stranách.",
  "3x − 3 = 18, tedy 3x = 21 a x = 7. Obě strany mají hodnotu 32.",
  7
 ],
 [
  "Obdélník má obvod 34 cm a délku 11 cm. Kolik cm měří šířka?",
  "Polovina obvodu je délka plus šířka.",
  "34 : 2 = 17 cm. 17 − 11 = 6 cm.",
  6
 ],
 [
  "Cyklista jede 16 km/h a dohání jezdce jedoucího 12 km/h s náskokem 6 km. Za kolik hodin ho dohoní?",
  "Při jízdě stejným směrem rychlosti odečti.",
  "16 − 12 = 4 km/h. 6 : 4 = 1,5 h.",
  1.5
 ],
 [
  "Přítok naplní nádrž za 4 h, odtok ji vyprázdní za 12 h. Za kolik hodin se prázdná nádrž naplní při obou stálých průtocích?",
  "Odtok odečti od přítoku.",
  "1/4 − 1/12 = 2/12 = 1/6 nádrže za hodinu. Celá za 6 h.",
  6
 ],
 [
  "Jaké největší celé číslo splňuje 3x < 21?",
  "Rovnost není dovolena.",
  "Děl třemi. x < 7, proto je největší možnost 6.",
  6
 ],
 [
  "Součet dvou čísel je 20 a větší je o 4 vyšší. Jaké je větší číslo?",
  "Sečti rovnice pro součet a rozdíl.",
  "x + y = 20 a x − y = 4. Sečtením 2x = 24, tedy x = 12.",
  12
 ],
 [
  "Pro jaké x platí y = 18/x a zároveň y = 6?",
  "U nepřímé úměrnosti je stálý součin.",
  "6x = 18, tedy x = 3. Zkouška 18 : 3 = 6.",
  3
 ],
 [
  "Kolik Kč bude z 1 000 Kč po dvou letech při každoročním připsání 10 % ze současné částky bez dalších srážek?",
  "Druhý rok použij už zvýšenou částku.",
  "1 000 · 1,1 = 1 100 Kč. Potom 1 100 · 1,1 = 1 210 Kč.",
  1210
 ],
 [
  "Smícháš 100 g směsi s 10 % cukru a 300 g směsi s 30 % cukru. Kolik procent cukru má výsledek?",
  "Sečti hmotnosti cukru a vyděl celkovou hmotností.",
  "10 + 90 = 100 g cukru ze 400 g. 100 : 400 · 100 = 25 %.",
  25
 ],
 [
  "Pro které jediné x nemá výraz 5/(2x − 8) smysl?",
  "Jmenovatel nesmí být nula.",
  "2x − 8 = 0 právě tehdy, když 2x = 8. Vyluč x = 4.",
  4
 ],
 [
  "Jaké y má průsečík přímek y = 3x a y = 12 − x?",
  "Nejprve najdi společné x.",
  "3x = 12 − x. Přičti x, dostaneš 4x = 12 a x = 3. Hledáš y = 3 · 3 = 9.",
  9
 ]
]
export function notes(main,entry,path){
 const [grade,title,parts,extra]=entry,topic=topics[title]
 if(!topic)return false
 const [id,lines]=topic
 const tasks=[3,6,2,5].map(n=>example(topic,n)).concat([challenge[id]])
 const head='Matematický svět · '+grade+'. třída · '+title
 const panel=(n,name)=>'<h2><i>'+n+'</i>'+name+'</h2>'
 const worked=n=>{
 const [q,h,s]=example(topic,n)
 return '<h3>'+q+'</h3>'+visual(id,n)+'<p>'+h+'</p><div class="exMath">'+s+'</div>'
 }
 main.innerHTML='<article class="lengthNotes conversionNotes junior">'+
 '<div class="lenTop"><div><b>Procvičování <span>0 / 5</span></b><progress value="0" max="5"></progress></div><a href="vypisky/'+path+'.pdf" download>Stáhnout PDF ↓</a></div>'+
 '<div class="lenPage" data-title="'+head+'"><section>'+panel(1,'K čemu se to hodí?')+'<div class="exMath">'+lines[0]+'</div>'+
 parts.split('|').map((part,k)=>'<h3>'+part+'</h3><p>'+lines[k+1]+'</p>').join('')+'</section></div>'+
 '<div class="lenPage" data-title="'+head+'"><section>'+panel(2,'Příklad krok za krokem')+
 '<label class="screenOnly">Změň zadání a sleduj postup<input type="range" min="2" max="6" value="4"></label><div class="demo" aria-live="polite">'+worked(4)+'</div></section>'+
 '<section>'+panel(3,'Zkus to samostatně')+
 '<div class="printOnly"><ol>'+tasks.map(([q])=>'<li>'+q+'</li>').join('')+'</ol><h3>Kontrola výsledků</h3>'+tasks.map(t=>fmt(t[3])).join('　·　')+'</div>'+
 '<div class="screenOnly"><p>Zapiš jen číslo v jednotce ze zadání. Desetinná místa můžeš oddělit čárkou.</p>'+
 tasks.map(([q,h,s],k)=>'<div class="practice"><b>'+(k+1)+'. '+q+'</b><div><input aria-label="Odpověď '+(k+1)+'" autocomplete="off" placeholder="Výsledek"><button>Ověřit</button></div><output aria-live="polite"></output><details><summary>Nápověda</summary>'+h+'</details><details><summary>Celý postup</summary>'+s+'</details></div>').join('')+'</div></section></div></article>'
 const get=q=>main.querySelector(q)
 get('input[type=range]').oninput=e=>get('.demo').innerHTML=worked(+e.target.value)
 const key='junior84:'+path
 let mask=0
 try{mask=Number(localStorage.getItem(key))||0}catch{}
 function progress(){
 const done=tasks.filter((_,k)=>mask&(1<<k)).length
 get('progress').value=done
 get('.lenTop span').textContent=done+' / 5'+(done===5?' ✓':'')
 }
 main.querySelectorAll('.practice').forEach((box,k)=>{
 const input=box.querySelector('input'),out=box.querySelector('output'),bit=1<<k
 function mark(){
 box.classList.toggle('solved',!!(mask&bit))
 out.textContent=mask&bit?'✓ Správně. '+tasks[k][2]:''
 }
 if(mask&bit)input.value=fmt(tasks[k][3])
 mark()
 input.oninput=()=>{mask&=~bit;mark();progress();try{localStorage.setItem(key,mask)}catch{}}
 const verify=()=>{
 const val=input.value.trim().replace(',','.').replace('−','-')
 if(!/^[+-]?\d+(\.\d+)?$/.test(val)){out.textContent='Zadej číslo bez jednotky.';return}
 if(+val!==tasks[k][3]){out.textContent='Zkus to ještě jednou. '+tasks[k][1];return}
 mask|=bit;mark();progress()
 try{localStorage.setItem(key,mask)}catch{}
 }
 box.querySelector('button').onclick=verify
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();verify()}}
 })
 progress()
 mountLab(main,id)
 return true
}
