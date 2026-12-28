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
