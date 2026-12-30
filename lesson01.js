
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[].slice.call((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ----- Antworten aufdecken ----- */
$$('.reveal').forEach(function(b){
  b.addEventListener('click',function(){
    const a=b.nextElementSibling; const open=a.hidden;
    a.hidden=!open; b.textContent=open?'Antwort verbergen':'Antwort aufdecken'; b.setAttribute('aria-expanded',String(open));
  });
});

/* ----- Navigation hervorheben ----- */
(function(){
  const nav=$('#nav'); const links=$$('a.stop',nav);
  if(!('IntersectionObserver' in window))return;
  const io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id);});
      const on=$('a.on',nav);
      if(on)nav.scrollTo({left:on.offsetLeft-nav.clientWidth/2+on.clientWidth/2,behavior:'smooth'});
    });
  },{rootMargin:'-25% 0px -65% 0px'});
  links.forEach(function(l){const s=$(l.getAttribute('href'));if(s)io.observe(s);});
})();

/* ----- Landkarte ----- */
const AREAS=[
 {n:'Logik und Argumentation',f:'Wann folgt etwas aus etwas, und wie prüft man Argumente?',
  b:['Ist „Wenn es regnet, ist die Straße nass. Die Straße ist nass. Also regnet es.“ ein gültiger Schluss? (Nein.)','Was ist ein Fehlschluss?'],p:'Aristoteles, Frege, Russell',u:'Einheit 2 und 3'},
 {n:'Erkenntnistheorie',f:'Was ist Wissen, und was können wir sicher wissen?',
  b:['Kann ich ausschließen, dass ich gerade träume?','Reicht eine wahre, gut begründete Überzeugung für Wissen?'],p:'Platon, Descartes, Hume, Kant, Gettier',u:'Einheit 4 bis 6'},
 {n:'Sprachphilosophie',f:'Wie kommt Bedeutung zustande, und was tun wir mit Sprache?',
  b:['Worauf bezieht sich der Name „Aristoteles“?','Ist Versprechen ein Beschreiben oder ein Handeln?'],p:'Frege, Russell, Wittgenstein, Austin, Kripke',u:'Einheit 7 und 8'},
 {n:'Metaphysik',f:'Was gibt es, und wie ist es grundsätzlich beschaffen?',
  b:['Was ist Zeit?','Was heißt es, dass etwas Ursache von etwas anderem ist?','Bleibt ein Schiff dasselbe, wenn man alle Planken ersetzt?'],p:'Aristoteles, Hume, Kant, McTaggart',u:'Einheit 9 und 10'},
 {n:'Philosophie des Geistes',f:'Was ist das Geistige, und wie hängt es mit dem Körper zusammen?',
  b:['Ist Bewusstsein mehr als Gehirnaktivität?','Könnte eine Maschine denken oder etwas empfinden?'],p:'Descartes, Turing, Searle, Nagel',u:'Einheit 11 und 12'},
 {n:'Wissenschaftstheorie',f:'Was macht Wissenschaft aus, und wie begründen Beobachtungen Theorien?',
  b:['Kann man aus vielen Beobachtungen sicher auf ein Gesetz schließen?','Wann ist eine Theorie wissenschaftlich?'],p:'Hume, Popper, Kuhn',u:'Einheit 13'}
];
(function(){
  const tiles=$('#tiles'),panel=$('#tilepanel');
  function show(i){
    $$('.tile',tiles).forEach(function(t,j){t.setAttribute('aria-pressed',String(i===j));});
    const a=AREAS[i];
    panel.innerHTML='<h4>'+esc(a.n)+'</h4><p style="margin:0"><strong>Leitfrage:</strong> '+esc(a.f)+'</p><dl><dt>Beispiele</dt><dd><ul style="margin:0;padding-left:1.1rem">'+a.b.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></dd><dt>Namen</dt><dd>'+esc(a.p)+'</dd><dt>Im Kurs</dt><dd>'+esc(a.u)+'</dd></dl>';
  }
  AREAS.forEach(function(a,i){
    const b=document.createElement('button');b.className='tile';b.type='button';
    b.innerHTML=esc(a.n)+'<small>'+esc(a.u)+'</small>';
    b.addEventListener('click',function(){show(i);});
    tiles.appendChild(b);
  });
  show(0);
})();

