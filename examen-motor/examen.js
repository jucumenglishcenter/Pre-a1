/* JUCUM EC · Motor de examen · EXAMEN-V4 (28-dic-2026)
 * Un solo motor para Pre-A1, A1 y A2. Cada examen es m#/examen/index.html con sus datos (EX, BANKV, PASSAGES, BANK) y carga este archivo.
 * El guardado de notas, el reloj, el autorrescate y el panel del profesor son los que ya funcionaban (fix-examenes-2026-08-23, NOTA-ENTERA-V1).
 * Las respuestas se muestran siempre en orden al azar. Los puntos: qFrac() da la parte acertada de cada pregunta. */
window.JUCUM_OWN_PANEL = true; window.JUCUM_EXAMEN_V4 = true;
const MOT=document.currentScript.src.replace(/examen\.js.*$/,''),IMG=MOT+'../../Pre-a1/actividades-motor/img/';
/* ═══════════ CONFIG ═══════════ */
/* fix-examenes-2026-08-23 · guardado a prueba de fallas · reloj que se pausa · sin notas de exámenes vacíos · nota mínima de la plataforma */
var SB_URL='https://dwwzkzuonltaavzhvilu.supabase.co';
var SB_KEY='sb_publishable_6pruJuV5P2cMVWqd8Wt8gg_UAtuEj_m';
var Q=new URLSearchParams(location.search);
var UID=Q.get('jucum_uid')||'';
var IS_TEACHER=Q.get('jucum_teacher')==='1';
var GROUP=Q.get('jucum_group')||'';
var MOD=Q.get('jucum_mod')||EX.mod;
var ACT=EX.act; // identidad FIJA de guardado (no depende de cómo se abra)
var ALLOW_RETRY=Q.get('jucum_retry')==='1'||!Q.get('jucum_uid'); /* modo prueba: se puede repetir */
var VARIANT=EX.ninos?(Q.get('jucum_variant')||''):'adults';   // 'kids' | 'adults' (solo Pre-A1 tiene versión niños)
var LSKEY=function(){return 'jucum_exam_'+ACT+'_'+(UID||'demo');};
var PROGKEY=function(){return LSKEY()+'_prog_'+BANKV;};

/* ═══════════ NUBE (Supabase REST, respaldo local) ═══════════ */
async function sbFetch(path,opts){
  var ctrl=new AbortController(); var to=setTimeout(function(){ctrl.abort();},7000);
  try{
    var r=await fetch(SB_URL+'/rest/v1/'+path,Object.assign({signal:ctrl.signal,headers:Object.assign({apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},(opts&&opts.headers)||{})},opts||{}));
    clearTimeout(to);
    if(!r.ok) throw new Error('HTTP '+r.status);
    var txt=await r.text(); return txt?JSON.parse(txt):[];
  }catch(e){ clearTimeout(to); throw e; }
}
function localAttempts(){ try{return JSON.parse(localStorage.getItem(LSKEY())||'[]');}catch(e){return [];} }
function saveLocalAttempt(row){ var a=localAttempts(); a.push(row); try{localStorage.setItem(LSKEY(),JSON.stringify(a));}catch(e){} }
/* 🔒 GUARDADO A PRUEBA DE FALLAS (fix-examenes-2026-08-23)
 * Antes: un solo envío, 7 s de paciencia y el error se tragaba en silencio → si la red
 * fallaba al entregar (toda la clase enviando a la vez), la nota y el detalle se PERDÍAN
 * para siempre y el panel de la profesora salía "0 rindieron".
 * Ahora: 3 envíos con espera creciente, 25 s de paciencia y, si aun así falla, el intento
 * queda en la BANDEJA de este equipo y se reenvía solo al abrir cualquier examen. */
