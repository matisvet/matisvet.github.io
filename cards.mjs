export function parseCard(id, text) {
  const [title, question, method, result] = text.trim().split(/^## (?:Zadání|Postup|Výsledek)\s*$/m).map(s => s.trim())
  if (!title.startsWith('# ') || !question || !method || !result) throw Error('Chyba v kartičce ' + id)
  const steps = method.split(/^\d+\. +/m).slice(1).map(s => s.trim().split(/\n\s*/))
  if (!steps.length) throw Error('Chybí postup ' + id)
  return {id, title:title.slice(2), question, steps, result}
}

// QR verze 3, vysoká korekce chyb, volný střed 7 × 7 pro logo.
export function qrDrawing(id) {
  const qr = new globalThis.QRCode(3,2)
  qr.addData(id)
  qr.make()
  let d=''
  qr.modules.forEach((row,y)=>row.forEach((dark,x)=>{
    if (dark && (Math.abs(x-14)>3 || Math.abs(y-14)>3)) d+='M'+x+' '+y+'h1v1h-1Z'
  }))
  const color=id.startsWith('U-') ? '#005B20' : '#A67700'
  return '<path transform="translate(338 956) scale(12)" fill="#151524" d="'+d+'"/><g transform="translate(510 1129) rotate(-9) scale(1.02)"><path d="M-25 21V-19L-5 19 14 -19H29" stroke="'+color+'" fill="none" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M15 19V2" stroke="'+color+'" fill="none" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/></g>'
}

export function makeQR(id) {
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="444" height="444" viewBox="290 908 444 444"><rect x="290" y="908" width="444" height="444" fill="white"/>'+qrDrawing(id)+'</svg>'
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