/* ----- Sortierübung ----- */
const OPTS=['Logik','Erkenntnistheorie','Metaphysik','Sprachphilosophie','Philosophie des Geistes','Wissenschaftstheorie','Praktische Philosophie'];
const SORT=[
 {q:'Kann ich sicher wissen, dass es eine Außenwelt gibt?',ok:['Erkenntnistheorie'],why:'Es geht um Wissen und Gewissheit (Skeptizismus).'},
 {q:'Worauf bezieht sich der Name „Aristoteles“, wenn wir ihn verwenden?',ok:['Sprachphilosophie'],why:'Die Frage betrifft Bezug und Bedeutung von Ausdrücken.'},
 {q:'Ist Schmerz nichts anderes als ein Zustand des Gehirns?',ok:['Philosophie des Geistes'],why:'Das ist eine Frage nach dem Verhältnis von Geistigem und Körperlichem.'},
 {q:'Darf man lügen, um einen Freund zu schützen?',ok:['Praktische Philosophie'],why:'Hier geht es um richtiges Handeln, also um Ethik.'},
 {q:'Ist Widerlegbarkeit ein Merkmal wissenschaftlicher Theorien?',ok:['Wissenschaftstheorie'],why:'Die Frage betrifft Kriterien für Wissenschaftlichkeit (Popper, Einheit 13).'},
 {q:'Folgt aus „Alle Menschen sind sterblich“ und „Sokrates ist ein Mensch“, dass Sokrates sterblich ist?',ok:['Logik'],why:'Gefragt ist, ob eine Konklusion aus Prämissen folgt.'},
 {q:'Was ist Zeit, und gibt es sie unabhängig von uns?',ok:['Metaphysik'],why:'Es geht um die Grundstruktur der Wirklichkeit.'},
 {q:'Kann eine Maschine denken?',ok:['Philosophie des Geistes'],why:'Die Frage betrifft Denken und Bewusstsein. Sie berührt auch Logik und Sprachphilosophie (Turing-Test), der Schwerpunkt liegt aber beim Geist.'},
 {q:'Wenn alle Ereignisse durch frühere Ereignisse festgelegt sind, können wir dann frei handeln?',ok:['Metaphysik','Praktische Philosophie'],why:'Ein Grenzfall: Die Frage nach Determinismus und Freiheit gehört zur Metaphysik, hängt aber eng mit Verantwortung und damit mit der Ethik zusammen. Beide Antworten gelten.'}
];
(function(){
  const box=$('#sortitems');
  function build(){
    box.innerHTML=SORT.map(function(s,i){
      return '<div class="item" data-i="'+i+'"><p>'+(i+1)+'. '+esc(s.q)+'</p><select aria-label="Gebiet für Frage '+(i+1)+'"><option value="">Bitte wählen …</option>'+OPTS.map(function(o){return '<option>'+esc(o)+'</option>';}).join('')+'</select><div class="fb" hidden></div></div>';
    }).join('');
    $('#sortscore').textContent='';
  }
  build();
  $('#sortcheck').addEventListener('click',function(){
    let n=0,answered=0;
    $$('.item',box).forEach(function(it){
      const s=SORT[+it.dataset.i],v=$('select',it).value,fb=$('.fb',it);
      if(!v){fb.hidden=true;return;}
      answered++;
      const ok=s.ok.indexOf(v)>-1; if(ok)n++;
      fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
      fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Nicht ganz.</b> Gemeint ist: '+esc(s.ok.join(' oder '))+'. ')+esc(s.why);
    });
    $('#sortscore').textContent=answered<SORT.length?(n+' richtig von '+answered+' beantworteten'):(n+' von '+SORT.length+' richtig');
  });
  $('#sortreset').addEventListener('click',build);
})();

