/* LECTOR DE STORIES · STORY-LECTOR-V2 (3-dic-2026) + AUDIO-MP3-V1b (10-dic-2026, voces ElevenLabs por oración, un reproductor desbloqueado): vista de computadora lado a lado + zoom centrado + velocidad 0.5× (inicial) y acento US/UK. V1 (24-nov-2026). Formato aprobado el 23-oct («plantilla story/Formato Story con imagenes v1.md»).
 * Cada story.html define window.LECTOR = {lvl, mod, img:'story-img/', data:STORYDATA, gloss:GLOSS, shots:{n:{paras:{i:{img,b,s}}, dlg:{img,b,s}}}} y carga este archivo.
 * Enganches con la plataforma (iguales al lector anterior): JUCUM_CONNECT.setActivePart(n) al elegir · savePart(n,100,0) + evento 'jucum:done' al terminar · getCompletedParts para los ✓. */
(function(){
const CFG=window.LECTOR;let SN=1,D=null,STORY=[],DLG=[],CUR=null;const cloudDone={};
const PKEY=n=>'jec_lector_'+location.pathname+'_'+n;
const PH=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024"><rect width="1536" height="1024" fill="#E3ECF5"/></svg>');
/* V2: cada story puede traer su carpeta de imágenes (shots[n].dir), así una story que cambia de módulo sigue usando sus imágenes donde están */
const imgDir=()=>(CFG.shots[SN]||{}).dir||CFG.img+'s'+SN+'/';
const srcOf=(img,small)=>(small=small||!!CFG.smallOnly,img)&&(CFG.shots[SN]||{}).ready!==false?imgDir()+img+(small?'-640':'')+'.webp':'data:image/svg+xml,'+PH;
const WIDE=()=>window.innerWidth>=1000&&window.innerWidth>window.innerHeight*1.15;
const LX={
 passes(){try{return +localStorage.getItem(PKEY(SN)+'_p')||0}catch(e){return 0}},
 savePasses(p){try{localStorage.setItem(PKEY(SN)+'_p',p)}catch(e){}},
 back(){showPick()},
 done(secs){const m=Math.floor(secs/60),xp=m>=30?15:m>=20?10:m>=10?5:0;cloudDone[SN]=true;try{localStorage.setItem(PKEY(SN)+'_d','1')}catch(e){}
  try{if(window.JUCUM_CONNECT&&JUCUM_CONNECT.savePart)JUCUM_CONNECT.savePart(Number(SN),100,0)}catch(e){}
  try{window.dispatchEvent(new CustomEvent('jucum:done',{detail:{type:'story',story:SN,minutes:m,xp:xp,finished:true}}))}catch(e){}},
 datosHTML(view){const esc=s=>String(s||'');const cases=(l)=>(l||[]).map(c=>'<div class="lt"><i>Inglés</i><span>'+esc(c.en)+'</span><i>Literal</i><span>'+esc(c.li)+'</span><i>Así se dice</i><span>'+esc(c.es)+'</span>'+(c.n?'<i>💬</i><span>'+esc(c.n)+'</span>':'')+'</div>').join('');
  let h='';if(view==='dlg'){const dl=D.dlit||{};Object.keys(dl).forEach(k=>{const v=[].concat(dl[k]);h+='<div class="dcard">'+cases(v)+'</div>'})}
  else D.paras.forEach((p,i)=>{const d=(D.datos||[])[i],l=(D.lit||[])[i];if(d||(l&&l.length))h+='<div class="dcard">'+(d?'💡 '+d:'')+cases(l)+'</div>'});
  return h||'<div class="dcard">No hay datos para esta parte.</div>'}
};
const shotOf=(sc,si)=>{const s=sc.s[si];if(!s||s[0]==='g')return{x:50,y:50,z:1};const b=sc.b[s[1]];return{x:b[0],y:b[1],z:s[0]==='f'?2.1:1.7}};
const pairHTML=q=>`${q.sp?`<span class="sp">${q.sp}</span>`:''}<span class="en">${q.en}</span><span class="es">${q.es}</span>`;
/* DLG-CHAT-V1 (4-dic): los diálogos se ven como chat (burbujas izquierda/derecha con la cara de cada personaje) */
const LXDIR=(()=>{try{return document.currentScript.src.replace(/[^\/]*$/,'')}catch(e){return '../_lector/'}})();
const SPC={Leo:'#2E7D32',Lara:'#D81B60',Ravi:'#E65100',Mia:'#1565C0',Nico:'#C62828',Ana:'#A67C00',Sam:'#6D4C41',Dev:'#546E7A','Miss Rosa':'#5E35B1','Don Pepe':'#795548','Miss Pilar':'#00838F',Beto:'#2E7D32'};
const SPPAL=['#00897B','#7B1FA2','#C2185B','#455A64','#6D4C41','#EF6C00'];
const spCol=n=>SPC[n]||SPPAL[[...(n||'?')].reduce((a,c)=>a+c.charCodeAt(0),0)%SPPAL.length];
let CURSAY=null,PLAYING=null,FOCUS=null;
function stopSay(){if(CURSAY){CURSAY();CURSAY=null}try{speechSynthesis.cancel()}catch(e){}}
/* V2 · AUDIO (3-dic): velocidad 0.5× a 1.25× y acento US/UK con voz elegida de verdad; se recuerda en el equipo */
const AKEY='jec_story_audio_v1';const AUD=(()=>{try{return JSON.parse(localStorage.getItem(AKEY))||{}}catch(e){return {}}})();
function saveAud(o){try{localStorage.setItem(AKEY,JSON.stringify({rate:o.rate,voice:o.voice}))}catch(e){}}
let VOICES=[];function loadVoices(){try{VOICES=speechSynthesis.getVoices()||[]}catch(e){VOICES=[]}}
loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){}
const GOOD=/natural|neural|online|google|samantha|ava|allison|aria|jenny|guy|daniel|serena|libby|sonia|ryan|kate|arthur|martha/i;
function pickVoice(acc){if(!VOICES.length)loadVoices();const L=acc==='UK'?'en-gb':'en-us';const vs=VOICES.filter(v=>(v.lang||'').replace('_','-').toLowerCase().startsWith(L));
 if(!vs.length)return null;return vs.slice().sort((a,b)=>(GOOD.test(b.name)?1:0)-(GOOD.test(a.name)?1:0)||(b.localService?0:1)-(a.localService?0:1))[0]}
/* AUDIO-MP3-V1 (10-dic-2026): voces grabadas (ElevenLabs) por oración en <módulo>/audio/{us,uk}/<clave>.mp3, listadas en audio/index.json con su texto.
 * Si el audio no existe o el texto cambió, se usa la voz del dispositivo como antes. La velocidad 0.5×–1.25× y el acento US/UK siguen igual. */
let AUDX=null;try{fetch('audio/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{AUDX=j}).catch(()=>{})}catch(e){}
const AKY=(view,pi,si)=>'s'+SN+'-'+(view==='dlg'?'d'+String(si+1).padStart(2,'0'):'p'+String(pi+1).padStart(2,'0')+'-'+(si+1));
function mp3For(key,text,acc){if(!AUDX||!key||!AUDX.text||AUDX.text[key]!==text)return null;const A=acc==='UK'?'UK':'US';return (AUDX[A]||[]).indexOf(key)>=0?'audio/'+A.toLowerCase()+'/'+key+'.mp3?v='+(AUDX.v||1):null}
/* AUDIO-MP3-V1b: un solo reproductor que se "desbloquea" con el primer toque (iPhone/Android y Chrome no dejan tocar audios nuevos desde un temporizador) + aviso de qué voz suena */
let AEL=null;const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function aEl(){if(!AEL){try{AEL=new Audio();AEL.preload='auto';AEL.preservesPitch=true;AEL.mozPreservesPitch=true;AEL.webkitPreservesPitch=true}catch(e){AEL=null}}return AEL}
function unlockA(){const a=aEl();if(!a||a.__u)return;a.__u=1;try{a.muted=true;a.src=SIL;const p=a.play();if(p&&p.then)p.then(()=>{a.pause();a.muted=false}).catch(()=>{a.muted=false});else a.muted=false}catch(e){a.muted=false}}
['pointerdown','touchstart','keydown','click'].forEach(ev=>document.addEventListener(ev,unlockA,{capture:true,passive:true}));
function vSrc(rec,why){try{let v=document.querySelector('.vsrc');if(!v){v=document.createElement('span');v.className='vsrc';v.style.cssText='position:fixed;top:8px;right:10px;z-index:9999;font:800 11px/1.5 Nunito,system-ui,sans-serif;padding:3px 10px;border-radius:12px;white-space:nowrap;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.12)';document.body.appendChild(v)}
v.textContent=rec?'🎙️ Voz grabada':'📱 Voz del dispositivo'+(why?' · '+why:'');v.style.background=rec?'#E8F5E9':'#FFF3E0';v.style.color=rec?'#2E7D32':'#E65100'}catch(e){}}
function say(text,onend,o,key){stopSay();let done=false;let t=setTimeout(()=>fin(),text.split(/\s+/).length*650/(o.rate||1)+2500);function fin(){if(done)return;done=true;clearTimeout(t);onend&&onend()}
function tts(why){vSrc(false,why);try{const u=new SpeechSynthesisUtterance(text);u.lang=o.voice==='UK'?'en-GB':'en-US';const pv=pickVoice(o.voice);if(pv)u.voice=pv;u.rate=o.rate||1;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){}}
const src=mp3For(key,text,o.voice);const au=src?aEl():null;CURSAY=()=>{done=true;clearTimeout(t);if(au){try{au.pause()}catch(e){}}};
if(!src)return tts(key&&AUDX?'':'');
let fb=false;const back=w=>{if(fb||done)return;fb=true;try{au.pause()}catch(e){}tts(w)};
try{au.onloadedmetadata=()=>{if(done)return;au.playbackRate=o.rate||1;clearTimeout(t);t=setTimeout(()=>fin(),au.duration*1000/(o.rate||1)+3000)};
au.onended=()=>{if(!fb)fin()};au.onerror=()=>back('no se pudo abrir el audio');au.muted=false;au.src=src;au.playbackRate=o.rate||1;au.defaultPlaybackRate=o.rate||1;
const pr=au.play();vSrc(true);if(pr&&pr.catch)pr.catch(()=>back('el navegador bloqueó el audio'))}catch(e){back('error')}}
const TPL=`<div class="mhead"><button class="mback">‹</button><div class="mh-info"><b class="tt"></b><span class="msub"></span></div><div class="ring"><svg width="26" height="26" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4"></circle><circle class="rf" cx="17" cy="17" r="14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="88" transform="rotate(-90 17 17)"></circle></svg><div class="t"><span class="rt">0:00</span><small class="rdc"></small></div></div><button class="pexit">✕ Salir (Esc)</button></div>
<div class="main"><div class="stage"><div class="cv"><div class="zoom"><img alt=""></div></div><span class="chip sc"></span><span class="chip tap">👆 Toca la imagen para leer</span><span class="chip kc">⌨ Teclado activo · ? atajos</span><div class="subt"></div></div>
<div class="txtw"><div class="txt"></div><div class="fadeT"></div><div class="fadeB"></div><div class="veil"><b>👀 Mira la imagen</b><span>¿Qué está pasando? Imagínalo y luego toca la imagen para leer.</span><div class="vb"><button class="rv">📖 Ver el texto</button><button class="s ls">🎧 Escuchar primero</button></div></div></div></div>
<div class="full"></div>
<div class="dockwrap"><div class="sinfo"><span class="sl"></span><span class="st"></span></div><div class="bar"></div>
<div class="dock"><button class="db mode" title="Escuchar con audio o leer sin audio (L)"><i></i><span></span></button><button class="db prev" title="Oración anterior (←)"><i>‹</i><span>Anterior</span></button><button class="db pp" title="Reproducir / pausar (Espacio)"><i>▶</i></button><button class="db next" title="Oración siguiente (→)"><i>›</i><span>Siguiente</span></button><button class="db lang" title="Idioma (E)"><i>🌐</i><span></span></button><button class="db more" title="Más herramientas"><i>☰</i><span>Más</span></button></div></div>
<div class="scrim"></div>
<div class="tray"><div class="trh"><b>☰ Herramientas</b><button class="x">✕</button></div>
<div class="tg"><h5>Leer</h5><div class="tgr"><button class="tb" data-a="datos"><i>💡</i><span>Datos</span></button><button class="tb" data-a="voc"><i>📖</i><span>Vocabulario</span></button><button class="tb" data-a="full"><i>📄</i><span>Texto completo</span></button><button class="tb" data-a="look"><i>👀</i><span>Mirar primero</span></button><button class="tb" data-a="tuto"><i>❓</i><span>Cómo se usa</span></button></div></div>
<div class="tg"><h5>Audio y ritmo</h5><div class="seg-l">Velocidad</div><div class="segs" style="grid-template-columns:repeat(4,minmax(0,1fr))"><button data-r="0.5">0.5×</button><button data-r="0.75">0.75×</button><button data-r="1">1×</button><button data-r="1.25">1.25×</button></div><div class="seg-l">Acento</div><div class="segs" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-v="US">🇺🇸 Americano</button><button data-v="UK">🇬🇧 Británico</button></div><div class="tgr" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="tb" data-a="dlg"><i>💬</i><span class="dlgl">Ver diálogo</span></button><button class="tb" data-a="done"><i>✅</i><span class="donel">Terminé de leer</span></button></div></div>
<div class="tg"><h5>Pantalla</h5><div class="lays" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-l="tele">📜 Texto que avanza</button><button data-l="subs">🎬 Subtítulos</button></div><div class="tgr"><button class="tb on" data-a="img"><i>🖼</i><span>Imágenes</span></button><button class="tb" data-a="am"><i>A−</i><span>Letra</span></button><button class="tb" data-a="ap"><i>A+</i><span>Letra</span></button><button class="tb" data-a="proj"><i>⛶</i><span class="pjl">Pantalla completa</span></button></div></div>
<div class="kh">⌨ Con teclado: <kbd>Espacio</kbd> pausa · <kbd>←</kbd> <kbd>→</kbd> oración · <kbd>?</kbd> todos los atajos</div></div>
<div class="sheet dsh"><button class="x">✕</button><h4>💡 Datos de traducción</h4><div class="sb"></div></div>
<div class="sheet vsh"><button class="x">✕</button><h4>📖 Vocabulario del módulo</h4><div class="sb"></div></div>
<div class="sheet ksh"><button class="x">✕</button><h4>⌨ Atajos de teclado y presentador</h4><div class="klist"><kbd>Espacio</kbd><span>▶ / ⏸</span><kbd>→  ←</kbd><span>Oración siguiente / anterior (también los botones del presentador)</span><kbd>↓  ↑</kbd><span>Escena siguiente / anterior</span><kbd>E</kbd><span>Idioma: EN+ES → EN → ES</span><kbd>L</kbd><span>🎧 Escuchar / 👁 Leer sin audio</span><kbd>T</kbd><span>Vista: texto que avanza ↔ subtítulos</span><kbd>D</kbd><span>💡 Datos</span><kbd>V</kbd><span>📖 Vocabulario</span><kbd>+  −</kbd><span>Tamaño de letra</span><kbd>F</kbd><span>Pantalla completa</span><kbd>Esc</kbd><span>Cerrar / salir</span></div></div>
<div class="sheet gsh"><button class="x">✕</button><h4>🔁 Aún no puedes marcarla</h4><div class="pips"></div><p class="gt"></p><p style="font-size:12px;color:#777;font-weight:700">Una vuelta cuenta cuando escuchas la story con 🎧 y ▶ hasta el final.</p><button class="gb">▶ Reproducir desde el inicio</button></div>
<div class="endov"><div class="ec"><div style="font-size:34px">📖</div><b>¡Llegaste al final!</b><p class="es2"></p><button class="emk">✅ Marcar que terminé de leer</button><button class="s erst">↺ Volver al inicio</button><button class="s ecl">Seguir aquí</button></div></div>
<div class="toast"></div>`;
function build(el,o){
const S={passes:LX.passes(),pass:new Set(),view:'story',lay:o.lay,text:'both',m2:'listen',wpm:Math.round(100*(AUD.rate||0.5)),rate:AUD.rate||0.5,voice:AUD.voice==='UK'?'UK':'US',rs:17,cur:0,playing:false,gi:0,end:0,tmr:0,read:new Set(),heard:new Set(),enter:null,lastAct:0,secs:0,look:false,revealed:new Set(),imgSrc:'',proj:!!o.proj||!!o.wide,fixed:!!o.proj,wide:!!o.wide,lock:0,img:(CFG.shots[SN]||{}).ready!==false,swiped:false,calmT:0,done:false,dmax:0};
let ALL=[];const SCN=()=>S.view==='dlg'?DLG:STORY;
el.innerHTML=TPL;if(S.proj)el.classList.add('proj');if(S.wide)el.classList.add('wide');el.classList.add('app');el.querySelector('.msub').textContent=CFG.lvl+' · '+CFG.mod+' · Story '+SN;el.querySelector('.mback').onclick=()=>{api.pause();LX.back()};
const $=s=>el.querySelector(s),$$=s=>el.querySelectorAll(s),stage=$('.stage'),zoom=$('.zoom'),zimg=$('.zoom img'),txt=$('.txt');
const imgOn=()=>S.img&&S.view!=='dlg';/* DLG-SIN-IMAGEN-V1 (27-nov): los diálogos van sin imagen */
const effLay=()=>S.lay==='subs'&&!imgOn()?'tele':S.lay;
const dRight=()=>{const o=[];DLG[0].pairs.forEach(q=>{if(q.sp&&!o.includes(q.sp))o.push(q.sp)});return o[1]};
const DEFAV={Leo:'leo',Lara:'lara',Ravi:'ravi',Mia:'mia',Nico:'nico',Ana:'ana',Sam:'sam',Dev:'dev','Miss Rosa':'rosa','Don Pepe':'pepe'};
const avH=n=>{const k=(D.dav&&Object.keys(D.dav).length?D.dav:DEFAV)[n];return k?`<span class="dav" style="background-image:url(${LXDIR}av/${k}.webp)"></span>`:`<span class="dav ini">${(n||'?').charAt(0)}</span>`};
const bubH=(q,g,R,cls,rev)=>`<div class="${cls} dq ${q.sp===R?'r':'l'}${rev&&g>S.dmax?' fut':''}" data-g="${g}" style="--sc:${spCol(q.sp)}">${avH(q.sp)}<div class="bub">${pairHTML(q)}</div></div>`;
const K=g=>S.view+':'+g;
const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2200)};
function render(){ALL=[];SCN().forEach((p,pi)=>p.pairs.forEach((q,si)=>ALL.push({pi,si,q})));const L=effLay();el.dataset.lay=L;el.dataset.text=S.text;el.dataset.img=imgOn()?'on':'off';
const idx=(pi,si)=>ALL.findIndex(a=>a.pi===pi&&a.si===si);
const DG=S.view==='dlg',RR=DG?dRight():null;txt.classList.toggle('chatv',DG&&L==='tele');
if(L==='tele'){let h='',last=-1;ALL.forEach((a,g)=>{if(a.pi!==last){last=a.pi;h+=`<div class="tdiv">${S.view==='dlg'?'💬 Diálogo':'Escena '+(a.pi+1)}</div>`}h+=DG?bubH(a.q,g,RR,'tq',1):`<div class="tq" data-g="${g}">${pairHTML(a.q)}</div>`});txt.innerHTML=h;txt.querySelectorAll('.tq').forEach(t=>t.onclick=()=>tapLine(+t.dataset.g))}
else txt.innerHTML=L==='cards'?'<div class="card"></div>':'';
$('.full').innerHTML=SCN().map((p,pi)=>`<div class="fp">${imgOn()?`<img class="th" src="${srcOf(p.sc.img,1)}" alt="">`:''}<div class="tdiv">${S.view==='dlg'?'💬 Diálogo':'Escena '+(pi+1)}</div>${p.pairs.map((q,si)=>DG?bubH(q,idx(pi,si),RR,'fq',0):`<div class="fq" data-g="${idx(pi,si)}">${pairHTML(q)}</div>`).join('')}</div>`).join('');
$$('.full .fq').forEach(t=>t.onclick=()=>tapLine(+t.dataset.g));
$('.bar').innerHTML=SCN().map((p,pi)=>`<span class="sg">${p.pairs.map((q,si)=>`<i data-g="${idx(pi,si)}"></i>`).join('')}</span>`).join('');
$$('.bar i').forEach(i=>i.onclick=e=>{e.stopPropagation();jump(+i.dataset.g,'nav')});
$('.tt').textContent=S.view==='dlg'?D.dt:D.t;go(Math.min(S.cur,ALL.length-1),'init')}
const isVeiled=()=>S.look&&S.view==='story'&&ALL[S.cur]&&!S.revealed.has(ALL[S.cur].pi)&&!el.classList.contains('isfull');
const need=a=>Math.max(1200,(S.text==='es'?a.q.es:a.q.en).split(/\s+/).length*220);
function fitCv(){const cv=$('.cv');if(!S.proj){cv.style.width=cv.style.height='';return}const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;const W=Math.min(w,h*1.5);cv.style.width=W+'px';cv.style.height=(W/1.5)+'px'}
new ResizeObserver(()=>fitCv()).observe(stage);
function applyShot(){const a=ALL[S.cur];if(!a)return;const sh=isVeiled()?{x:50,y:50,z:1}:Object.assign({},shotOf(SCN()[a.pi].sc,a.si));const cl=(v,z)=>Math.min(0,Math.max(100-100*z,50-z*v));zoom.style.transformOrigin='0 0';zoom.style.transform='translate('+cl(sh.x,sh.z).toFixed(2)+'%,'+cl(sh.y,sh.z).toFixed(2)+'%) scale('+sh.z+')'}
function setStage(pi){if(S.view==='dlg')return;const p=SCN()[pi];const src=srcOf(p.sc.img,el.clientWidth<700);
if(src===S.imgSrc)return applyShot();const first=!S.imgSrc;S.imgSrc=src;if(first){zimg.src=src;return applyShot()}
zoom.classList.add('fade');setTimeout(()=>{zimg.src=src;zoom.style.transition='none';zoom.style.transformOrigin='0 0';zoom.style.transform='translate(0,0) scale(1)';void zoom.offsetWidth;zoom.style.transition='';zoom.classList.remove('fade');requestAnimationFrame(applyShot)},230)}
function go(g,from){g=Math.max(0,Math.min(ALL.length-1,g));const now=Date.now();if(from!=='init'&&from!=='play')S.lastAct=now;
const pa=ALL[S.cur];if(from!=='init'&&S.enter!=null&&pa&&now-S.enter>=need(pa))S.read.add(K(S.cur));
S.cur=g;const a=ALL[g];if(S.view==='dlg'&&g>S.dmax){S.dmax=g;$$('.tq.dq').forEach(t=>{const k=+t.dataset.g,f=k>S.dmax;if(t.classList.contains('fut')&&!f){t.classList.add('pop')}t.classList.toggle('fut',f)})}if(S.playing&&S.m2==='read'&&isVeiled())S.revealed.add(a.pi);
el.classList.toggle('veiled',!!isVeiled());S.enter=(from==='init'||isVeiled())?null:now;
setStage(a.pi);$('.chip.sc').textContent=S.view==='dlg'?'💬 Diálogo':'Escena '+(a.pi+1)+' de '+SCN().length;const L=effLay();
if(L==='tele'){$$('.tq').forEach(t=>{const k=+t.dataset.g;t.classList.toggle('cur',k===g);t.classList.toggle('near',Math.abs(k-g)===1)});if(from!=='scroll'){const t=txt.querySelector(`.tq[data-g="${g}"]`);if(t){S.lock=now+800;txt.scrollTo({top:t.offsetTop-txt.clientHeight*.4+t.offsetHeight/2,behavior:from==='init'?'auto':'smooth'})}}}
if(L==='cards'){const c=txt.querySelector('.card'),n=SCN()[a.pi].pairs.length;c.innerHTML=`<div class="cl">${S.view==='dlg'?'💬 Diálogo':'Escena '+(a.pi+1)}<em>${a.si+1} / ${n}</em></div>${pairHTML(a.q)}<button class="csay">🔊 Escuchar esta oración</button>`;c.style.setProperty('--dx',(from==='prev'?-26:26)+'px');c.classList.remove('in');if(from!=='init'&&from!=='nav0'){void c.offsetWidth;c.classList.add('in')}c.querySelector('.csay').onclick=e=>{e.stopPropagation();sayOne(g)}}
if(L==='subs')$('.subt').innerHTML=pairHTML(a.q);
$$('.full .fq').forEach(t=>t.classList.toggle('cur',+t.dataset.g===g));
if(el.classList.contains('isfull')&&from!=='init'){const f=$('.full'),t=f.querySelector(`.fq[data-g="${g}"]`);if(t)f.scrollTo({top:t.offsetTop-f.clientHeight*.35,behavior:'smooth'})}
updSeek()}
function updSeek(){const a=ALL[S.cur];if(!a)return;const n=SCN()[a.pi].pairs.length;
$('.sl').textContent=(S.view==='dlg'?'Diálogo':'Escena '+(a.pi+1)+' de '+SCN().length)+' · '+(a.si+1)+'/'+n;
$('.st').textContent=S.playing?(S.m2==='read'?'👁 Leyendo · '+S.wpm+' pal/min':'🎧 Escuchando'):'⏸ En pausa';
$$('.bar i').forEach(i=>{const k=+i.dataset.g;i.classList.toggle('now',k===S.cur);i.classList.toggle('rd',k!==S.cur&&(S.read.has(K(k))||S.heard.has(K(k))))});
let c=0;ALL.forEach((x,k)=>{if(S.read.has(K(k))||S.heard.has(K(k)))c++});$('.rdc').textContent='✓ '+c+'/'+ALL.length+' · 🔁 '+Math.min(3,S.passes)+'/3'}
function updBtns(){$('.pp i').textContent=S.playing?'⏸':'▶';$('.mode i').textContent=S.m2==='read'?'👁':'🎧';$('.mode span').textContent=S.m2==='read'?'Leer':'Escuchar';
$('.lang span').textContent={both:'EN+ES',en:'EN',es:'ES'}[S.text];$$('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===S.rate));$$('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===S.voice));
$$('.lays button').forEach(b=>b.classList.toggle('on',b.dataset.l===S.lay));$('.dlgl').textContent=S.view==='dlg'?'Ver la story':'Ver diálogo';
const fs=el.classList.contains('fs');$('.pjl').textContent=fs?'Salir de pantalla completa':'Pantalla completa';
$('[data-a="look"]').classList.toggle('on',S.look);$('[data-a="full"]').classList.toggle('on',el.classList.contains('isfull'));$('[data-a="img"]').classList.toggle('on',S.img);$('[data-a="done"]').classList.toggle('on',S.done);$('.donel').textContent=S.done?'Lectura marcada':'Terminé · '+Math.min(3,S.passes)+'/3';updSeek()}
function markTimed(ms){$$('.timed').forEach(x=>x.classList.remove('timed'));[el.querySelector('.bar i.now'),el.querySelector('.tq.cur'),el.querySelector('.card')].filter(Boolean).forEach(e=>{if(e.classList.contains('card')&&effLay()!=='cards')return;e.style.setProperty('--d',ms+'ms');void e.offsetWidth;e.classList.add('timed')})}
function startFrom(g,end){if(PLAYING&&PLAYING!==api)PLAYING.pause();PLAYING=api;hideEnd();if(g===0)S.pass=new Set();S.gi=g;S.end=end;S.playing=true;updBtns();wake();step()}
function pause(){S.playing=false;clearTimeout(S.tmr);stopSay();$$('.timed').forEach(x=>x.classList.remove('timed'));updBtns();wake()}
function endPass(){const ok=S.view==='story'&&S.m2==='listen'&&S.pass.size>=Math.ceil(ALL.length*.8);if(ok){S.passes++;LX.savePasses(S.passes);toast(S.passes>=3?'🎉 ¡3 vueltas! Ya puedes marcar que terminaste':'🔁 Vuelta '+S.passes+' de 3 completada')}S.pass=new Set();updBtns();showEnd()}
function step(){if(!S.playing)return;if(S.gi>=S.end){S.playing=false;updBtns();wake();if(S.end>=ALL.length)endPass();return}
go(S.gi,'play');const a=ALL[S.gi];const next=()=>{if(!S.playing)return;if(S.m2==='listen')S.heard.add(K(S.gi));S.pass.add(S.gi);S.gi++;S.tmr=setTimeout(step,S.m2==='listen'?350:0)};
if(S.m2==='listen')return say(a.q.en,next,S,AKY(S.view,a.pi,a.si));
const w=(S.text==='es'?a.q.es:a.q.en).split(/\s+/).length*(S.text==='both'?1.7:1);const ms=Math.max(2200,w/S.wpm*60000+700);markTimed(ms);S.tmr=setTimeout(next,ms)}
function togglePlay(){if(S.playing)return pause();if(isVeiled()&&S.m2==='read'){S.revealed.add(ALL[S.cur].pi);go(S.cur,'nav')}startFrom($('.endov').classList.contains('show')?0:S.cur,ALL.length)}
function jump(g,from){const w=S.playing;if(w){S.playing=false;clearTimeout(S.tmr);stopSay()}go(g,from);if(w)startFrom(S.cur,ALL.length);else updBtns()}
function sayOne(g){if(S.playing)pause();say(ALL[g].q.en,()=>{S.heard.add(K(g));updSeek()},S,AKY(S.view,ALL[g].pi,ALL[g].si))}
function tapLine(g){jump(g,'nav');if(!S.playing&&S.m2==='listen')sayOne(g)}
function next(){if(S.cur>=ALL.length-1){if(S.playing)pause();return showEnd()}jump(S.cur+1,'next')}
function prev(){hideEnd();jump(S.cur-1,'prev')}
function nextScene(){const pi=ALL[S.cur].pi,g=ALL.findIndex(a=>a.pi===pi+1);g>=0?jump(g,'next'):showEnd()}
function prevScene(){const a=ALL[S.cur];const t=a.si>0?a.pi:Math.max(0,a.pi-1);jump(ALL.findIndex(x=>x.pi===t),'prev')}
function showEnd(){let c=0;ALL.forEach((x,k)=>{if(S.read.has(K(k))||S.heard.has(K(k)))c++});const P=Math.min(3,S.passes);$('.es2').textContent='Leíste '+c+' de '+ALL.length+' oraciones · ⏱ '+$('.rt').textContent+' · 🔁 '+P+' de 3 vueltas';$('.emk').textContent=S.view!=='story'?'📖 Volver a la story':P>=3?'✅ Marcar que terminé de leer':'▶ Vuelta '+(P+1)+' de 3';$('.endov').classList.add('show');wake()}
function hideEnd(){$('.endov').classList.remove('show')}
function markDone(){if(S.passes<3){hideEnd();const P=S.passes;$('.gsh .pips').innerHTML=[0,1,2].map(i=>`<i class="${i<P?'ok':''}">${i<P?'✓':i+1}</i>`).join('');$('.gsh .gt').textContent='Para marcar que terminaste, reproduce la story completa 3 veces. Llevas '+P+' de 3: te '+(3-P===1?'falta 1 vuelta.':'faltan '+(3-P)+' vueltas.');return openP('.gsh')}S.done=true;LX.done(S.secs);closeAll();updBtns();toast('✅ Lectura registrada');hideEnd()}
function endAction(){if(S.view!=='story'){hideEnd();return ACT.dlg()}if(S.passes>=3)return markDone();hideEnd();S.cur=0;startFrom(0,ALL.length)}
const anyOpen=()=>!!el.querySelector('.tray.show,.sheet.show,.endov.show');
function calmOK(){return (S.playing||(S.proj&&!(S.wide&&!el.classList.contains('fs'))))&&!anyOpen()}
function wake(){el.classList.remove('calm');clearTimeout(S.calmT);if(calmOK())S.calmT=setTimeout(()=>{if(calmOK())el.classList.add('calm')},S.proj?2600:3200)}
function openP(sel){closeAll(true);const p=$(sel);if(sel==='.dsh')p.querySelector('.sb').innerHTML=LX.datosHTML(S.view);
if(sel==='.vsh'){p.querySelector('.sb').innerHTML=(CFG.gloss||[]).map(g=>[g.w,g.es]).map(([w,m])=>`<div class="vrow"><span class="w">${w}</span><span class="m">${m}</span><button data-w="${w}">🔊</button></div>`).join('');p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>say(b.dataset.w,null,S))}
p.classList.add('show');$('.scrim').classList.add('show');wake()}
function closeAll(keep){$$('.tray,.sheet').forEach(x=>x.classList.remove('show'));$('.scrim').classList.remove('show');if(!keep)wake()}
function toggleFS(){const on=!el.classList.contains('fs');if(on){if(!S.fixed&&window.innerWidth>=700){S.proj=true;el.classList.add('proj')}el.classList.add('fs');setFocus();try{el.requestFullscreen&&el.requestFullscreen().catch(()=>{})}catch(e){}}
else{el.classList.remove('fs');if(!S.fixed&&!S.wide){S.proj=false;el.classList.remove('proj','calm')}else el.classList.remove('calm');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
closeAll();setTimeout(()=>{fitCv();S.imgSrc='';setStage(ALL[S.cur].pi);go(S.cur,'nav')},80);updBtns();wake()}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&el.classList.contains('fs'))toggleFS()});
const cycMode=()=>{const w=S.playing;if(w)pause();S.m2=S.m2==='listen'?'read':'listen';updBtns();toast(S.m2==='read'?'👁 Leer: sin audio, el texto avanza a tu ritmo':'🎧 Escuchar: el audio guía la lectura');if(w)togglePlay()};
const cycLang=()=>{S.text={both:'en',en:'es',es:'both'}[S.text];el.dataset.text=S.text;updBtns();go(S.cur,'nav');toast({both:'🌐 Inglés y español',en:'🌐 Solo inglés',es:'🌐 Solo español'}[S.text])};
const setLay=l=>{S.lay=l;render();updBtns();toast({tele:'📜 Texto que avanza',subs:'🎬 Subtítulos',cards:'🃏 Tarjetas'}[l])};
const cycLay=()=>setLay(S.lay==='tele'?'subs':'tele');
const font=d=>{S.rs=Math.max(14,Math.min(26,S.rs+d));el.style.setProperty('--rs',S.rs);go(S.cur,'nav');toast('Letra '+S.rs)};
/* eventos */
$('.pp').onclick=togglePlay;$('.next').onclick=next;$('.prev').onclick=prev;$('.mode').onclick=cycMode;$('.lang').onclick=cycLang;$('.more').onclick=()=>openP('.tray');
$$('.x').forEach(b=>b.onclick=()=>closeAll());$('.scrim').onclick=()=>closeAll();$('.pexit').onclick=toggleFS;
$('.rv').onclick=()=>{S.revealed.add(ALL[S.cur].pi);go(S.cur,'nav')};$('.ls').onclick=()=>{S.m2='listen';const pi=ALL[S.cur].pi,ks=ALL.map((a,k)=>a.pi===pi?k:-1).filter(k=>k>=0);startFrom(ks[0],ks[ks.length-1]+1)};
$('.emk').onclick=()=>endAction();$('.gsh .gb').onclick=()=>{closeAll();if(S.view!=='story'){S.view='story';render()}S.cur=0;startFrom(0,ALL.length)};$('.erst').onclick=()=>{hideEnd();jump(0,'prev')};$('.ecl').onclick=hideEnd;
stage.onclick=()=>{if(S.swiped){S.swiped=false;return}if(isVeiled()){S.revealed.add(ALL[S.cur].pi);return go(S.cur,'nav')}togglePlay()};
let px=0,py=0;$('.main').addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;S.swiped=false});$('.main').addEventListener('pointerup',e=>{const dx=e.clientX-px,dy=e.clientY-py;if(effLay()!=='tele'&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){S.swiped=true;dx<0?next():prev()}});
let tm;txt.addEventListener('scroll',()=>{if(effLay()!=='tele'||Date.now()<S.lock||S.playing)return;clearTimeout(tm);tm=setTimeout(()=>{const r=txt.getBoundingClientRect(),mid=r.top+r.height*.4;let best=null,bd=1e9;txt.querySelectorAll('.tq').forEach(t=>{const b=t.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-mid);if(d<bd){bd=d;best=t}});if(best&&+best.dataset.g!==S.cur)go(+best.dataset.g,'scroll')},90)},{passive:true});
const ACT={datos:()=>openP('.dsh'),voc:()=>openP('.vsh'),full:()=>{el.classList.toggle('isfull');closeAll();go(S.cur,'nav');updBtns();toast(el.classList.contains('isfull')?'📄 Texto completo (la vista de hoy)':'📌 Vuelve la imagen fija')},
look:()=>{S.look=!S.look;S.revealed=new Set();closeAll();go(S.cur,'nav');updBtns();toast(S.look?'👀 Cada escena empieza solo con la imagen':'👀 Mirar primero apagado')},
voice:()=>{S.voice=S.voice==='US'?'UK':'US';updBtns()},speed:()=>{if(S.m2==='read')S.wpm={100:70,70:130,130:100}[S.wpm];else S.rate={1:.7,.7:1.2,1.2:1}[S.rate];updBtns()},
dlg:()=>{pause();S.view=S.view==='dlg'?'story':'dlg';S.cur=0;closeAll();render();updBtns()},done:()=>markDone(),
img:()=>{S.img=!S.img;closeAll();render();updBtns()},tuto:()=>{closeAll();if(window.JEC_TUTO)JEC_TUTO.show()},am:()=>font(-1),ap:()=>font(1),proj:toggleFS};
$$('.tb').forEach(b=>b.onclick=()=>ACT[b.dataset.a]());$$('.lays button').forEach(b=>b.onclick=()=>{closeAll();setLay(b.dataset.l)});
function setAudio(k,v){if(k==='rate'){S.rate=v;S.wpm=Math.round(100*v)}else S.voice=v;saveAud(S);updBtns();
 if(k==='voice'){const pv=pickVoice(v);toast(pv?(v==='UK'?'🇬🇧 Acento británico':'🇺🇸 Acento americano'):'Este equipo no tiene voz '+(v==='UK'?'británica':'americana')+'; se usa la que tiene')}else toast('Velocidad '+v+'×');
 if(S.playing)jump(S.cur,'nav');else if(S.m2==='listen'&&ALL[S.cur])sayOne(S.cur)}
