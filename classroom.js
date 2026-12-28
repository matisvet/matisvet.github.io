import {colors,categories} from './engine.js?v=93'
function qrLink(url){
  const qr=new window.QRCode(6,0)
  qr.addData(url)
  qr.make()
  const n=qr.modules.length+8
  let path=''
  qr.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z'}))
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="540" height="540" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>')
}
export function classroom({root,title,el,button,input,topics,start,answer,redraw,code}){
  let active=true,paused=false,game=null,timer,turn=0,lastQuestion,room=code||'',members=[],draft='',lastTurn=-1
  const screen=text=>{title(text);return el(root,'div','','playBox gameSetup classBox')}
  const endpoint='https://matisvet-trida.cq8dbfgq5b.chatgpt.site/game'
  let secret='',teacher=false,connected=false,lastMessage='',kick,locking=false
  let failures=0,running=false,immediate=false,pendingAck={},sending=false
  const messages={
    full:'Místnost už má čtyři hráče.',started:'Hra už začala. Počkej na další partii.',
    name:'Tuto přezdívku nelze použít. Zkus jinou.',removed:'Připojení už není platné. Připoj se znovu.',
    missing:'Místnost skončila nebo kód nesouhlasí. Zkontroluj aktuální QR kód na tabuli.',
    denied:'Místnost je uzavřená.',changed:'Seznam hráčů se změnil.',turn:'Otázka se změnila.'
  }
  async function request(op,extra={},keepalive=false){
    const res=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',
      body:JSON.stringify({op,key:secret,code:room,...extra}),keepalive,signal:keepalive?undefined:AbortSignal.timeout(12000)})
    const data=await res.json()
    if(!res.ok)throw Object.assign(new Error(data.error),{kind:data.error})
    return data
  }
  function stop(){
    if(!active)return
    active=false
    clearTimeout(timer)
    window.removeEventListener('pagehide',onHide)
    if(teacher&&connected)request('close',{},true).catch(()=>{})
  }
  function onHide(e){if(!e.persisted&&teacher)stop()}
  function failed(reason){
    if(!active)return
    stop()
    const box=screen('Hra ve třídě')
    el(box,'p',reason)
    button(box,'Zkusit znovu',()=>location.reload(),'primary')
    if(!teacher)button(box,'Zadat jiný kód',()=>location.hash='trida')
  }
  function notify(message){
    let label=root.querySelector('.connectionNotice')
    if(!message){label?.remove();return}
    if(!label)label=el(root,'p','','connectionNotice topicList')
    label.textContent=message
    label.setAttribute('role','status')
  }
  function wake(){
    if(!active||!connected)return
    immediate=true
    if(!running){clearTimeout(timer);timer=setTimeout(loop,10)}
  }
  async function connect(isTeacher,nick){
    teacher=isTeacher
    screen(teacher?'Zakládám místnost…':'Připojuji se…')
    try{
      if(teacher){
        const created=await request('create')
        room=created.code
        secret=created.key
        if(!active){request('close').catch(()=>{});return}
        window.addEventListener('pagehide',onHide)
        lobby()
      }else{
        const store='class93-'+room
        try{secret=sessionStorage.getItem(store)||''}catch{}
        if(!secret)secret=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
        const joined=await request('join',{name:nick})
        if(!active)return
        try{sessionStorage.setItem(store,secret);sessionStorage.setItem(store+'-nick',nick)}catch{}
        const box=screen(nick)
        el(box,'p','Přihláška dorazila. Čekám na tabuli…')
        display(joined)
      }
      connected=true
      loop()
    }catch(e){failed(messages[e.kind]||'Internetový server neodpovídá. Zkontroluj připojení a zkus to znovu.')}
  }
  function display(data){
    if(!data.state||sending)return
    const next={...data.state}
    if(data.pending&&next.phase==='answer'){next.can=false;next.done=true}
    const encoded=JSON.stringify(next)
    if(lastMessage===encoded)return
    lastMessage=encoded
    phone(next,{open:true,send:async payload=>{
      sending=true
      try{
        const response=await request('answer',payload)
        sending=false
        if(active)display(response)
      }catch(e){
        sending=false
        lastMessage=''
        if(active)notify(e.kind==='turn'?'Otázka se změnila.':'Odeslání nepotvrzeno. Kontroluji spojení…')
      }
      wake()
    }})
  }
  async function loop(){
    if(!active||running)return
    running=true
    immediate=false
    try{
      if(teacher){
        const states=Object.fromEntries(members.map((m,i)=>[m.id,snapshot(i)]))
        const ack={...pendingAck},removing=kick,starting=locking
        const data=await request('sync',{states,ack,kick:removing,lock:starting})
        if(!active)return
        if(removing===kick)kick=undefined
        for(const [id,value] of Object.entries(ack))if(pendingAck[id]===value)delete pendingAck[id]
        const changed=data.players.map(m=>m.id+m.online).join()!==members.map(m=>m.id+m.online).join()
        members=data.players
        if(starting){locking=false;start(members.map(m=>m.name))}
        else if(changed){
          if(game)redraw()
          else lobby()
          immediate=true
        }
        if(game&&!paused){
          const answers=members.map((m,i)=>({i,id:m.id,a:m.pending})).filter(m=>m.a).sort((a,b)=>a.a.at-b.a.at)
          for(const {a,i,id} of answers){
            pendingAck[id]=a.id
            if(game.phase==='answer'&&a.turn===turn)answer(i,a.value,a.at)
            immediate=true
          }
        }
      }else{
        const data=await request('poll')
        if(!active)return
        display(data)
      }
      failures=0
      notify('')
    }catch(e){
      if(!active)return
      if(e.kind==='changed'){locking=false;lobby();immediate=true}
      else if(messages[e.kind])return failed(messages[e.kind])
      else if(++failures>=2)notify('Spojení vypadlo. Pokouším se znovu připojit…')
    }finally{
      running=false
      if(active)timer=setTimeout(loop,failures?Math.min(5000,1000*failures):immediate?40:teacher?650:800)
    }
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
  function lobby(){
    const box=screen('Hra ve třídě')
    root.querySelector('.sectionHead button').textContent='Zavřít místnost'
    const grid=el(box,'div','','classLobby')
    const link=new URL(location.href)
    link.search='?v=93'
    link.hash='trida-'+room
    const image=el(grid,'img')
    image.alt='QR kód pro připojení ke hře'
    image.src=qrLink(link.href)
    const info=el(grid,'div')
    el(info,'p','Načti QR kód fotoaparátem nebo na webu vyber Hra ve třídě a zadej kód.')
    el(info,'div',room,'classNumber')
    el(info,'small',link.host+' · data i Wi-Fi')
    el(box,'p',topics().map(k=>categories[k]).join(' · '),'topicList')
    el(box,'h3','Připojení hráči · '+members.length+' / 4')
    const list=el(box,'div','','classSeats')
    members.forEach((m,i)=>{
      const seat=el(list,'div',m.name+(m.online?'':' · offline'))
      seat.style.borderColor=colors[i]
      const remove=button(seat,'×',()=>{
        if(locking||kick)return
        kick=m.id
        remove.disabled=true
        wake()
      })
      remove.setAttribute('aria-label','Odebrat hráče '+m.name)
    })
    if(members.length<2)el(box,'p','Pro spuštění potřebuješ alespoň dva hráče.')
    button(box,'Spustit hru',()=>{if(!kick&&!locking){locking=true;lobby();wake()}},'primary').disabled=locking||members.length<2||members.some(m=>!m.online)
  }
  function sync(s,header){
    game=s
    if(s.phase==='answer'&&s.q!==lastQuestion){lastQuestion=s.q;turn++}
    wake()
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
    el(panel,'p','Čekáme na '+waiting.map(i=>members[i].name+(members[i].online?'':' (odpojeno)')).join(', '))
    button(panel,'Uzavřít odpovědi',()=>{
      if(confirm('Počítat zbývající odpovědi jako nevyplněné?'))waiting.forEach(i=>answer(i,''))
    })
  }
  function menu(){
    const box=screen('Hra ve třídě')
    el(box,'p','Přes internet · mobilní data i Wi-Fi','topicList')
    if(!code){
      button(box,'Mám kód · připojit se jako hráč',()=>{form.scrollIntoView({block:'center'});pin.focus()})
      el(box,'h3','Učitel · tabule')
      el(box,'p','Vyber témata a nech stránku otevřenou. Na tabuli ovládáš hody, volby i přechod k další otázce. Hráči odpovídají na telefonech.')
      topics(box)
      button(box,'Založit místnost',()=>{connect(true)},'primary')
    }
    const form=el(box,'div','','classJoin')
    el(form,'h3','Hráč · telefon')
    const pin=input(form,'Kód místnosti','Šest číslic')
    pin.maxLength=6
    pin.inputMode='numeric'
    pin.value=room
    const name=input(form,'Přezdívka na tabuli','Tvoje přezdívka')
    try{name.value=sessionStorage.getItem('class93-'+room+'-nick')||''}catch{}
    el(form,'small','Použij přezdívku místo celého jména. Přezdívku a odpovědi přenáší herní server. Kód sdílejte jen ve třídě.')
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