/* ----- Argument-Labor ----- */
const ARG=[
 {s:['Alle Säugetiere atmen Luft.','Delfine sind Säugetiere.','Also atmen Delfine Luft.'],t:'arg',c:3,why:'Das Signalwort „Also“ zeigt die Konklusion an. Sie folgt aus den beiden Prämissen.'},
 {s:['Der Angeklagte kann nicht am Tatort in München gewesen sein.','Zur Tatzeit hat ihn eine Kamera in Hamburg gefilmt.','Niemand kann gleichzeitig in Hamburg und in München sein.'],t:'arg',c:1,why:'Hier steht die Konklusion vorn und es fehlt ein Signalwort. Frage dich: Was soll gestützt werden? Die Sätze 2 und 3 sind die Gründe.'},
 {s:['Die Prüfung war schwer, denn selbst die Klassenbesten haben nur die Hälfte der Punkte erreicht.'],t:'arg',c:1,why:'„Denn“ leitet den Grund ein. Dass die Prüfung schwer war, soll hier erst glaubhaft gemacht werden. Es ist ein Argument in einem Satz.'},
 {s:['Der Zug hat Verspätung, weil ein umgestürzter Baum die Gleise blockiert.'],t:'erk',why:'Dass der Zug Verspätung hat, steht schon fest. Das „weil“ nennt nur die Ursache. Eine Erklärung beantwortet ein „Warum?“, ein Argument soll die Konklusion erst glaubhaft machen. Derselbe Satz kann je nach Zusammenhang beides sein.'},
 {s:['Philosophie ist sowieso nur Geschwätz.'],t:'beh',why:'Es wird etwas behauptet, aber nichts dafür angeführt. Es fehlt jede Prämisse.'}
];
const TYPES=[['arg','Argument'],['erk','Erklärung'],['beh','Bloße Behauptung']];
(function(){
  const box=$('#argitems');
  function build(){
    box.innerHTML=ARG.map(function(a,i){
      const sents='<ol class="sent">'+a.s.map(function(x,j){return '<li><span>'+(j+1)+'</span><em style="font-style:normal">'+esc(x)+'</em></li>';}).join('')+'</ol>';
      const radios='<div class="radios" role="radiogroup" aria-label="Textsorte">'+TYPES.map(function(t){return '<label><input type="radio" name="t'+i+'" value="'+t[0]+'"> '+t[1]+'</label>';}).join('')+'</div>';
      const sel=a.s.length>1?'<div class="konk" hidden><label>Die Konklusion ist Satz Nr. <select>'+a.s.map(function(x,j){return '<option value="'+(j+1)+'">'+(j+1)+'</option>';}).join('')+'</select></label></div>':'';
      return '<div class="item" data-i="'+i+'"><p><strong>Text '+(i+1)+'</strong></p>'+sents+radios+sel+'<div class="fb" hidden></div></div>';
    }).join('');
    $$('.item',box).forEach(function(it){
      $$('input[type=radio]',it).forEach(function(r){r.addEventListener('change',function(){
        const k=$('.konk',it); if(k)k.hidden=(r.value!=='arg'||!r.checked);
      });});
    });
    $('#argscore').textContent='';
  }
  build();
  $('#argcheck').addEventListener('click',function(){
    let n=0,answered=0;
    $$('.item',box).forEach(function(it){
      const a=ARG[+it.dataset.i],ch=$('input:checked',it),fb=$('.fb',it);
      if(!ch){fb.hidden=true;return;}
      answered++;
      let ok=ch.value===a.t;
      if(ok&&a.t==='arg'&&a.s.length>1){const sel=$('.konk select',it);ok=sel&&(+sel.value===a.c);}
      if(ok)n++;
      fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
      const lbl={arg:'ein Argument',erk:'eine Erklärung',beh:'eine bloße Behauptung'}[a.t];
      fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Nicht ganz.</b> Es ist '+lbl+(a.t==='arg'&&a.s.length>1?' mit der Konklusion in Satz '+a.c:'')+'. ')+esc(a.why);
    });
    $('#argscore').textContent=answered<ARG.length?(n+' richtig von '+answered+' beantworteten'):(n+' von '+ARG.length+' richtig');
  });
  $('#argreset').addEventListener('click',build);
})();

