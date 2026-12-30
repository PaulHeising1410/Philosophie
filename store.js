/* Lokaler Speicher (localStorage). Alle Schlüssel beginnen mit "tp-kurs:".
   Der Fortschritt liegt nur in diesem Browser. Über "Sichern/Laden" auf der
   Übersichtsseite kann er auf andere Geräte übertragen werden. */
const Store=(function(){
  const NS='tp-kurs:';
  function rd(k){try{const v=localStorage.getItem(NS+k);return v?JSON.parse(v):null;}catch(e){return null;}}
  function wr(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v));return true;}catch(e){return false;}}
  function open(key,initial){
    let state=Object.assign({},initial,rd(key)||{});
    return{
      get:function(k){return state[k];},
      set:function(k,v){state[k]=v;wr(key,state);},
      reload:function(){state=Object.assign({},initial,rd(key)||{});},
      all:function(){return state;}
    };
  }
  let cur=null;
  return{
    open:open,
    read:rd,
    write:wr,
    /* Kurzform für Seiten mit nur einem Datensatz (Lektionen) */
    init:function(key,initial,cb){cur=open(key,initial);if(cb)cb(cur.all());},
    get:function(k){return cur?cur.get(k):undefined;},
    set:function(k,v){if(cur)cur.set(k,v);},
    exportAll:function(){
      const o={};
      try{for(let i=0;i<localStorage.length;i++){const kk=localStorage.key(i);if(kk&&kk.indexOf(NS)===0)o[kk.slice(NS.length)]=JSON.parse(localStorage.getItem(kk));}}catch(e){}
      return o;
    },
    importAll:function(o){Object.keys(o).forEach(function(k){wr(k,o[k]);});}
  };
})();
