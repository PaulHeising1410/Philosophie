(function(){
'use strict';
const C=window.COURSE,R=C.REVIEW;
const st=Store.open('review',{points:0,bestStreak:0,quizBest:0,tfBest:0,memBest:0,boxes:{}});
const $=function(s,r){return (r||document).querySelector(s);};
const $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
const esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=b[i];b[i]=b[j];b[j]=t;}return b;}
const stage=$('#stage');
const activeUnits=C.UNITS.filter(function(u){return u.active;});
let sel=new Set(activeUnits.map(function(u){return u.n;}));
let timers=[],ticker=null;
function clearTimers(){timers.forEach(clearTimeout);timers=[];if(ticker){clearInterval(ticker);ticker=null;}}
function pool(k){return R[k].filter(function(x){return sel.has(x.u);});}
function empty(){stage.innerHTML='<p class="hint">Für dieses Spiel sind mit der aktuellen Auswahl noch nicht genug Inhalte da. Wähle mehr Einheiten aus oder schalte weitere Einheiten frei.</p>';}

/* ----- Kopf: Werte und Auswahl ----- */
function renderStats(){
  const mb=st.get('memBest');
  $('#stats').innerHTML=
    '<div class="stat"><b>'+(st.get('points')||0)+'</b><span>Punkte</span></div>'
   +'<div class="stat"><b>'+(st.get('bestStreak')||0)+'</b><span>Längste Serie</span></div>'
   +'<div class="stat"><b>'+(st.get('tfBest')||0)+'</b><span>Sprint-Rekord</span></div>'
   +'<div class="stat"><b>'+(mb?mb:'–')+'</b><span>Memory (wenigste Züge)</span></div>';
}
function renderScope(){
  const sc=$('#scope');
  if(activeUnits.length<2){sc.textContent='Stoff: '+activeUnits.map(function(u){return 'Einheit '+u.n+' ('+u.t+')';}).join(', ')+'. Mit jeder freigeschalteten Einheit kommen neue Fragen dazu.';return;}
  sc.innerHTML='<span>Stoff:</span>'+activeUnits.map(function(u){
    return '<label><input type="checkbox" data-u="'+u.n+'" '+(sel.has(u.n)?'checked':'')+'> Einheit '+u.n+'</label>';
  }).join('');
  $$('input[data-u]',sc).forEach(function(i){i.addEventListener('change',function(){
    if(i.checked)sel.add(+i.dataset.u);else sel.delete(+i.dataset.u);
    if(!sel.size){sel.add(+i.dataset.u);i.checked=true;}
  });});
}
function addPoints(n){st.set('points',(st.get('points')||0)+n);renderStats();}
renderStats();renderScope();

/* ----- Blitzquiz ----- */
function quiz(){
  const qs=shuffle(pool('quiz')).slice(0,10);
  if(qs.length<3){empty();return;}
  let i=0,score=0,streak=0,best=0,pts=0;const wrong=[];
  function show(){
    const q=qs[i];
    const idx=shuffle(q.o.map(function(_,k){return k;}));
    stage.innerHTML='<div class="hud"><span>Frage '+(i+1)+' von '+qs.length+'</span><span>Serie: '+streak+'</span><span>'+pts+' Punkte</span></div>'
      +'<div class="pbar" aria-hidden="true"><i style="width:'+Math.round(i/qs.length*100)+'%"></i></div>'
      +'<p class="qtext">'+q.q+'</p><div class="opts">'+idx.map(function(k){return '<button type="button" class="opt" data-k="'+k+'">'+q.o[k]+'</button>';}).join('')+'</div>'
      +'<div class="fb" hidden></div><div class="actions"><button class="btn primary" type="button" id="nx" hidden></button></div>';
    $$('.opt',stage).forEach(function(b){b.addEventListener('click',function(){answer(q,+b.dataset.k);});});
  }
  function answer(q,k){
    const btns=$$('.opt',stage);
    btns.forEach(function(b){b.disabled=true;const bk=+b.dataset.k;if(bk===q.a)b.classList.add('ok');else if(bk===k)b.classList.add('bad');});
    const ok=(k===q.a);
    if(ok){score++;streak++;if(streak>best)best=streak;pts+=10+Math.min(streak-1,5)*2;}
    else{streak=0;wrong.push(q);}
    const fb=$('.fb',stage);fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
    fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Nicht ganz.</b> ')+q.why;
    const nx=$('#nx');nx.hidden=false;nx.textContent=(i+1<qs.length)?'Nächste Frage':'Ergebnis anzeigen';nx.focus();
    nx.addEventListener('click',function(){i++;if(i<qs.length)show();else finish();});
  }
  function finish(){
    addPoints(pts);
    const isBest=score>(st.get('quizBest')||0)&&score>0;
    if(isBest)st.set('quizBest',score);
    if(best>(st.get('bestStreak')||0)){st.set('bestStreak',best);renderStats();}
    stage.innerHTML='<h3>Ergebnis: '+score+' von '+qs.length+'</h3><p>'+pts+' Punkte, längste Serie: '+best+'.'+(isBest?' Neue Bestmarke!':'')+'</p>'
      +(wrong.length?'<h4>Zum Nachlesen</h4><ul>'+wrong.map(function(q){return '<li><strong>'+q.q+'</strong><br>Richtig: '+q.o[q.a]+'. '+q.why+'</li>';}).join('')+'</ul>':'<p>Alles richtig.</p>')
      +'<div class="actions"><button class="btn primary" type="button" id="again">Nochmal spielen</button></div>';
    $('#again').addEventListener('click',quiz);
  }
  show();
}