$$('[data-r]').forEach(b=>b.onclick=()=>setAudio('rate',+b.dataset.r));$$('[data-v]').forEach(b=>b.onclick=()=>setAudio('voice',b.dataset.v));
function setFocus(){FOCUS=api;document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('kbd',s===el))}
el.addEventListener('pointerdown',()=>{setFocus();wake()});el.addEventListener('pointermove',()=>{if(S.proj)wake()});
setInterval(()=>{const a=ALL[S.cur];if(S.enter!=null&&a&&!isVeiled()&&(S.playing||Date.now()-S.lastAct<8000)&&Date.now()-S.enter>=need(a)&&!S.read.has(K(S.cur))){S.read.add(K(S.cur));updSeek()}},500);
function setWide(on){if(on===S.wide)return;S.wide=on;el.classList.toggle('wide',on);if(!el.classList.contains('fs')&&!S.fixed){S.proj=on;el.classList.toggle('proj',on);el.classList.remove('calm')}S.imgSrc='';fitCv();if(ALL[S.cur])setStage(ALL[S.cur].pi);wake()}
const api={el,pause,setWide,simPass(){S.passes++;updBtns();toast(S.passes>=3?'🎉 ¡3 vueltas! Ya puedes marcar que terminaste':'🔁 Vuelta '+S.passes+' de 3 (simulada)')},key(e){const k=e.key,m={' ':togglePlay,k:togglePlay,ArrowRight:next,PageDown:next,ArrowLeft:prev,PageUp:prev,ArrowDown:nextScene,ArrowUp:prevScene,l:cycMode,e:cycLang,t:cycLay,d:()=>openP('.dsh'),v:()=>openP('.vsh'),'+':()=>font(1),'=':()=>font(1),'-':()=>font(-1),f:toggleFS,p:toggleFS,'?':()=>openP('.ksh'),Escape:()=>{if(anyOpen()){closeAll();hideEnd()}else if(el.classList.contains('fs'))toggleFS()}};
const f=m[k.length===1?k.toLowerCase():k];if(!f)return;e.preventDefault();wake();f()},
tick(){if(!(S.playing||(S.lastAct&&Date.now()-S.lastAct<180000)))return;S.secs++;$('.rt').textContent=Math.floor(S.secs/60)+':'+String(S.secs%60).padStart(2,'0');$('.rf').setAttribute('stroke-dashoffset',(88*(1-Math.min(1,S.secs/600))).toFixed(1))}};
render();updBtns();return api}

