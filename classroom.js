import {colors,categories} from './engine.js?v=90'
const prefix='matisvet-class91-'
const random=()=>crypto.getRandomValues(new Uint32Array(1))[0]
function qrLink(url){
  const qr=new window.QRCode(5,0)
  qr.addData(url)
  qr.make()
  const n=qr.modules.length+8
  let path=''
  qr.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z'}))
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="540" height="540" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>')
}
let loading
function loadPeer(){
  if(window.Peer)return Promise.resolve()
  if(!loading)loading=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='peerjs.min.js'
    script.onload=resolve
    script.onerror=()=>{loading=null;reject()}
    document.head.append(script)
  })
  return loading
}
export function classroom({root,title,el,button,input,topics,start,answer,redraw,code}){
  let peer,active=true,paused=false,game=null,timer,turn=0,lastQuestion,room=code||'',members=[],draft='',lastTurn=-1
  const screen=text=>{title(text);return el(root,'div','','playBox gameSetup classBox')}
  function stop(){
    active=false
    clearTimeout(timer)
    peer?.destroy()
  }
  function failed(reason){
    if(!active)return
    stop()
    const box=screen('Třída')
    el(box,'p',reason)
    button(box,'Zkusit znovu',()=>location.reload(),'primary')
  }
  async function connect(teacher,nick){
    const box=screen(teacher?'Zakládám místnost…':'Připojuji se…')
    el(box,'p','Nech tuto stránku otevřenou.')
    timer=setTimeout(()=>failed('Spojení se nepodařilo. Ověř kód místnosti a připojení k internetu. Školní síť může blokovat přímé spojení.'),20000)
    try{
      await loadPeer()
      if(!active)return
      peer=new window.Peer(teacher?prefix+room:undefined,{debug:0})
      peer.on('error',e=>{
        if(!active)return
        if(teacher&&members.length&&['webrtc','peer-unavailable'].includes(e.type))return
        failed(e.type==='unavailable-id'?'Tento kód se už používá. Založ novou místnost.':'Místnost není dostupná. Ověř připojení a kód od učitele.')
      })
      peer.on('connection',c=>{if(teacher&&active)accept(c);else c.close()})
      peer.on('open',()=>{
        if(!active)return
        if(teacher){clearTimeout(timer);lobby()}
        else join(nick)
      })
    }catch{failed('Nepodařilo se spustit spojení. Zkontroluj internet a obnov stránku.')}
  }
  function join(nick){
    const key='class91-'+room
    let token
    try{token=sessionStorage.getItem(key)}catch{}
    if(!token)token=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
    const c=peer.connect(prefix+room,{reliable:true})
    c.on('open',()=>c.send({nick,token}))
    c.on('close',()=>failed('Učitel ukončil místnost nebo se přerušilo spojení. Pro návrat použij stejnou kartu prohlížeče.'))
    c.on('error',()=>failed('Spojení s tabulí se přerušilo.'))
    c.on('data',data=>{
      if(!active)return
      clearTimeout(timer)
      if(data.reject){failed(data.reject);return}
      try{sessionStorage.setItem(key,token);sessionStorage.setItem(key+'-nick',nick)}catch{}
      phone(data,c)
    })
  }
  function phone(data,c){
    const {name,phase,text,unit,can,done,score,paused,round,topics,winner,solution,correct,turn}=data
    const focused=root.querySelector('.answer')===document.activeElement
    if(turn!==lastTurn)draft=''
    lastTurn=turn
    const box=screen(name)
    el(box,'div','Místnost '+room+(round?' · Kolo '+round+' · Body '+score:''),'topicList')
    if(paused){el(box,'h3','Hra je pozastavená');return}
    if(!phase){el(box,'h3','Jsi ve hře!');el(box,'p',topics);el(box,'p','Počkej, až učitel spustí hru. Nezavírej tuto stránku.');return}
    if(phase==='won'){el(box,'h3','Vyhrává '+winner+'!');return}
    if(phase==='result'&&text){
      el(box,'h3',correct===null?'Výsledek':correct?'Správně!':'Tentokrát to nevyšlo.')
      el(box,'p',text)
      el(box,'output',solution)
      return
    }
    if(phase!=='answer'){el(box,'h3','Sleduj tabuli');return}
    el(box,'h3',text)
    if(!can){el(box,'p',done?'Odpověď je uložená. Počkej na ostatní.':'Tentokrát odpovídá jiný hráč.');return}
    const field=input(box,'Tvoje odpověď '+(unit||''),unit==='° ′ ″'?'Stupně minuty vteřiny':'Bez jednotky')
    field.className='answer'
    field.maxLength=60
    field.value=draft
    field.oninput=()=>draft=field.value
    if(focused)field.focus()
    const send=value=>{
      if(!c.open||field.disabled)return
      field.disabled=true
      c.send({turn,value})
    }
    const ok=button(box,'Odeslat odpověď',()=>{if(field.value.trim())send(field.value.trim());else field.focus()},'primary')
    field.onkeydown=e=>{if(e.key==='Enter')ok.click()}
    button(box,'Vzdát odpověď',()=>send(''))
  }
  function snapshot(i){
    const s=game
    const msg={name:members[i].name,phase:s?.phase,topics:topics().map(k=>categories[k]).join(' · '),paused,turn}
    if(!s)return msg
    msg.score=s.players[i].score
    msg.round=s.round
    if(s.phase==='won')msg.winner=s.players[s.turn].name
    if(s.q&&['answer','result'].includes(s.phase)){
      msg.text=s.q.text
      msg.unit=s.q.unit
      msg.done=s.done.includes(i)
      msg.can=s.active.includes(i)&&!msg.done
      if(s.phase==='result'){
        msg.solution=s.q.solution
        msg.correct=s.active.includes(i)?s.q.correct.includes(i):null
      }
    }
    return msg
  }
  function update(i){
    const m=members[i]
    if(!m?.conn?.open)return
    const msg=snapshot(i),encoded=JSON.stringify(msg)
    if(m.sent!==encoded){m.sent=encoded;m.conn.send(msg)}
  }
  function accept(c){
    let member
    const reject=reason=>{if(c.open)c.send({reject:reason})}
    c.on('data',data=>{
      if(!active||!data)return
      if(!member){
        if(typeof data.nick!=='string'||typeof data.token!=='string'||data.token.length>64||data.token.length<16)return
        const name=data.nick.trim().slice(0,18)
        if(!name)return reject('Vyplň přezdívku.')
        const returning=members.find(m=>m.token===data.token)
        if(returning){
          member=returning
          const old=member.conn
          member.conn=c
          member.sent=null
          if(old!==c)old?.close()
        }else{
          if(game)return reject('Hra už začala. Počkej na další partii.')
          if(members.length>=4)return reject('Ve třídě už hrají čtyři hráči.')
          if(members.some(m=>m.name.toLowerCase()===name.toLowerCase()))return reject('Tato přezdívka je obsazená. Vyber jinou.')
          member={name,token:data.token,conn:c}
          members.push(member)
        }
        if(game)redraw()
        else lobby()
        return
      }
      const i=members.indexOf(member)
      if(i<0||member.conn!==c)return
      if(!paused&&game?.phase==='answer'&&data.turn===turn&&typeof data.value==='string'&&data.value.length<=60){
        if(answer(i,data.value))return
      }
      member.sent=null
      update(i)
    })
    function lost(){
      if(!active||!member||member.conn!==c)return
      member.conn=null
      if(game)redraw()
      else{members=members.filter(m=>m!==member);lobby()}
    }
    c.on('close',lost)
    c.on('error',lost)
  }
  function lobby(){
    const box=screen('Hra ve třídě')
    root.querySelector('.sectionHead button').textContent='Zavřít místnost'
    const grid=el(box,'div','','classLobby')
    const link=new URL(location.href)
    link.search=''
    link.hash='trida-'+room
    const image=el(grid,'img')
    image.alt='QR kód pro připojení ke hře'
    image.src=qrLink(link.href)
    const info=el(grid,'div')
    el(info,'p','Načti QR kód fotoaparátem nebo na webu vyber Hra ve třídě a zadej kód.')
    el(info,'div',room,'classNumber')
    el(info,'small',link.host)
    el(box,'p',topics().map(k=>categories[k]).join(' · '),'topicList')
    el(box,'h3','Připojení hráči · '+members.length+' / 4')
    const list=el(box,'div','','classSeats')
    members.forEach((m,i)=>{
      const seat=el(list,'div',m.name)
      seat.style.borderColor=colors[i]
      const remove=button(seat,'×',()=>{
        members.splice(i,1)
        m.conn?.send({reject:'Učitel tě odebral z místnosti.'})
        m.conn=null
        lobby()
      })
      remove.setAttribute('aria-label','Odebrat hráče '+m.name)
      update(i)
    })
    if(members.length<2)el(box,'p','Pro spuštění potřebuješ alespoň dva hráče.')
    button(box,'Spustit hru',()=>start(members.map(m=>m.name)),'primary').disabled=members.length<2
  }
  function sync(s,header){
    game=s
    if(s.phase==='answer'&&s.q!==lastQuestion){lastQuestion=s.q;turn++}
    members.forEach((_,i)=>update(i))
    if(s.phase==='won')return
    const controls=el(header,'div','','classControls')
    button(controls,paused?'Obnovit hru':'Pozastavit',()=>{paused=!paused;redraw()})
    controls.append(header.querySelector('button'))
    if(paused){
      const box=el(root,'div','','playBox classBox')
      el(box,'h2','Hra je pozastavená')
      el(box,'p','Kód místnosti '+room)
      return true
    }
  }
  function responses(panel){
    const waiting=game.active.filter(i=>!game.done.includes(i))
    el(panel,'p','Odpovědi na telefonech · '+game.done.length+' / '+game.active.length,'topicList')
    el(panel,'p','Čekáme na '+waiting.map(i=>members[i].name+(members[i].conn?'':' (odpojeno)')).join(', '))
    button(panel,'Uzavřít odpovědi',()=>{
      if(confirm('Počítat zbývající odpovědi jako nevyplněné?'))waiting.forEach(i=>answer(i,''))
    })
  }
  function menu(){
    const box=screen('Hra ve třídě')
    if(!code){
      button(box,'Mám kód · připojit se jako hráč',()=>{form.scrollIntoView({block:'center'});pin.focus()})
      el(box,'h3','Učitel · tabule')
      el(box,'p','Vyber témata a nech stránku otevřenou. Na tabuli ovládáš hody, volby i přechod k další otázce. Hráči odpovídají na telefonech.')
      topics(box)
      button(box,'Založit místnost',()=>{room=String(100000+random()%900000);connect(true)},'primary')
    }
    const form=el(box,'div','','classJoin')
    el(form,'h3','Hráč · telefon')
    const pin=input(form,'Kód místnosti','Šest číslic')
    pin.maxLength=6
    pin.inputMode='numeric'
    pin.value=room
    const name=input(form,'Přezdívka na tabuli','Tvoje přezdívka')
    try{name.value=sessionStorage.getItem('class91-'+room+'-nick')||''}catch{}
    el(form,'small','Použij přezdívku místo celého jména. Připojení je přímé přes PeerJS. Kód sdílejte jen ve třídě.')
    const msg=el(form,'p')
    msg.setAttribute('role','status')
    const submit=button(form,'Připojit se',()=>{
      if(!/^\d{6}$/.test(pin.value.trim())){msg.textContent='Zadej šest číslic z tabule.';return}
      if(!name.value.trim()){msg.textContent='Zadej přezdívku.';return}
      room=pin.value.trim()
      history.replaceState(null,'','#trida-'+room)
      connect(false,name.value.trim())
    },'primary')
    name.onkeydown=e=>{if(e.key==='Enter')submit.click()}
  }
  menu()
  return {stop,sync,responses}
}