/* ----- Definitions-Prüfstand ----- */
const CASES=[
 {t:'Ein 34-jähriger Mann, der nie verheiratet war und allein lebt.',d:true},
 {t:'Ein 9-jähriger Junge.',d:false},
 {t:'Ein 57-jähriger Witwer, dessen Frau vor drei Jahren gestorben ist.',d:true},
 {t:'Der Papst.',d:true},
 {t:'Ein 40-jähriger Mann, der seit 15 Jahren mit seiner Partnerin zusammenlebt, aber nie geheiratet hat.',d:true},
 {t:'Eine 30-jährige Frau, die nie verheiratet war.',d:false}
];
(function(){
  const box=$('#defitems'),res=$('#defresult');
  function build(){
    box.innerHTML=CASES.map(function(c,i){
      return '<div class="item" data-i="'+i+'"><p>'+esc(c.t)+'</p><div class="radios" role="radiogroup" aria-label="Junggeselle?"><label><input type="radio" name="d'+i+'" value="1"> Ja, Junggeselle</label><label><input type="radio" name="d'+i+'" value="0"> Nein</label></div><div class="fb" hidden></div></div>';
    }).join('');
    res.innerHTML='';
  }
  build();
  $('#defcheck').addEventListener('click',function(){
    let diff=0,answered=0;
    $$('.item',box).forEach(function(it){
      const c=CASES[+it.dataset.i],ch=$('input:checked',it),fb=$('.fb',it);
      if(!ch){fb.hidden=true;return;}
      answered++;
      const u=ch.value==='1';
      fb.hidden=false;
      if(u===c.d){fb.className='fb ok';fb.innerHTML='<b>Übereinstimmung.</b> Definition und dein Urteil ordnen den Fall gleich ein.';}
      else{
        diff++;fb.className='fb bad';
        fb.innerHTML=c.d
          ?'<b>Gegenbeispiel: Die Definition ist hier zu weit.</b> Sie zählt den Fall als Junggesellen, du nicht. Dann sind die Bedingungen zusammen nicht hinreichend.'
          :'<b>Gegenbeispiel: Die Definition ist hier zu eng.</b> Sie schließt den Fall aus, du zählst ihn dazu. Dann ist mindestens eine Bedingung nicht notwendig.';
      }
    });
    if(answered<CASES.length){res.innerHTML='<div class="fb info">Beantworte alle Fälle, dann bekommst du die Auswertung.</div>';return;}
    res.innerHTML='<div class="fb info">'+(diff===0
      ?'<b>Kein Gegenbeispiel gefunden.</b> Deine Urteile stimmen bei allen sechs Fällen mit der Definition überein. Frag dich trotzdem: Gibt es Fälle, die du dir noch nicht überlegt hast (etwa einen Mann, der mit 22 kurz verheiratet war, oder einen Priester, der zölibatär lebt)?'
      :'<b>Du hast '+diff+' Gegenbeispiel'+(diff>1?'e':'')+' gefunden.</b> Damit ist die Definition in ihrer jetzigen Form widerlegt. Man kann sie reparieren, etwa durch die Zusatzbedingung „war noch nie verheiratet“ (schließt Witwer aus) oder „dürfte grundsätzlich heiraten“ (schließt den Papst aus), und muss dann wieder nach neuen Gegenbeispielen suchen.')
      +' Beachte: An den Rändern gibt es keine „richtige“ Antwort. Dass Urteile hier auseinandergehen, ist selbst ein philosophisch interessantes Ergebnis. Manche Philosophen (etwa Wittgenstein, Einheit 8) bezweifeln deshalb, dass alle Begriffe scharfe Bedingungen haben.</div>';
  });
  $('#defreset').addEventListener('click',build);
})();

