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

// Angles are measured counterclockwise from the right, in degrees.
const colors=[blue,green,purple,'#9b4e14','#8a2967']
function point(x,y,r,angle){
 const rad=angle*Math.PI/180
 return [x+r*Math.cos(rad),y-r*Math.sin(rad)]
}
const line=(a,b,color='#2b2450',width=2)=>`<path d="M${a}L${b}" stroke="${color}" stroke-width="${width}"/>`
const wedge=(x,y,r,start,size,color)=>`<path d="M${x},${y} L${point(x,y,r,start)} A${r} ${r} 0 ${size>180?1:0} 0 ${point(x,y,r,start+size)} Z" fill="${color}" stroke="white" stroke-width="1"/>`
function dms(x){
 const s=Math.round(x*3600),m=Math.floor(s/60)%60
 return Math.floor(s/3600)+'°'+(m||s%60?' '+m+'′':'')+(s%60?' '+s%60+'″':'')
}
function strip(parts,labels,caption){
 let x=6
 const scale=288/parts.reduce((s,n)=>s+n,0)
 const body=parts.map((count,i)=>{
  const w=count*scale
  const segment=rect(x,10,w,44,colors[i])+repeat(count,j=>line([x+j*scale,10],[x+j*scale,54],'white',1.5))+label(x+w/2,76,labels[i],colors[i],16)
  x+=w
  return segment
 }).join('')
 return diagram(88,body,caption)
}
function angular(values){
 const total=values.reduce((s,v)=>s+v,0)
 const cy=total>180.00001?83:85
 let start=0
 const drawing=values.map((v,i)=>{
  const content=wedge(84,cy,76,start,v,colors[i])+rect(171,13+i*29,12,12,colors[i])+label(244,24+i*29,dms(v),colors[i],14)
  start+=v
  return content
 }).join('')
 return diagram(total>180.00001?168:Math.max(98,values.length*29+12),drawing+line([84,cy],[167,cy])+line([84,cy],point(84,cy,82,total)),values.length===1?'Úhel měří '+dms(total)+'. Sleduj rozevření od vodorovného ramene směrem nahoru.':'Začni na pravém vodorovném rameni a postupuj proti směru hodinových ručiček. Barevné části dohromady měří '+dms(total)+'.')
}
function flow([a,op,b,a2,b2]){
 const reverse=op.replace(/[×:]/,c=>c==='×'?':':'×')
 const item=(x,y,t,color)=>rect(x,y,105,38,color)+label(x+52.5,y+24,t,'white',Math.min(16,164/t.length))
 const arrow=(x,y,d,t)=>line([x,y],[x+68*d,y])+line([x+68*d,y],[x+61*d,y-5])+line([x+68*d,y],[x+61*d,y+5])+label(150,y-10,t,purple,15)
 const top=item(2,12,a,blue)+item(193,12,b,green)+arrow(116,37,1,op)
 if(a2)return diagram(112,top+item(2,68,a2,blue)+item(193,68,b2,green)+arrow(116,93,1,op),'Za patnáctkrát delší čas ujede vlak při stejné průměrné rychlosti patnáctkrát delší dráhu.')
 return diagram(88,top+arrow(184,78,-1,reverse),op==='='?'Obě jednotky jsou stejně velké. Počet se nezmění.':'Horní šipka ukazuje převod zleva doprava. Spodní šipkou se můžeš vrátit a zkontrolovat výsledek.')
}
export function lessonPicture([kind,...data]){
 const [a,b]=data
 switch(kind){
 case 'flow':return flow(data)
 case 'parts':return strip(...data)
 case 'arc':return angular(data)
 case 'scale':return diagram(102,
  [0,1,2].map((i)=>rect(6+103*i,30,82,39,colors[i])+label(47+103*i,55,['1°','60′','3 600″'][i],'white',17)).join('')+
  label(98,55,'=')+label(201,55,'=')+label(98,20,'× 60',blue)+label(201,20,'× 60',green)+label(98,91,': 60',blue)+label(201,91,': 60',green),
  'Všechny tři zápisy označují stejný úhel. Zleva doprava násobíme po každém kroku šedesáti. Zprava doleva šedesáti dělíme.')
 case 'percent':return diagram(166,grid(16,13,i=>i<10?blue:i<15?green:pale)+label(226,49,'1 políčko')+label(226,73,a,purple)+label(226,107,'10 % + 5 %',blue)+label(226,134,'= 15 %',green,18),'Deset modrých a pět zelených políček tvoří patnáct setin celku.')
 case 'cross':return diagram(188,wedge(150,94,67,0,a,blue)+wedge(150,94,67,180,a,green)+line([12,94],[288,94])+line(point(150,94,88,a),point(150,94,88,a+180))+label(44,23,dms(a),blue)+label(255,176,dms(a),green),'Každé rameno pokračuje přes průsečík na opačnou stranu. Barevné úhly leží proti sobě a jsou stejně velké.')
 case 'sameSide':{
  const x=150-35/Math.tan(a*Math.PI/180),z=300-x
  return diagram(182,wedge(x,126,37,0,a,blue)+wedge(z,56,37,180+a,180-a,green)+line([18,56],[282,56])+line([18,126],[282,126])+line(point(x,126,52,a+180),point(z,56,52,a))+label(236,33,dms(180-a),green)+label(215,157,dms(a),blue),'Oba úhly jsou mezi rovnoběžkami napravo od příčky. Jejich součet je 180°.')
 }
 case 'parallel':{
  const x=150-35/Math.tan(a*Math.PI/180),z=300-x
  return diagram(182,wedge(x,126,37,0,a,blue)+wedge(z,56,37,b?180:0,a,green)+line([30,56],[270,56])+line([30,126],[270,126])+line(point(x,126,52,a+180),point(z,56,52,a))+label(52,30,dms(a),green)+label(250,158,dms(a),blue),b?'Obě barevné části jsou mezi přímkami, každá na jiné straně příčky.':'U obou průsečíků je barevná část ve stejné poloze vůči příčce i vodorovné přímce.')
 }
 case 'clock':{
  const size=Math.abs(a-b)
  return diagram(200,wedge(150,100,66,90-Math.max(a,b),size, '#cfc5ff')+
   repeat(60,i=>line(point(150,100,i%5?92:87,90-6*i),point(150,100,96,90-6*i),i%5?'#b9b1d5':purple,1.8))+
   repeat(12,i=>{const [x,y]=point(150,100,76,90-30*i);return label(x,y+5,String(i||12),'#322653',14)})+
   line([150,100],point(150,100,44,90-a),blue,5)+line([150,100],point(150,100,65,90-b),green,3),
   (b===138?'Modrá značka je začátek pohybu, zelená poloha po 23 minutách.':'Modrá ručička ukazuje hodiny a zelená minuty.')+' Vybarvený úhel měří '+dms(size)+'.')
 }
 case 'poly':{
  const pt=i=>point(150,102,77,90-i*360/a)
  return diagram(205,repeat(a,i=>line(pt(i),pt(i+1),blue,2.4))+(a===5?line(pt(0),pt(2),green,3)+label(150,17,'A')+label(242,82,'B')+label(208,181,'C')+label(92,181,'D')+label(58,82,'E'):''),
   a===5?'Zelená úhlopříčka AC oddělí trojúhelník ABC. Hledáme roh mezi AB a AC.':'Při cestě po obvodu počítej, kolikrát na rohu změníš směr. Každé otočení je stejně velké.')
 }
 }
}