const app=document.getElementById('app');
function pickStory(n){SN=+n;const d=CFG.data[SN];D={t:d.sTitle,te:d.sTitleEs,dt:d.dTitle,dte:d.dTitleEs,datos:d.datos||[],paras:d.paras,lit:d.lit||[],dlit:d.dlit||{},dav:d.dav||{}};
 const sh=CFG.shots[SN]||{},sp=sh.paras||{};
 STORY=d.paras.map((p,i)=>({pairs:p.map(([en,es])=>({en,es})),sc:sp[i]||{img:'p'+(i+1),b:[],s:[]}}));
 DLG=[{pairs:d.dlg.map(([sp2,en,es])=>({sp:sp2,en,es})),sc:sh.dlg||{img:'dlg',b:[],s:[]}}];
 if(CUR)CUR.pause();app.innerHTML='<div class="screen"></div>';app.classList.toggle('wide',WIDE());app.classList.remove('pickw');CUR=build(app.firstChild,{lay:'tele',wide:WIDE()});FOCUS=CUR;
 try{if(window.JUCUM_CONNECT&&JUCUM_CONNECT.setActivePart)JUCUM_CONNECT.setActivePart(SN)}catch(e){}
 try{history.replaceState(null,'','#s'+SN)}catch(e){}
 ['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10'].forEach(k=>{new Image().src=srcOf(k,app.clientWidth<700)})}
