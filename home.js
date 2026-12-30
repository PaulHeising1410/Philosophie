(function(){
'use strict';
const C=window.COURSE,UNITS=C.UNITS,PHASES=C.PHASES,LEX=C.LEX,REVIEW=C.REVIEW;
const $=function(s,r){return (r||document).querySelector(s);};
const $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
const esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
const TOTAL=UNITS.length;

function taskHref(u,t){
  const k=t.id.slice(-1);
  if(k==='g')return u.summary;
  return u.lesson+'#'+k.toUpperCase();
}
function unitHtml(u){
  const p=PHASES.filter(function(p){return p.id===u.phase;})[0];
  let inner='<span class="kap">Kapitel '+u.n+'</span><h2>'+esc(u.t)+'</h2><p class="frage">'+esc(u.f)+'</p>';
  if(u.baut||u.fuehrt)inner+='<p class="verb"><b>Baut auf:</b> '+esc(u.baut)+' <b>Führt zu:</b> '+esc(u.fuehrt)+'</p>';
  if(u.active){
    inner+='<p class="meta">Umfang: '+esc(u.umfang)+'</p>'
      +'<div class="unitbar" aria-hidden="true"><i data-bar="'+u.n+'"></i></div>'
      +'<div class="links"><a class="btn primary" href="'+esc(u.lesson)+'">Lektion öffnen</a><a class="btn" href="'+esc(u.summary)+'">Zusammenfassung öffnen</a></div>'
      +'<ul class="checks">'+u.tasks.map(function(t){
        return '<li class="row"><input type="checkbox" data-id="'+t.id+'" aria-label="'+esc(t.t)+' abgeschlossen"><span><a href="'+esc(taskHref(u,t))+'">'+esc(t.t)+'</a><small>'+esc(t.m)+'</small></span></li>';
      }).join('')+'</ul>';
    inner+='<p class="statline" data-stat="'+u.n+'"></p>';
    if(u.read)inner+='<p class="read">Begleitlektüre: '+esc(u.read)+'</p>';
  }else{
    inner+='<details class="plan"><summary>Geplante Inhalte ('+u.topics.length+')</summary><ul class="checks off">'+u.topics.map(function(t){
      return '<li><label><input type="checkbox" disabled><span>'+esc(t)+'</span></label></li>';
    }).join('')+'</ul><p class="note">Wird freigeschaltet, wenn wir Einheit '+u.n+' beginnen. Dann kommen Lektion, Übungen, Selbsttest und Zusammenfassung dazu.'+(u.read?' Begleitlektüre: '+esc(u.read)+'.':'')+'</p></details>';
  }
  return '<article class="unit'+(u.active?'':' locked')+'" id="u'+u.n+'"><div class="stn"><b>'+u.n+'</b></div><div class="ub">'+inner+'</div></article>';
}

$('#line').innerHTML=UNITS.map(function(u){return '<li><a class="dot" href="#u'+u.n+'" data-n="'+u.n+'" aria-label="Einheit '+u.n+': '+esc(u.t)+'">'+u.n+'</a></li>';}).join('');
const ROM=['I','II','III','IV','V','VI'];
$('#units').innerHTML=PHASES.map(function(p,pi){
  const us=UNITS.filter(function(u){return u.phase===p.id;});
  return '<div class="phasegroup" id="'+p.id+'"><div class="phasehead"><span class="teil">Teil '+ROM[pi]+'</span><h2>'+esc(p.t.replace(/^Phase \d+:\s*/,''))+'</h2><p>'+esc(p.d)+'</p></div>'+us.map(unitHtml).join('')+'</div>';
}).join('');

/* Kacheln unten: dynamische Texte */
(function(){
  const act=UNITS.filter(function(u){return u.active;}).map(function(u){return u.n;});
  const q=REVIEW.quiz.filter(function(x){return act.indexOf(x.u)>-1;}).length;
  const c=REVIEW.cards.filter(function(x){return act.indexOf(x.u)>-1;}).length;
  const st=Store.read('review')||{};
  let t='Vier kleine Spiele: Blitzquiz, Wahr oder falsch, Memory und Karteikarten. Bereit: '+q+' Fragen und '+c+' Karteikarten.';
  if(st.points)t+=' Bisher gesammelt: '+st.points+' Punkte.';
  $('#revtext').textContent=t;
  $('#lextext').textContent=LEX.length+' Begriffe, durchsuchbar. Das Lexikon wächst mit jeder Einheit.';
})();

function refresh(){
  const checks=Progress.checks();
  let sumFrac=0,doneUnits=0,curSet=false,curUnit=null,act=null;
  UNITS.forEach(function(u){
    const el=$('#u'+u.n),dot=$('.dot[data-n="'+u.n+'"]');
    let done=false;
    if(u.active){
      const ticked=u.tasks.filter(function(t){return checks[t.id];}).length;
      sumFrac+=ticked/u.tasks.length;
      done=(ticked===u.tasks.length);
      u._ticked=ticked;
      const bar=$('[data-bar="'+u.n+'"]');if(bar)bar.style.width=Math.round(ticked/u.tasks.length*100)+'%';
      if(!done&&!act)act=u;
    }
    if(done)doneUnits++;
    const cur=!done&&!curSet;if(cur){curSet=true;curUnit=u;}
    el.classList.toggle('done',done);el.classList.toggle('cur',cur);
    dot.classList.toggle('done',done);dot.classList.toggle('cur',cur);
    dot.textContent=done?'✓':String(u.n);
    $$('[data-id]',el).forEach(function(i){i.checked=!!checks[i.dataset.id];});
  });
  const pct=Math.round(sumFrac/TOTAL*100);
  $('#pct').textContent=pct+' %';
  $('#bar').style.width=pct+'%';
  $('#barwrap').setAttribute('aria-valuenow',String(pct));
  let g=doneUnits+' von '+TOTAL+' Einheiten abgeschlossen.';
  if(act)g+=' Einheit '+act.n+': '+act._ticked+' von '+act.tasks.length+' Punkten erledigt.';
  $('#gaugetext').textContent=g;

  /* Werte aus den Übungen */
  const l1=Store.read('lesson01')||{};
  const s1=$('[data-stat="1"]');
  if(s1){
    const parts=[];
    if(l1.quiz&&typeof l1.quiz.best==='number')parts.push('Selbsttest: bestes Ergebnis '+l1.quiz.best+' von '+C.L1.QUIZ.length);
    const kn=(l1.known||[]).length;if(kn)parts.push('Karteikarten gewusst: '+kn+' von '+C.L1.CARDS.length);
    s1.textContent=parts.join(' · ');
  }

  const nx=$('#next');
  if(act){
    const t=act.tasks.filter(function(t){return !checks[t.id];})[0];
    nx.innerHTML='<p><strong>Als Nächstes</strong></p><p>'+esc(t.t)+' ('+esc(t.m)+')</p><p><a class="btn primary" href="'+esc(taskHref(act,t))+'">'+(t.id.slice(-1)==='g'?'Zusammenfassung öffnen':'Teil öffnen')+'</a> <a class="btn" href="wiederholung.html">Wiederholung</a></p>';
  }else if(curUnit){
    nx.innerHTML='<p><strong>Einheit '+(curUnit.n-1)+' ist abgeschlossen.</strong></p><p>Schreib mir im Chat, dass du bereit bist. Dann schalte ich Einheit '+curUnit.n+' („'+esc(curUnit.t)+'“) frei, und diese Übersicht wird aktualisiert. Bis dahin lohnt sich eine Runde in der Wiederholung.</p><p><a class="btn primary" href="wiederholung.html">Zur Wiederholung</a></p>';
  }else{
    nx.innerHTML='<p><strong>Kurs abgeschlossen.</strong></p>';
  }
}
$$('.checks input[data-id]').forEach(function(i){
  i.addEventListener('change',function(){Progress.set(i.dataset.id,i.checked);});
});
Progress.onChange(refresh);
refresh();

/* ----- Sichern und Laden ----- */
const msg=$('#backupmsg');
$('#export').addEventListener('click',function(){
  try{
    const data={app:'kursbuch-theoretische-philosophie',version:1,exported:new Date().toISOString(),data:Store.exportAll()};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kursbuch-fortschritt.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
    msg.textContent='Sicherung heruntergeladen.';
  }catch(e){msg.textContent='Die Sicherung konnte nicht erstellt werden.';}
});
$('#importbtn').addEventListener('click',function(){$('#importfile').click();});
$('#importfile').addEventListener('change',function(ev){
  const f=ev.target.files&&ev.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=function(){
    try{
      const o=JSON.parse(r.result);
      if(!o||o.app!=='kursbuch-theoretische-philosophie'||typeof o.data!=='object')throw new Error('format');
      Store.importAll(o.data);
      msg.textContent='Fortschritt geladen. Die Seite wird neu geladen.';
      setTimeout(function(){location.reload();},700);
    }catch(e){msg.textContent='Diese Datei passt nicht zum Kursbuch. Es wurde nichts verändert.';}
  };
  r.readAsText(f);
});
})();