export function helperPicture(title,lines){
 const groups={
  'Rozděl první hodnotu na poloviny':[2,1,'Vybarvená polovina je jedna ze dvou stejně velkých částí.'],
  'Vezmi čtvrtinu druhé hodnoty':[4,1,'Vybarvená čtvrtina je jeden ze čtyř dílů druhé hodnoty.'],
  'Rozděl celý součet':[3,1,'Pruh představuje celý součet. Vybarvený díl ukazuje třetinu.'],
  'Najdi jeden díl':[4,1,'Otazník označuje jeden ze čtyř stejných dílů zbytku.'],
  'Vytvoř dvojnásobek':[2,2,'Dva stejně velké díly vedle sebe tvoří dvojnásobek.']
 }
 const group=groups[title]
 if(!group)return ''
 const [n,filled,caption]=group
 const [expr,value]=lines[0].split(' = ')
 if(!value)return ''
 const doubling=title==='Vytvoř dvojnásobek'
 const whole=doubling?value:expr.split(' : ')[0]
 const part=doubling?expr.split(' × ')[1]:value
 const w=280/n
 return diagram(108,label(150,22,whole,purple,17)+
  repeat(n,i=>rect(10+w*i,33,w-2,33,i<filled?green:pale))+
  line([10+w/2,67],[10+w/2,76],green)+
  label(Math.max(69,10+w/2),96,part,green,16),caption)
}