function isDone(n){if(cloudDone[n])return true;try{return localStorage.getItem(PKEY(n)+'_d')==='1'}catch(e){return false}}
function showPick(){if(CUR){CUR.pause();CUR=null}FOCUS=null;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 const ks=Object.keys(CFG.data);const old=SN;app.classList.remove('wide');app.classList.toggle('pickw',window.innerWidth>=1000);
 app.innerHTML='<div class="pick"><div class="ph"><small>'+CFG.lvl+' · '+CFG.mod+'</small><b>📖 Elige tu lectura</b><span>¿Qué Story + Diálogo vas a leer? Tu elección se registra para tu seguimiento.</span></div><div class="pl">'+
 ks.map(n=>{SN=+n;const d=CFG.data[n];return '<button class="pc" data-n="'+n+'"><img alt="" src="'+srcOf('p1',true)+'"><div><b>Story '+n+' · '+d.sTitle+'</b><span>'+d.sTitleEs+' · 💬 '+d.dTitle+'</span><em class="'+(isDone(n)?'ok':'')+'">'+(isDone(n)?'✓ Leída':'🎧 3 vueltas para terminar')+'</em></div></button>'}).join('')+'</div></div>';
 SN=old;app.querySelectorAll('.pc').forEach(b=>b.onclick=()=>{const n=b.dataset.n;if(window.JEC_TUTO)JEC_TUTO.first(()=>pickStory(n));else pickStory(n)})}