/* ----- Selbsttest ----- */
const QUIZ=COURSE.L1.QUIZ;
(function(){
  const box=$('#quizitems'),res=$('#quizresult'),bar=$('#quizbar');
  let answered=0,score=0;
  function updateBest(){
    const q=Store.get('quiz')||{};
    $('#quizbest').textContent=(typeof q.best==='number')?('Bisher bestes Ergebnis: '+q.best+' von '+QUIZ.length+'.'):'';
  }
  function build(){
    answered=0;score=0;bar.style.width='0';res.innerHTML='';
    box.innerHTML=QUIZ.map(function(q,i){
      return '<div class="q" data-i="'+i+'"><p class="qt">'+(i+1)+'. '+q.q+'</p><div class="opts">'+q.o.map(function(o,j){return '<button type="button" class="opt" data-j="'+j+'">'+o+'</button>';}).join('')+'</div><div class="fb" hidden></div></div>';
    }).join('');
    $$('.q',box).forEach(function(el){
      $$('.opt',el).forEach(function(b){b.addEventListener('click',function(){pick(el,+b.dataset.j);});});
    });
  }
  function pick(el,j){
    const q=QUIZ[+el.dataset.i];
    const btns=$$('.opt',el);
    if(btns[0].disabled)return;
    btns.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add('ok');else if(k===j)b.classList.add('bad');});
    const ok=(j===q.a); if(ok)score++;
    answered++;
    const fb=$('.fb',el);fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
    fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Nicht ganz.</b> ')+q.why;
    bar.style.width=Math.round(answered/QUIZ.length*100)+'%';
    if(answered===QUIZ.length)finish();
  }
  function finish(){
    const prev=Store.get('quiz')||{};
    const best=Math.max(score,typeof prev.best==='number'?prev.best:0);
    Store.set('quiz',{best:best,last:score});
    updateBest();
    const msg=score>=9?'Sehr sicher. Du kannst zur Zusammenfassung übergehen.':score>=7?'Gut. Schau dir die Fragen an, bei denen du danebenlagst, und lies die passenden Abschnitte noch einmal.':'Lies die Teile zu den falsch beantworteten Fragen noch einmal und versuch es dann erneut. Das ist völlig normal beim ersten Durchgang.';
    res.innerHTML='<div class="fb info" style="margin-top:1rem"><b>Ergebnis: '+score+' von '+QUIZ.length+'.</b> '+msg+'</div><div class="actions"><button class="btn primary" id="quizretry" type="button">Test wiederholen</button></div>';
    $('#quizretry').addEventListener('click',function(){build();$('#quiz').scrollIntoView();});
  }
  build();
  window.__quizUpdateBest=updateBest;
})();

/* ----- Karteikarten ----- */
const CARDS=COURSE.L1.CARDS;
(function(){
  const area=$('#cardarea'),btns=$('#cardbtns'),cnt=$('#cardcount');
  let cur=null,flipped=false,known=new Set();
  function loadKnown(){known=new Set(Store.get('known')||[]);}
  function save(){Store.set('known',Array.from(known));}
  function draw(){
    cnt.textContent='Gewusst: '+known.size+' von '+CARDS.length+'.';
    const rest=CARDS.filter(function(c){return !known.has(c.id);});
    if(!rest.length){
      cur=null;btns.hidden=true;
      area.innerHTML='<div class="fb ok">Alle Karten gewusst. Sehr gut. Du kannst sie später zurücksetzen und wiederholen.</div><div class="actions"><button class="btn" id="cardreset2" type="button">Alle zurücksetzen</button></div>';
      $('#cardreset2').addEventListener('click',reset);
      return;
    }
    let pool=rest;
    if(cur&&rest.length>1)pool=rest.filter(function(c){return c.id!==cur.id;});
    cur=pool[Math.floor(Math.random()*pool.length)];
    flipped=false;btns.hidden=false;render();
  }
  function render(){
    if(!cur)return;
    area.innerHTML='<button type="button" class="card'+(flipped?' back':'')+'" aria-live="polite">'+(flipped?'<span class="side">Antwort</span><span>'+cur.b+'</span>':'<span class="side">Begriff</span><span class="term">'+cur.f+'</span>')+'</button>';
    $('.card',area).addEventListener('click',function(){flipped=!flipped;render();});
  }
  function reset(){known=new Set();save();cur=null;draw();}
  $('#cardknown').addEventListener('click',function(){if(cur){known.add(cur.id);save();}draw();});
  $('#cardagain').addEventListener('click',draw);
  $('#cardreset').addEventListener('click',reset);
  loadKnown();draw();
  window.__cardsReload=function(){loadKnown();cur=null;draw();};
})();

