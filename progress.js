/* Gemeinsamer Fortschritt über alle Seiten: Häkchen pro Teil bzw. Aufgabe. */
const Progress=(function(){
  const s=Store.open('progress',{checks:{}});
  const listeners=[];
  function fire(){listeners.forEach(function(f){f(s.get('checks'));});}
  window.addEventListener('storage',function(e){
    if(e.key==='tp-kurs:progress'){s.reload();fire();}
  });
  return{
    checks:function(){return s.get('checks')||{};},
    isDone:function(id){return !!(s.get('checks')||{})[id];},
    set:function(id,on){
      const c=Object.assign({},s.get('checks')||{});
      if(on)c[id]=true;else delete c[id];
      s.set('checks',c);fire();
    },
    onChange:function(f){listeners.push(f);},
    reload:function(){s.reload();fire();}
  };
})();