let RZ=0;window.addEventListener('resize',()=>{clearTimeout(RZ);RZ=setTimeout(()=>{const w=WIDE();if(CUR){app.classList.toggle('wide',w);if(CUR.setWide)CUR.setWide(w)}else app.classList.toggle('pickw',window.innerWidth>=1000)},150)});
document.addEventListener('keydown',e=>{if(!FOCUS||e.ctrlKey||e.metaKey||e.altKey)return;FOCUS.key(e)});
setInterval(()=>{if(CUR)CUR.tick()},1000);
(function seed(k){const api=window.JUCUM_CONNECT;if(!api||!api.getCompletedParts){if(k<20)setTimeout(()=>seed(k+1),700);return}
 api.getCompletedParts(parts=>{try{(parts||[]).forEach(x=>{const n=Number(x.part);if(n)cloudDone[n]=true});if(!CUR)showPick()}catch(e){}})})(0);
const h=+(location.hash.match(/^#s(\d+)$/)||[])[1];if(h&&CFG.data[h])pickStory(h);else showPick();
})();

/* STORY-TUTO-V1 (24-nov-2026): guía del lector nuevo · sale UNA vez antes de abrir la primera story (clave jec_story_tuto_v1) · se repite desde ☰ Más › ❓ Cómo se usa */
(function(){const K='jec_story_tuto_v1';
const P=[['🖼','Cada escena tiene su imagen','Mientras escuchas, la imagen se acerca a lo que dice cada oración. Mírala: te ayuda a entender sin traducir.'],
['▶','Escucha y avanza','Toca <b>▶</b> para escuchar. Con <b>‹ Anterior</b> y <b>Siguiente ›</b> vas oración por oración. La oración que suena se marca en el texto.'],
['🌐','Inglés, español o los dos','El botón <b>EN+ES</b> cambia lo que ves: solo inglés, solo español o los dos juntos.'],
['☰','Más opciones','En <b>Más</b> encuentras el vocabulario 📖, los datos 💡, la velocidad 🐢, letra más grande, el diálogo 💬 y la pantalla completa ⛶.'],
['✅','Para terminar','Escucha la story completa <b>3 veces</b>. Después toca <b>Terminé de leer</b> y queda marcada con ✓.']];
function show(done){const w=document.createElement('div');w.className='tuto';let i=0;
const draw=()=>{const p=P[i],last=i===P.length-1;w.innerHTML='<div class="tc" role="dialog" aria-label="Cómo usar las stories"><button class="tx" aria-label="Cerrar">Saltar</button><small>Nuevo formato de stories · '+(i+1)+' de '+P.length+'</small><div class="ti">'+p[0]+'</div><b>'+p[1]+'</b><p>'+p[2]+'</p>'+(last?'<p class="tn">Es un formato nuevo. Si algo no se ve bien, cuéntale a tu teacher. 🙌</p>':'')+'<div class="td">'+P.map((_,k)=>'<i class="'+(k===i?'on':'')+'"></i>').join('')+'</div><div class="tbn">'+(i?'<button class="tp">‹ Atrás</button>':'<span></span>')+'<button class="tnx">'+(last?'¡Empezar!':'Siguiente ›')+'</button></div></div>';
w.querySelector('.tx').onclick=close;const pv=w.querySelector('.tp');if(pv)pv.onclick=()=>{i--;draw()};w.querySelector('.tnx').onclick=()=>{if(last)close();else{i++;draw()}}};
function close(){try{localStorage.setItem(K,'1')}catch(e){}w.remove();document.removeEventListener('keydown',kd,true);if(done)done()}
function kd(e){e.stopPropagation();if(e.key==='Escape')close();else if(e.key==='ArrowRight'||e.key==='Enter'){if(i<P.length-1){i++;draw()}else close()}else if(e.key==='ArrowLeft'&&i){i--;draw()}}
document.addEventListener('keydown',kd,true);draw();document.body.appendChild(w)}
window.JEC_TUTO={show:()=>show(null),first:cb=>{let seen=false;try{seen=localStorage.getItem(K)==='1'}catch(e){}if(seen)cb();else show(cb)}};})();
