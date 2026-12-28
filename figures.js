const blue='#305eb9',green='#087456',purple='#7241bb',pale='#e8e5f6'
function rect(x,y,w,h,fill){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
}
function label(x,y,t,fill='#251f42',size=15){
 return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+fill+'" font-size="'+size+'">'+t+'</text>'
}
function grid(x,y,paint){
 return Array.from({length:100},(_,i)=>rect(x+i%10*14,y+Math.floor(i/10)*14,13,13,paint(i))).join('')
}
function picture(id){
 switch(id){
 case 'U-003':{
  const x=88+120*Math.cos(66*Math.PI/180),y=144-120*Math.sin(66*Math.PI/180)
  return [174,`<path fill="#dbe7ff" d="M88 144H208A120 120 0 0 0 ${x} ${y}Z"/>
   <path fill="#b4efda" d="M88 144V24A120 120 0 0 1 ${x} ${y}Z"/>
   <path stroke="#30274e" stroke-width="2.5" d="M88 11V144H232 M88 144L${x} ${y} M88 129h15v15"/>
   <path stroke="${blue}" stroke-width="3" d="M208 144A120 120 0 0 0 ${x} ${y}"/>
   <path stroke="${green}" stroke-width="3" d="M88 24A120 120 0 0 1 ${x} ${y}"/>`+
   label(154,108,'66°',blue,19)+label(106,63,'α',green,19)+label(49,151,'90°')]
 }
 case 'U-023':
  return [116,label(150,21,'62′')+Array.from({length:62},(_,i)=>rect(11+i*4.5,35,3.8,28,i<60?blue:green)).join('')+
   '<path stroke="#696282" stroke-width="1.5" d="M11 70v5h266v-5M281 70l-10 15h-9"/>'+
   label(130,100,'60′ = 1°',blue,18)+label(250,91,'2′',green)]
 case 'U-002':{
  const a=270*(8+49/60+36/3600)/180,d=(270-a)/3
  return [125,label(150,20,'180°')+rect(15,35,a,36,purple)+rect(15+a,35,2*d,36,blue)+rect(15+a+2*d,35,d,36,green)+
   rect(14+a+d,35,2,36,'white')+[0,1,2].map(i=>label(15+a+(i+.5)*d,58,'γ','white',18)).join('')+
   `<path stroke="${blue}" d="M${15+a} 77v7h${2*d}v-7"/>`+label(15+a/2,94,'α',purple)+label(15+a+d,107,'β = 2γ',blue)+label(15+a+2.5*d,94,'γ',green)]
 }
 case 'P-005':
  return [102,label(150,22,'1 kg = 1 000 g')+[0,1,2,3].map(i=>rect(10+i*70,38,68,42,i===3?pale:purple)+label(44+i*70,64,'250 g',i===3?'#44356e':'white',14)).join('')]
 case 'P-009':
  return [182,grid(81,30,i=>i===19?purple:i<10?blue:'#b6cffc')+label(150,21,'10 m')+label(49,105,'10 m')+
   '<path stroke="#7241bb" d="M214 50h20"/>'+label(260,55,'1 m²',purple)]
 case 'P-001':
  return [166,grid(24,13,i=>i<10?blue:i<15?green:pale)+label(226,55,'10 %',blue,18)+label(226,84,'+ 5 %',green,18)+label(226,120,'= 15 %','#251f42',19)]
 }
}
export function illustration(id,caption){
 const [height,content]=picture(id)
 return `<figure><svg role="img" aria-label="${caption}" viewBox="0 0 300 ${height}">${content}</svg><figcaption>${caption}</figcaption></figure>`
}