/* ----- Wahr oder falsch (Sprint) ----- */
function tf(){
  const items=pool('tf');
  if(items.length<4){empty();return;}
  stage.innerHTML='<h3>Wahr oder falsch</h3><p>Du hast 45 Sekunden. Entscheide bei jeder Aussage, ob sie stimmt. Jede richtige Antwort bringt 5 Punkte.</p><div class="actions"><button class="btn primary" type="button" id="go">Start</button></div>';
  $('#go').addEventListener('click',run);
  function run(){
    let order=shuffle(items),i=0,right=0;const wrong=[];
    const end=Date.now()+45000;
    stage.innerHTML='<div class="hud"><span id="tl">45 s</span><span id="rt">Richtig: 0</span></div>'
      +'<p class="qtext" id="stm"></p><div class="tfbtns"><button class="btn wahr" type="button" data-a="1">Wahr</button><button class="btn falsch" type="button" data-a="0">Falsch</button></div>'
      +'<p class="fb info" id="lastfb" hidden></p>';
    function setStm(){if(i>=order.length){order=shuffle(items);i=0;}$('#stm').textContent=order[i].s;}
    setStm();
    $$('.tfbtns .btn',stage).forEach(function(b){b.addEventListener('click',function(){
      const it=order[i];const ans=b.dataset.a==='1';const ok=(ans===it.ok);
      if(ok)right++;else wrong.push(it);
      $('#rt').textContent='Richtig: '+right;
      const fb=$('#lastfb');fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
      fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Falsch.</b> Es ist '+(it.ok?'wahr':'falsch')+'. ')+esc(it.why);
      i++;setStm();
    });});
    ticker=setInterval(function(){
      const left=Math.max(0,Math.ceil((end-Date.now())/1000));
      const tl=$('#tl');if(tl)tl.textContent=left+' s';
      if(left<=0){clearInterval(ticker);ticker=null;finish();}
    },250);
    function finish(){
      addPoints(right*5);
      const isBest=right>(st.get('tfBest')||0)&&right>0;
      if(isBest){st.set('tfBest',right);renderStats();}
      const seen={};const uniq=wrong.filter(function(w){if(seen[w.s])return false;seen[w.s]=1;return true;});
      stage.innerHTML='<h3>Zeit ist um: '+right+' richtig</h3><p>'+(right*5)+' Punkte'+(isBest?'. Neuer Rekord!':'.')+' Insgesamt beantwortet: '+(right+wrong.length)+'.</p>'
        +(uniq.length?'<h4>Zum Nachlesen</h4><ul>'+uniq.map(function(w){return '<li><strong>'+esc(w.s)+'</strong><br>Das ist '+(w.ok?'wahr':'falsch')+'. '+esc(w.why)+'</li>';}).join('')+'</ul>':'<p>Keine Fehler.</p>')
        +'<div class="actions"><button class="btn primary" type="button" id="again">Nochmal spielen</button></div>';
      $('#again').addEventListener('click',tf);
    }
  }
}

