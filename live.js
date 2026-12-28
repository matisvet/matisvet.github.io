const P='var(--plum)',T='var(--sea)',O='var(--sun)',K='currentColor'
const f=x=>Number(x.toFixed(2)).toLocaleString('cs-CZ'), rad=x=>x*Math.PI/180
const line=(x,y,u,v,c=K,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const shape=(tag,attrs,c,opacity=.19)=>'<'+tag+' '+attrs+' stroke="'+c+'" stroke-width="2" fill="'+c+'" fill-opacity="'+opacity+'"/>'
const poly=(points,c)=>shape('polygon','points="'+points.join(' ')+'"',c)
const box=(x,y,w,h,c=P)=>shape('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"',c)
const dot=(x,y,c=P,r=4,o=1)=>shape('circle','cx="'+x+'" cy="'+y+'" r="'+r+'"',c,o)
const txt=(x,y,t,c=K)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" dominant-baseline="middle">'+t+'</text>'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const panel=(svg,result,why)=>'<svg viewBox="0 0 320 210" role="img" aria-label="'+result+'">'+svg+'</svg><div class="liveResult">'+result+'</div><p>'+why+'</p>'
const labs={}
function add(ids,title,controls,draw){for(const id of ids)labs[id]={title,controls,draw}}
const a=['Strana a',2,9,4],b=['Strana b',2,9,3],radius=['Poloměr r',1,8,5],height=['Výška',1,9,5]
add([22],'Proč sčítáme čtverce?',[['Odvěsna a (cm)',2,9,4],['Odvěsna b (cm)',2,9,3]],(a,b)=>{
 const c=Math.hypot(a,b),s=192/(2*a+b),u=a*s,v=b*s,x=160-u/2,y=201-u
 const A=a*a,B=b*b,C=A+B
 const cells=(x,y,n,c)=>many(n-1,j=>line(x+(j+1)*s,y,x+(j+1)*s,y+n*s,c,.45)+line(x,y+(j+1)*s,x+n*s,y+(j+1)*s,c,.45))
 const art=box(x,y,u,u,P)+box(x-v,y-v,v,v,T)+poly([[x+u,y],[x,y-v],[x+v,y-v-u],[x+u+v,y-u]],O)+
 cells(x,y,a,P)+cells(x-v,y-v,b,T)+
 (Number.isInteger(c)?many(c-1,j=>{const t=(j+1)/c;return line(x+u-u*t,y-v*t,x+u-u*t+v,y-v*t-u,O,.45)+line(x+u+v*t,y-u*t,x+v*t,y-v-u*t,O,.45)}):'')+
 line(x+8,y,x+8,y-8)+line(x+8,y-8,x,y-8)+txt(x+u/2,y+u/2,A)+txt(x-v/2,y-v/2,B)+txt(x+(u+v)/2,y-(u+v)/2,C)
 return panel(art,a+'² + '+b+'² = '+A+' + '+B+' = '+C+' cm²',
 'Fialový a zelený čtverec mají dohromady stejný obsah jako oranžový. Jeho strana je přepona <b>c = √'+C+(Number.isInteger(c)?' = ':' ≈ ')+f(c)+' cm</b>. Zkus nastavit obě odvěsny na 5 cm. Proč přepona neměří 10 cm?')
})
add([16,19,35,63],'Posouvej vrchol, sleduj plochu',[a,height,['Posun doprava',0,4,0]],(a,h,d,id)=>{
 const u=19*a,v=17*h,k=19*d,x=160-(u+k)/2,y=180
 const tri=id===19
 return panel(poly([[x,y],[x+u,y],...tri?[]:[[x+u+k,y-v]],[x+k,y-v]],P)+line(x+k,y,x+k,y-v,T,3)+line(x,y,x+Math.max(k,u),y)+txt(160,198,'základna '+a)+txt(x+k-15,y-v/2,'v='+h),
 'S = '+a+' · '+h+(tri?' : 2':'')+' = '+a*h/(tri?2:1)+' čtverečních jednotek',
 'Změň jen posun. Kolmá výška zůstává stejná, takže se obsah nezmění.'+(tri?' Trojúhelník tvoří polovinu rovnoběžníku.':' Při nulovém posunu dostaneš obdélník.'))
})
add([11,12,14],'Od strany k ploše a zpět',[a],a=>panel(many(a,j=>many(a,i=>box(160-10*a+20*i,105-10*a+20*j,18,18,j%2?P:T))),a+'² = '+a*a+'　·　√'+a*a+' = '+a,'Spočítej řady a políčka v každé řadě. Odmocnina ti z počtu políček vrátí délku strany.'))
add([17,31,32,36],'Postav kvádr po vrstvách',[a,b,['Počet vrstev',1,6,3]],(a,b,h)=>{
 const x=160-(a*19+b*8)/2,y=110+(h*18+b*7)/2
 return panel(many(h,k=>many(a,i=>box(x+i*19,y-(k+1)*18,19,18,P))+many(b,j=>{let u=x+a*19+j*8,v=y-k*18-j*7;return poly([[u,v],[u+8,v-7],[u+8,v-25],[u,v-18]],T)}))+
 many(a,i=>many(b,j=>{let u=x+i*19+j*8,v=y-h*18-j*7;return poly([[u,v],[u+19,v],[u+27,v-7],[u+8,v-7]],O)})),
 'V = '+a+' · '+b+' · '+h+' = '+a*b*h+' kostek',
 'Jedna vrstva obsahuje '+a*b+' kostek včetně těch, které nejsou vidět. Povrch má 2 · ('+a*b+' + '+a*h+' + '+b*h+') = '+2*(a*b+a*h+b*h)+' jednotkových čtverců.')
})
add([23,25,40],'Ukroj si část kruhu',[radius,['Středový úhel (°)',15,360,180,15]],(r,a)=>{
 let u=11*r,t=rad(a),x=160+u*Math.cos(t),y=105-u*Math.sin(t)
 return panel(dot(160,105,P,u,.07)+(a===360?dot(160,105,T,u,.35):shape('path','d="M160 105 H'+(160+u)+' A'+u+' '+u+' 0 '+(a>180?1:0)+' 0 '+x+' '+y+' Z"',T,.35))+line(160,105,160+u,105,O,3)+dot(160,105,O,2),
 'Obsah výseče ≈ '+f(Math.PI*r*r*a/360)+' cm²',
 'Poloměr je '+r+' cm. Bereme '+a+'/360 celého kruhu. Délka oblouku je přibližně '+f(2*Math.PI*r*a/360)+' cm. Zkus při stejném úhlu zdvojnásobit poloměr. Obsah se zvětší čtyřikrát.')
})
add([24,26,42,45],'Válec a kužel se stejnou podstavou',[radius,height],(r,h)=>{
 const u=r*8,y=185-h*17
 const base=(x,y)=>shape('ellipse','cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+u/4+'"',T)
 return panel(base(84,185)+base(236,185)+base(84,y)+[-1,1].map(j=>line(84+j*u,185,84+j*u,y,P)+line(236+j*u,185,236,y,P)).join('')+line(236,185,236,y,T)+txt(84,12,'válec')+txt(236,12,'kužel'),
 'Válec ≈ '+f(Math.PI*r*r*h)+' cm³　·　Kužel ≈ '+f(Math.PI*r*r*h/3)+' cm³',
 'Rozměry jsou v centimetrech. Válec má objem πr²v. Do stejně vysokého kužele se stejnou podstavou se vždy vejde třetina. Zkus měnit jen výšku.')
})
add([28,38],'Co se mění při otočení příčky?',[['Úhel α (°)',35,145,60]],a=>{
 const d=40/Math.tan(rad(a))
 return panel(line(12,65,308,65)+line(12,145,308,145)+line(160-2.4*d,201,160+2.4*d,9,P,3)+[65,145].map((y,i)=>{const x=160+(i?-d:d);return txt(x+48,y-15,a+'°',T)+txt(x-48,y-15,(180-a)+'°',O)+txt(x-48,y+16,a+'°',T)+txt(x+48,y+16,(180-a)+'°',O)}).join(''),
 a+'° + '+(180-a)+'° = 180°','Stejná barva označuje shodné úhly. Sleduj úhly naproti sobě i ve stejném rohu obou křížení. Při 90° jsou všechny stejné.')
})
add([29,46],'Nakloň žebřík',[['Délka žebříku (m)',2,9,6],['Úhel se zemí (°)',10,80,45,5]],(l,a)=>{
 const h=l*Math.sin(rad(a)),w=l*Math.cos(rad(a)),x=260-w*18,y=182-h*18
 return panel(line(260,8,260,182,T,4)+line(32,182,285,182)+line(x,182,260,y,P,4)+txt(290,(y+182)/2,f(h))+txt(175,198,f(w)+' m od zdi')+txt(x-23,166,a+'°'),
 'Výška = '+l+' · sin '+a+'° ≈ '+f(h)+' m','Při stejné délce žebříku zvyšuj úhel. Horní konec stoupá a pata se přibližuje ke zdi. Druhý ostrý úhel má '+(90-a)+'°.')
})
add([39],'Rozděl mnohoúhelník',[['Počet stran',3,12,6]],n=>{
 const pts=Array.from({length:n},(_,j)=>[160+91*Math.sin(2*Math.PI*j/n),105-91*Math.cos(2*Math.PI*j/n)])
 return panel(poly(pts,P)+many(n-3,j=>line(...pts[0],...pts[j+2],T)),(n-2)+' · 180° = '+(n-2)*180+'°','Z jediného vrcholu vede '+(n-3)+' úhlopříček. Počítej vzniklé trojúhelníky. Jeden vnitřní úhel tohoto pravidelného útvaru měří přibližně '+f((n-2)*180/n)+'°.')
})
add([41,43],'Kdy se kružnice dotknou?',[['Vzdálenost středů (cm)',0,10,5],['Druhý poloměr (cm)',1,5,3]],(d,r)=>{
 const x=160-7*d,y=160+7*d,m=d?(16-r*r+d*d)/(2*d):0,h=Math.sqrt(Math.max(0,16-m*m))
 const k=d===0&&r===4?Infinity:d>4+r||d<Math.abs(4-r)?0:h===0?1:2
 return panel(line(x,105,y,105)+dot(x,105,P,56,.12)+dot(y,105,T,r*14,.12)+dot(x,105,P,2)+dot(y,105,T,2)+(k===1||k===2?[-1,1].map(j=>dot(x+14*m,105+14*j*h,O)).join(''):''),
 k===Infinity?'Kružnice splývají':'Počet společných bodů je '+k,'První poloměr je 4 cm. Porovnej vzdálenost středů s rozdílem poloměrů ('+Math.abs(4-r)+' cm) a součtem ('+(4+r)+' cm). Při dotyku uvidíš jediný oranžový bod.')
})
const grid=()=>many(21,j=>line(10+15*j,15,10+15*j,195,K,.25))+many(13,j=>line(10,15+15*j,310,15+15*j,K,.25))+line(10,105,310,105)+line(160,15,160,195)+txt(310,92,'x')+txt(171,9,'y')
add([30,33,34,37,44],'Kam se přesune bod?',[['Souřadnice x',-5,5,3],['Souřadnice y',-3,3,2]],(x,y,id)=>{
 const u=id===44?2*x:-x,v=id===34?-y:id===44?2*y:y
 return panel(grid()+line(160+x*15,105-y*15,160+u*15,105-v*15,O)+dot(160+x*15,105-y*15,P,6)+dot(160+u*15,105-v*15,T),
 'A = ['+x+'; '+y+'] → A′ = ['+u+'; '+v+']',id===44?'Zvětšujeme dvakrát od počátku. Obě souřadnice se zdvojnásobí.':id===34?'Otočení kolem počátku o 180° změní znaménka obou souřadnic.':'Překlopení podle svislé osy změní znaménko x. Výška y zůstává stejná. Zkus nastavit x na nulu.')
})
add([67,68,72],'Kde se přímky setkají?',[['Sklon a',-3,3,1],['Posun b',-4,4,2]],(a,b)=>{
 const x=-b/(a+1),y=-x
 return panel(grid()+line(70,15,250,195,T,3)+line(10,105-15*(b-10*a),310,105-15*(b+10*a),P,3)+(a===-1?'':dot(160+15*x,105-15*y,O,5)),
 'y = '+a+'x '+(b<0?'− '+(-b):'+ '+b)+'　a　y = −x',
 (a===-1?b===0?'Přímky splývají. Vyhovuje každý jejich bod.':'Přímky jsou rovnoběžné. Nemají společný bod.':'Společný bod má souřadnice ['+f(x)+'; '+f(y)+'] po zaokrouhlení. Platí v něm '+a+'x + ('+b+') = −x.')+' Změna b posune fialovou přímku nahoru nebo dolů. Zkus a = −1.')
})
add([3,8,9,49,53,57,59,70],'Kolik z celku zabírá část?',[['Počet stejných dílů',2,16,8],['Vybrané díly',0,8,3]],(a,b,id)=>{
 const p=100*b/a
 return panel(many(a,j=>box(10+j*300/a,45,300/a-3,66,j<b?P:T))+box(10,146,300,18,T)+(b?box(10,146,3*p,18,P):'')+txt(24,184,'0 %')+txt(282,184,'100 %'),
 b+'/'+a+' ≈ '+f(b/a)+' ≈ '+f(p)+' %',
 (id===53?'Každý díl má stejnou šanci. Fialová označuje příznivé možnosti. ':id===57?'Poměr fialových dílů k zeleným je '+b+' ∶ '+(a-b)+'. ':'')+'Celek je vždy stejně dlouhý. Zkus nastavit 2 ze 4 a pak 4 z 8. Změní se velikost fialové části?')
})
add([7,10,27],'Dva body na číselné ose',[['Bod A',-10,10,-4],['Bod B',-10,10,5]],(a,b)=>{
 const x=160+a*14,y=160+b*14
 return panel(line(14,115,306,115)+many(21,j=>line(20+14*j,110,20+14*j,120)+(j%2?'':txt(20+14*j,137,j-10)))+line(x,86,y,86,O,4)+line(x,86,x,114,P)+line(y,86,y,114,T)+dot(x,86,P,6)+dot(y,86,T)+txt(x,42,'A',P)+txt(y,64,'B',T),
 'Vzdálenost = ∣'+b+' − ('+a+')∣ = '+Math.abs(b-a),
 'Posun z A do B je '+(b-a)+'. Vzdálenost počítá kroky bez ohledu na směr. Střed leží na čísle '+f((a+b)/2)+'.')
})
add([47,48,50,51],'Který údaj pohne průměrem?',[['První údaj',1,20,4],['Druhý údaj',1,20,7],['Třetí údaj',1,20,16]],(a,b,c)=>{
 const v=[a,b,c],m=(a+b+c)/3
 return panel(v.map((k,j)=>box(48+86*j,190-k*8,50,k*8,P)+txt(73+86*j,178-k*8,k)).join('')+line(15,190,305,190)+line(15,190-m*8,305,190-m*8,T,3),
 'Průměr = ('+v.join(' + ')+') : 3 ≈ '+f(m),'Zelená čára ukazuje výšku po rovnoměrném rozdělení. Medián, tedy prostřední údaj po seřazení, je '+v.sort((a,b)=>a-b)[1]+'. Zvyš jen nejvyšší sloupec a sleduj rozdíl.')
})
add([64],'Kdy se cyklisté potkají?',[['Rychlost zleva (km/h)',5,25,10],['Rychlost zprava (km/h)',5,25,20],['Minuty od startu',0,60,15]],(a,b,t)=>{
 const x=a*t/60,y=b*t/60
 return panel(line(10,100,310,100)+many(7,j=>line(10+50*j,94,10+50*j,106)+txt(18+47*j,130,5*j))+line(10,78,10+x*10,78,P,5)+dot(10+x*10,78,P,6)+line(310,100,310-y*10,100,T,5)+dot(310-y*10,100,T,6)+txt(160,160,'kilometry'),
 'Vzdálenost mezi nimi ≈ '+f(Math.abs(30-x-y))+' km','Za hodinu společně překonají '+(a+b)+' km. Na začátku je dělí 30 km. Setkají se za 30 : '+(a+b)+' h, tedy přibližně za '+f(1800/(a+b))+' min. Pak se od sebe vzdalují.')
})
add([0,2,52,56],'Kolik vznikne dvojic?',[['Počet řad',1,8,3],['Míst v řadě',1,10,6]],(a,b)=>panel(many(a,j=>many(b,k=>dot(160+27*(k-(b-1)/2),105+23*(j-(a-1)/2),j%2?P:T,7,.6))),a+' · '+b+' = '+a*b,'Každý bod patří jedné dvojici řady a sloupce. Přidej jednu řadu. Celkový počet se zvýší o '+b+'.'))
const guides={}
for(const row of "22|Uprostřed je pravoúhlý trojúhelník. Malý čtvereček v rohu označuje pravý úhel 90°, jako má roh papíru. Strany, které se tam potkávají, jsou odvěsny a, b. Šikmá strana naproti je přepona c. Je vždy nejdelší.|Nastav 4 a 3 cm. Čísla uvnitř velkých čtverců ukazují, kolik políček o velikosti 1 cm² by se do nich vešlo. Jak dlouhá musí být strana oranžového čtverce?|Na straně 4 cm jsou čtyři řady po čtyřech, tedy 16 políček. U druhé strany je to 3 · 3 = 9. Dohromady 25. Oranžový čtverec má tedy 5 řad po 5. Přepona měří 5 cm. Znak √ znamená, že z obsahu čtverce hledáme délku jeho strany. Platí to jen pro pravoúhlý trojúhelník.\n16,19,35,63|Obsah říká, kolik místa zabírá vybarvená plocha. Dole je základna. Zelená čára měří výšku kolmo k ní, jako když měříš vzdálenost od podlahy.|Nech výšku na 4 a základnu na 6. Posuň horní část doprava. Přibylo něco na výšce nebo šířce základny?|Ne. V každém vodorovném proužku zůstalo stejné množství plochy, jen se posunulo. Proto nezáleží na sklonu boční strany. Při zdvojnásobení výšky se ale zdvojnásobí i plocha.\n11,12,14|Malé čtverečky jsou stejné. Velký čtverec musí mít stejně řad i sloupců. Číslice ² nahoře znamená, že číslo násobíš samo sebou.|Nastav 3 a pak 4. Kolik nových políček přibylo?|Z 9 vzniklo 16. Přibyl sloupec se třemi a řada se čtyřmi políčky. Roh počítáme jen jednou. Jestli znáš počet políček a hledáš délku okraje, čteš stejný obrázek opačně.\n17,31,32,36|Představ si stavebnici ze stejných kostek. Jedna vrstva je patro. Dvě první délky určují, kolik kostek položíš vedle sebe a kolik za sebe.|Nastav 4, 3 a jednu vrstvu. Pak přidej druhou. Které plošky se schovaly?|Patro má 4 · 3 = 12 kostek. Druhé přidá dalších 12. Do objemu patří všechny kostky. Na povrchu počítáme jen čtverečky, kterých by se dotkla barva při natírání zvenku.\n23,25,40|Představ si kulatou pizzu. Poloměr měří cestu od středu ke kraji. Úhel udává, jak široký díl vykrojíš. Oblouk je jeho zaoblený okraj.|Při stejném poloměru nastav postupně 90°, 180° a 360°. Kolik dílů o úhlu 90° vytvoří celý kruh?|Čtyři, protože 4 · 90° = 360°. Díl o 180° je polovina. Při změně úhlu se ve stejném poměru mění množství pizzy i délka kůrky. Celý obvod porce menší než kruh zahrnuje navíc dva rovné řezy.\n24,26,42,45|Vlevo je nádoba s rovnými boky jako plechovka. Vpravo je kužel, který se zužuje do špičky. Oba mají stejně široké kulaté dno a stejnou výšku.|Zkus nejprve zdvojnásobit výšku ze 3 na 6. Vrať ji zpět a zdvojnásob poloměr ze 2 na 4. Která změna přidá víc prostoru?|Dvojnásobná výška přidá stejné množství vrstev, jaké už máme. Větší poloměr ale zvětší dno ve dvou směrech. Jeho obsah vyroste čtyřikrát, proto i objem vyroste čtyřikrát.\n28,38|Dvě vodorovné čáry se nikdy nepotkají. Jsou rovnoběžné. Šikmá čára, která obě protne, se jmenuje příčka. Znak ° označuje stupně otočení.|Nastav 60°. U jednoho křížení si vyber dvě čísla nad vodorovnou čarou. Zkus je sečíst. Potom změň sklon.|Oba úhly dohromady pokaždé vyplní půl otočky. Ze 180° zabral první 60°, zbývá 120°. Pokud jeden získá 10°, druhý právě 10° ztratí.\n29,46|Zem a stěna tvoří pravý úhel. Šikmý žebřík je nejdelší strana. Úhel dole měří, jak moc je žebřík zvednutý od země.|Nastav délku 6 m a úhel 30°. Porovnej výšku na stěně s délkou žebříku.|Do výšky dosáhneš 3 m, tedy poloviny délky. Podílu výšky a délky žebříku říkáme sinus úhlu u země. Při stejném úhlu a dvojnásobné délce dosáhneš dvakrát výš. Podíl zůstane stejný.\n39|Vrchol je roh obrázku. Úhlopříčka vede z rohu do jiného rohu, který s ním přímo nesousedí. Zelené čáry dělí plochu bez překrytí.|Nastav čtyři strany. Spočítej trojúhelníky. Přidej jednu stranu a počítej znovu.|Získáš nejprve dva a potom tři trojúhelníky. Každý zahrnuje dohromady 180°. Všechny jejich rohy dohromady vyplňují právě původní rohy obrazce.\n41,43|Sleduj pouze obě barevné obvodové čáry. Společný bod musí ležet na obou čarách zároveň. Pouhé překrytí vybarvených ploch nestačí.|Nech druhý poloměr na 3 cm. Vzdálenost středů postupně zmenši z 8 na 7, 6 a 1 cm.|Při 8 cm je mezi okraji mezera. Při 7 cm se délky 4 a 3 právě sejdou. Při 6 cm se okraje protnou dvakrát. Nakonec se menší kružnice dotkne větší zevnitř, protože 4 − 3 = 1.\n30,33,34,37,44|Silné osy se protínají v nule. První číslo znamená kroky doprava nebo při záporném čísle doleva. Druhé vede nahoru nebo dolů. Fialový bod je původní, zelený je jeho obraz.|Začni v bodě [0; 0]. Posuň jen první číslo na 3 a pak druhé na 2. Sleduj, co dělá zelený bod.|Původní bod je tři políčka napravo a dvě nad středem. U zeleného bodu porovnávej zvlášť vodorovnou a svislou vzdálenost od středu. Když oba body splynou, leží na přesně stejném místě.\n67,68,72|Každý bod má dvě čísla. x čteš vodorovně, y svisle. Jeden čtvereček je jedna jednotka. Barevná čára ukazuje všechny dvojice, které splňují její předpis.|Nastav a = 1 a b = 2. Od středu mřížky jdi o jedno políčko doleva a jedno nahoru. Proč právě tam najdeš průsečík?|Pro x = −1 vyjde na fialové přímce 1 · (−1) + 2 = 1. Na zelené je y = −(−1) = 1. Stejná dvojice čísel vyhovuje oběma předpisům najednou.\n3,8,9,49,53,57,59,70|Horní proužek ukazuje stejné díly jednoho celku. Dolní měří vybranou fialovou část v procentech. Celý proužek je vždy 100 %.|Rozděl celek na osm částí a vyber dvě. Kolik stejných dvojic by celé pole vyplnilo?|Osm dílků můžeš seskupit po dvou do čtyř skupin. Vybral jsi jednu ze čtyř. Proto 2/8, 1/4, 0,25 a 25 % popisují přesně stejnou část.\n7,10,27|Každá krátká ryska je jeden krok. Vpravo od nuly jsou kladná čísla, vlevo záporná. Body jsou konce cesty.|Přesuň A na −3 a B na 2. Počítej mezery mezi ryskami. Potom polohy prohoď.|Tři kroky vedou k nule a dva od ní. Zpátky projdeš stejných pět kroků, jen opačným směrem. Proto délka nikdy není záporná, i když jdeš doleva.\n47,48,50,51|Představ si tři sloupce kostek. Průměr je výška, na které by se všechny tři sešly, kdybys kostky rozdělil spravedlivě.|Nastav 3, 6 a 9. Kolik kostek bys přesunul z nejvyššího sloupce na nejnižší?|Přesuň tři. Všechny budou mít šest kostek. Stejně to spočítáš sečtením 3 + 6 + 9 = 18 a rozdělením na tři stejné díly. Pak zvyš jen třetí údaj a sleduj zelenou čáru.\n64|Na trase dlouhé 30 km stojí cyklisté na opačných koncích. Fialový jede doprava a zelený doleva. Každý má pro přehlednost vlastní řádek.|Nastav rychlosti 10 a 20 km/h. Posunuj minuty od nuly do šedesáti. Kdy jsou oba body přesně nad sebou?|Po hodině ujel první 10 km a druhý 20 km. Dohromady tím vyčerpali všech 30 km původní mezery. Po zvýšení rychlosti se setkají dřív.\n0,2,52,56|V jednom vodorovném řádku je vždy stejný počet bodů. Proto nemusíš všechny počítat po jednom.|Nastav tři řady po čtyřech. Sečti 4 + 4 + 4. Potom zkus čtyři řady po třech.|V obou případech máš 12 bodů. Násobení je zkrácený zápis opakovaného sčítání. Dělením můžeš postup obrátit. Z 12 bodů po čtyřech vytvoříš tři řady.\n1,5,18|Velký čtverec znamená jednu jednotku. Má deset řad po deseti políčkách. Jedno políčko tedy tvoří jednu ze sta stejných částí.|Vybarvi 35 políček. Kolik celých řad vidíš a kolik políček zbývá?|Tři celé řady jsou tři desetiny. Pět políček navíc je pět setin. Proto píšeme 0,35. První číslice za čárkou počítá desetiny a druhá setiny.\n4|Vlevo skládáš desítky a vpravo jednotky. X znamená deset, V pět a I jednu. Dole se skupiny spojí do jediného zápisu.|Nastav čtyři desítky a čtyři jednotky. Proč se stejná číslice zapisuje dvěma způsoby?|Čtyřicet je o deset méně než padesát, tedy XL. Čtyři jsou o jednu méně než pět, tedy IV. Dohromady dostaneš XLIV.\n6|Představ si balení bonbonů. První posuvník určuje všechny bonbony, druhý kapacitu sáčku. Barva se mění na začátku dalšího sáčku.|Zabal 17 kusů po pěti. Kolik jich chybí do dalšího plného sáčku?|Tři sáčky spotřebují 15 kusů a dva zbydou. Do pěti chybějí tři. Zkus zvýšit počet na 20 a sleduj, jak zbytek zmizí.\n13|Číslo nad desítkou říká, kolikrát se použije násobení nebo dělení deseti. Na ose vybíráš tento počet kroků, nikoli výsledek.|Začni na nule a posuň se o dvě místa doleva. Sleduj číslici 2 v zápisu výsledku.|Z 2,5 dostaneš po prvním dělení 0,25 a po druhém 0,025. Každá číslice má teď stokrát menší hodnotu.\n20|Dívej se na hranol jako na dlouhý bochník se stejnými trojúhelníkovými řezy. Každý díl mezi dvěma řezy je dlouhý jednu jednotku.|Nastav základnu 6, výšku 4 a délku 1. Potom délku zvyš na 3.|Obdélník 6 krát 4 má obsah 24. Trojúhelník zabere polovinu, tedy 12. Tři stejně dlouhé díly mají celkový objem 3 · 12 = 36.\n21|Na papíře je stejná cesta mnohem kratší než ve skutečnosti. Měřítko říká, kolikrát ji musíme zvětšit. Horní pravítko měří mapu v centimetrech.|Nastav délku 2 cm a druhý posuvník na 10. Co znamená číslo 10 000?|Jeden centimetr na mapě znamená 10 000 cm venku. Sto centimetrů tvoří metr, takže jde o 100 m. Dva centimetry tedy znamenají 200 m.\n54|Každý bod je jeden hod. Podíl hlav zjistíš tak, že jejich počet vydělíš počtem všech dosavadních hodů.|Začni jedním hodem, potom odkryj deset a nakonec sto. Změní jeden další hod podíl výrazněji na začátku, nebo na konci?|Na začátku může druhý hod změnit podíl ze 100 % na 50 %. Mezi stovkou výsledků už jediný hod tvoří jen jednu setinu celku. Další hod přesto zůstává nepředvídatelný.\n55,61|Sloupce čti zleva doprava. První určuje počáteční hodnotu. Další roste vždy o stejné číslo zvané přírůstek.|Začni na 2 a přidávej 3. Zkus odhadnout čtvrtý sloupec bez počítání všech předchozích.|Ke čtvrtému vede trojice skoků. Proto 2 + 3 · 3 = 11. Číslo sloupce není počet skoků, první sloupec už stojí na začátku.\n58,65,71|Představ si 24 stejně velkých úkolů po hodině. Číslo pod sloupcem je počet lidí. Výška znamená čas, který každý z nich pracuje.|Porovnej jednoho, dva a čtyři pomocníky. Jak se promění čas, když počet lidí zdvojnásobíš?|Jeden pracuje 24 hodin, dva po 12 hodinách a čtyři po 6 hodinách. Počet hodin všech lidí dohromady je vždy 24. Počítáme s tím, že práci lze spravedlivě rozdělit.\n60|Vodorovná čára představuje kilometr cesty měřený po rovině. Zelená svislá část ukazuje získanou výšku. Jeden kilometr má tisíc metrů.|Nastav sklon 10 ‰. Kolik metrů výšky by přibylo na dvou takových úsecích?|Na prvním kilometru 10 m, na druhém dalších 10 m. Celkem 20 m. Znak ‰ znamená díly z tisíce, takže 10 z 1 000 je totéž co 1 ze 100.\n62,66|x je prázdné místo pro číslo. Výraz 2x + 3 znamená, že vezmeš dvě stejné hodnoty x a přidáš tři. Délka fialového pásu ukazuje výsledek.|Nech pravou stranu na 13. Hledej číslo, při kterém budou oba pásy stejně dlouhé.|Odeber ze třinácti tři pevné jednotky. Zbývá deset pro dvě stejné části, takže každá má pět. Zkus x = 4 a x = 6 a sleduj, který pás je delší.\n69|Každý sloupec znamená stav po dalším roce. První sloupec s nulou je částka před připsáním prvního úroku.|Nastav 10 % a dva roky. Porovnej přírůstek v prvním a druhém roce.|Desetina z 1 000 Kč je 100 Kč. Druhý rok se ale počítá desetina z 1 100 Kč, tedy 110 Kč. Navíc se zhodnotila i první připsaná stovka.".split('\n')){
 const [ids,...guide]=row.split('|')
 for(const id of ids.split(','))guides[id]=guide
}
export function mountLab(main,id){
 const lab=labs[id]
 if(!lab)return
 const el=document.createElement('section')
 el.className='screenOnly liveMath'
 const [intro,tryIt,answer]=guides[id]
 el.innerHTML='<small>VYZKOUŠEJ SI</small><h2>'+lab.title+'</h2><p>'+intro+'</p><div class="liveTry"><b>Zkus to</b> '+tryIt+'</div><div class="liveGrid"><div class="livePicture"></div><div class="liveControls">'+lab.controls.map(([name,min,max,val,step=1])=>'<label>'+name+'<output>'+val+'</output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>').join('')+'<button type="button">Původní hodnoty</button></div></div><details><summary>Jak na to přijdu?</summary><p>'+answer+'</p></details>'
 const inputs=[...el.querySelectorAll('input')]
 function draw(){
 if([3,8,9,49,53,57,59,70].includes(id))inputs[1].max=inputs[0].value
 const values=inputs.map(input=>{input.previousElementSibling.textContent=f(+input.value);return +input.value})
 el.querySelector('.livePicture').innerHTML=lab.draw(...values,id)
 }
 el.oninput=draw
 el.querySelector('button').onclick=()=>{inputs.forEach((v,i)=>{v.max=lab.controls[i][2];v.value=v.defaultValue});draw()}
 main.querySelector('.lenPage section').after(el)
 draw()
}add([1,5,18],'Jak daleko je další celé číslo?',[['Počet setin',0,100,63]],n=>panel(many(10,i=>many(10,j=>box(71+18*j,15+18*i,16,16,i*10+j<n?P:'var(--faint)'))),n+' setin = '+f(n/100)+' ≈ '+Math.round(n/100)+' po zaokrouhlení na jednotky','Každá řada má deset setin, tedy jednu desetinu. Nastav 49 setin a pak přidej jednu. Přesně v polovině zaokrouhlujeme nahoru.'))
add([4],'Sestav římské číslo',[['Desítky',0,9,4],['Jednotky',1,9,9]],(a,b)=>{
 const t=['','X','XX','XXX','XL','L','LX','LXX','LXXX','XC'][a],u=['','I','II','III','IV','V','VI','VII','VIII','IX'][b]
 return panel(txt(90,45,a*10)+txt(230,45,b)+txt(90,85,t||'–',P)+txt(230,85,u,T)+line(90,110,160,144,P)+line(230,110,160,144,T)+txt(160,168,t+u),a*10+b+' = '+t+u,'Čti zvlášť desítky a jednotky. Vyzkoušej přechod ze tří na čtyři a z osmi na devět. Menší znak před větším se v těchto dvojicích odečítá.')
})
add([6],'Co zbyde po dělení?',[['Počet kusů',1,48,29],['Velikost skupiny',2,8,6]],(a,b)=>{
 const k=Math.floor(a/b),r=a%b
 return panel(many(a,j=>dot(39+j%12*22,48+38*Math.floor(j/12),j>=k*b?O:Math.floor(j/b)%2?T:P,7)),a+' = '+k+' · '+b+' + '+r,'Čti řádky zleva doprava. Fialová a zelená střídavě označují celé skupiny. Oranžové kusy zbyly. Přidej tolik kusů, aby vznikla další úplná skupina.')
})
add([13],'Posuň desetinnou čárku',[['Exponent',-4,4,2]],a=>panel(many(9,j=>line(32+j*32,80,32+j*32,106)+txt(32+j*32,124,j-4))+line(32,93,288,93)+dot(160+32*a,93,P,6)+txt(160,164,'exponent mocniny deseti'),'2,5 · 10^('+a+') = '+(2.5*10**a).toLocaleString('cs-CZ',{maximumFractionDigits:6}),'Každý krok doprava násobí hodnotu deseti, každý doleva ji dělí deseti. Záporný exponent nedělá z kladného čísla záporné.'))
add([20],'Slož trojboký hranol z vrstev',[['Základna trojúhelníku',2,8,6],height,['Délka hranolu',1,9,4]],(a,h,d)=>{
 const face=j=>[[32+14*j,176-6*j],[32+a*17+14*j,176-6*j],[32+14*j,176-13*h-6*j]]
 return panel(many(d+1,j=>poly(face(d-j),j===d?P:T))+many(3,j=>line(...face(0)[j],...face(d)[j],P)),
 'V = ('+a+' · '+h+' : 2) · '+d+' = '+f(a*h*d/2),'Fialové čelo má obsah '+f(a*h/2)+' čtverečních jednotek. Každý další díl délky přidává právě tolik krychlových jednotek.')
})
add([21],'Od mapy do terénu',[['Délka na mapě (cm)',1,10,5],['Tisíce v měřítku',1,50,25]],(a,b)=>panel(txt(160,26,'Mapa 1 ∶ '+f(b*1000))+many(11,j=>line(20+28*j,55,20+28*j,69)+txt(20+28*j,86,j))+line(20,51,20+28*a,51,P,6)+txt(160,130,'Skutečnost v metrech')+line(20,160,20+a*b*.56,160,T,6),a+' cm na mapě → '+f(a*b*10)+' m','Jeden centimetr zde odpovídá '+b*10+' metrům. Změň jen měřítko. Fialová trasa na mapě zůstane stejně dlouhá, zelená ukazuje skutečnou délku.'))
add([54],'Opakuj hody mincí',[['Počet hodů',1,100,20]],n=>{
 const flips=mind.slice(0,n),k=flips.filter(Boolean).length
 return panel(flips.map((v,j)=>dot(52+j%10*24,16+20*Math.floor(j/10),v?P:T,6)).join(''),k+' hlav ze '+n+' hodů ≈ '+f(100*k/n)+' %','Fialová je hlava, zelená druhá strana. Posouváním odkrýváš další hody ze stejné náhodné série. Po novém načtení stránky se série změní. Přesně 50 % není zaručeno.')
})
const mind=Array.from({length:100},()=>Math.random()<.5)
add([55,61],'Jak vzniká řada?',[['První hodnota',1,6,2],['Přírůstek',1,5,3]],(a,b)=>panel(many(6,j=>box(19+49*j,184-5*(a+b*j),36,5*(a+b*j),P)+txt(37+49*j,170-5*(a+b*j),a+b*j)),'Šestá hodnota = '+a+' + 5 · '+b+' = '+(a+5*b),'Mezi šesti sloupci je jen pět přechodů. Pro pořadí n dosadíš do výrazu '+a+' + (n − 1) · '+b+'.'))
add([58,65,71],'Stejná práce, jiný čas',[['Počet pomocníků',0,10,4]],a=>panel(many(10,j=>box(18+29*j,180-145/(j+1),22,145/(j+1),a===j+1?O:P)+txt(29+29*j,197,j+1)),a?'Čas = 24 : '+a+' ≈ '+f(24/a)+' h':'24 : 0 není definováno','Vodorovně je počet stejně rychlých pomocníků, výška ukazuje čas. Jeden potřebuje 24 hodin. Dvojnásobný počet zvládne dělitelnou práci za polovinu času. Pro nulu zlomek 24/x nedává smysl.'))
add([60],'Jak prudce trať stoupá?',[['Sklon (‰)',0,50,20]],a=>panel(line(20,180,300,180)+line(20,180,300,180-3*a,P,3)+line(300,180,300,180-3*a,T,4)+txt(160,197,'1 000 m')+txt(160,15,'Výška je pro názornost zvětšená'),a+' ‰ = '+f(a/10)+' %','Na kilometr vodorovné vzdálenosti trať vystoupá o '+a+' m. Přidej deset promile a sleduj, o kolik se změní procenta.'))
add([62,66],'Najdi správnou hodnotu x',[['Neznámá x',0,10,3],['Pravá strana',5,23,13]],(x,b,id)=>{
 let l=2*x+3
 return panel(txt(160,30,'2x + 3')+box(18,50,l*12,32,P)+box(18,112,b*12,32,T)+txt(160,169,'Pravá strana '+b),
 l+(l===b?' = ':l>b?' > ':' < ')+b,id===62?'Nastav stejně dlouhé pásy. Pro rovnici 2x + 3 = '+b+' vychází x = '+f((b-3)/2)+'. Posuvník nabízí jen celá čísla.':'Pro 2x + 3 ≤ '+b+' smí být fialový pás nejvýš stejně dlouhý jako zelený. Vyhovuje x ≤ '+f((b-3)/2)+'.')
})
add([69],'Co udělá úrok z úroků?',[['Roční úrok (%)',0,10,5],['Počet let',1,10,6]],(a,b)=>{
 const value=j=>1000*(1+a/100)**j
 return panel(many(b+1,j=>box(13+27*j,180-value(j)/16,18,value(j)/16,T)+txt(22+27*j,196,j)), 'Po '+b+' letech přibližně '+f(value(b))+' Kč','Vklad 1 000 Kč se každý rok násobí číslem '+f(1+a/100)+'. Sloupec 0 je začátek. Model nezahrnuje daně, poplatky ani průběžné zaokrouhlování.')
})