const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
function diagram(height,content,caption){
 return `<figure><svg role="img" aria-label="${caption}" viewBox="0 0 300 ${height}">${content}</svg><figcaption>${caption}</figcaption></figure>`
}
export function stepPicture(id,step){
 switch(id+'-'+step){
 case 'U-003-1':
  return diagram(168,repeat(4,i=>`<path transform="rotate(${i*90} 150 84)" d="M150 84V8A76 76 0 0 1 226 84Z" fill="${i===0?green:'#dae5ff'}" stroke="white" stroke-width="2"/>`)+
   repeat(4,i=>label(150+(i%2?32:-32),i<2?58:121,'90°',i===1?'white':blue,17)),
   'Představ si, že se otočíš kolem dokola. Po každé čtvrtině otočky se zastav. Čtyřikrát tak opíšeš pravý úhel.')
 case 'U-023-3':
  return diagram(161,['Stupně','Minuty','Vteřiny'].map((t,i)=>label(60+94*i,18,t)).join('')+
   [['32°','14′','12″'],['7°','48′','35″'],['39°','62′','47″'],['40°','2′','47″']].map((row,r)=>row.map((v,i)=>
    rect(17+94*i,26+32*r,86,28,r===3?green:r===2?blue:pale)+label(60+i*94,46+r*32,v,r>=2?'white':'#251f42',17)).join('')).join('')+
   label(8,78,'+')+label(8,110,'='),
   'Čti po sloupcích. V modrém řádku je ještě 62 minut. Když 60 z nich vyměníš za stupeň, vlevo jeden stupeň přibude a uprostřed zůstanou dvě minuty.')
 case 'U-002-4':
  return diagram(128,repeat(3,i=>rect(5+i*79,8,74,62,pale)+label(42+i*79,29,'3′',blue,17)+
    repeat(3,j=>`<circle cx="${21+i*79+j*21}" cy="49" r="9" fill="${blue}"/>`))+
    rect(247,8,49,62,'#d2f3e8')+label(271,29,'1′',green,17)+'<circle cx="271" cy="49" r="9" fill="#087456"/>'+
    label(122,99,'3 × 3′ = 9′',blue,18)+label(270,99,'zbývá',green,14)+label(270,119,'1′',green,17),
    'Každá tečka představuje minutu. Spočítej modré tečky v každé ze tří skupin. Zelenou tečku ještě musíme rozdělit.')
 case 'U-002-5':
  return diagram(160,label(150,19,'60″ + 24″ = 84″')+repeat(3,i=>
   repeat(28,j=>rect(4+j*8,34+i*40,7,26,j<20?blue:green))+label(266,53+i*40,'28″','#251f42',18)),
   'Každá čárka je jedna vteřina. Z rozměněné minuty dostane každý řádek 20 modrých vteřin. Z původních 24 vteřin dostane ještě 8 zelených. Jeden řádek tedy znamená 20″ + 8″ = 28″.')
 case 'P-005-2':
  return diagram(134,repeat(3,i=>`<path d="M${6+98*i} 44q43 -43 86 0" fill="#ffe5aa"/><path d="M${6+98*i} 44h86q-6 34 -43 34t-43 -34" fill="${purple}"/>`+label(49+98*i,64,'250 g','white'))+
    label(150,112,'250 g + 250 g + 250 g = 750 g','#251f42',16),
    'Do každé misky jsme nasypali čtvrt kilogramu rýže. Počítáme jen rýži, samotné misky nevážíme.')
 case 'P-009-3':
  return diagram(169,repeat(9,i=>rect(8+49*(i%3),9+49*Math.floor(i/3),46,46,blue)+label(31+49*(i%3),37+49*Math.floor(i/3),'1 a','white'))+
   label(174,89,'+','#251f42',23)+rect(217,58,46,46,pale)+repeat(10,i=>rect(217,58+i*4.6,46,4,i<6?green:"#d2cbe9"))+
   label(240,45,'60 m²',green,16)+label(240,128,'6 × 10 m²',green,14),
   'Každý modrý čtverec představuje 100 m². Vpravo je stejně velký čtverec rozdělený na deset řad. Zelených je jen šest, tedy 60 m². Světlou část nepočítáme.')
 case 'P-001-1':{
  const face=(matrix,color)=>`<g transform="matrix(${matrix})">${repeat(100,i=>rect(i%10*10,Math.floor(i/10)*10,9.5,9.5,color))}</g>`
  return diagram(203,face('.46 -.34 0 1 177 48','#34447e')+face('1 0 0 1 77 48',blue)+
    face('1 0 .46 -.34 77 48',green)+label(127,171,'10 cm')+label(41,104,'10 cm')+label(258,24,'10 cm')+label(150,195,'10 vrstev po 100 kostičkách',green,15),
    'Zelená plocha ukazuje horní stranu první vrstvy. Je na ní 10 řad po 10 čtverečcích. Na modré přední straně můžeš spočítat, kolik takových vrstev leží nad sebou.')
 }
 default:return ''
 }
}