/* ----- Notizen ----- */
(function(){
  const fields=$$('textarea[data-note]');
  const timers={};
  fields.forEach(function(t){
    t.addEventListener('input',function(){
      clearTimeout(timers[t.dataset.note]);
      timers[t.dataset.note]=setTimeout(function(){
        const all=Object.assign({},Store.get('notes')||{});all[t.dataset.note]=t.value;
        Store.set('notes',all);
        const s=$('[data-saved="'+t.dataset.note+'"]');if(s)s.textContent='Gespeichert.';
      },500);
    });
  });
  window.__notesFill=function(){
    const n=Store.get('notes')||{};
    fields.forEach(function(t){if(document.activeElement!==t&&typeof n[t.dataset.note]==='string')t.value=n[t.dataset.note];});
  };
})();


/* ----- Generische Auswahl-Übung ----- */
function choiceLab(c){
  const box=$(c.box);
  function build(){
    box.innerHTML=c.items.map(function(it,i){
      const multi=it.q.indexOf('\n')>-1;
      return '<div class="item" data-i="'+i+'"><p'+(multi?' class="pre"':'')+'><strong>'+(i+1)+'.</strong> '+esc(it.q)+'</p>'
        +'<div class="radios" role="radiogroup" aria-label="Antwort zu Aufgabe '+(i+1)+'">'
        +c.options.map(function(o){return '<label><input type="radio" name="'+c.box.slice(1)+i+'" value="'+esc(o)+'"> '+esc(o)+'</label>';}).join('')
        +'</div><div class="fb" hidden></div></div>';
    }).join('');
    $(c.score).textContent='';
  }
  build();
  $(c.check).addEventListener('click',function(){
    let n=0,a=0;
    $$('.item',box).forEach(function(el){
      const it=c.items[+el.dataset.i],ch=$('input:checked',el),fb=$('.fb',el);
      if(!ch){fb.hidden=true;return;}
      a++;
      const ok=it.ok.indexOf(ch.value)>-1; if(ok)n++;
      fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
      fb.innerHTML=(ok?'<b>Richtig.</b> ':'<b>Nicht ganz.</b> Gemeint ist: '+esc(it.ok.join(' oder '))+'. ')+esc(it.why);
    });
    $(c.score).textContent=a<c.items.length?(n+' richtig von '+a+' beantworteten'):(n+' von '+c.items.length+' richtig');
  });
  $(c.reset).addEventListener('click',build);
}

/* ----- Teil A: Sachfrage oder philosophische Frage ----- */
choiceLab({box:'#qitems',check:'#qcheck',reset:'#qreset',score:'#qscore',
 options:['Sachfrage','Philosophische Frage','Beides'],
 items:[
  {q:'Wie viele Einwohner hat Frankfurt am Main?',ok:['Sachfrage'],why:'Das lässt sich durch Zählen und Nachschlagen klären.'},
  {q:'Kann man wissen, dass es eine Außenwelt gibt?',ok:['Philosophische Frage'],why:'Gefragt ist, was Wissen ist und ob Skepsis berechtigt ist. Das klärt kein Messgerät.'},
  {q:'Wie schnell breitet sich Schall in Luft aus?',ok:['Sachfrage'],why:'Eine Messfrage der Physik.'},
  {q:'Was heißt es, dass ein Satz wahr ist?',ok:['Philosophische Frage'],why:'Es geht um einen Grundbegriff, nicht um einen einzelnen Fall.'},
  {q:'Wie arbeitet das menschliche Gedächtnis?',ok:['Sachfrage'],why:'Das untersuchen Psychologie und Neurowissenschaft empirisch.'},
  {q:'Hat der Mensch einen freien Willen?',ok:['Beides'],why:'Empirische Befunde sind relevant, doch was „frei“ heißt und was aus Determinismus folgt, ist eine Frage der Begriffsklärung und Argumentation (Einheit 10).'},
  {q:'Was heißt es, etwas zu verstehen?',ok:['Philosophische Frage'],why:'Ein Grundbegriff, der Erkenntnistheorie, Sprach- und Geistphilosophie berührt.'}
 ]});

