export const categories=['Převody jednotek','Úhly','Geometrie','Procenta','Zlomky','Rovnice','Poměry','Mocniny a odmocniny']
export const events=['Šťastný den','Druhá šance','Vlastní volba','Dvojnásobek','Chyba ve výpočtu','Zapomenutý vzorec','Krok zpět','Matematický souboj','Společná výzva','Riskuj','Výměna pozic','Pomoc spoluhráče']
export const colors=['#d22d54','#2560eb','#00815c','#a13dc5']
const die=()=>1+Math.floor(Math.random()*6)
function shuffle(list){
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
}
export function questions(cards){
  const decks=categories.map(()=>[])
  function add(k,d,text,result,unit='',hint=''){
    decks[k].push({k,d,text,result:String(result).replace('.',','),unit,hint})
  }
  const results=[4200,11,4375,850,750,8.75,'ostrý','57 3 28',24,'18 34 23','10 51 38','32 14 12']
  const units=['cm³','h','mg','mm','g','min','','° ′ ″','°','° ′ ″','° ′ ″','° ′ ″']
  results.forEach((v,i)=>{
    const card=cards.get((i<6?'P':'U')+'-00'+(i%6+1))
    if(card)add(i<6?0:1,[3,1,3,1,1,2,1,3,1,3,2,3][i],card.question,v,units[i],card.steps.map(s=>s.join(' ')).join('\n'))
  })
  for(let n=2;n<=21;n++){
    add(0,1,'Kolik minut je '+n+' hodin?',60*n,'min','Hodina má 60 minut.')
    add(0,2,'Převeď '+n+' dm² na cm².',100*n,'cm²','1 dm² = 100 cm².')
    add(0,3,'Cyklista jede rychlostí '+(3.6*n).toFixed(1).replace('.',',')+' km/h. Kolik metrů ujede za 12 sekund?',12*n,'m','Vyděl rychlost 3,6 a potom ji vynásob 12.')
    add(1,1,'Úhel '+(3*n)+'° doplň do pravého úhlu.',90-3*n,'°','Odečti známý úhel od 90°.')
    add(1,2,'Dva úhly trojúhelníku měří '+(2*n+10)+'° a 48°. Urči třetí úhel.',122-2*n,'°','Od 180° odečti oba známé úhly.')
    add(1,3,'Jeden úhel trojúhelníku měří '+(3*n)+'°. Druhý je dvojnásobkem třetího. Urči třetí úhel.',60-n,'°','Od 180° odečti první úhel a zbytek vyděl třemi.')
    add(2,1,'Krychle má hranu '+n+' cm. Jaký je její povrch?',6*n*n,'cm²','Sečti obsahy šesti stejných čtverců.')
    add(2,2,'Kvádr má objem '+(12*n)+' cm³. Podstava měří 3 cm × 4 cm. Urči výšku.',n,'cm','Vyděl objem obsahem podstavy 12 cm².')
    add(2,3,'Z kvádru o rozměrech '+(n+2)+' × 5 × 4 cm vyřízneme krychli o hraně 2 cm. Jaký objem zbude?',20*(n+2)-8,'cm³','Od součinu tří rozměrů odečti objem krychle 8 cm³.')
    add(3,1,'Kolik je 10 % z '+n*30+'?',3*n,'','Deset procent je desetina. Vyděl '+30*n+' deseti.')
    add(3,2,'Batoh za '+n*80+' Kč zlevnil o 25 %. Kolik stojí po slevě?',60*n,'Kč','Čtvrtina ceny je '+20*n+' Kč. Odečti ji od původní ceny.')
    add(3,3,'Po zdražení o 20 % stojí kniha '+n*48+' Kč. Jaká byla původní cena?',40*n,'Kč','Nová cena odpovídá 120 %. Vyděl ji šesti a vynásob pěti, abys získal 100 %.')
    add(4,1,'Kolik je jedna třetina z '+n*9+'?',3*n,'','Celek rozděl na tři stejné části.')
    add(4,2,'Kolik minut tvoří tři čtvrtiny z '+n*8+' minut?',6*n,'min','Jedna čtvrtina je '+n*2+' minut. Vezmi ji třikrát.')
    add(4,3,'Dvě pětiny cesty měří '+n*4+' km. Kolik kilometrů ještě zbývá po ujití těchto dvou pětin?',n*6,'km','Pětina měří '+n*2+' km. Zbývají tři pětiny.')
    add(5,1,'Najdi x, když x + 7 = '+(n+7)+'.',n,'','Od obou stran odečti 7.')
    add(5,2,'Vyřeš rovnici 4x − 5 = '+(4*n-5)+'.',n,'','Přičti 5 k oběma stranám a výsledek vyděl čtyřmi.')
    add(5,3,'Najdi x v rovnici 3(x + 4) = x + '+(2*n+12)+'.',n,'','Po roznásobení máš vlevo 3x + 12. Odečti x a 12 na obou stranách. Získáš 2x = '+2*n+'.')
    add(6,1,'Sirup a voda jsou v poměru 1 ∶ 4. Kolik ml vody patří k '+10*n+' ml sirupu?',40*n,'ml','Vody je čtyřikrát více než sirupu.')
    add(6,2,'Rozděl '+n*15+' Kč v poměru 2 ∶ 3. Kolik korun tvoří menší část?',6*n,'Kč','Pět stejných dílů dohromady tvoří celek. Jeden má hodnotu '+3*n+' Kč. Vezmi dva.')
    add(6,3,'Délky tří stuh jsou v poměru 2 ∶ 3 ∶ 7. Nejdelší je o '+5*n+' cm delší než nejkratší. Kolik cm měří všechny dohromady?',12*n,'cm','Rozdíl je 7 − 2 = 5 dílů. Jeden díl měří '+n+' cm. Sečti 2 + 3 + 7 dílů.')
    add(7,1,'Vypočti '+n+'².',n*n,'','Druhá mocnina znamená '+n+' · '+n+'.')
    add(7,2,'Vypočti √'+(n*n)+' + 3².',n+9,'','Nejdřív odmocni první číslo, protože '+n+' · '+n+' = '+n*n+'. Pak přičti 9.')
    add(7,3,'Urči hodnotu výrazu '+(n+1)+'² − '+n+'².',2*n+1,'','Rozdíl čtverců je součin rozdílu a součtu základů. Rozdíl je 1 a součet je '+(2*n+1)+'.')
  }
  return decks
}
export function game(names,track,bank,selected=[0,1,2]){
  if(!Array.isArray(selected)||!selected.length||selected.length>4||new Set(selected).size!==selected.length||selected.some(k=>!Number.isInteger(k)||!bank[k]?.length))throw new Error('Neplatný výběr kategorií')
  const topics=[...selected]
  const classic=topics.join(',')==='0,1,2'
  let mix=[]
  const ids=names.map((_,i)=>i)
  const players=names.map(name=>({name,pos:21,score:0,wins:0}))
  const s={players,topics,round:1,target:[0,0,35,25,20][names.length],phase:'start',turn:0,log:'',serial:0}
  let starters=ids,first,turns=0,ending=false,extra=false,event=-1,partner,queue=[],drawn,answers=[],finals,stage=0
  const decks=bank.map(()=>[])
  function owner(i){return s.turn===i}
  function points(i,v){
    const p=players[i]
    p.score=Math.max(0,p.score+v)
    if(p.score>=s.target)ending=true
    s.log+=' · '+p.name+' '+(v>0?'+':'')+v
  }
  function finish(){s.phase='result'}
  function ask(k){
    if(!decks[k].length)decks[k]=shuffle([...bank[k]])
    drawn=decks[k].pop()
    const {text,unit,d}=drawn
    s.q={text,unit,d,k}
    s.active=finals || (event===7?[s.turn,partner]:event===11||[2,3,9].includes(event)?[s.turn]:ids)
    s.done=[]
    answers=[]
    s.phase='answer'
  }
  function land(){
    const k=track[players[s.turn].pos][2]
    if(k===4){s.log+=' · START';return finish()}
    if(k<3){
      if(classic)return ask(k)
      if(!mix.length)mix=shuffle([...topics])
      return ask(mix.pop())
    }
    if(!queue.length)queue=shuffle(Array.from({length:36},(_,i)=>i%12))
    event=queue.pop()
    s.log+=' · '+events[event]
    s.event=event
    if([0,4,5].includes(event)){points(s.turn,event===0?2:event===4?-1:-2);return finish()}
    if(event===1){extra=true;return finish()}
    if(event===6){players[s.turn].pos=(players[s.turn].pos+33)%36;event=s.event=-1;return land()}
    s.phase=[7,10,11].includes(event)?'partner':'choose'
  }
  function next(){
    event=s.event=-1
    s.q=null
    if(finals){
      const winner=finals.find(i=>players[i].wins>=2)
      if(winner!==undefined){s.turn=winner;s.phase='won';return}
      s.log='Rozhodující souboj'
      return ask(topics[stage%topics.length])
    }
    if(!extra){
      turns++
      s.turn=(s.turn+1)%players.length
      if(s.turn===first && turns){
        if(ending){
          const best=Math.max(...players.map(p=>p.score))
          finals=ids.filter(i=>players[i].score>=Math.min(best,s.target))
          s.finalists=finals
          if(finals.length===1){s.turn=finals[0];s.phase='won';return}
          s.turn=finals[0]
          return next()
        }
        s.round++
      }
    }
    extra=false
    s.phase='roll'
    s.log=''
  }
  function settle(){
    const correct=answers.filter(a=>a.ok)
    const t=s.turn,ok=correct.some(a=>a.i===t)
    const fastest=correct.filter(a=>a.time-correct[0].time<=150)
    const earned=[]
    const award=(i,v)=>{points(i,v);earned.push(i)}
    if(finals){
      if(fastest.length===1){
        const i=fastest[0].i
        players[i].wins++
        s.log+=' · '+players[i].name+' +1'
        stage++
        if(stage===3 && !finals.some(j=>players[j].wins===2)){
          finals=finals.filter(j=>players[j].wins)
          s.finalists=finals
        }
      }else s.log+=' · Nová otázka ze stejné kategorie'
    }else if(event===7)fastest.forEach(a=>award(a.i,2))
    else if(event===8)correct.forEach(a=>award(a.i,1))
    else if(event===9)award(t,ok?3:-1)
    else if(event===11){if(ok){award(t,1);award(partner,1)}}
    else if(ok)award(t,drawn.d*(event===3?2:1))
    else if(correct.length)award(correct[0].i,Math.max(1,drawn.d-1))
    if(!finals&&!earned.length)s.log+=' · Bez bodů'
    if(!correct.length)decks[drawn.k].unshift(drawn)
    s.q.solution=drawn.unit==='° ′ ″'?drawn.result.replace(/^(\d+) (\d+) (\d+)$/,'$1° $2′ $3″'):drawn.result+' '+drawn.unit
    s.q.hint=drawn.hint
    s.q.correct=correct.map(a=>a.i)
    finish()
  }
  function act(i,cmd,v,serial,at=Date.now()){
    if(!ids.includes(i)||serial!==s.serial)return false
    const p=players[i]
    if(cmd==='answer' && s.phase==='answer' && s.active.includes(i)&&!s.done.includes(i)&&typeof v==='string'&&v.length<=60){
      const norm=x=>x.toLowerCase().trim().replace(/[°′″:]/g,' ').trim().replace(/\s+/g,' ').replace(',','.')
      const a=norm(v),b=norm(drawn.result)
      const ok=a!==''&&(a===b||(/^\d+(\.\d+)?$/.test(a)&&Number(a)===Number(b)))
      answers.push({i,ok,time:at})
      s.done.push(i)
      if(s.done.length!==s.active.length)return true
      settle()
    }else if(!owner(i))return false
    else if(cmd==='roll'&&s.phase==='start'){
      const rolls=starters.map(die)
      s.log=starters.map((j,k)=>players[j].name+' '+rolls[k]).join(' · ')
      starters=starters.filter((j,k)=>rolls[k]===Math.max(...rolls))
      if(starters.length===1){s.turn=first=starters[0];s.phase='roll'}
      else s.log+=' · Shoda, házíme znovu.'
    }else if(cmd==='roll'&&s.phase==='roll'){
      s.die=die()
      s.log=p.name+' · Hod '+s.die
      p.pos=(p.pos+s.die)%36
      land()
    }else if(cmd==='partner'&&s.phase==='partner'&&ids.includes(v)&&v!==i){
      partner=v
      s.log+=' · '+players[v].name
      if(event===10){[p.pos,players[v].pos]=[players[v].pos,p.pos];finish()}
      else s.phase='choose'
    }else if(cmd==='choose'&&s.phase==='choose'&&topics.includes(v))ask(v)
    else if(cmd==='next'&&s.phase==='result')next()
    else return false
    s.serial++
    return true
  }
  function respond(correct){
    if(s.phase!=='answer')return false
    return act(1,'answer',correct?drawn.result:'',s.serial)
  }
  return {s,act,respond}
}