/* ----- Memory ----- */
function memory(){
  const ps=shuffle(pool('pairs')).slice(0,6);
  if(ps.length<3){empty();return;}
  const cs=shuffle([].concat.apply([],ps.map(function(p,k){return [{k:k,txt:p.t,def:false},{k:k,txt:p.d,def:true}];}))).map(function(c){c.face=false;c.done=false;return c;});
  let open=[],matched=0,moves=0,lock=false;
  stage.innerHTML='<div class="hud"><span id="mv">Züge: 0</span><span id="mt">Paare: 0 von '+ps.length+'</span></div><p class="hint" style="margin:0">Finde zu jedem Begriff die passende Erklärung.</p><div class="mem" id="grid"></div><p class="sr" id="memmsg" role="status" style="position:absolute;left:-9999px"></p>';
  function draw(focus){
    $('#grid').innerHTML=cs.map(function(c,i){
      const shown=c.face||c.done;
      return '<button type="button" class="mc'+(shown?(c.done?' done':' face'):' down')+(shown&&c.def?' def':'')+'" data-i="'+i+'" aria-label="'+(shown?esc(c.txt):'Karte '+(i+1)+', verdeckt')+'"'+(c.done?' disabled':'')+'>'+(shown?esc(c.txt):'?')+'</button>';
    }).join('');
    $$('#grid .mc').forEach(function(b){b.addEventListener('click',function(){flip(+b.dataset.i);});});
    if(focus!=null){const f=$('#grid [data-i="'+focus+'"]');if(f&&!f.disabled)f.focus();}
    $('#mv').textContent='Züge: '+moves;$('#mt').textContent='Paare: '+matched+' von '+ps.length;
  }
  function flip(i){
    if(lock||cs[i].face||cs[i].done)return;
    cs[i].face=true;open.push(i);
    if(open.length<2){draw(i);return;}
    moves++;
    const a=open[0],b=open[1];
    if(cs[a].k===cs[b].k){
      cs[a].done=cs[b].done=true;cs[a].face=cs[b].face=false;matched++;open=[];
      $('#memmsg').textContent='Paar gefunden.';
      draw();
      if(matched===ps.length)finish();
    }else{
      lock=true;draw(i);
      timers.push(setTimeout(function(){cs[a].face=cs[b].face=false;open=[];lock=false;draw(i);},1000));
    }
  }
  function finish(){
    const pts=Math.max(10,60-(moves-ps.length)*4);
    addPoints(pts);
    let isBest=false;
    if(ps.length===6&&(!st.get('memBest')||moves<st.get('memBest'))){st.set('memBest',moves);isBest=true;renderStats();}
    stage.innerHTML='<h3>Geschafft in '+moves+' Zügen</h3><p>'+pts+' Punkte'+(isBest?'. Neue Bestmarke!':'.')+'</p>'
      +'<h4>Die Paare</h4><ul>'+ps.map(function(p){return '<li><strong>'+esc(p.t)+':</strong> '+esc(p.d)+'</li>';}).join('')+'</ul>'
      +'<div class="actions"><button class="btn primary" type="button" id="again">Nochmal spielen</button></div>';
    $('#again').addEventListener('click',memory);
  }
  draw();
}

/* ----- Karteikarten mit Boxen ----- */
function cards(){
  const cs=pool('cards');
  if(!cs.length){empty();return;}
  let boxes=Object.assign({},st.get('boxes')||{});
  let cur=null,flipped=false;
  const W={1:6,2:3,3:1};
  function box(c){return boxes[c.id]||1;}
  function pick(){
    let cand=cs.length>1?cs.filter(function(c){return !cur||c.id!==cur.id;}):cs;
    const total=cand.reduce(function(s,c){return s+W[box(c)];},0);
    let r=Math.random()*total;
    for(let k=0;k<cand.length;k++){r-=W[box(cand[k])];if(r<=0)return cand[k];}
    return cand[0];
  }
  function counts(){const n={1:0,2:0,3:0};cs.forEach(function(c){n[box(c)]++;});return n;}
  function draw(){
    const n=counts();
    stage.innerHTML='<div class="boxes"><span>Box 1 (neu oder unsicher): '+n[1]+'</span><span>Box 2: '+n[2]+'</span><span>Box 3 (sicher): '+n[3]+'</span></div>'
      +'<button type="button" class="fcard'+(flipped?' back':'')+'" id="fc">'+(flipped?'<span class="side">Antwort</span><span>'+cur.b+'</span>':'<span class="side">Begriff</span><span class="term">'+cur.f+'</span>')+'</button>'
      +'<div class="actions">'+(flipped?'<button class="btn primary" type="button" id="kn">Gewusst</button><button class="btn" type="button" id="nk">Nicht gewusst</button>':'<button class="btn primary" type="button" id="fl">Antwort zeigen</button>')+'<button class="btn" type="button" id="rs" style="margin-left:auto">Alle zurücksetzen</button></div>'
      +'<p class="hint">Gewusst: die Karte rückt eine Box weiter und kommt seltener. Nicht gewusst: zurück in Box 1.</p>';
    $('#fc').addEventListener('click',function(){flipped=!flipped;draw();});
    const fl=$('#fl');if(fl)fl.addEventListener('click',function(){flipped=true;draw();});
    const kn=$('#kn');if(kn)kn.addEventListener('click',function(){boxes[cur.id]=Math.min(3,box(cur)+1);st.set('boxes',boxes);addPoints(2);next();});
    const nk=$('#nk');if(nk)nk.addEventListener('click',function(){boxes[cur.id]=1;st.set('boxes',boxes);next();});
    $('#rs').addEventListener('click',function(){boxes={};st.set('boxes',boxes);next();});
  }
  function next(){cur=pick();flipped=false;draw();}
  next();
}

/* ----- Menü ----- */
const GAMES={quiz:quiz,tf:tf,memory:memory,cards:cards};
$$('.game').forEach(function(b){b.addEventListener('click',function(){
  clearTimers();
  $$('.game').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
  GAMES[b.dataset.game]();
  stage.scrollIntoView({block:'nearest'});
});});
})();