var OUTBOX='jucum_exam_outbox_v1';
function outboxRead(){ try{ var a=JSON.parse(localStorage.getItem(OUTBOX)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
function outboxWrite(a){ try{ localStorage.setItem(OUTBOX,JSON.stringify(a.slice(-20))); }catch(e){} }
async function postAttempt(row,ms){
  /* NOTA-ENTERA-V1: la base guarda correct/total/score como enteros; un decimal hacía rechazar el intento */
  row=Object.assign({},row,{correct:Math.round(Number(row.correct)||0),total:Math.round(Number(row.total)||0),score:Math.round(Number(row.score)||0)});
  var ctrl=new AbortController(); var to=setTimeout(function(){ctrl.abort();},ms||25000);
  try{
    var r=await fetch(SB_URL+'/rest/v1/diagnostic_attempts',{method:'POST',signal:ctrl.signal,headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify([row])});
    clearTimeout(to);
    if(!r.ok){ var tx=''; try{ tx=await r.text(); }catch(e2){} throw new Error('HTTP '+r.status+' '+String(tx).slice(0,120)); }
    return true;
  }catch(e){ clearTimeout(to); throw e; }
}
/* 📥 PANEL-UNICO-V1 (24-oct-2026) · la nota entra a la BANDEJA de este equipo ANTES de enviarse y
 * sale solo cuando la nube la confirma. Si la pestaña se cierra, se corta el internet o el alumno
 * pasa a la Parte 2 al instante, la reenvía cualquier examen que se abra en este equipo. Mientras
 * la página siga abierta se reintenta sola, y el alumno VE si su nota ya llegó. */
function outboxPut(row){ var a=outboxRead().filter(function(x){return x&&x.id!==row.id;}); a.push(row); outboxWrite(a); }
function outboxDrop(id){ outboxWrite(outboxRead().filter(function(x){return x&&x.id!==id;})); }
var SAVE_STATE='';
function paintSave(st){
  SAVE_STATE=st; var el=document.getElementById('saveStat'); if(!el) return;
  var es=lang==='es', base='border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:13px;font-weight:700;line-height:1.55;text-align:left;';
  if(st==='sending'){ el.innerHTML='<div style="'+base+'background:#F1F0EA;color:#555">⏳ '+(es?'Guardando tu nota…':'Saving your grade…')+'</div>'; return; }
  if(st==='ok'){ el.innerHTML='<div style="'+base+'background:#E8F5E9;border:1.5px solid #A5D6A7;color:#2E5B22">✅ '+(es?'<b>Tu nota quedó registrada.</b> Tu teacher ya la puede ver.':'<b>Your grade was saved.</b> Your teacher can see it.')+'</div>'; return; }
  if(st==='wait'){ el.innerHTML='<div style="'+base+'background:#FFF3E0;border:1.5px solid #FFB74D;color:#8A5100">📶 '+(es?'Tu nota se calculó bien, pero <b>aún no llega a la nube</b> (conexión). Está guardada en este equipo y la seguimos enviando sola. Si cierras, vuelve a abrir el examen <b>en este mismo equipo</b>.':'Your grade was calculated, but it <b>has not reached the cloud yet</b>. It is saved on this device and we keep sending it. If you close, reopen the exam <b>on this same device</b>.')+'<div style="margin-top:8px"><button onclick="retryNow()" style="border:1.5px solid #FFB74D;background:#fff;color:#8A5100;border-radius:10px;padding:6px 12px;font-weight:800;font-size:12.5px;cursor:pointer;font-family:inherit">↻ '+(es?'Reintentar ahora':'Retry now')+'</button></div></div>'; return; }
  el.innerHTML='';
}
var _retryT=null;
function retryLoop(row,n){ n=n||0; clearTimeout(_retryT); if(n>40) return; _retryT=setTimeout(async function(){ try{ await postAttempt(row,15000); outboxDrop(row.id); paintSave('ok'); }catch(e){ retryLoop(row,n+1); } }, n<3?8000:20000); }
async function retryNow(){ var r=outboxRead().filter(function(x){return x&&x.user_id===UID&&x.activity_id===ACT;}).pop(); if(!r){ paintSave('ok'); return; } paintSave('sending'); try{ await postAttempt(r,15000); outboxDrop(r.id); paintSave('ok'); }catch(e){ paintSave('wait'); } }
window.addEventListener('online',function(){ try{ outboxFlush().then(function(){ if(SAVE_STATE==='wait'&&!outboxRead().some(function(x){return x&&x.user_id===UID&&x.activity_id===ACT;})) paintSave('ok'); }); }catch(e){} });
async function cloudSaveAttempt(row){
  if(!UID) return false;
  outboxPut(row);
  var esperas=[0,2500,6000];
  for(var i=0;i<esperas.length;i++){
    if(esperas[i]) await new Promise(function(r){setTimeout(r,esperas[i]);});
    try{ await postAttempt(row); outboxDrop(row.id); return true; }
    catch(e){ if(i===esperas.length-1){ try{console.warn('examen: la nota no se pudo enviar, queda en la bandeja de este equipo',e);}catch(e3){} return false; } }
  }
  return false;
}
async function outboxFlush(){
  var a=outboxRead(); if(!a.length) return;
  var quedan=[];
  for(var i=0;i<a.length;i++){ try{ await postAttempt(a[i],15000); }catch(e){ quedan.push(a[i]); } }
  outboxWrite(quedan);
  try{ if(quedan.length<a.length) console.log('examen: '+(a.length-quedan.length)+' nota(s) pendiente(s) enviada(s)'); }catch(e){}
}
/* 🚑 AUTORRESCATE (23-ago-2026): cada intento queda guardado tambien en ESTE equipo
 * (saveLocalAttempt). Si la nube no lo tiene (se perdio con el codigo viejo o sin internet),
 * al reabrir el examen logueado se re-envia solo. Idempotente: mismo id = no duplica. */
async function rescueLocal(){
  if(!UID) return;
  var loc=localAttempts(); if(!loc.length) return;
  var have={};
  try{ var d=await sbFetch('diagnostic_attempts?user_id=eq.'+encodeURIComponent(UID)+'&activity_id=eq.'+encodeURIComponent(ACT)+'&select=id'); if(!Array.isArray(d)) return; d.forEach(function(r){have[r.id]=1;}); }catch(e){ return; }
  for(var i=0;i<loc.length;i++){ var r=loc[i]; if(r&&r.id&&r.user_id===UID&&!have[r.id]){ try{ await postAttempt(r,15000); }catch(e){} } }
}
async function loadMyAttempts(){
  if(UID){ try{ var d=await sbFetch('diagnostic_attempts?user_id=eq.'+encodeURIComponent(UID)+'&activity_id=eq.'+encodeURIComponent(ACT)+'&order=created_at.asc&select=*'); if(Array.isArray(d)) return d; }catch(e){} }
  return localAttempts();
}

/* ═══════════ PARTES Y PESOS ═══════════ */
/* ➡️ PANEL-UNICO-V1 (24-oct-2026) · la Parte 2 aparece AQUÍ al entregar la Parte 1. La plataforma
 * manda jucum_next (enlace de la Parte 2, ya con el alumno y su permiso) o jucum_p2when (cuándo es). */
var P2_NEXT=Q.get('jucum_next')||'', P2_WHEN=Q.get('jucum_p2when')||'', P2_CLOSE=Q.get('jucum_close')||'';
function hora12(hm){ var p=String(hm||'').split(':'); var h=+p[0]; if(isNaN(h)) return ''; return (h%12||12)+':'+(p[1]||'00')+(h<12?' am':' pm'); }
function p2Href(){ if(!P2_NEXT||!/^https?:/i.test(P2_NEXT)) return ''; var u=P2_NEXT; if(VARIANT&&!/[?&]jucum_variant=/.test(u)) u+=(u.indexOf('?')>=0?'&':'?')+'jucum_variant='+encodeURIComponent(VARIANT); return u; }
function goPart2(){ var u=p2Href(); if(u) location.href=u; }
function p2Block(){
  if(IS_TEACHER) return '';
  var es=lang==='es';
  if(p2Href()) return '<div class="p2box"><span class="p2new">'+(es?'SIGUE':'NEXT')+'</span><div class="p2h"><span class="p2n">2</span><div><b>'+(es?'Sigue la Parte 2':'Continue with Part 2')+'</b><span>'+(es?'es la segunda mitad del examen final':'the second half of the final exam')+(P2_CLOSE?' · '+(es?'se cierra a las ':'closes at ')+hora12(P2_CLOSE):'')+'</span></div></div>'
    +'<div class="p2s"><span><i class="ok">✓</i>'+(es?'Parte 1 · entregada':'Part 1 · submitted')+'</span><span><i class="now"></i>'+(es?'Parte 2 · ahora':'Part 2 · now')+'</span></div>'
    +'<button class="p2go" onclick="goPart2()">'+(es?'Empezar Parte 2 →':'Start Part 2 →')+'</button><div class="p2ft">'+(es?'Tu nota final es el promedio de las 2 partes.':'Your final grade is the average of both parts.')+'</div></div>';
  if(P2_WHEN) return '<div class="p2box wait"><div class="p2h"><span class="p2n">2</span><div><b>'+(es?'Tu Parte 2 es el ':'Your Part 2 is on ')+esc(P2_WHEN)+'</b><span>'+(es?'Ese día entra desde la plataforma, igual que hoy. Tu nota final es el promedio de las 2 partes.':'That day, enter from the platform as today. Your final grade is the average of both parts.')+'</span></div></div></div>';
  return '';
}
/* 🎯 La nota mínima la manda la PLATAFORMA (fix-examenes-2026-08-23): se lee el mínimo del
 * grupo del alumno (Exámenes → Configurar) y se recuerda en este equipo. Antes el examen
 * aprobaba con 70/65 y el panel de la profesora con otro número: el alumno veía
 * "¡Aprobaste!" y en el panel salía a recuperación. */
const PASSBY={kids:65,adults:70};
var MINPASS=null;
try{ var _mp0=Number(localStorage.getItem('jucum_exam_min_'+(UID||'demo'))); if(_mp0>=1&&_mp0<=100) MINPASS=_mp0; }catch(e){}
async function loadMinPass(){
  if(!UID) return;
  try{
    var g=GROUP;
    if(!g){ var u=await sbFetch('users?id=eq.'+encodeURIComponent(UID)+'&select=group_id'); g=(u&&u[0]&&u[0].group_id)||''; }
    if(!g) return;
    var s=await sbFetch('app_settings?key=eq.exam_flow&select=value');
    var val=s&&s[0]&&s[0].value; if(typeof val==='string'){try{val=JSON.parse(val);}catch(e){val=null;}}
    var cfg=(val&&val.cfg)||{};
    var n=Number((cfg[g]||{}).minGrade);
    if(n>=1&&n<=100){ MINPASS=n; try{ localStorage.setItem('jucum_exam_min_'+UID,String(n)); }catch(e){} }
  }catch(e){}
}
function passMark(v){return MINPASS||EX.min;}

const FW={ariela:126,joe:147,joe2:175,adelaida:164,giuliana:161,lillibella:162,yoel:134},
fr=(n,k,h=88,cr=185)=>`<i class="fr" style="width:${h*FW[n]/cr}px;height:${h}px;background-image:url(${IMG}f-${n}.webp);background-size:400% auto;background-position:${k*100/3}% 0"></i>`,
TW={joe:201,ariela:267,sigue:319,listas:414,e:419,d:414,c:403,v:426,w:368,casi:355,tea:293,wave:213,share:289,pick:198,point:324,jump:365,fly:298,give:246,come:360},tx=(n,h,q='')=>`<i class="fr an ${q}" style="width:${h*TW[n]/300}px;height:${h}px;background-image:url(${IMG}t-${n}.webp)" role="img" aria-label="${{joe:"Joe",ariela:"Ariela",sigue:"Joe, Neuro",listas:"Lillibella, Neuro"}[n]||"Neuro"}"></i>`,
an=(n,h)=>`<i class="fr an" style="width:${h*FW[n]/300}px;height:${h}px;background-image:url(${IMG}f-${n}.webp)"></i>`;
const DK='#4a1014',ln=(d,w=11)=>`<path d="${d}" fill="none" stroke="${DK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EP=[[225,280],[377,274]];
const eye=(t,i)=>{const [x,y]=EP[i],op=(a,b)=>`<g class="ey e${i+1}"><g class="pu"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${DK}"/><circle cx="${x+3}" cy="${y-b*.4}" r="${a*.46}" fill="#fff"/>${a>22?`<circle cx="${x-7}" cy="${y+14}" r="5" fill="#fff"/>`:''}</g></g>`;
 if(t==='arco'||t==='guiño'&&i)return ln(`M${x-23},${y+9}q23,-36 46,0`,12);if(t==='cerrado')return ln(`M${x-22},${y}q22,20 44,0`);
 if(t==='x')return ln(`M${x-17},${y-17}l34,34m0,-34l-34,34`);if(t==='estrella')return `<path d="M${x},${y-34}l10,22 24,3 -18,16 5,24 -21,-12 -21,12 5,-24 -18,-16 24,-3z" fill="#ffc83d" stroke="${DK}" stroke-width="6" stroke-linejoin="round"/>`;
 return t==='grande'?op(26,38):op(19,31)};
const BR={n:['M187,226q20,-30 45,-12','M364,212q22,-16 45,4'],alto:['M185,208q20,-32 47,-14','M364,194q24,-18 47,4'],pena:['M186,226q24,-4 44,-28','M368,196q20,24 46,26'],reto:['M186,204q22,2 46,24','M366,220q22,-22 46,-26'],duda:['M187,228q20,-12 45,-4','M362,194q24,-22 48,0']};
const BO={ríe:`<path d="M268,322q36,5 74,-2q2,52 -36,53q-37,0 -38,-51z" fill="#741019"/><ellipse cx="305" cy="359" rx="23" ry="13" fill="#ee5a78"/>`,carcajada:`<path d="M256,316q50,7 100,-2q0,76 -49,77q-50,0 -51,-75z" fill="#741019"/><ellipse cx="307" cy="372" rx="30" ry="16" fill="#ee5a78"/>`,sonríe:ln('M272,332q32,30 66,0'),o:`<ellipse cx="306" cy="346" rx="16" ry="20" fill="#741019"/>`,triste:ln('M277,354q29,-26 58,0'),onda:ln('M268,344q12,-15 25,0t25,0t25,0'),lengua:ln('M268,330q36,32 74,0')+'<path d="M300,347q24,2 30,-10q12,34 -10,36q-20,0 -20,-26z" fill="#d92f57"/>',medio:ln('M284,344q20,8 42,-6')};
const G={saluda:['abierto','n','ríe','ola','','r'],feliz:['abierto','n','sonríe','quieto'],celebra:['arco','alto','carcajada','salta','','r'],piensa:['mira','duda','medio','piensa','?'],idea:['lentes','alto','sonríe','quieto','💡'],casi:['abierto','pena','sonríe','quieto'],risa:['arco','n','carcajada','risa'],guiño:['guiño','alto','ríe','ola','','r'],notemiro:['cerrado','alto','sonríe','quieto'],recarga:['cerrado','reto','sonríe','quieto'],sorpresa:['grande','alto','o','susto','!'],pica:['x','pena','carcajada','risa','🔥'],mareado:['x','pena','onda','marea','💫'],preocupado:['abierto','pena','onda','quieto','💧'],triste:['abierto','pena','triste','cae'],dormido:['cerrado','','o','duerme','z'],fuerte:['abierto','reto','ríe','quieto','cinta'],imparable:['estrella','alto','carcajada','salta','cinta','r'],enojado:['abierto','reto','onda','quieto'],envidia:['mira','reto','medio','quieto'],dorado:['abierto','alto','carcajada','quieto','','r'],vuela:['abierto','alto','carcajada','salta','',''],brillante:['estrella','alto','carcajada','salta','','r']};
const im=(n,c='',p='n')=>`<image href="${IMG}${p}-${n}.webp" width="600" height="600" class="${c}"/>`;
const nro=(m,w,a='tap',fg='',ov='')=>{const [e,b,o,mv,x,ray]=G[m],or='n',y=e==='lentes'?'abierto':e,t=x==='z'?'<g class="zz"><text x="455" y="150" font-size="90">z</text><text x="520" y="80" font-size="64">z</text></g>':x==='cinta'?'<path d="M93,178Q285,96 466,166" fill="none" stroke="#e4002b" stroke-width="27"/><path d="M96,176l-66,-22m66,22l-60,34" stroke="#b80022" stroke-width="19" stroke-linecap="round"/>':x?`<text x="475" y="120" font-size="104">${x}</text>`:'';
 return `<svg class="nro w-${mv}${or==='o'?' oro':''}" role="img" aria-label="Neuro: ${m}" viewBox="0 0 600 600" style="width:${w}px;" fill="${DK}" font-family="Fredoka,sans-serif" font-weight="600"><g class="bd">${fg}${ray?im('b-rayos','ry'):''}${im('b-izq','al')}${im('b-der','ar')}${im('b-cuerpo')}${ray?im('rayos','ry'):''}${im('pies','',or)}${im('izq','al',or)}${im('der','ar',or)}${im('cuerpo','',or)}${b?BR[b].map(d=>ln(d,10)).join(''):''}<g ${e==='mira'?'style="--gx:9px;--gy:-10px"':''}>${eye(y,0)}${eye(y,1)}</g>${e==='lentes'?`<g fill="none" stroke="${DK}" stroke-width="9"><circle cx="225" cy="280" r="54"/><circle cx="377" cy="274" r="54"/><path d="M279,274q22,-14 44,-2"/></g>`:''}${BO[o]}${t}${ov}</g></svg>`};


/* ═══════════ PARTES ═══════════ */
const A2=EX.lvl==='b',LIMITS={adults:100*60,kids:100*60};
const PORDER=EX.lvl==='p'?['L','R','V','G']:['L','R','V','G','W'];
const PES=EX.peso||null; /* Pre-A1: L30 R35 V20 G15. En A1 y A2 cada punto vale lo mismo. */
const PARTS={
 L:{emo:'🎧',quien:'joe',name:{es:'Escucha',en:'Listening'},instr:{es:'Toca ▶ para escuchar. Puedes oír cada audio 3 veces, normal o lento.',en:'Tap ▶ to listen. You can play each audio 3 times, normal or slow.'}},
 R:{emo:'📖',quien:'adelaida',name:{es:'Lectura',en:'Reading'},instr:{es:'Lee con calma: todas las respuestas están en el texto.',en:'Read calmly: every answer is in the text.'}},
 V:{emo:'🔤',quien:'lillibella',name:{es:'Vocabulario',en:'Vocabulary'},instr:{es:'Las palabras de tu módulo: clasifica, une, completa y encuentra la que no va.',en:'Your module words: sort, match, complete and find the one that does not belong.'}},
 G:{emo:'🧩',quien:'yoel',name:{es:'Gramática',en:'Grammar'},instr:{es:'Arma oraciones y busca errores. Ojo: algunas oraciones están bien.',en:'Build sentences and look for mistakes. Careful: some sentences are right.'}},
 W:{emo:'✍️',quien:'giuliana',name:{es:'Escritura',en:'Writing'},instr:{es:'Completa un mensaje y cambia oraciones. Las mayúsculas y el punto final no cuentan.',en:'Complete a message and change sentences. Capital letters and the final period don’t count.'}}
};
const Z=(es,en)=>lang==='es'?es:en;
const LVN={p:'Pre-A1',a:'A1',b:'A2'}[EX.lvl];
function arma(){document.body.dataset.l=EX.lvl;document.body.innerHTML=`<div class="app"><header class="hd"><div class="f">
 <button class="bk" id="bkb" aria-label="Volver · Back">←</button><div class="ti"><b id="mhtitle"></b><small id="mhsub"></small></div>
 <div class="tm" id="timerBox" style="display:none">⏱ <span id="timer">–</span></div><button class="bk" id="ajb" aria-label="Ajustes · Settings">⚙</button></div>
 <div class="pip" id="dots"></div></header>
 <main><div id="hub" style="display:none"></div><div id="mbody" style="display:none"><div id="qbox"></div></div><div id="results"></div><div id="reviewview"></div><div id="teacherview"></div></main>
 <div hidden><span id="counter"><i id="cq"></i><i id="tq"></i></span><i id="pfill"></i></div>
 <footer>Material protegido © JUCUM English Center</footer></div><div class="toast" id="toast" role="status"></div><div class="modal" id="modal"></div>`;
 document.getElementById('bkb').onclick=pideSalir;document.getElementById('ajb').onclick=ajustes;titulo();}
function titulo(){document.getElementById('mhtitle').textContent=enExamen()?(EX.final?Z('Examen final','Final exam')+' · '+EX.final:Z('Examen','Exam')):T[lang].hubT;document.getElementById('mhsub').textContent=LVN+' · '+EX.modulo;}
function hideAll(){['hub','mbody','results','reviewview','teacherview'].forEach(id=>{const e=document.getElementById(id);e.style.display='none';e.classList.remove('show');});document.getElementById('timerBox').style.display='none';document.getElementById('dots').innerHTML='';titulo();}
const enExamen=()=>document.getElementById('mbody').style.display==='block'&&!submitted;
/* ⚙ volver, reportar, idioma, acento y velocidad */
function hoja(h){const m=document.getElementById('modal');m.innerHTML=`<div class="mbox">${h}</div>`;m.classList.add('show');}
function ajustes(){hoja(`<h3>${Z('Ajustes','Settings')}</h3>
 ${A2?'':`<button class="aj" onclick="setLang(lang==='es'?'en':'es');ajustes()"><span>${Z('Idioma de las indicaciones','Language of the instructions')}</span><b>${Z('Español','English')}</b></button>`}
 <button class="aj" onclick="cycleAcc();ajustes()"><span>${Z('Acento del audio','Audio accent')}</span><b>${accent==='US'?Z('Americano','American'):Z('Británico','British')}</b></button>
 <button class="aj" onclick="reporta()"><span>${Z('Reportar un error','Report a mistake')}</span><b>→</b></button>
 <button class="aj" onclick="pideSalir()"><span>${Z('Volver a la plataforma','Back to the platform')}</span><b>→</b></button>
 <button class="mb2" onclick="closeModal()">${Z('Cerrar','Close')}</button>`);}
function reporta(){hoja(`<h3>${Z('¿Qué está mal?','What is wrong?')}</h3><p>${Z('Escríbelo con tus palabras. Tu examen sigue igual.','Write it in your own words. Your exam stays the same.')}</p><textarea id="rtx" rows="3" class="win"></textarea>
 <button class="mb1" onclick="mandaRep()">${Z('Enviar','Send')}</button><button class="mb2" onclick="closeModal()">${Z('Cancelar','Cancel')}</button>`);}
function mandaRep(){const v=document.getElementById('rtx').value.trim();if(!v)return;const q=enExamen()?QS[cur]:null;try{JUCUM_CONNECT.report('['+EX.act+(q?' · pregunta '+(cur+1)+' · '+q.id:'')+'] '+v);}catch(e){}closeModal();toast(Z('Gracias. Ya lo enviamos.','Thank you. It was sent.'));}
function pideSalir(){if(!enExamen()){goBack();return;}hoja(`<div class="co1">${nro('dormido',96)}</div><h3>${Z('¿Salir por ahora?','Leave for now?')}</h3><p>${Z('Tus respuestas quedan guardadas en este equipo y el reloj se detiene. Al volver, sigues en la misma pregunta.','Your answers stay saved on this device and the clock stops. When you come back, you continue on the same question.')}</p>
 <button class="mb1" onclick="closeModal()">${Z('Seguir en mi examen','Stay in my exam')}</button><button class="mb2" onclick="saveProg();goBack()">${Z('Salir','Leave')}</button>`);}
function goBack(){try{speechSynthesis.cancel();}catch(e){}const p='https://jucum-english-center.netlify.app/';if(document.referrer&&document.referrer.indexOf(p)===0){history.back();return;}if(UID){location.href=p+'?ir=examen';return;}if(history.length>1)history.back();else location.href=p;}
function setLang(l){lang=A2?'en':l;titulo();
 if(document.getElementById('hub').style.display!=='none'){(!VARIANT||!BANK[VARIANT])?renderPicker():renderHub();}
 if(document.getElementById('mbody').style.display!=='none')renderQ(cur,1);
 if(document.getElementById('teacherview').style.display!=='none'&&tData)paintTeacher();}
function langHTML(){return A2?'':`<div class="seg"><button aria-pressed="${lang==='es'}" onclick="setLang('es')">Español</button><button aria-pressed="${lang==='en'}" onclick="setLang('en')">English</button></div>`;}

/* ═══════════ INICIO ═══════════ */
const ptsDe=b=>b.reduce((n,q)=>n+(q.pts||1),0);
function renderPicker(){const t=T[lang];document.getElementById('hub').innerHTML=`<div class="hero">${nro('saluda',150)}<div><h1>${t.hubT}</h1><p>${EX.modulo}</p></div></div>${langHTML()}
 <h2>${t.pickT}</h2><p class="su">${Z('Tu teacher te indicó cuál te toca.','Your teacher told you which one is yours.')}</p>
 <div class="ver">${[['kids','lillibella',Z('Niños','Children')],['adults','ariela',Z('Adultos','Adults')]].map(v=>`<button onclick="chooseVariant('${v[0]}')">${an(v[1],120)}<b>${v[2]}</b><span>${ptsDe(BANK[v[0]])} ${Z('puntos','points')} · ${Z('apruebas con','pass mark')} ${passMark()}</span></button>`).join('')}</div>`;}
function renderHub(){const t=T[lang],done=myAttempts.length>0&&!ALLOW_RETRY,anulado=!done&&isVoided(),prog=loadProg(),sigue=prog&&prog.v===VARIANT&&!done;
 const c={};QS.forEach(q=>c[q.part]=(c[q.part]||0)+(q.pts||1));
 let mid='';
 if(done){const a=myAttempts[0],v=(a.sections&&a.sections._v)||VARIANT,ok=a.score>=passMark(v),bank=BANK[v]||QS;
  mid=`<div class="res ${ok?'ok':'no'}"><h2>${t.done1}</h2><div class="nota">${a.score}<small>/100</small></div><b>${ok?Z('Aprobado','Passed'):Z('Aún no aprueba','Not passed yet')}</b><p>${t.done2}</p></div>
  <button class="lk" onclick="toggleRev('hubrev',this)">${t.revShow}</button><div class="review" id="hubrev">${sameBank(a)?buildReview(a.answers,bank,'s'):oldVerNote()}</div>${EX.final===1?p2Block():''}<button class="go" onclick="goBack()">${t.backPlat.replace('↩ ','')}</button>`;
 }else if(anulado)mid=`<div class="res no"><h2>${Z('Tu tiempo se agotó','Your time is up')}</h2><p>${Z('No registramos ninguna nota. Pide a tu teacher que te habilite el examen otra vez.','No grade was recorded. Ask your teacher to open the exam again.')}</p></div>`;
 else mid=`<ul class="reg"><li>${ALLOW_RETRY?Z('En esta prueba puedes dar el examen las veces que quieras.','In this test you can take the exam as many times as you want.'):Z('Tienes <b>un solo intento</b>: el primero es el que vale.','You have <b>one attempt</b>: the first one counts.')}</li>
  <li>${Z('Son <b>100 minutos</b>. Si sales, el reloj se detiene y tus respuestas se guardan.','You have <b>100 minutes</b>. If you leave, the clock stops and your answers are saved.')}</li>
  <li>${Z('Al pasar a la siguiente pregunta <b>ya no puedes volver</b>.','Once you go to the next question <b>you can’t go back</b>.')}</li>
  <li>${Z('Las salidas de esta pestaña quedan registradas.','Leaving this tab is recorded.')}</li></ul>
  <button class="go" onclick="startExam(${sigue?'true':'false'})">${sigue?Z('Continuar mi examen','Continue my exam'):Z('Comenzar mi examen','Start my exam')}</button><p class="su ce">${Z('Apruebas con','Pass mark:')} <b>${passMark()}</b></p>`;
 document.getElementById('hub').innerHTML=`${!UID?`<div class="demo">${t.demo}</div>`:''}<div class="hero">${nro(done?'feliz':sigue?'fuerte':'saluda',150)}<div><h1>${sigue?Z('Seguimos donde te quedaste','We continue where you stopped'):t.hubT}</h1><p>${EX.modulo}${EX.ninos&&VARIANT==='kids'?' · '+Z('versión niños','children’s version'):''}</p></div></div>
 ${done||anulado?'':langHTML()}${done?'':`<div class="pts">${PORDER.map(p=>`<div>${an(PARTS[p].quien,74)}<b>${PARTS[p].name[lang]}</b><span>${PES?PES[p]+' %':c[p]+' '+Z('puntos','points')}</span></div>`).join('')}</div>`}${mid}`;}

/* ═══════════ PREGUNTA ═══════════ */
function paintTimer(){const b=document.getElementById('timerBox');document.getElementById('timer').textContent=fmt(Math.max(0,remain));b.className='tm'+(remain<=60?' crit':remain<=300?' warn':'');}
/* avance: una barra por parte; el alumno ve cuánto le falta sin contar 80 números */
function paintDots(){if(!enExamen())return;document.getElementById('dots').innerHTML=PORDER.map(p=>{const ix=QS.map((q,i)=>i).filter(i=>QS[i].part===p),h=ix.filter(i=>i<cur||(i===cur&&isAnswered(i))).length;return `<i class="${QS[cur].part===p?'y':''}" style="flex:${ix.length}"><u style="width:${h/ix.length*100}%"></u></i>`;}).join('');}
function progress(){}
const HAB=[['notemiro','No te miro. Tú tranquilo.','I’m not looking. Take your time.'],['fuerte','Vas con buen ritmo. Sigue.','Good rhythm. Keep going.'],['idea','Si dudas, lee la pregunta otra vez.','If you’re not sure, read the question again.'],['feliz','Respira. Ya avanzaste bastante.','Breathe. You have done a lot already.'],['recarga','Recargando energía contigo…','Recharging energy with you…'],['imparable','¡Ya falta poco!','Almost there!']];
function habla(i){const n=QS.length,k=[.14,.3,.46,.6,.76,.92].findIndex(x=>Math.round(x*n)===i);return k<0||QS[i-1]&&QS[i-1].part!==QS[i].part?'':`<div class="nh">${nro(HAB[k][0],64)}<b>${lang==='es'?HAB[k][1]:HAB[k][2]}</b></div>`;}
function partBanner(i){const q=QS[i];if(i&&QS[i-1].part===q.part)return '';const pm=PARTS[q.part],x=PORDER.indexOf(q.part)+1;return `<div class="ban">${an(pm.quien,112)}<div><small>${Z('Parte','Part')} ${x} ${Z('de','of')} ${PORDER.length}</small><h2>${pm.name[lang]}</h2><p>${pm.instr[lang]}</p></div></div>`;}
function passageHTML(q){if(q.frag==null)return '';const f=PASSAGES[VARIANT][q.frag-1];return `<div class="pas"><b>${esc(f.t)}</b>${f.d?f.p.map(x=>{const k=x.indexOf(': ');return `<p class="dl"><i>${esc(x.slice(0,k))}</i><span>${esc(x.slice(k+2))}</span></p>`;}).join(''):f.p.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;}
function chatHTML(q){return `<div class="chatbox">${q.chat.map((m,k)=>`<div class="bub ${k%2?'r':'l'}"><b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`).join('')}</div>`;}
const TIPO={dc:['Dictado con fichas','Dictation'],hs:['Escondidas en la story','Hide and Seek'],caza:['Caza en el párrafo','Paragraph hunt']};
function renderQ(i,solo){cur=i;try{window.__JEC_LIVE_EXTRA={name:Z('Pregunta ','Question ')+(i+1)+Z(' de ',' of ')+QS.length};}catch(e){}
 titulo();const q=QS[i],t=T[lang],pr=q.prompt[lang]||q.prompt.en,y=window.scrollY,ult=i===QS.length-1;
 const au=q.audio?`<div class="aud"><button class="pl" id="pb${i}" ${plays[i]>=3?'disabled':''} onclick="playAudio(${i})">▶ ${Z('Escuchar','Listen')}</button><button onclick="toggleRate(${i})" aria-pressed="${rateMode==='slow'}">${rateMode==='slow'?Z('Lento','Slow'):'Normal'}</button><span id="pl${i}">${quedan(i)}</span></div>`:'';
 document.getElementById('qbox').innerHTML=partBanner(i)+habla(i)+`<section class="q t-${q.type}"><div class="qn"><b>${i+1}</b><span>${Z('de','of')} ${QS.length}</span>${q.rev?`<em>${Z('Repaso','Review')} M${q.rev}</em>`:''}${(q.pts||1)>1?`<em>${q.pts} ${Z('puntos','points')}</em>`:''}</div>
 ${q.pas===0?'':passageHTML(q)}<h3 class="qp">${pr}</h3>${q.nota?`<p class="su">${q.nota[lang]||q.nota.en}</p>`:''}${au}${q.pic?`<img class="qi" src="${q.pic}" alt="">`:''}
 ${typeof q.text==='string'&&q.type!=='write'?`<div class="qquote">${esc(q.text)}</div>`:''}${q.tr&&lang==='es'?`<p class="su">${esc(q.tr)}</p>`:''}${bodyHTML(q,i)}</section>
 <div class="ft"><button class="go" onclick="${ult?'askSubmit()':'nextQ('+i+')'}">${ult?Z('Entregar mi examen','Submit my exam'):Z('Siguiente','Next')}</button></div>`;
 if(q.type==='caza')czMount(i);paintDots();if(renderQ.u===i||solo)window.scrollTo({top:y});else window.scrollTo({top:0});renderQ.u=i;}
/* ═══════════ AUDIO: voz del dispositivo; en los diálogos cambia de voz por persona ═══════════ */
const quedan=i=>{const n=Math.max(0,3-(plays[i]||0));return n?Z(n===1?'Queda 1 vez':'Quedan '+n+' veces',n===1?'1 play left':n+' plays left'):Z('Ya usaste tus 3 veces','You used your 3 plays');};
function say(text){try{if(!('speechSynthesis'in window)){toast(Z('Tu navegador no tiene voz','Your browser has no voice'));return;}speechSynthesis.cancel();
 const v=pickVoice();String(text).split(' / ').forEach((p,k)=>{const u=new SpeechSynthesisUtterance(p.replace(/^[^:]{1,14}: /,x=>text.includes(' / ')?'':x));u.rate=rateMode==='slow'?.6:.9;if(text.includes(' / '))u.pitch=k%2?.75:1.2;if(v){u.voice=v;u.lang=v.lang;}else u.lang=accent==='UK'?'en-GB':'en-US';speechSynthesis.speak(u);});}catch(e){}}
function playAudio(i){const q=QS[i];if(!q.audio)return;if((plays[i]||0)>=3){toast(quedan(i));return;}plays[i]=(plays[i]||0)+1;say(q.audio);saveProg();const el=document.getElementById('pl'+i);if(el)el.textContent=quedan(i);if(plays[i]>=3){const b=document.getElementById('pb'+i);if(b)b.disabled=true;}}
function toggleRate(i){rateMode=rateMode==='slow'?'normal':'slow';renderQ(i,1);}
function cycleAcc(){accent=accent==='US'?'UK':'US';}
/* ═══════════ MAPA ═══════════ */
const LUG={church:'l-church',bank:'l-hotel',bakery:'l-bakery',clinic:'l-clinic',hotel:'l-hotel',market:'l-market',park:'l-park',pharmacy:'l-pharmacy',restaurant:'l-restaurant',school:'school',house:'house','bus stop':'l-busstop',library:'school',tree:'arbol1',station:'l-busstop'};
function hotHTML(q,i){const p=picks[i],W=360,H=300,cx=q.map.map(r=>r.length),y=[8,176],calle=q.calle||'Main Street';
 const it=q.map.map((r,f)=>r.map((c,k)=>{const w=W/cx[f],x=w*k+w/2;if(c[0]==='?'){const id=c.slice(1);return `<g class="hz ${p===id?'sel':''}" onclick="hotPick(${i},'${id}')" tabindex="0" role="button" aria-label="${Z('Lugar','Place')} ${id}"><rect x="${x-46}" y="${y[f]+10}" width="92" height="96" rx="16"/><circle cx="${x}" cy="${y[f]+58}" r="24"/><text x="${x}" y="${y[f]+67}" text-anchor="middle">${id}</text></g>`;}
  return `<image href="${IMG}${LUG[c]||'house'}.webp" x="${x-48}" y="${y[f]}" width="96" height="92" preserveAspectRatio="xMidYMax meet"/><rect class="et" x="${x-46}" y="${y[f]+90}" width="92" height="22" rx="11"/><text class="en" x="${x}" y="${y[f]+106}" text-anchor="middle">${c[0].toUpperCase()+c.slice(1)}</text>`;}).join('')).join('');
 return `<div class="mapa"><svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#cfeeb0"/><rect y="130" width="${W}" height="38" fill="#8b97a8"/><path d="M6 149h${W-12}" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/><text class="ca" x="${W/2}" y="154" text-anchor="middle">${esc(calle)}</text>${it}</svg></div>`;}
function hotLabelX(){}
/* ═══════════ NOTA ═══════════ */
function compute(){const agg={};PORDER.forEach(p=>agg[p]={h:0,t:0});let tot=0,got=0;
 QS.forEach((q,i)=>{const w=q.pts||1,f=qFrac(q,picks[i]);agg[q.part].t+=w;agg[q.part].h+=w*f;tot+=w;got+=w*f;});
 let score=Math.round(got/tot*100);if(PES){let s=0;PORDER.forEach(p=>{const a=agg[p];if(a.t)s+=a.h/a.t*PES[p];});score=Math.round(s);}
 PORDER.forEach(p=>{agg[p].h=Math.round(agg[p].h*10)/10;});
 return {score,correct:Math.round(got*10)/10,total:tot,agg,answers:QS.map((q,i)=>({i,p:picks[i],ok:qFrac(q,picks[i])===1})),duration:Math.min(LIMIT,spentSec())};}
/* la familia JUCUM celebra solo si aprueba */
function finHTML(A,ok,tarde){const t=T[lang],mn=Math.max(1,Math.round(A.duration/60));return `<div id="saveStat"></div>${tarde?`<div class="demo">${t.timeout.replace('⏱ ','')}</div>`:''}
 <div class="res ${ok?'ok':'no'}">${ok?'<div class="fami" role="img" aria-label="Familia JUCUM"></div>':nro('casi',150)}<h1>${ok?Z('¡Aprobaste!','You passed!'):Z('Todavía no','Not yet')}</h1><div class="nota">${A.score}<small>/100</small></div>
 <div class="mk"><i style="width:${A.score}%"></i><u style="left:${passMark(VARIANT)}%"></u></div><p>${ok?Z('Llegaste a la nota que necesitabas. Es el resultado de tu constancia.','You reached the score you needed. That is the result of your practice.'):Z('Esta vez no llegaste a la nota mínima. Tu teacher verá tus respuestas y te dirá qué reforzar.','You didn’t reach the pass mark this time. Your teacher will see your answers and tell you what to practice.')}</p>
 <div class="tres"><span><b>${A.correct}</b> ${Z('de','of')} ${A.total} ${Z('puntos','points')}</span><span><b>${mn}</b> min</span><span>${Z('Mínimo','Pass mark')} <b>${passMark(VARIANT)}</b></span></div></div>${EX.final===1?p2Block():''}
 <h2>${Z('Así te fue en cada parte','How you did in each part')}</h2><div class="pr">${PORDER.map(p=>{const a=A.agg[p];if(!a.t)return '';const pc=Math.round(a.h/a.t*100);return `<div>${an(PARTS[p].quien,58)}<div><b>${PARTS[p].name[lang]}</b><div class="mk"><i style="width:${pc}%"></i></div></div><strong>${pc} %</strong></div>`;}).join('')}</div>
 <button class="lk" onclick="toggleRev('rev',this)">${t.revShow}</button><div class="review" id="rev">${buildReview(A.answers,QS,'s')}</div><button class="go" onclick="goBack()">${Z('Volver a la plataforma','Back to the platform')}</button>`;}
/* ═══════════ TEXTOS UI ═══════════ */
const T={
es:{title:EX.tit[0],sub:EX.sub,hubT:EX.tit[0],hubS:EX.sub,
rules:['Tienes <b>UN solo intento</b> — el primero es el que vale.','Tiempo límite: se entrega solo al llegar a 0:00.','Tus respuestas se <b>guardan solas</b>: si se corta el internet o se cierra la página, vuelve a entrar y continúas donde ibas.','📵 Quédate en esta pestaña. Las salidas quedan registradas para tu teacher.','Al pasar a la siguiente pregunta <b>ya no puedes volver</b>: responde con calma antes de avanzar.'],
neuroHub:'<b>Neuro te acompaña:</b> todo lo que verás aquí ya lo practicaste — las mismas mecánicas, la historia de TU módulo. Esto no es una trampa: es tu oportunidad de ver cuánto ya adquiriste. Respira, empieza suave y confía en tu práctica. 💪',
start:'🎓 Comenzar mi examen →',resume:'▶ Continuar mi examen (en progreso)',
done1:'Ya rendiste este examen',done2:'Tu nota quedó registrada automáticamente en el momento en que entregaste. Puedes ver tu resultado y tus respuestas abajo.',
demo:'Modo prueba: abriste el examen fuera de la plataforma. No se guarda ninguna nota y puedes rendirlo las veces que quieras.',
partOf:'Parte',qOf:'Pregunta',writeHere:'Escribe tu respuesta aquí…',tapNote:'Toca la palabra que crees incorrecta. Toca otra para cambiar.',
orderTap:'Tu oración (toca una ficha para regresarla):',orderBank:'Fichas:',
poolNote:'Toca una ficha y luego toca dónde va:',allPlaced:'✔ Ya colocaste todas las fichas',bankEmpty:'✔ Banco vacío',seqNote:'Toca las líneas en orden (toca otra vez para quitar el número):',mtNote:'Toca a la izquierda y luego su pareja a la derecha:',
play:'▶ Escuchar',plays:'reproducciones restantes',noPlays:'Ya usaste tus 3 reproducciones',
next:'Siguiente →',finish:'Entregar mi examen ✅',oneway:'➡️ Al pasar a la siguiente <b>ya no puedes volver</b>: responde con calma antes de avanzar.',noBack:'➡️ No se puede volver atrás en este examen.',skipQ:'Vas a avanzar SIN responder esta pregunta.\n\nNo podrás volver a ella y contará como no respondida.\n\n¿Avanzar igual?',
confirmT:'¿Entregar tu examen?',confirmMiss:function(n){return 'Dejaste <b>'+n+'</b> pregunta(s) sin responder. Como este examen no permite volver atrás, contarán como no respondidas.';},
confirmOk:'Respondiste todas las preguntas. Al entregar ya no puedes cambiar nada.',
confirmGo:'Sí, entregar',confirmNo:'Volver al examen',
timeout:'⏱ Se acabó el tiempo — tu examen se entregó solo con lo que respondiste.',
resT:'¡Examen entregado!',resS:'Gracias por tu esfuerzo y tu constancia. 🎉',
pass:'¡Aprobaste! 🎉',passS:'Llegaste a la nota que necesitabas. ¡Felicitaciones por tu constancia!',fail:'Aún no apruebas',failS:'No llegaste a la nota mínima esta vez. Tu teacher verá tus respuestas y te dirá qué reforzar — cada pregunta de hoy también fue práctica. 🌱',
revShow:'🔍 Ver mis respuestas (correctas e incorrectas)',revHide:'Ocultar mis respuestas',myAns:'Tu respuesta: ',passedChip:'✅ Aprobado',failChip:'🌱 Aún no aprueba',
resNote:'✅ Esta es tu <b>nota final</b>: se calculó y quedó registrada automáticamente en este momento. Tu teacher ya puede verla — no hay nada más que esperar.',
hits:'Aciertos',time:'Tiempo',score:'Nota',needed:'Nota mínima',breakT:'📊 Tu resultado por parte',breakS:'Así saliste en cada parte del examen.',
neuroEnd:'<b>Neuro:</b> pase lo que pase con la nota, cada pregunta de hoy también fue práctica — tu cerebro siguió aprendiendo. Sigue con tus minutos diarios. 🌱',
backPlat:'↩ Volver a la plataforma',
tabWarn:'📵 Quédate en tu examen — la salida quedó registrada',
tT:'Panel del profesor · Examen de fin de módulo',tS:'Un intento por alumno · nota automática por parte · salidas de pestaña.',
tGroup:'Grupo',tAll:'Todos los grupos',tRefresh:'↻ Actualizar',tLoad:'Cargando…',tFail:'No se pudieron cargar los datos. Revisa tu internet e intenta «Actualizar».',tNone:'Aún no hay alumnos que hayan rendido.',
tAvg:'Promedio',tDone:'Rindieron',tExits:'salidas de pestaña',view:'Ver respuestas',variant:'Versión',
yourAns:'Su respuesta: ',correctAns:'Correcta: ',noAns:'(sin responder)',back:'← Volver',
pickT:'¿Qué versión vas a rendir?',pickS:'Tu teacher te indicó cuál te toca. Si abriste esto desde la plataforma, la versión ya viene elegida.',
protect:'Material protegido © JUCUM EC'},
en:{title:EX.tit[1],sub:EX.sub,hubT:EX.tit[1],hubS:EX.sub,
rules:['You have <b>ONE attempt</b> — the first one counts.','Time limit: it auto-submits at 0:00.','Your answers <b>save automatically</b>: if the internet drops or the page closes, come back and continue where you were.','📵 Stay on this tab. Exits are logged for your teacher.','Once you move to the next question <b>you cannot go back</b>: answer calmly before moving on.'],
neuroHub:'<b>Neuro is with you:</b> everything here is what you practiced — same mechanics, YOUR module\'s story. This is not a trap: it\'s your chance to see how much you\'ve acquired. Breathe, start easy and trust your practice. 💪',
start:'🎓 Start my exam →',resume:'▶ Continue my exam (in progress)',
done1:'You already took this exam',done2:'Your grade was registered automatically when you submitted. You can see your result and answers below.',
demo:'Test mode: you opened the exam outside the platform. No grade is saved, and you can take it as many times as you want.',
partOf:'Part',qOf:'Question',writeHere:'Type your answer here…',tapNote:'Tap the word you think is wrong. Tap another to change.',
orderTap:'Your sentence (tap a chip to send it back):',orderBank:'Chips:',
poolNote:'Tap a chip, then tap where it goes:',allPlaced:'✔ All chips placed',bankEmpty:'✔ Bank empty',seqNote:'Tap the lines in order (tap again to remove the number):',mtNote:'Tap on the left, then its match on the right:',
play:'▶ Listen',plays:'plays left',noPlays:'You used your 3 plays',
next:'Next →',finish:'Submit my exam ✅',oneway:'➡️ Once you move on you <b>cannot go back</b>: answer calmly before advancing.',noBack:'➡️ You cannot go back in this exam.',skipQ:'You are moving on WITHOUT answering.\n\nYou will not be able to return and it will count as unanswered.\n\nContinue?',
confirmT:'Submit your exam?',confirmMiss:function(n){return 'You left <b>'+n+'</b> question(s) unanswered. This exam has no back navigation, so they count as unanswered.';},
confirmOk:'You answered every question. After submitting you can\'t change anything.',
confirmGo:'Yes, submit',confirmNo:'Back to the exam',
timeout:'⏱ Time\'s up — your exam was submitted with what you answered.',
resT:'Exam submitted!',resS:'Thank you for your effort and consistency. 🎉',
pass:'You passed! 🎉',passS:'You reached the score you needed. Congratulations!',fail:'Not passed yet',failS:'You didn\'t reach the minimum this time. Your teacher will review your answers and tell you what to reinforce — every question today was also practice. 🌱',
revShow:'🔍 See my answers (right and wrong)',revHide:'Hide my answers',myAns:'Your answer: ',passedChip:'✅ Passed',failChip:'🌱 Not yet',
resNote:'✅ This is your <b>final grade</b>: it was calculated and registered automatically right now. Your teacher can already see it.',
hits:'Correct',time:'Time',score:'Score',needed:'Pass mark',breakT:'📊 Your result by part',breakS:'How you did in each part of the exam.',
neuroEnd:'<b>Neuro:</b> whatever the grade, every question today was also practice — your brain kept learning. Keep your daily minutes. 🌱',
backPlat:'↩ Back to the platform',
tabWarn:'📵 Stay on your exam — the exit was logged',
tT:'Teacher panel · End-of-module exam',tS:'One attempt per student · automatic score by part · tab exits.',
tGroup:'Group',tAll:'All groups',tRefresh:'↻ Refresh',tLoad:'Loading…',tFail:'Could not load data. Check your internet and press "Refresh".',tNone:'No students have taken it yet.',
tAvg:'Average',tDone:'Took it',tExits:'tab exits',view:'View answers',variant:'Version',
yourAns:'Their answer: ',correctAns:'Correct: ',noAns:'(not answered)',back:'← Back',
pickT:'Which version will you take?',pickS:'Your teacher told you which one. If you opened this from the platform, the version is already set.',
protect:'Protected material © JUCUM EC'}};

/* ═══════════ ESTADO ═══════════ */
let lang=EX.lvl==='b'?'en':'es',QS=[],LIMIT=0,picks=[],plays=[],cur=0,remain=0,timer=null,startedAt=0,exits=0,submitted=false,lastTimedOut=false,myAttempts=[],spentBase=0;
const fmt=s=>Math.floor(s/60)+':'+String(Math.max(0,s)%60).padStart(2,'0');
function fy(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function norm(s){return String(s||'').toLowerCase().replace(/[’‘´`]/g,"'").replace(/[.?!¿¡,]+\s*$/,'').replace(/\s+/g,' ').trim();}
/* isn't = is not: las dos formas valen */
function larga(s){return norm(s).replace(/can't/g,'cannot').replace(/can not/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/'re\b/g,' are').replace(/'m\b/g,' am').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/[,;:!?"“”.]/g,'').replace(/\s+/g,' ').trim();}
function eqSet(a,b){if(a.length!==b.length)return false;const s=new Set(a);return b.every(x=>s.has(x));}
function isRight(q,p){
  if(!q||p==null)return false;
  if(q.type==='hs'||q.type==='caza')return qFrac(q,p)===1;
  if(q.type==='insert')return p===q.slot;
  if(q.type==='hotspot')return p===q.zone;
  if((q.type==='order'||q.type==='multi')&&!Array.isArray(p))return false;
  if(q.type==='single')return p===q.correct;
  if(q.type==='multi')return Array.isArray(p)&&eqSet(p,q.correct);
  if(q.type==='write')return q.acc.some(a=>larga(a)===larga(p));
  if(q.type==='tap')return p===q.err;
  if(q.type==='order')return Array.isArray(p)&&p.length===q.chips.length&&p.every((c,i)=>c===q.chips[i]);
  if(q.type==='boxes'){const st=p||{};const n=[].concat.apply([],Object.keys(st).map(k=>st[k]||[])).length;
    return n===q.chips.length&&Object.keys(q.key).every(k=>eqSet(st[k]||[],q.key[k]));}
  if(q.type==='cloze')return Object.keys(q.key).every(g=>(p||{})[g]===q.key[g]);
  if(q.type==='match')return q.left.every((_,li)=>(p||{})[li]===li);
  if(q.type==='seq')return Array.isArray(p)&&p.length===q.items.length&&p.every((v,x)=>v===x);
  return false;
}
function isAnswered(i){const q=QS[i],p=picks[i];
  if(p==null)return false;
  if(q.type==='caza')return !!p.done;
  if(q.type==='hs')return q.finds.every((f,k)=>String((p||{})[k]||'').trim()!=='');
  if(q.type==='multi')return p.length>0;
  if(q.type==='write')return String(p).trim()!=='';
  if(q.type==='order')return p.length===q.chips.length;
  if(q.type==='boxes')return [].concat.apply([],Object.keys(p).map(k=>p[k]||[])).length===q.chips.length;
  if(q.type==='cloze')return Object.keys(q.key).every(g=>!!p[g]);
  if(q.type==='match')return Object.keys(p).length===q.left.length;
  if(q.type==='seq')return Array.isArray(p)&&p.length===q.items.length;
  return true;}
function ansText(q,p){
  if(!q||p==null)return null;
  if(q.lab)return q.lab['ABCD'.indexOf(p)];
  if(q.type==='hs')return q.finds.map((f,k)=>(k+1)+') '+(((p||{})[k])||'—')).join(' · ');
  if(q.type==='insert')return insText(q,p);
  if(q.type==='hotspot')return hotLabel(q,p);
  if(q.type==='caza')return Math.round(qFrac(q,p)*100)+'% '+(lang==='es'?'de precisión':'accuracy');
  if(q.type==='order'&&!Array.isArray(p))return String(p);
  if(q.type==='multi'&&!Array.isArray(p))return String(p);
  if(q.type==='tap')return p===-1?(lang==='es'?'No tiene error':'No mistake'):q.words[p];
  if(q.type==='boxes')return q.boxes.map(b=>b.lab+': '+((p||{})[b.id]||[]).join(' / ')).join(' · ');
  if(q.type==='cloze')return Object.keys(q.key).map((g,x)=>(x+1)+') '+((p||{})[g]||'—')).join(' · ');
  if(q.type==='match')return q.left.map((tx,li)=>(li+1)+') '+(q.right[(p||{})[li]]||'—')).join(' · ');
  if(q.type==='seq')return (Array.isArray(p)?p:[]).map(x=>q.items[x]).join(' → ');
  if(q.type==='order')return p.join(' ');
  if(Array.isArray(p))return p.length?p.join(', '):null;
  return String(p).trim()||null;}
function corrText(q){
  if(q.type==='hs')return q.finds.map((f,k)=>(k+1)+') '+Z('oración ','sentence ')+f.ans).join(' · ');
  if(q.type==='insert')return insText(q,q.slot);
  if(q.type==='hotspot')return hotLabel(q,q.zone);
  if(q.type==='caza')return lang==='es'?'todas las parejas y los '+Object.keys(q.cz.fix).length+' errores':'all pairs and the '+Object.keys(q.cz.fix).length+' mistakes';
  if(q.lab)return q.lab[0];
  if(q.type==='single')return q.correct;
  if(q.type==='multi')return q.correct.join(', ');
  if(q.type==='write')return q.show||q.acc[0];
  if(q.type==='tap')return q.err===-1?(lang==='es'?'No tiene error':'No mistake'):'«'+q.words[q.err]+'» → '+q.fix;
  if(q.type==='boxes')return q.boxes.map(b=>b.lab+': '+(q.key[b.id]||[]).join(' / ')).join(' · ');
  if(q.type==='cloze')return Object.keys(q.key).map((g,x)=>(x+1)+') '+q.key[g]).join(' · ');
  if(q.type==='match')return q.left.map((tx,li)=>tx+' → '+q.right[li]).join(' · ');
  if(q.type==='seq')return q.items.map((tx,x)=>(x+1)+') '+tx).join(' · ');
  if(q.type==='order')return q.chips.join(' ');
  return '';}

/* ═══════════ AUDIO (TTS 🇺🇸/🇬🇧 como sus materiales) ═══════════ */
let accent='US';let rateMode='normal';
function pickVoice(){try{const vs=speechSynthesis.getVoices()||[];const want=accent==='UK'?'en-gb':'en-us';
  let v=vs.find(x=>x.lang&&x.lang.toLowerCase().replace('_','-').startsWith(want)&&/google/i.test(x.name));
  if(!v)v=vs.find(x=>x.lang&&x.lang.toLowerCase().replace('_','-').startsWith(want));
  if(!v)v=vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith('en'));
  return v||null;}catch(e){return null;}}
try{speechSynthesis.onvoiceschanged=function(){pickVoice();};}catch(e){}
/* ═══════════ PERSISTENCIA DE PROGRESO (resume) ═══════════ */
/* ⏸ El tiempo se guarda GASTADO, no la hora de inicio: al cerrar y volver, el examen
   continúa con los minutos que le quedaban (fix-examenes-2026-08-23). */
function spentSec(){return spentBase+Math.max(0,Math.floor((Date.now()-startedAt)/1000));}
function saveProg(){if(submitted)return;try{localStorage.setItem(PROGKEY(),JSON.stringify({v:VARIANT,s:startedAt,sp:spentSec(),p:picks,c:cur,x:exits,pl:plays}));}catch(e){}}
function loadProg(){try{return JSON.parse(localStorage.getItem(PROGKEY())||'null');}catch(e){return null;}}
function clearProg(){try{localStorage.removeItem(PROGKEY());}catch(e){}}

/* ═══════════ RUTEO ═══════════ */
async function route(){
  hideAll();stopTimer();
  if(IS_TEACHER){document.getElementById('teacherview').style.display='block';renderTeacher();return;}
  document.getElementById('hub').style.display='block';
  if(!VARIANT||!BANK[VARIANT]){renderPicker();return;}
  QS=BANK[VARIANT];LIMIT=LIMITS[VARIANT];
  try{ outboxFlush(); }catch(e){}
  try{ await rescueLocal(); }catch(e){}
  try{ await loadMinPass(); }catch(e){}
  myAttempts=await loadMyAttempts();
  renderHub();
}
function chooseVariant(v){VARIANT=v;route();}
/* ═══════════ TIMER ═══════════ */
function startTimer(){stopTimer();paintTimer();timer=setInterval(()=>{remain=LIMIT-spentSec();paintTimer();if(remain>0&&remain%15===0)saveProg();if(remain<=900&&chimed<2){chimed++;chime();toast('⏱ Quedan 15 minutos — vas bien, respira y sigue con calma 🌿');setTimeout(function(){if(chimed<2){chimed++;chime();}},8000);}if(remain<=0){stopTimer();lastTimedOut=true;submitExam(true);}},1000);}
function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
/* ═══════════ EXAMEN ═══════════ */
function startExam(resume){
  const prog=resume?loadProg():null;
  if(prog&&prog.v===VARIANT){spentBase=Math.max(0,Number(prog.sp)||0);startedAt=Date.now();picks=prog.p||[];cur=Math.min(prog.c||0,QS.length-1);exits=prog.x||0;plays=prog.pl||[];}
  else{spentBase=0;startedAt=Date.now();picks=new Array(QS.length).fill(null);plays=new Array(QS.length).fill(0);cur=0;exits=0;}
  while(picks.length<QS.length)picks.push(null);
  submitted=false;lastTimedOut=false;
  remain=LIMIT-spentSec();
  if(remain<=0){voidByTime();return;}
  saveProg();
  hideAll();
  document.getElementById('mbody').style.display='block';
  document.getElementById('counter').style.display='inline-block';
  document.getElementById('timerBox').style.display='flex';
  document.getElementById('tq').textContent=QS.length;
  renderQ(cur);startTimer();window.scrollTo({top:0});
}
function bodyHTML(q,i){
  const t=T[lang],p=picks[i];
  if(q.type==='single'||q.type==='multi'){
    const multi=q.type==='multi';
    const shuf=q._shuf||(q._shuf=fy(q.opts));
    return `${q.chat?chatHTML(q):''}<div class="opts${q.pics?' pics':''}${q.tiles?' tiles':''}" id="op${i}">${shuf.map(o=>{
      const sel=multi?(Array.isArray(p)&&p.includes(o)):p===o;
      if(q.pics){const sc=String(q.pics[o]||'🖼️');
        return `<button class="opt pic ${sel?'sel':''}" data-v="${esc(o)}" onclick="pick(${i},this)"><span class="pcell">${sc}</span>${q.tiles?'':`<span>${esc(o)}</span>`}</button>`;}
      return `<button class="opt ${multi?'multi':'single'} ${sel?'sel':''}" data-v="${esc(o)}" onclick="pick(${i},this)"><span class="mk"></span><span>${esc(o)}</span></button>`;}).join('')}</div>`;
  }
  if(q.type==='hs'){const st=picks[i]||{};
    return `<div class="passage hsp"><div class="plab">📖 ${esc(q.title)}</div><div class="hsl">${q.sents.map((x,k)=>`<p><b>${k+1}</b>${esc(x)}</p>`).join('')}</div></div>
      <div class="hsf">${q.finds.map((f,k)=>`<label class="hsrow"><span>${k+1}. ${esc(lang==='es'?f.qes:f.q)}${lang==='es'?`<br><small>${esc(f.q)}</small>`:''}</span><input class="hsin" inputmode="numeric" maxlength="2" placeholder="Nº" aria-label="${lang==='es'?'Número de oración':'Sentence number'}" value="${esc(st[k]||'')}" oninput="hsIn(${i},${k},this)"></label>`).join('')}</div>`;}
  if(q.type==='caza')return `<div class="caza" id="cz${i}"></div>`;
  if(q.type==='insert')return insHTML(q,i);
  if(q.type==='hotspot')return hotHTML(q,i);
  if(q.type==='write')return `${q.text?`<div class="qquote">${esc(q.text)}</div>`:''}<input class="win" id="wi${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t.writeHere}" value="${p?esc(p):''}" oninput="writeIn(${i},this.value)">`;
  if(q.type==='tap')return `<div class="words${q.block?' blk':''}" id="tp${i}">${q.words.map((w,x)=>`<button class="wd ${p===x?'sel':''}" onclick="tapWord(${i},${x})">${esc(w)}</button>`).join('')}</div>${q.block||q.noOk?'':`<button class="wd okbtn ${p===-1?'sel':''}" id="ok${i}" onclick="tapWord(${i},-1)">✓ ${lang==='es'?'No tiene error':'No mistake'}</button>`}<div class="winlab">${q.block?(lang==='es'?'Toca la oración.':'Tap the sentence.'):t.tapNote}</div>`;
  if(q.type==='order'){
    const chosen=Array.isArray(p)?p:[];
    const bag=q._bag||(q._bag=fy(q.chips.concat(q.extra||[]).map((c,x)=>c+'\u2063'+x)));  /* fichas únicas aunque se repita palabra */
    const left=bag.filter(tk=>{const w=tk.split('\u2063')[0];const used=chosen.filter(c=>c===w).length;const before=bag.slice(0,bag.indexOf(tk)).filter(b=>b.split('\u2063')[0]===w).length;return before>=used;});
    return `<div class="ordlab">${t.orderTap}</div><div class="ordans" id="oa${i}">${chosen.map((w,x)=>`<button class="wd" onclick="ordRemove(${i},${x})">${esc(w)}</button>`).join('')}</div>
      <div class="ordlab">${t.orderBank}</div><div class="ordbank" id="ob${i}">${left.map(tk=>`<button class="wd" onclick="ordAdd(${i},'${esc(tk.split('\u2063')[0]).replace(/'/g,"\\'")}')">${esc(tk.split('\u2063')[0])}</button>`).join('')}</div>`;
  }
  if(q.type==='boxes'){
    const st=picks[i]||{},placed=[].concat.apply([],Object.keys(st).map(k=>st[k]||[]));
    const bag=q._sh||(q._sh=fy(q.chips)),pool=bag.filter(c=>placed.indexOf(c)<0);
    return `<div class="ordlab">${t.poolNote}</div><div class="pool" id="pl${i}">${pool.length?pool.map(c=>`<button class="wd ${SEL[i]===c?'sel':''}" data-c="${esc(c)}" onclick="bxSel(${i},this.dataset.c)">${esc(c)}</button>`).join(''):`<span class="winlab">${t.allPlaced}</span>`}</div>
      <div class="bxs c${q.boxes.length>=3?3:2}">${q.boxes.map(b=>`<div class="bx ${SEL[i]?'hit':''}" onclick="bxDrop(${i},'${b.id}')"><div class="bxl">${esc(b.lab)}</div><div class="slot">${(st[b.id]||[]).map(c=>`<button class="wd" data-c="${esc(c)}" onclick="bxBack(event,${i},this.dataset.c)">${esc(c)}</button>`).join('')}</div></div>`).join('')}</div>`;
  }
  if(q.type==='cloze'){
    const st=picks[i]||{},used=Object.keys(st).map(k=>st[k]).filter(Boolean);
    const bag=q._sh||(q._sh=fy(q.bank)),pool=bag.filter(w=>used.indexOf(w)<0);
    return `<div class="ordlab">${t.poolNote}</div><div class="pool" id="pl${i}">${pool.length?pool.map(w=>`<button class="wd ${SEL[i]===w?'sel':''}" data-c="${esc(w)}" onclick="bxSel(${i},this.dataset.c)">${esc(w)}</button>`).join(''):`<span class="winlab">${t.bankEmpty}</span>`}</div>
      <div class="stx ${q.style||''}">${q.text.map(p=>typeof p==='string'?esc(p).replace(/\n/g,'<br>'):`<span class="gapw ${st[p.g]?'':'empty'}" onclick="clzTap(${i},'${p.g}')">${st[p.g]?esc(st[p.g]):'______'}</span>`).join('')}</div>`;
  }
  if(q.type==='match'){
    const st=picks[i]||{},rord=q._rord||(q._rord=fy(q.right.map((_,j)=>j)));
    return `<div class="ordlab">${t.mtNote}</div><div class="mt"><div class="mtc">${q.left.map((tx,li)=>`<button class="mti ${MSEL[i]===li?'on':''}" onclick="mtL(${i},${li})">${st[li]!=null?`<span class="mtn" style="background:${PAIRC[li%4]}">${li+1}</span>`:''}<span>${esc(tx)}</span></button>`).join('')}</div>
      <div class="mtc">${rord.map(j=>{const own=Object.keys(st).filter(k=>st[k]===j)[0];return `<button class="mti" onclick="mtR(${i},${j})">${own!=null?`<span class="mtn" style="background:${PAIRC[Number(own)%4]}">${Number(own)+1}</span>`:''}<span>${esc(q.right[j])}</span></button>`;}).join('')}</div></div>`;
  }
  if(q.type==='seq'){
    const ord=Array.isArray(picks[i])?picks[i]:[],iord=q._iord||(q._iord=fy(q.items.map((_,x)=>x)));
    return `<div class="ordlab">${t.seqNote}</div><div class="seqbox">${iord.map(x=>{const pz=ord.indexOf(x);return `<button class="sqi ${pz>=0?'on':''}" onclick="sqTap(${i},${x})"><span class="sqn">${pz>=0?pz+1:'·'}</span><span>${esc(q.items[x])}</span></button>`;}).join('')}</div>`;
  }
  return '';
}
/* ═══════════ A1-EXAMEN-V1 · Hide and Seek + Caza en el párrafo ═══════════ */
function hsIn(i,k,inp){const v=String(inp.value||'').replace(/\D/g,'').slice(0,2);if(inp.value!==v)inp.value=v;
  const st=Object.assign({},picks[i]||{});st[k]=v;picks[i]=st;saveProg();paintDots();progress();}
function qFrac(q,p){if(p==null)return 0;
  if(q.type==='hs')return q.finds.filter((f,k)=>Number(String((p||{})[k]||'').trim())===f.ans).length/q.finds.length;
  if(q.type==='caza'){const s=p.st||[];let ok=0,no=0;s.forEach(x=>{ok+=x[0]||0;no+=x[1]||0;});return q.czN?ok/(q.czN+no):0;}
  if(q.type==='match'&&(q.pts||1)>1)return q.left.filter((_,li)=>(p||{})[li]===li).length/q.left.length;
  if(q.type==='boxes'&&(q.pts||1)>1){let ok=0;Object.keys(q.key).forEach(b=>(q.key[b]||[]).forEach(c=>{if(((p||{})[b]||[]).includes(c))ok++;}));return ok/q.chips.length;}
  if(q.type==='cloze'&&(q.pts||1)>1){const ks=Object.keys(q.key);return ks.filter(g=>(p||{})[g]===q.key[g]).length/ks.length;}
  return isRight(q,p)?1:0;}
/* ═══════════ A1-EXAMEN-V3 · chat, insertar palabra, mapas y audios por pareja ═══════════ */
const CLIP={};
function clipSay(i,li){const k=i+'_'+li;CLIP[k]=(CLIP[k]||0)+1;if(CLIP[k]>3){toast(T[lang].noPlays);return;}say(QS[i].laudio[li]);}
function insText(q,k){const w=q.words.slice();w.splice(k,0,q.ins);return w.join(' ')+(q.end||'');}
function insPick(i,k){picks[i]=k;saveProg();renderQ(i);}
function hotPick(i,z){picks[i]=z;saveProg();renderQ(i);}
function hotLabel(q,z){return Z('Lugar ','Place ')+z;}
function insHTML(q,i){const p=picks[i];let h='';
  q.words.forEach((w,k)=>{h+=`<button class="slot ${p===k?'sel':''}" onclick="insPick(${i},${k})">${p===k?esc(q.ins):'＋'}</button><span class="iw">${esc(w)}</span>`;});
  const k=q.words.length;h+=`<button class="slot ${p===k?'sel':''}" onclick="insPick(${i},${k})">${p===k?esc(q.ins):'＋'}</button>${q.end?`<span class="iw">${esc(q.end)}</span>`:''}`;
  return `<div class="insw">${lang==='es'?'Palabra:':'Word:'} <span class="inschip">${esc(q.ins)}</span></div><div class="ins">${h}</div><div class="winlab">${lang==='es'?'Toca el ＋ donde va la palabra. Toca otro ＋ para cambiar.':'Tap the ＋ where the word goes.'}</div>`;}

const CZ={};
function czHas(t,ids){return t.ids&&t.ids.some(x=>ids.includes(x));}
function czTok(arr){return arr.map((s,si)=>s.split(' ').map(x=>{const a=x.split('|');return{w:a[0],ids:(a[1]||'').split(','),si};}));}
function czBuild(q){if(q._cz)return q._cz;const EN=czTok(q.cz.en),ES=czTok(q.cz.es),all=[...EN.flat(),...ES.flat()];
  const grow=ids=>{const s=new Set(ids);let ch=true;while(ch){ch=false;all.forEach(t=>{if(t.ids.some(x=>s.has(x)))t.ids.forEach(x=>{if(x&&!s.has(x)){s.add(x);ch=true;}});});}return[...s];};
  const mk=(list,from)=>list.map(x=>({ids:grow(String(x[0]).split(',')),from,note:x[1]}));
  const ERR=q.cz.err.map((s,si)=>s.split(' ').map(x=>{const g=x.match(/^(.*)!(\d)$/);return g?{w:g[1],e:g[2],si}:{w:x,si};}));
  return q._cz={EN,ES,ERR,R:[{name:{es:'Del español al inglés',en:'Spanish → English'},ms:mk(q.cz.r1,'es')},{name:{es:'Del inglés al español',en:'English → Spanish'},ms:mk(q.cz.r2,'en')},{name:{es:'🎯 Reto',en:'🎯 Challenge'},reto:true}]};}
function czState(i){const p=picks[i];if(!p||typeof p!=='object'||!p.st)picks[i]={r:0,step:0,st:[[0,0,0],[0,0,0],[0,0,0]],K:{en:{},es:{}},found:{},fin:false,done:false};return picks[i];}
function czPara(toks,lg,st,o,c){return toks.map(s=>s.map((t,j)=>{const key=t.si+'.'+j;let k=o.reto?null:st.K[lg][key];
  if(o.reto&&lg==='en'){if(st.found[t.e])k='e';else if(st.fin&&t.e)k='m';}
  const src=o.src&&czHas(t,o.src),bad=c.bad&&c.bad.includes(lg+key);
  return `<span class="w${src?' src':''}${bad?' no':''}"${k!=null?` data-k="${k}"`:''} data-l="${lg}" data-key="${key}">${esc(t.w)}</span>`;}).join(' ')).join(' ');}
function czDraw(i){const q=QS[i],D=czBuild(q),st=czState(i),el=document.getElementById('cz'+i);if(!el)return;const es=lang==='es',c=CZ[i]||(CZ[i]={});
  if(st.done){el.innerHTML=`<div class="czdone">✅ ${es?'Terminaste la Caza en el párrafo':'You finished the paragraph hunt'} · ${es?'precisión':'accuracy'} <b>${Math.round(qFrac(q,st)*100)} %</b><br><small>${es?'Ya puedes pasar a la siguiente pregunta.':'You can go to the next question.'}</small></div>`;return;}
  const R0=D.R[st.r];
  const head=`<div class="czh"><b>${es?'Ronda':'Round'} ${st.r+1} ${es?'de':'of'} 3 · ${R0.name[lang]}</b><span class="rds">${D.R.map((x,k)=>`<i class="${k<st.r?'ok':k===st.r?'on':''}"></i>`).join('')}</span></div>`;
  const lab=l=>l==='en'?'🇬🇧 '+(es?'Inglés':'English'):'🇵🇪 '+(es?'Español':'Spanish');
  if(R0.reto){const n=Object.keys(q.cz.fix).length,got=Object.keys(st.found).length;
    el.innerHTML=head+`<div class="mis"><span>${q.blind?(es?'El texto en inglés tiene <b>algunos errores</b> (no te decimos cuántos). Compáralo con el español, toca cada error y pulsa «Terminé» cuando creas que ya no hay más.':'The English text has <b>some mistakes</b> (we don\'t say how many). Compare it with the Spanish, tap each one, and press "Done" when you think there are no more.'):(es?`El texto en inglés tiene <b>${n} errores</b>. Compáralo con el español y toca cada error.`:`The English text has <b>${n} mistakes</b>. Compare it with the Spanish and tap each one.`)}</span></div>
    <div class="texts"><div class="tx ${st.fin?'':'go'}"><div class="tl">${lab('en')}${st.fin?'':`<em>${es?'toca aquí':'tap here'}</em>`}</div><div class="par">${czPara(D.ERR,'en',st,{reto:true},c)}</div></div><div class="tx"><div class="tl">${lab('es')}</div><div class="par">${czPara(D.ES,'es',st,{reto:true},c)}</div></div></div>
    ${c.msg?`<p class="fb${c.msg.ok?' ok':''}">${c.msg.t}</p>`:''}<div class="czrow">${st.fin?`<button class="czb" data-cz="end">${es?'Terminar la actividad ✓':'Finish the activity ✓'}</button>`:`<button class="czb" data-cz="fin">${es?'Terminé':'Done'}</button><span class="cnt">${got} ${es?'encontrados':'found'}</span>`}</div>`;return;}
  const ms=R0.ms[st.step],src=ms.from,dst=src==='es'?'en':'es',okNow=c.msg&&c.msg.ok;
  el.innerHTML=head+`<div class="mis"><span>${es?`Arrastra sobre el ${dst==='en'?'inglés':'español'} para marcar <b>todo</b> lo que dice lo mismo que lo <mark>amarillo</mark>.`:`Drag over the ${dst==='en'?'English':'Spanish'} to mark <b>everything</b> that says the same as the <mark>yellow</mark> part.`}</span><span class="cnt">${st.step+1}/${R0.ms.length}</span></div>
    <div class="texts">${['en','es'].map(l=>`<div class="tx ${l===dst&&!okNow?'go':''}"><div class="tl">${lab(l)}${l===dst&&!okNow?`<em>${es?'arrastra aquí':'drag here'}</em>`:''}</div><div class="par">${czPara(l==='en'?D.EN:D.ES,l,st,{src:l===src&&!okNow?ms.ids:null},c)}</div></div>`).join('')}</div>
    ${c.msg?`<p class="fb${c.msg.ok?' ok':''}">${c.msg.t}</p>`:''}${okNow?`<div class="czrow"><button class="czb" data-cz="go">${es?'Seguir con la Caza →':'Keep hunting →'}</button></div>`:''}`;}
function czJudge(i,d){const q=QS[i],st=czState(i),D=czBuild(q),c=CZ[i]||(CZ[i]={}),es=lang==='es',R0=D.R[st.r],ms=R0.ms[st.step];
  const TT=d.dst==='en'?D.EN:D.ES,lo=Math.min(d.a,d.b),hi=Math.max(d.a,d.b);
  const sel=d.list.slice(lo,hi+1).map(x=>x.dataset.key),ans=[];TT.forEach(s=>s.forEach((x,j)=>{if(czHas(x,ms.ids))ans.push(x.si+'.'+j);}));
  const inA=sel.filter(k=>ans.includes(k)).length,exact=inA===ans.length&&sel.length===ans.length;
  const paint=()=>{const col=st.step%5;['en','es'].forEach(l=>(l==='en'?D.EN:D.ES).forEach(s=>s.forEach((x,jj)=>{if(czHas(x,ms.ids))st.K[l][x.si+'.'+jj]=col;})));};
  if(exact){paint();st.st[st.r][0]++;c.bad=null;c.tries=0;c.msg={ok:true,t:esc(ms.note)};}
  else{st.st[st.r][1]++;c.tries=(c.tries||0)+1;
    if(c.tries>=3){paint();st.st[st.r][2]++;c.bad=null;c.tries=0;c.msg={ok:true,t:(es?'Esta era la respuesta (ya van 3 intentos). ':'This was the answer (3 tries). ')+esc(ms.note)};}
    else{c.bad=sel.map(k=>d.dst+k);const ansS=+ans[0].split('.')[0],selS=sel.map(k=>+k.split('.')[0]);
      c.msg={t:inA===sel.length?(es?'Vas bien, pero te falta: la respuesta tiene más palabras.':'Good, but something is missing: the answer has more words.'):inA===ans.length?(es?'Marcaste de más: hay palabras que sobran.':'You marked too much: some words are extra.'):inA>0?(es?'Una parte está bien, pero no todo. Prueba otra vez.':'Part of it is right, but not all. Try again.'):selS.includes(ansS)?(es?'Es en esa oración, pero no esas palabras.':'It is in that sentence, but not those words.'):(es?'Busca primero la oración que dice lo mismo.':'First find the sentence that says the same.')};}}
  saveProg();czDraw(i);}
function czMount(i){const el=document.getElementById('cz'+i);if(!el)return;czDraw(i);let drag=null;
  el.addEventListener('click',e=>{const q=QS[i],st=czState(i),D=czBuild(q),c=CZ[i]||(CZ[i]={}),es=lang==='es';const b=e.target.closest('[data-cz]');
    if(b){const a=b.dataset.cz;
      if(a==='go'){const R0=D.R[st.r];c.msg=null;c.bad=null;c.tries=0;if(st.step<R0.ms.length-1)st.step++;else{st.r++;st.step=0;}saveProg();czDraw(i);return;}
      if(a==='fin'){st.fin=true;const miss=Object.keys(q.cz.fix).filter(k=>!st.found[k]);st.st[2][2]=miss.length;
        c.msg={ok:!miss.length,t:miss.length?(es?`Te ${miss.length>1?'faltaron':'faltó'} ${miss.length} (en amarillo). `:`You missed ${miss.length} (in yellow). `)+miss.map(k=>esc(q.cz.fix[k])).join(' '):(es?'¡Encontraste todos los errores!':'You found all the mistakes!')};saveProg();czDraw(i);return;}
      if(a==='end'){st.done=true;c.msg=null;saveProg();czDraw(i);paintDots();progress();return;}}
    const R0=D.R[st.r];if(!R0||!R0.reto||st.fin)return;const w=e.target.closest('.w');if(!w||w.dataset.l!=='en')return;
    const kk=w.dataset.key.split('.').map(Number),tok=D.ERR[kk[0]]&&D.ERR[kk[0]][kk[1]];if(!tok)return;
    if(tok.e){if(st.found[tok.e])return;st.found[tok.e]=1;st.st[2][0]++;c.bad=null;c.msg={ok:true,t:esc(q.cz.fix[tok.e])};}
    else{c.bad=['en'+w.dataset.key];st.st[2][1]++;c.msg={t:es?'Esa está bien. Lee la misma oración en español y compara.':'That one is fine. Read the same sentence in Spanish and compare.'};}
    saveProg();czDraw(i);});
  const paintSel=()=>{const lo=Math.min(drag.a,drag.b),hi=Math.max(drag.a,drag.b);drag.list.forEach((x,k)=>x.classList.toggle('sel',k>=lo&&k<=hi));};
  el.addEventListener('pointerdown',e=>{const w=e.target.closest('.w'),st=czState(i),D=czBuild(QS[i]),c=CZ[i]||(CZ[i]={}),R0=D.R[st.r];
    if(!w||!R0||R0.reto||st.done||(c.msg&&c.msg.ok))return;const dst=R0.ms[st.step].from==='es'?'en':'es';if(w.dataset.l!==dst)return;
    e.preventDefault();const list=[...el.querySelectorAll(`.w[data-l="${dst}"]`)];drag={list,a:list.indexOf(w),b:list.indexOf(w),dst};paintSel();});
  el.addEventListener('pointermove',e=>{if(!drag)return;const x=document.elementFromPoint(e.clientX,e.clientY),w=x&&x.closest&&x.closest('.w');if(!w||w.dataset.l!==drag.dst)return;const k=drag.list.indexOf(w);if(k>=0&&k!==drag.b){drag.b=k;paintSel();}});
  const up=()=>{if(!drag)return;const d=drag;drag=null;czJudge(i,d);};
  el.addEventListener('pointerup',up);el.addEventListener('pointerleave',e=>{if(drag&&e.pointerType==='mouse')up();});el.addEventListener('pointercancel',()=>{if(drag){drag=null;czDraw(i);}});}

const SEL={},MSEL={},PAIRC=['#42A5F5','#66BB6A','#AB47BC','#EF6C00'];
function bxSel(i,c){SEL[i]=(SEL[i]===c?null:c);renderQ(i);}
function bxDrop(i,bid){const q=QS[i];if(!SEL[i])return;const st=Object.assign({},picks[i]||{});
  Object.keys(st).forEach(k=>{st[k]=(st[k]||[]).filter(x=>x!==SEL[i]);});
  if(q.single)st[bid]=[];
  st[bid]=(st[bid]||[]).concat([SEL[i]]);picks[i]=st;SEL[i]=null;saveProg();renderQ(i);}
function bxBack(e,i,c){e.stopPropagation();const st=Object.assign({},picks[i]||{});Object.keys(st).forEach(k=>{st[k]=(st[k]||[]).filter(x=>x!==c);});picks[i]=st;saveProg();renderQ(i);}
function clzTap(i,g){const st=Object.assign({},picks[i]||{});
  if(st[g]){st[g]=null;picks[i]=st;saveProg();renderQ(i);return;}
  if(!SEL[i])return;st[g]=SEL[i];picks[i]=st;SEL[i]=null;saveProg();renderQ(i);}
function mtL(i,li){if(QS[i].laudio)clipSay(i,li);const st=Object.assign({},picks[i]||{});
  if(st[li]!=null){delete st[li];picks[i]=st;MSEL[i]=null;saveProg();renderQ(i);return;}
  MSEL[i]=(MSEL[i]===li?null:li);renderQ(i);}
function mtR(i,j){const st=Object.assign({},picks[i]||{});const own=Object.keys(st).filter(k=>st[k]===j)[0];
  if(own!=null){delete st[own];picks[i]=st;saveProg();renderQ(i);return;}
  if(MSEL[i]==null)return;st[MSEL[i]]=j;picks[i]=st;MSEL[i]=null;saveProg();renderQ(i);}
function sqTap(i,x){const ord=Array.isArray(picks[i])?picks[i].slice():[];const p=ord.indexOf(x);
  if(p>=0)ord.splice(p,1);else ord.push(x);picks[i]=ord;saveProg();renderQ(i);}
function go(i){if(i<0||i>=QS.length)return;if(i<cur){toast(T[lang].noBack);return;}saveProg();renderQ(i);}
function nextQ(i){if(isAnswered(i)){go(i+1);return;}const t=T[lang];
  document.getElementById('modal').innerHTML=`<div class="mbox"><div class="me">🤔</div><h3>${lang==='es'?'¿Avanzar sin terminar?':'Move on without finishing?'}</h3><p>${t.skipQ.replace(/\n\n/g,'<br><br>').replace('¿Avanzar igual?','').replace('Continue?','')}</p>
    <button class="mb1" onclick="closeModal();go(${i+1})">${lang==='es'?'Avanzar igual':'Continue anyway'}</button><button class="mb2" onclick="closeModal()">${t.confirmNo}</button></div>`;
  document.getElementById('modal').classList.add('show');}
function pick(i,btn){
  const q=QS[i];
  if(q.type==='multi'){const v=btn.dataset.v;let arr=Array.isArray(picks[i])?[...picks[i]]:[];
    if(arr.includes(v))arr=arr.filter(x=>x!==v);else arr.push(v);
    picks[i]=arr;btn.classList.toggle('sel');}
  else{picks[i]=btn.dataset.v;document.querySelectorAll('#op'+i+' .opt').forEach(b=>b.classList.toggle('sel',b===btn));}
  saveProg();paintDots();progress();
}
function writeIn(i,v){picks[i]=v;saveProg();paintDots();progress();}
function tapWord(i,x){picks[i]=x;document.querySelectorAll('#tp'+i+' .wd').forEach((b,bi)=>b.classList.toggle('sel',bi===x));const okb=document.getElementById('ok'+i);if(okb)okb.classList.toggle('sel',x===-1);saveProg();paintDots();progress();}
function ordAdd(i,w){let arr=Array.isArray(picks[i])?[...picks[i]]:[];if(arr.length>=QS[i].chips.length)return;arr.push(w);picks[i]=arr;saveProg();renderQ(i);}
function ordRemove(i,x){let arr=[...picks[i]];arr.splice(x,1);picks[i]=arr;saveProg();renderQ(i);}

/* ═══════════ ENTREGA ═══════════ */
function askSubmit(){
  const t=T[lang];const missing=QS.map((_,i)=>i).filter(i=>!isAnswered(i));
  document.getElementById('modal').innerHTML=`<div class="mbox"><div class="me">${missing.length?'🤔':'🎓'}</div><h3>${t.confirmT}</h3>
    <p>${missing.length?t.confirmMiss(missing.length):t.confirmOk}</p>
    <button class="mb1" onclick="closeModal();submitExam(false)">${t.confirmGo}</button>
    <button class="mb2" onclick="closeModal()${missing.length?';go('+missing[0]+')':''}">${t.confirmNo}</button></div>`;
  document.getElementById('modal').classList.add('show');
}
function closeModal(){document.getElementById('modal').classList.remove('show');}
function voidedKey(){ return 'jucum_exam_void_'+ACT+'_'+(UID||'demo'); }
function isVoided(){ try{ return !ALLOW_RETRY && !!localStorage.getItem(voidedKey()); }catch(e){ return false; } }
function voidByTime(){
  try{ localStorage.setItem(voidedKey(),new Date().toISOString()); }catch(e){}
  submitted=true; stopTimer(); clearProg(); try{speechSynthesis.cancel();}catch(e){}
  hideAll();
  var R3=document.getElementById('results'); R3.style.display='block'; R3.classList.add('show');
  R3.innerHTML='<div class="verdict"><div class="em">⏰</div><h2>'+(lang==='es'?'Se acabó tu tiempo':'Time is up')+'</h2><p>'+(lang==='es'?'No alcanzaste a responder lo suficiente, así que <b>no registramos ninguna nota</b>. Habla con tu teacher para que te habilite el examen otra vez. 💬':'You did not answer enough, so <b>no grade was recorded</b>. Talk to your teacher so she can open the exam again. 💬')+'</p></div>';
}
async function submitExam(timedOut){
  if(submitted)return;
  var _resp=QS.map((_,i)=>i).filter(i=>isAnswered(i)).length;
  if(_resp===0||(timedOut&&_resp<QS.length*0.25)){ voidByTime(); return; }
  submitted=true;stopTimer();try{window.__JEC_LIVE_EXTRA={name:lang==='es'?'Entregado ✅':'Submitted ✅'};}catch(e){}try{speechSynthesis.cancel();}catch(e){}
  const A=compute(),t=T[lang];
  const secs={};PORDER.forEach(p=>secs[p]=A.agg[p]);
  secs._v=VARIANT;secs._exits=exits;
  const row={id:'ex-'+(UID||'demo')+'-'+Date.now(),user_id:UID||'demo',module_id:MOD,activity_id:ACT,
    attempt_no:(myAttempts.length||0)+1,score:A.score,correct:A.correct,total:A.total,duration_sec:A.duration,
    timed_out:!!timedOut,sections:Object.assign({_bv:BANKV},secs),answers:A.answers,ready:A.score>=passMark(VARIANT),created_at:new Date().toISOString()};
  myAttempts.push(row);saveLocalAttempt(row);clearProg();
  paintSave(UID?'sending':''); cloudSaveAttempt(row).then(function(ok){ paintSave(ok?'ok':(UID?'wait':'')); if(!ok&&UID) retryLoop(row); });
  try{window.dispatchEvent(new CustomEvent('jucum:done',{detail:{score:A.score,pass:passMark(VARIANT),type:'exam',mat:EX.mat+(EX.ninos?'_'+VARIANT:''),topic:EX.act}}));}catch(e){}
  hideAll();
  const R=document.getElementById('results');R.style.display='block';R.classList.add('show');
  const passed=A.score>=passMark(VARIANT);
  R.innerHTML=finHTML(A,passed,timedOut);
  paintSave(SAVE_STATE);
  window.scrollTo({top:0});
}

/* ═══════════ VIGILANCIA DE PESTAÑA ═══════════ */
document.addEventListener('visibilitychange',function(){
  if(document.hidden&&!submitted&&document.getElementById('mbody').style.display==='block'){exits++;saveProg();}
  else if(!document.hidden&&exits>0&&!submitted&&document.getElementById('mbody').style.display==='block'){toast(T[lang].tabWarn);}
});

/* ═══════════ REVISIÓN (alumno y profesor) ═══════════ */
function sameBank(a){return !!(a&&a.sections&&a.sections._bv===BANKV);}
function oldVerNote(){return '<div style="background:#FFF3E0;border:1.5px solid #FFB74D;border-radius:10px;padding:9px 12px;font-size:12px;color:#8A5100;font-weight:700;line-height:1.55">ℹ️ Este intento es de una <b>versión anterior</b> del examen. Se conserva su nota, pero el detalle pregunta por pregunta no se puede mostrar (las preguntas cambiaron).</div>';}
function buildReview(answers,bank,who){const t=T[lang];return (answers||[]).map(x=>{const q=bank&&bank[x.i];if(!q)return'';const yours=ansText(q,x.p);
  return `<div class="rvq"><div class="rvh"><span class="rvn">#${x.i+1} · ${PARTS[q.part].emo} ${PARTS[q.part].name[lang]}</span><span class="rvmark">${x.ok?'✅':'❌'}</span></div>
  <p class="rvp">${q.prompt[lang]}${q.text&&typeof q.text==='string'?` <span style="color:var(--text-soft);font-weight:600">— ${esc(q.text)}</span>`:''}${q.audio?` <span style="color:var(--text-soft);font-weight:600">🎧 "${esc(q.audio)}"</span>`:''}</p>
  ${q.pics?`<div class="rvd">${x.ok?'':x.p&&q.pics[x.p]?`<div><span>${who==='t'?t.yourAns:t.myAns}</span>${q.pics[x.p]}</div>`:''}<div><span>${t.correctAns}</span>${q.pics.A}</div></div>`:''}<div class="rva">${q.pics?(x.ok||x.p?'':`<span class="yours">${t.noAns}</span>`):x.ok?`<span class="good">${t.correctAns}${esc(corrText(q))}</span>`:`<span class="yours">${who==='t'?t.yourAns:t.myAns}${yours?esc(yours):t.noAns}</span><br><span class="good">${t.correctAns}${esc(corrText(q))}</span>`}${q.why?`<div class="rvwhy">💡 ${q.why[lang]||q.why.es}</div>`:''}</div></div>`;}).join('');}
function toggleRev(id,btn){const el=document.getElementById(id);const show=!el.classList.contains('show');el.classList.toggle('show',show);btn.textContent=show?T[lang].revHide:T[lang].revShow;}

/* ═══════════ PANEL DEL PROFESOR ═══════════ */
let tData=null,tGroupSel='';
async function renderTeacher(){
  const t=T[lang],el=document.getElementById('teacherview');
  el.innerHTML=`<div class="t-hero"><h2>👩‍🏫 ${t.tT}</h2><p>${t.tS}</p></div>${langHTML()}<div id="tbody"><div class="empty">${t.tLoad}</div></div>`;
  try{
    const [students,groups,attempts]=await Promise.all([
      sbFetch('users?role=eq.student&select=id,full_name,username,group_id,level'),
      sbFetch('groups?select=id,name,level'),
      sbFetch('diagnostic_attempts?activity_id=eq.'+encodeURIComponent(ACT)+'&order=created_at.asc&select=*')
    ]);
    tData={students:students||[],groups:groups||[],attempts:attempts||[]};
    if(GROUP)tGroupSel=GROUP;
    paintTeacher();/* 🔎 v20260914: abrir DIRECTO las respuestas del alumno que manda la plataforma */var SID=Q.get('jucum_student')||'';if(SID&&tData.attempts.some(function(a){return a.user_id===SID;}))tReview(SID);
  }catch(e){document.getElementById('tbody').innerHTML=`<div class="empty">${t.tFail}</div>`;}
}
function paintTeacher(){
  const t=T[lang];if(!tData)return;
  const byUser={};tData.attempts.forEach(a=>{(byUser[a.user_id]=byUser[a.user_id]||[]).push(a);});
  const gname={};tData.groups.forEach(g=>gname[g.id]=g.name);
  let studs=tData.students.filter(s=>byUser[s.id]&&byUser[s.id].length);
  if(tGroupSel)studs=studs.filter(s=>s.group_id===tGroupSel);
  studs.sort((a,b)=>byUser[b.id][0].score-byUser[a.id][0].score);
  const groupsWith=[...new Set(tData.students.filter(s=>byUser[s.id]&&byUser[s.id].length).map(s=>s.group_id))];
  const opts=`<option value="">${t.tAll}</option>`+tData.groups.filter(g=>groupsWith.includes(g.id)).map(g=>`<option value="${g.id}" ${g.id===tGroupSel?'selected':''}>${esc(g.name||g.id)}</option>`).join('');
  const avg=studs.length?Math.round(studs.reduce((s,x)=>s+byUser[x.id][0].score,0)/studs.length):0;
  const rows=studs.map(s=>{
    const a=byUser[s.id][0];const sec=a.sections||{};const v=sec._v==='kids'?'🧒':'🧑';const ex=sec._exits||0;
    const ini=(s.full_name||s.username||'?').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
    const dt=new Date(a.created_at||Date.now());
    const partline=PORDER.map(p=>sec[p]&&sec[p].t?PARTS[p].emo+' '+sec[p].h+'/'+sec[p].t:'').filter(Boolean).join(' · ');
    return `<div class="t-student"><div class="t-srow">
      <div class="t-ava">${ini||'?'}</div>
      <div class="t-sinfo"><b>${esc(s.full_name||s.username||s.id)}</b><span>${esc(gname[s.group_id]||'')} · ${v} · ${dt.toLocaleDateString('es-PE',{day:'numeric',month:'short'})} ${dt.toLocaleTimeString('es-PE',{hour:'2-digit',minute:'2-digit'})}${a.timed_out?' · ⏱':''}</span></div>
      ${ex?`<span class="t-flag">📵 ${ex} ${t.tExits}</span>`:''}
      <span class="t-sc" style="color:${a.score>=75?'var(--correct)':a.score>=51?'#B26A00':'var(--wrong)'}">${a.score}</span></div>
      <div class="t-att"><span>${partline}</span><button style="margin-left:auto" onclick='tReview(${JSON.stringify(s.id)})'>${t.view}</button></div></div>`;
  }).join('');
  document.getElementById('tbody').innerHTML=`
    <div class="t-controls"><label>${t.tGroup}</label><select class="t-sel" onchange="tGroupSel=this.value;paintTeacher()">${opts}</select><button class="t-refresh" onclick="renderTeacher()">${t.tRefresh}</button></div>
    <div class="t-summary"><div class="t-sum"><b>${studs.length}</b><span>${t.tDone}</span></div><div class="t-sum"><b>${avg}</b><span>${t.tAvg} /100</span></div></div>
    ${studs.length?rows:`<div class="empty">${t.tNone}</div>`}`;
}
function tReview(sid){
  const a=(tData.attempts.filter(x=>x.user_id===sid))[0];if(!a)return;
  const s=tData.students.find(x=>x.id===sid)||{};const t=T[lang];
  const bank=BANK[(a.sections&&a.sections._v)||'adults'];
  hideAll();const el=document.getElementById('reviewview');el.style.display='block';
  const dt=new Date(a.created_at||Date.now());
  el.innerHTML=`<button class="backbtn" onclick="backToTeacher()">${t.back}</button>
    <div class="rv-head"><div class="big">${a.score}</div><div class="meta"><b>${esc(s.full_name||sid)}</b>
    <span>${a.correct}/${a.total} · ${Math.round((a.duration_sec||0)/60)} min · ${dt.toLocaleDateString('es-PE',{day:'numeric',month:'short',year:'numeric'})}${a.timed_out?' · ⏱':''}${(a.sections&&a.sections._exits)?' · 📵 '+a.sections._exits:''}</span></div></div>
    <div style="margin-top:14px">${sameBank(a)?buildReview(a.answers||[],bank,'t'):oldVerNote()}</div>
    <button class="backbtn" style="margin-top:6px" onclick="backToTeacher()">${t.back}</button>`;
  window.scrollTo({top:0});
}
function backToTeacher(){hideAll();document.getElementById('teacherview').style.display='block';paintTeacher();window.scrollTo({top:0});}

/* ═══════════ VARIOS ═══════════ */
let chimed=0;function chime(){try{const C=new (window.AudioContext||window.webkitAudioContext)();[0,.35].forEach(function(d){const o=C.createOscillator(),g=C.createGain();o.connect(g);g.connect(C.destination);o.type='sine';o.frequency.value=d?659:523;g.gain.setValueAtTime(0.0001,C.currentTime+d);g.gain.exponentialRampToValueAtTime(0.12,C.currentTime+d+0.03);g.gain.exponentialRampToValueAtTime(0.0001,C.currentTime+d+0.5);o.start(C.currentTime+d);o.stop(C.currentTime+d+0.55);});}catch(e){}}
function toast(m){const el=document.getElementById('toast');el.textContent=m;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2600);}
document.addEventListener('contextmenu',e=>{if(e.target.closest('.app')){e.preventDefault();toast(T[lang].protect);}});
window.addEventListener('beforeunload',function(){if(!submitted&&document.getElementById('mbody').style.display==='block')saveProg();});


arma();route();
