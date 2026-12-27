export const categories=['Převody jednotek','Úhly','Geometrie']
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
  const decks=[[],[],[]]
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
  }
  return decks
}
export function game(names,track,bank){
  const ids=names.map((_,i)=>i)
  const players=names.map(name=>({name,pos:21,score:0,wins:0}))
  const s={players,round:1,target:[0,0,35,25,20][names.length],phase:'start',turn:0,log:'',serial:0}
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
    if(k<3)return ask(k)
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
      return ask(stage%3)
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
  function act(i,cmd,v,serial){
    if(!ids.includes(i)||serial!==s.serial)return false
    const p=players[i]
    if(cmd==='answer' && s.phase==='answer' && s.active.includes(i)&&!s.done.includes(i)&&typeof v==='string'&&v.length<=60){
      const norm=x=>x.toLowerCase().trim().replace(/[°′″:]/g,' ').trim().replace(/\s+/g,' ').replace(',','.')
      const a=norm(v),b=norm(drawn.result)
      const ok=a!==''&&(a===b||(/^\d+(\.\d+)?$/.test(a)&&Number(a)===Number(b)))
      answers.push({i,ok,time:Date.now()})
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
    }else if(cmd==='choose'&&s.phase==='choose'&&[0,1,2].includes(v))ask(v)
    else if(cmd==='next'&&s.phase==='result')next()
    else return false
    s.serial++
    return true
  }
  return {s,act}
}