/* ----- Teil C: Stimmt das? ----- */
choiceLab({box:'#titems',check:'#tcheck',reset:'#treset',score:'#tscore',
 options:['Stimmt','Stimmt nicht'],
 items:[
  {q:'Newtons Hauptwerk von 1687 trägt „Philosophiae Naturalis Principia Mathematica“ im Titel.',ok:['Stimmt'],why:'Naturforschung hieß lange Naturphilosophie.'},
  {q:'Philosophie und Wissenschaft waren seit der Antike streng getrennte Unternehmungen.',ok:['Stimmt nicht'],why:'Viele Einzelwissenschaften sind aus der Philosophie hervorgegangen.'},
  {q:'Religionsphilosophie ist selbst eine Religion.',ok:['Stimmt nicht'],why:'Sie prüft religiöse Überzeugungen mit Argumenten und Begriffsanalyse.'},
  {q:'Der Naturalismus sieht Philosophie und Wissenschaft als eng verbunden.',ok:['Stimmt'],why:'Oft wird er mit Quine verbunden.'},
  {q:'Fortschritt in der Philosophie zeigt sich immer in endgültigen Antworten.',ok:['Stimmt nicht'],why:'Oft zeigt er sich in besseren Fragen, genaueren Unterscheidungen und geklärten Optionen.'},
  {q:'Frege veröffentlichte 1879 die „Begriffsschrift“, einen Grundstein der modernen formalen Logik.',ok:['Stimmt'],why:'Die formale Logik entstand aus philosophischen und mathematischen Grundlagenfragen.'}
 ]});

/* ----- Teil D: Notwendig oder hinreichend ----- */
choiceLab({box:'#nitems',check:'#ncheck',reset:'#nreset',score:'#nscore',
 options:['Nur notwendig','Nur hinreichend','Notwendig und hinreichend','Weder noch'],
 items:[
  {q:'Bedingung: „Eine Zahl ist durch 4 teilbar.“ Gefragt: „Die Zahl ist gerade.“',ok:['Nur hinreichend'],why:'Was durch 4 teilbar ist, ist gerade (hinreichend). Aber 6 ist gerade und nicht durch 4 teilbar (nicht notwendig).'},
  {q:'Bedingung: „Eine Person ist mindestens 18 Jahre alt.“ Gefragt: „Die Person darf bei der Bundestagswahl wählen.“',ok:['Nur notwendig'],why:'Unter 18 darf niemand wählen (notwendig). Es braucht aber weitere Bedingungen, etwa die deutsche Staatsangehörigkeit (nicht hinreichend).'},
  {q:'Bedingung: „Ein Dreieck hat drei gleich lange Seiten.“ Gefragt: „Das Dreieck ist gleichseitig.“',ok:['Notwendig und hinreichend'],why:'Das ist genau die Definition von „gleichseitig“.'},
  {q:'Bedingung: „Eine Zahl ist eine Primzahl.“ Gefragt: „Die Zahl ist ungerade.“',ok:['Weder noch'],why:'Die Primzahl 2 ist gerade (nicht hinreichend). 9 ist ungerade, aber keine Primzahl (nicht notwendig).'},
  {q:'Bedingung: „Ein Argument ist gültig.“ Gefragt: „Das Argument ist stichhaltig.“',ok:['Nur notwendig'],why:'Stichhaltigkeit setzt Gültigkeit voraus (notwendig). Gültigkeit reicht aber nicht, denn auch die Prämissen müssen wahr sein.'},
  {q:'Bedingung: „Es regnet.“ Gefragt: „Eine ungedeckte Straße ist nass.“',ok:['Nur hinreichend'],why:'Regen genügt dafür (hinreichend). Die Straße kann aber auch anders nass werden (nicht notwendig).'}
 ]});

/* ----- Teil D: Gültig oder ungültig ----- */
choiceLab({box:'#gitems',check:'#gcheck',reset:'#greset',score:'#gscore',
 options:['Gültig','Ungültig'],
 items:[
  {q:'P1: Alle Katzen sind Säugetiere.\nP2: Mimi ist eine Katze.\nK: Mimi ist ein Säugetier.',ok:['Gültig'],why:'Wenn beide Prämissen wahr sind, muss auch K wahr sein.'},
  {q:'P1: Alle Katzen sind Säugetiere.\nP2: Mimi ist ein Säugetier.\nK: Mimi ist eine Katze.',ok:['Ungültig'],why:'Mimi könnte ein Hund sein. Die Prämissen können wahr und K falsch sein.'},
  {q:'P1: Wenn Anna in Berlin ist, ist sie in Deutschland.\nP2: Anna ist in Berlin.\nK: Anna ist in Deutschland.',ok:['Gültig'],why:'Aus „wenn A, dann B“ und A folgt B.'},
  {q:'P1: Wenn Anna in Berlin ist, ist sie in Deutschland.\nP2: Anna ist in Deutschland.\nK: Anna ist in Berlin.',ok:['Ungültig'],why:'Anna könnte in München sein. Dasselbe Muster wie das Regen-Beispiel oben.'},
  {q:'P1: Wenn Anna in Berlin ist, ist sie in Deutschland.\nP2: Anna ist nicht in Deutschland.\nK: Anna ist nicht in Berlin.',ok:['Gültig'],why:'Wäre sie in Berlin, wäre sie in Deutschland. Sie ist es nicht, also auch nicht in Berlin.'},
  {q:'P1: Kein Fisch ist ein Säugetier.\nP2: Delfine sind Säugetiere.\nK: Delfine sind keine Fische.',ok:['Gültig'],why:'Wenn beide Prämissen wahr sind, kann K nicht falsch sein.'},
  {q:'P1: Einige Vögel können nicht fliegen.\nP2: Pinguine sind Vögel.\nK: Pinguine können nicht fliegen.',ok:['Ungültig'],why:'Aus „einige“ folgt nichts über einen bestimmten Vogel. Dass Pinguine nicht fliegen, stimmt, folgt aber nicht aus diesen Prämissen.'}
 ]});

/* ----- Teil D: Gedankenexperimente zuordnen ----- */
choiceLab({box:'#eitems',check:'#echeck',reset:'#ereset',score:'#escore',
 options:['Schiff des Theseus','Gettier-Fall','Gehirn im Tank','Chinesisches Zimmer','Marys Zimmer'],
 items:[
  {q:'Eine Person sitzt in einem Raum, folgt Regeln zum Umgang mit chinesischen Zeichen und liefert sinnvolle Antworten, ohne Chinesisch zu verstehen.',ok:['Chinesisches Zimmer'],why:'Searle, 1980: Regelbefolgung allein reicht womöglich nicht für Verstehen (Einheit 12).'},
  {q:'Eine Forscherin kennt alle physikalischen Fakten über Farbwahrnehmung, hat aber nie Farben gesehen, und sieht zum ersten Mal eine rote Tomate.',ok:['Marys Zimmer'],why:'Jackson, 1982: Lernt sie etwas Neues? Dann bleibt beim Bewusstsein etwas übrig (Einheit 12).'},
  {q:'Alle Planken eines Schiffes werden nach und nach ersetzt. Ist es am Ende noch dasselbe Schiff?',ok:['Schiff des Theseus'],why:'Identität über die Zeit (Einheit 9).'},
  {q:'Jemand glaubt, es sei 12 Uhr, weil er auf eine Uhr schaut, die vor einem Tag stehengeblieben ist und zufällig genau jetzt die richtige Zeit zeigt.',ok:['Gettier-Fall'],why:'Wahre, gut begründete Überzeugung, die trotzdem nur zufällig wahr ist. Die stehengebliebene Uhr geht auf Russell zurück und ist ein Gettier-artiger Fall (Einheit 4).'},
  {q:'Ein Gehirn schwimmt in einer Nährlösung, ein Computer speist ihm Erfahrungen ein. Ist alles, was die Person glaubt, falsch?',ok:['Gehirn im Tank'],why:'Putnam, 1981, ein moderner Verwandter von Descartes’ bösem Dämon (Einheit 5).'}
 ]});

/* ----- Teil abgeschlossen ----- */
function syncDone(){$$('[data-done]').forEach(function(cb){cb.checked=Progress.isDone(cb.dataset.done);});}
$$('[data-done]').forEach(function(cb){cb.addEventListener('change',function(){Progress.set(cb.dataset.done,cb.checked);});});
Progress.onChange(syncDone);
syncDone();

/* ----- Speicher starten ----- */
Store.init('lesson01',{notes:{},known:[],quiz:{}},function(){
  if(window.__notesFill)window.__notesFill();
  if(window.__quizUpdateBest)window.__quizUpdateBest();
  if(window.__cardsReload)window.__cardsReload();
});
})();
