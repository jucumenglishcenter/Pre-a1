/* JUCUM English Center · motor de los resúmenes de gramática · Pre-A1 · 20261223c
   Generado: no editar a mano. Los datos de cada módulo están en datos-m*.js */

const BASE=(document.currentScript&&document.currentScript.src||'').replace(/_motor\/resumen\.js.*$/,'');
let LANG='es', ACC='en-US', DEV='phone', LVK='pron';
const B=(es,en)=>LANG==='es'?es:en;
const L=o=>o==null?'':(typeof o==='string'?o:(o[LANG]??o.es));
const F=(es,en)=>({es,en:en||es});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,'');
function say(text,slow){try{const ss=speechSynthesis;ss.cancel();const u=new SpeechSynthesisUtterance(strip(text).replace(/_+/g,' '));u.lang=ACC;u.rate=slow?0.6:(LV().rate||0.88);const v=ss.getVoices().find(v=>v.lang===ACC)||ss.getVoices().find(v=>(v.lang||'').startsWith('en'));if(v)u.voice=v;ss.speak(u);}catch(e){}}

/* ===== imágenes ===== */
const IMG={'neuro-idea':BASE+'img/neuro-idea.png','neuro-saluda':BASE+'img/neuro-saluda.png','neuro-animado':BASE+'img/neuro-animado.png',
 ariela:BASE+'img/ariela.png',giuliana:BASE+'img/giuliana.png',joe:BASE+'img/joe.png',adelaida:BASE+'img/adelaida.png',lillibella:BASE+'img/lillibella.png',yoel:BASE+'img/yoel.png','S-01':BASE+'stickers/S-01.gif',
 'P-01':BASE+'stickers/P-01.png','P-02':BASE+'stickers/P-02.png','P-03':BASE+'stickers/P-03.png','P-04':BASE+'stickers/P-04.png','P-05':BASE+'stickers/P-05.png','P-06':BASE+'stickers/P-06.png','P-07':BASE+'stickers/P-07.png','P-08':BASE+'stickers/P-08.png','C-01':BASE+'stickers/C-01.png','C-02':BASE+'stickers/C-02.png','C-03':BASE+'stickers/C-03.png','C-05':BASE+'stickers/C-05.png','C-07':BASE+'stickers/C-07.png','C-10':BASE+'stickers/C-10.png','C-11':BASE+'stickers/C-11.png','S-03':BASE+'stickers/S-03.png','S-04':BASE+'stickers/S-04.png','S-05':BASE+'stickers/S-05.png','S-06':BASE+'stickers/S-06.png','S-07':BASE+'stickers/S-07.png','S-08':BASE+'stickers/S-08.png','S-10':BASE+'stickers/S-10.png','S-12':BASE+'stickers/S-12.png','S-15':BASE+'stickers/S-15.png','GIF-P1':BASE+'stickers/GIF-P1.gif','GIF-C1':BASE+'stickers/GIF-C1.gif','GIF-02':BASE+'stickers/GIF-02.gif'};
const stk=(id,em)=>IMG[id]?`<img src="${IMG[id]}" alt="">`:`<span class="em" title="🎨 ${id}">${em}</span>`;
const SAY=en=>`<button class="sayb" data-say="${esc(strip(en))}" aria-label="audio">🔊</button>`;

/* ===== piezas de la hoja ===== */
const lines=a=>`<div class="lineas">${a.map(x=>`<p>${x}</p>`).join('')}</div>`;
const tarjetas=(items,cls)=>`<div class="tarjetas ${cls||''}">${items.map((t,i)=>`<div class="tj c${(i%4)+1}"><span class="num">${t.n??i+1}</span>${t.say?`<span class="say">${SAY(t.say)}</span>`:''}<span class="st">${stk(t.id,t.em)}</span><span class="tx" style="display:contents"><span class="w">${t.w}</span>${t.tr?`<span class="tr">${t.tr}</span>`:''}</span></div>`).join('')}</div>`;
const tarjetasUno=items=>`<div class="tarjetas uno">${items.map((t,i)=>`<div class="tj c${(i%4)+1}"><span class="num">${t.n??i+1}</span><span class="st">${stk(t.id,t.em)}</span><span class="tx"><span class="w">${t.w}</span>${t.tr?`<span class="tr">${t.tr}</span>`:''}</span>${t.say?`<span class="say">${SAY(t.say)}</span>`:''}</div>`).join('')}</div>`;
const neuro=(html,pose)=>`<div class="neuro"><img src="${IMG[pose||'neuro-idea']}" alt=""><div class="globo"><b>${B('Truco de Neuro:','Neuro’s tip:')}</b> ${html}</div></div>`;
const ojo=html=>`<div class="ojo"><b>${B('Ojo:','Careful:')}</b> ${html}</div>`;
const ex=(en,es)=>`<div class="ex">${SAY(en)}<div><div class="en">${en}</div><span class="es2">${es}</span></div></div>`;
const vsRow=(lab,es,esN,en,enN,sayEn)=>`${lab?`<div class="vsrow-lab">${lab}</div>`:''}<div class="vs"><div class="lado"><span class="lab">${B('Español','Spanish')}</span><span class="es">${es}</span>${esN?`<small>${esN}</small>`:''}</div><span class="mid">VS</span><div class="lado en"><span class="lab">${B('Inglés','English')}</span><span class="in">${en}${sayEn?' '+SAY(sayEn):''}</span>${enN?`<small>${enN}</small>`:''}</div></div>`;
const formula=parts=>`<div class="formula">${parts.map(p=>typeof p==='string'?`<b>${p}</b>`:`<div class="fp ${p.res?'res':''}"><span>${p.t}</span>${p.s?`<small>${p.s}</small>`:''}</div>`).join('')}</div>`;
const dlg=rows=>`<div class="dlg">${rows.map(r=>`<div class="r ${r.me?'me':''}"><span class="av">${stk(r.id,r.em)}</span><div class="b">${r.en} ${SAY(r.en)}${r.es&&!QEN?`<small>${r.es}</small>`:''}</div></div>`).join('')}</div>`;
let QEN=false;
const chatCtx=(title,rows)=>`<div class="ctx"><div class="ch">💬 ${L(title)}</div>${dlg(rows)}</div>`;
const tableCtx=(title,head,rows)=>`<div class="ctx"><div class="ch">${L(title)}</div><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const noteCtx=(title,html)=>`<div class="ctx"><div class="ch">${L(title)}</div><div style="font-size:15.5px;line-height:1.5">${html}</div></div>`;
const mq=o=>Object.assign({type:'mcq'},o);

/* ===== niveles ===== */
const LEVELS={};
/* ayudas para escribir preguntas */
const op=(ok,...w)=>[{t:ok,ok:1},...w.map(([t,f])=>({t,fb:F(f)}))];
const opi=([id,t],...w)=>[{id,t,ok:1},...w.map(([i,x,f])=>({id:i,t:x,fb:F(f)}))];
const fig=(id,em)=>()=>`<div class="fig1">${stk(id,em||'🖼️')}</div>`;
const G1=(tag,o,opts,why,x)=>mq({part:'g',tag,...o,opts,why:F(why),...x});
const R1=(tag,o,opts,why,x)=>mq({part:'r',tag,...o,opts,why:F(why),...x});
const Q1=(tag,o,opts,why,x)=>mq({tag,...o,opts,why:F(why),...x});
const hoy=(q,s)=>({q:F(q),...(s?{s}:{})});
const oye=(say,q)=>({say,hideSay:true,q:F(q||'Escucha y elige el dibujo.')});
const enRes=(...c)=>`<div class="resumen"><b>En resumen</b>${c.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`;


/* ===== Neuro por capas (viene del espejo «Interfaz del área de alumnos») ===== */
const NEURO=(()=>{
const DK='#4a1014',ln=(d,w=11)=>`<path d="${d}" fill="none" stroke="${DK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EP=[[225,280],[377,274]];
const eye=(t,i)=>{const [x,y]=EP[i],op=(a,b)=>`<g class="ey e${i+1}"><g class="pu"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${DK}"/><circle cx="${x+3}" cy="${y-b*.4}" r="${a*.46}" fill="#fff"/>${a>22?`<circle cx="${x-7}" cy="${y+14}" r="5" fill="#fff"/>`:''}</g></g>`;
 if(t==='arco'||t==='guiño'&&i)return ln(`M${x-23},${y+9}q23,-36 46,0`,12);if(t==='cerrado')return ln(`M${x-22},${y}q22,20 44,0`);
 if(t==='x')return ln(`M${x-17},${y-17}l34,34m0,-34l-34,34`);if(t==='estrella')return `<path d="M${x},${y-34}l10,22 24,3 -18,16 5,24 -21,-12 -21,12 5,-24 -18,-16 24,-3z" fill="#ffc83d" stroke="${DK}" stroke-width="6" stroke-linejoin="round"/>`;
 return t==='grande'?op(26,38):op(19,31)};
const BR={n:['M187,226q20,-30 45,-12','M364,212q22,-16 45,4'],alto:['M185,208q20,-32 47,-14','M364,194q24,-18 47,4'],pena:['M186,226q24,-4 44,-28','M368,196q20,24 46,26'],reto:['M186,204q22,2 46,24','M366,220q22,-22 46,-26'],duda:['M187,228q20,-12 45,-4','M362,194q24,-22 48,0']};
const BO={ríe:`<path d="M268,322q36,5 74,-2q2,52 -36,53q-37,0 -38,-51z" fill="#741019"/><ellipse cx="305" cy="359" rx="23" ry="13" fill="#ee5a78"/>`,carcajada:`<path d="M256,316q50,7 100,-2q0,76 -49,77q-50,0 -51,-75z" fill="#741019"/><ellipse cx="307" cy="372" rx="30" ry="16" fill="#ee5a78"/>`,sonríe:ln('M272,332q32,30 66,0'),o:`<ellipse cx="306" cy="346" rx="16" ry="20" fill="#741019"/>`,triste:ln('M277,354q29,-26 58,0'),onda:ln('M268,344q12,-15 25,0t25,0t25,0'),lengua:ln('M268,330q36,32 74,0')+'<path d="M300,347q24,2 30,-10q12,34 -10,36q-20,0 -20,-26z" fill="#d92f57"/>',medio:ln('M284,344q20,8 42,-6')};
const G={saluda:['abierto','n','ríe','ola','','r'],feliz:['abierto','n','sonríe','quieto'],celebra:['arco','alto','carcajada','salta','','r'],piensa:['mira','duda','medio','piensa','?'],idea:['lentes','alto','sonríe','quieto','💡'],casi:['abierto','pena','sonríe','quieto'],risa:['arco','n','carcajada','risa'],guiño:['guiño','alto','ríe','ola','','r'],notemiro:['cerrado','alto','sonríe','quieto'],recarga:['cerrado','reto','sonríe','quieto'],sorpresa:['grande','alto','o','susto','!'],pica:['x','pena','carcajada','risa','🔥'],mareado:['x','pena','onda','marea','💫'],preocupado:['abierto','pena','onda','quieto','💧'],triste:['abierto','pena','triste','cae'],dormido:['cerrado','','o','duerme','z'],fuerte:['abierto','reto','ríe','quieto','cinta'],imparable:['estrella','alto','carcajada','salta','cinta','r'],enojado:['abierto','reto','onda','quieto'],envidia:['mira','reto','medio','quieto'],dorado:['abierto','alto','carcajada','quieto','','r'],vuela:['abierto','alto','carcajada','salta','',''],brillante:['estrella','alto','carcajada','salta','','r']};
const im=(n,c='')=>`<image href="${BASE}img/neuro/n-${n}.webp" width="600" height="600" class="${c}"/>`;
const nro=(m,w,a='tap',fg='',ov='')=>{const [e,b,o,mv,x,ray]=G[m],or='n',y=e==='lentes'?'abierto':e,t=x==='z'?'<g class="zz"><text x="455" y="150" font-size="90">z</text><text x="520" y="80" font-size="64">z</text></g>':x==='cinta'?'<path d="M93,178Q285,96 466,166" fill="none" stroke="#e4002b" stroke-width="27"/><path d="M96,176l-66,-22m66,22l-60,34" stroke="#b80022" stroke-width="19" stroke-linecap="round"/>':x?`<text x="475" y="120" font-size="104">${x}</text>`:'';
 return `<svg class="nro w-${mv}${or==='o'?' oro':''}" data-a="${a}" role="img" aria-label="Neuro: ${m}" viewBox="0 0 600 600" style="width:${w}px;" fill="${DK}" font-family="Fredoka,sans-serif" font-weight="600"><g class="bd">${fg}${ray?im('b-rayos','ry'):''}${im('b-izq','al')}${im('b-der','ar')}${im('b-cuerpo')}${ray?im('rayos','ry'):''}${im('pies','')}${im('izq','al')}${im('der','ar')}${im('cuerpo','')}${b?BR[b].map(d=>ln(d,10)).join(''):''}<g ${e==='mira'?'style="--gx:9px;--gy:-10px"':''}>${eye(y,0)}${eye(y,1)}</g>${e==='lentes'?`<g fill="none" stroke="${DK}" stroke-width="9"><circle cx="225" cy="280" r="54"/><circle cx="377" cy="274" r="54"/><path d="M279,274q22,-14 44,-2"/></g>`:''}${BO[o]}${t}${ov}</g></svg>`};
const estr=(L,c='#fff')=>L.map(([x,y,q],k)=>`<path class="tw" style="animation-delay:-${k*.4}s" d="M${x},${y-q}q${q*.2},${q*.8} ${q},${q}q-${q*.8},${q*.2} -${q},${q}q-${q*.2},-${q*.8} -${q},-${q}q${q*.8},-${q*.2} ${q},-${q}z" fill="${c}"/>`).join('');
const fxR=(f,t,n,ok)=>f===1?`<svg class="bat" viewBox="0 0 34 60" width="30" height="53" aria-hidden="true"><rect x="11" y="0" width="12" height="8" rx="3" fill="#fff"/><rect x="2" y="6" width="30" height="52" rx="8" fill="#14213d" stroke="#fff" stroke-width="4"/>${[0,1,2,3].slice(0,n).map(i=>`<rect style="animation-delay:${i*.26}s" x="8" y="${44-i*10.5}" width="18" height="8" rx="2.5" fill="#4be06a"/>`).join('')}</svg><svg class="rys" viewBox="0 0 200 200" aria-hidden="true">${[0,1,2,3,4,5,6,7].map(i=>`<path transform="rotate(${i*45} 100 100)" d="M100,4V26" stroke="#FFB000" stroke-width="9" stroke-linecap="round"/>`).join('')}</svg>`:f===2?`<b class="mas1">${t}</b>${ok?`<svg class="rys fue" viewBox="0 0 200 200" aria-hidden="true">${estr([[22,60,15],[180,52,17],[14,140,11],[188,138,12],[62,14,11],[142,12,13]],'#FFB000')}</svg>`:''}`:'';
return {nro,fxR};})();
const LV=()=>LEVELS[LVK];

/* ===== estado ===== */
let S;
function reset(){const lv=LV();S={cur:{p:0,s:0,mode:'read'},seen:lv.slides.map(()=>new Set()),quizDone:lv.stepQ.map(q=>!q.length),sumSeen:false,Q:null,T:null,RES:null};restaura();}
const N=()=>LV().slides.length;
const IDX=()=>[...LV().steps,{name:F('Hoja resumen','Summary sheet'),short:'📋'},{name:F('MCQ final','Final quiz'),short:'🏁'}];
const stepDone=k=>k<N()?(S.seen[k].size===LV().slides[k].length&&S.quizDone[k]):(k===N()?S.sumSeen:!!S.RES);
const allSteps=()=>[...Array(N()).keys()].every(stepDone);
const scr=document.getElementById('scr');
function go(p){try{speechSynthesis.cancel()}catch(e){}
 if(p<N())S.cur={p,s:0,mode:'read'};
 else if(p===N()){S.cur={p,s:0,mode:'sum'};S.sumSeen=true;}
 else{S.cur={p,s:0,mode:S.RES?'result':(allSteps()?'test':'lock')};if(S.cur.mode==='test'&&!S.T)startTest();}
 closeModal();draw();scr.scrollTop=0;}
function startQuiz(p){S.Q={p,queue:LV().stepQ[p].map((it,i)=>({it,key:i,retry:0})),first:{},cur:null,ans:false,pick:null,chips:[],sup:{}};mezcla(S.Q);nextQ(S.Q);S.cur.mode='quiz';draw();}
function startTest(){S.T={queue:LV().test.map((it,i)=>({it,key:i,retry:0})),first:{},cur:null,ans:false,pick:null,chips:[],sup:{}};mezcla(S.T);nextQ(S.T);}
function nextQ(X){X.cur=X.queue.shift()||null;if(X.cur&&X.cur.retry)otraVez(X.cur.it);X.ans=false;X.pick=null;X.chips=[];X.sup={};if(X.cur&&X.cur.it.say){const tx=X.cur.it.say;setTimeout(()=>say(tx),350);}}
function answer(X,ok){const c=X.cur;X.ans=true;X.ok=ok;if(c.retry===0)X.first[c.key]=ok;if(!ok&&c.retry<2)X.queue.push({...c,retry:c.retry+1});draw();}
function finishTest(){const lv=LV(),tot=lv.test.length;const ok=Object.values(S.T.first).filter(Boolean).length;const score=Math.round(100*ok/tot);
 const part=p=>{const idx=lv.test.map((it,i)=>it.part===p?i:-1).filter(i=>i>=0);return [idx.filter(i=>S.T.first[i]).length,idx.length];};
 const wrongTags=[...new Set(lv.test.map((it,i)=>S.T.first[i]===false?it.tag:null).filter(Boolean))];
 S.RES={score,g:part('g'),r:part('r'),wrongTags};
 window.JUCUM_OWN_PANEL=true;window.dispatchEvent(new CustomEvent('jucum:done',{detail:{score,pass:lv.pass,type:'summary',mat:window.JUCUM_MAT||LVK}}));esperaTarjeta();
 S.cur.mode='result';draw();}


/* ===== dibujo ===== */
function idxItems(){const lv=LV();return IDX().map((st,k)=>{const d=stepDone(k),lock=k===N()+1&&!allSteps()&&!S.RES,c=S.cur.p===k;
 const sub=k<N()?(lv.slides[k].length+' '+(lv.slides[k].length===1?B('página','page'):B('páginas','pages'))+(lv.stepQ[k].length?' · '+lv.stepQ[k].length+' '+B('preguntas','questions'):'')):(k===N()?B('todo en una hoja','all in one sheet'):(lock?B('se abre al completar los pasos','opens after the steps'):lv.test.length+' '+B('preguntas','questions')));
 return `<button class="ix ${d?'done':''} ${c?'cur':''}" data-go="${k}"><span class="c">${d?'✓':(lock?'🔒':(k<N()?k+1:st.short))}</span><span>${L(st.name)}<small>${sub}</small></span></button>`;}).join('');}
function progHTML(){const n=IDX().filter((s,k)=>stepDone(k)).length;return `<div class="prog">${n} ${B('de','of')} ${IDX().length} ${B('completados','completed')}<div class="pb"><i style="width:${100*n/IDX().length}%"></i></div></div>`;}
function header(){const lv=LV(),st=IDX()[S.cur.p];
 const strip=IDX().map((s,k)=>{const d=stepDone(k),lock=k===N()+1&&!allSteps()&&!S.RES;return `<button class="${d?'done':''} ${S.cur.p===k?'cur':''} ${lock?'lock':''}" data-go="${k}" aria-label="${esc(L(s.name))}">${d?'✓':(lock?'🔒':(k<N()?k+1:s.short))}</button>`;}).join('');
 return `<div class="hdr"><div class="row"><button class="hbtn" data-act="index" aria-label="${B('Índice','Index')}">☰</button><div class="ttl"><div class="nm">${lv.topic}</div></div><button class="hbtn" data-act="settings" aria-label="${B('Ajustes','Settings')}">⚙</button></div><i class="mp" style="width:${Math.round(100*IDX().filter((s,k)=>stepDone(k)).length/IDX().length)}%"></i></div><div class="strip">${strip}</div>`;}
function pageHTML(){const lv=LV(),sl=lv.slides[S.cur.p][S.cur.s]();S.seen[S.cur.p].add(S.cur.s);
 return `<div class="hoja"><div class="htop"><span class="cinta">${S.cur.p+1} · ${L(lv.steps[S.cur.p].name)}</span><span class="pcount">${S.cur.s+1} / ${lv.slides[S.cur.p].length}</span></div>
  <h2 class="titulo">${sl.t}</h2>${sl.html}${sl.rec?`<div class="recordar"><b>📌 ${B('Para recordar:','Remember:')}</b> ${sl.rec.split(' · ').map(x=>strip(x).length<30?`<span style="white-space:nowrap">${x}</span>`:x).join(' · ')}</div>`:''}
  ${sl.res?`<div class="resumen"><b>${B('En resumen','In short')}</b>${sl.res.map(c=>`<span class="chip">${c}</span>`).join('')}</div>`:''}
  <div class="dots">${lv.slides[S.cur.p].map((_,k)=>`<i class="${k===S.cur.s?'on':''}"></i>`).join('')}</div></div>`;}
function sumHTML(){S.sumSeen=true;return `<div class="hoja"><div class="htop"><span class="cinta">📋 ${B('Hoja resumen','Summary sheet')}</span></div><h2 class="titulo">${LV().topic}</h2>${LV().matome()}</div>`;}
const ORD=new WeakMap();
/* Lugar de la respuesta correcta: al azar en cada intento, nunca 3 seguidas en la misma letra y repartida entre todas. */
const azar=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const bien=it=>it.opts.findIndex(o=>o.ok);
function pon(it,p){const n=it.opts.length,ok=bien(it),a=azar(n).filter(k=>k!==ok);a.splice(p,0,ok);ORD.set(it,a);}
function fichas(it){let a,t=0;do{a=azar(it.chunks.length);}while(++t<50&&a.map(k=>it.chunks[k]).join(' ').startsWith(it.ans));ORD.set(it,a);}
function mezcla(X){const q=X.queue.map(c=>c.it).filter(it=>it.opts&&bien(it)>=0);X.queue.forEach(c=>{if(c.it.chunks)fichas(c.it);});let v,t=0,mal;
 do{v=q.map(it=>Math.floor(Math.random()*it.opts.length));const c=[0,0,0];v.forEach(x=>c[x]++);const tres=q.every(it=>it.opts.length===3);
  mal=v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])||(tres&&q.length>3&&Math.max(...c)-Math.min(...c)>2);}while(mal&&++t<400);
 q.forEach((it,i)=>pon(it,v[i]));}
function otraVez(it){if(it.chunks)return fichas(it);if(!it.opts||bien(it)<0||!ORD.has(it))return;const n=it.opts.length,a=ORD.get(it).indexOf(bien(it));pon(it,(a+1+Math.floor(Math.random()*(n-1)))%n);}
function perm(it,n){if(!ORD.has(it)){const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}ORD.set(it,a);}return ORD.get(it);}
function qHTML(X,label,total){
 const lvq=LV(),en=lvq.qLang==='en'&&!X.sup.es,UI=LANG;if(en){LANG='en';QEN=true;}
 try{return qHTML2(X,label,total,lvq,en,UI);}finally{LANG=UI;QEN=false;}}
function qHTML2(X,label,total,lvq,en,UI){
 const it=X.cur.it,n=Object.keys(X.first).length+(X.ans&&!X.cur.retry?0:1);
 const part=it.part?`<span class="tag-part ${it.part}">${it.part==='g'?B('Gramática','Grammar'):B('Caso real','Real case')}</span>`:'';
 const kind=`<div class="kind"><span>${en?(S.cur.mode==='test'?'🏁 Final quiz':'Check step '+(S.cur.p+1)):label}</span>${part}${X.cur.retry?`<span class="n" style="color:var(--cuidado-tx)">↻ ${B('otra vez','again')}</span>`:`<span class="n">${Math.min(n,total)} / ${total}</span>`}</div>`;
 const again=!X.ok&&X.cur.retry<2?`<div class="again">↻ ${B('La repasas al final.','You’ll see it again at the end.')}</div>`:'';
 let core='',fb='';
 const ctx=it.ctx?it.ctx():'';
 if(it.type==='mcq'){
  const ok=it.opts.findIndex(o=>o.ok);
  const full=it.s?it.s.replace('___',strip(L(it.opts[ok].t))):null;
  const sent=it.s?`<div class="sent">${esc(it.s).replace('___',`<span class="gap">${X.ans?esc(strip(L(it.opts[ok].t))):'&nbsp;'}</span>`)}</div><div class="au"><button data-say="${esc(full)}">🔊 ${B('Escuchar','Listen')}</button></div>`:'';
  const au=it.say?`<div class="big-au"><button class="play" data-say="${esc(it.say)}">🔊</button><div class="tx">${it.hideSay&&!X.ans?B('Escucha…','Listen…'):esc(it.show||it.say)}</div></div>`:'';
  const pic=it.opts.some(o=>o.em||o.id);
  const btns=it.opts.map((o,k)=>{let c='';if(X.ans){if(o.ok)c=X.pick===k?'sel-ok':'show-ok';else if(X.pick===k)c='sel-no';}return `<button class="opt ${c}" data-pick="${k}" ${X.ans?'disabled':''}>${pic?`<span class="st">${stk(o.id,o.em)}</span>`:''}<span>${L(o.t)}</span></button>`;});
  core=ctx+au+(it.q?`<div class="q">${L(it.q)}</div>`:'')+sent+`<div class="opts ${pic?'pic':''}">${perm(it,btns.length).map(k=>btns[k]).join('')}</div>`;
  if(X.ans){const p=it.opts[X.pick];fb=X.ok?`<div class="fb ok"><b class="h">✔ ${B('¡Bien!','Well done!')}</b>${L(it.why)}</div>`:`<div class="fb no"><b class="h">${B('Casi','Almost')} · «${strip(L(p.t))}»</b><div>${L(p.fb)}</div><div class="model">✔ ${strip(L(it.opts[ok].t))}</div>${again}</div>`;}
 } else if(it.type==='sound'){
  const yn=[[true,B('👍 Suena bien','👍 Sounds right')],[false,B('👎 Algo falla','👎 Something’s off')]].map(([v,lb])=>{let c='';if(X.ans){if(v===it.ok)c=X.pick===v?'sel-ok':'show-ok';else if(X.pick===v)c='sel-no';}return `<button class="opt ${c}" data-yn="${v}" ${X.ans?'disabled':''}>${lb}</button>`;}).join('');
  core=ctx+`<div class="q">${L(it.q)||B('Escucha. ¿Suena bien en inglés?','Listen. Does it sound right?')}</div><div class="big-au"><button class="play" data-say="${esc(it.say)}">🔊</button><div class="tx">${esc(it.say)}</div></div><div class="yn">${yn}</div>`;
  if(X.ans)fb=`<div class="fb ${X.ok?'ok':'no'}"><b class="h">${X.ok?'✔ '+B('¡Bien!','Well done!'):B('Casi','Almost')}</b>${L(it.why)}${it.ok?'':`<div class="model">✔ ${it.fix}</div>`}${again}</div>`;
 } else if(it.type==='chips'){
  const sel=X.chips.map(k=>`<button class="chip" data-unchip="${k}">${esc(it.chunks[k])}</button>`).join('');
  const bank=perm(it,it.chunks.length).map(k=>`<button class="chip ${X.chips.includes(k)?'used':''}" data-chip="${k}" ${X.ans?'disabled':''}>${esc(it.chunks[k])}</button>`).join('');
  core=ctx+`<div class="q">${L(it.q)||B('Toca las fichas en orden','Tap the chips in order')}</div><div class="slot">${sel}${sel?`<b style="font-size:20px">${it.punct}</b>`:''}</div><div class="bank">${bank}</div>`;
  if(X.ans)fb=`<div class="fb ${X.ok?'ok':'no'}"><b class="h">${X.ok?'✔ '+B('¡Bien!','Well done!'):B('Casi','Almost')}</b>${L(it.why)}<div class="model">✔ ${esc(it.ans+it.punct)}</div>${again}</div>`;
 }
 let tr;
 if(lvq.qLang==='en'){tr=`<div class="sup"><button data-act="es">🌐 ${X.sup.es?'Show in English':'Traducir al español'}</button></div>${X.sup.es&&it.tr?`<div class="trbox">${esc(it.tr)}</div>`:''}`;}
 else tr=it.tr&&!X.ans?`<div class="sup"><button data-act="tr">${B('Ver traducción','Show translation')}</button></div>${X.sup.tr?`<div class="trbox">${esc(it.tr)}</div>`:''}`:'';
 return `<div class="card">${kind}${core}${tr}${fb}</div>`;}
function resultHTML(){const lv=LV(),R=S.RES,ok=R.score>=lv.pass;
 return `<div class="card res">${neuroFin(ok)}<div class="sc">${R.score}%</div>
 <div class="msg">${ok?B('¡Comprendiste el tema!','You understood the topic!'):B('¡Casi! Repasa y vuelve a intentarlo','Almost! Review and try again')}</div><div style="color:var(--suave);font-size:14px">${B('Nota del primer intento · mínimo','First-try score · pass')} ${lv.pass} %</div>
 <div class="parts"><span class="tag-part g">${B('Gramática','Grammar')} ${R.g[0]}/${R.g[1]}</span><span class="tag-part r">${B('Casos reales','Real cases')} ${R.r[0]}/${R.r[1]}</span></div>
 ${R.wrongTags.length?`<div style="margin-top:12px;font-weight:800">${B('Repasa esto (toca para ir al paso)','Review this (tap to go to the step)')}</div><div class="chips">${R.wrongTags.map(g=>{const t=lv.tags[g];return `<button data-go="${t[1]}">${B('Paso','Step')} ${t[1]+1} · ${L(t[0])}</button>`;}).join('')}</div>`:''}
 <p style="color:var(--suave);font-size:14px;margin:12px 0 0">🌰 ${B('El resumen siembra la semilla de este tema en Mi bosque.','The summary plants this topic’s seed in My forest.')}</p></div>`;}
function navHTML(){const lv=LV(),c=S.cur;
 if(c.mode==='read'){const last=c.s===lv.slides[c.p].length-1,hasQ=lv.stepQ[c.p].length;
  const nextLbl=!last?B('Siguiente ›','Next ›'):(hasQ&&!S.quizDone[c.p]?B(`Comprueba: ${hasQ} preguntas ›`,`Check: ${hasQ} questions ›`):B('Paso siguiente ›','Next step ›'));
  return `<div class="nav"><div class="in">${c.s>0||c.p>0?`<button class="btn ghost back" data-act="prev">‹ ${B('Atrás','Back')}</button>`:''}<button class="btn" data-act="next">${nextLbl}</button></div></div>`;}
 if(c.mode==='quiz'||c.mode==='test'){const X=c.mode==='quiz'?S.Q:S.T;if(!X.cur)return '';const it=X.cur.it;
  if(!X.ans){if(it.type==='chips')return `<div class="nav"><div class="in"><button class="btn" data-act="checkChips" ${X.chips.length?'':'disabled'}>${B('Comprobar','Check')}</button></div></div>`;return '';}
  return `<div class="nav"><div class="in"><button class="btn" data-act="qnext">${B('Continuar ›','Continue ›')}</button></div></div>`;}
 if(c.mode==='sum')return `<div class="nav"><div class="in"><button class="btn ghost back" data-act="prev">‹ ${B('Atrás','Back')}</button><button class="btn" data-go="${N()+1}" ${allSteps()?'':'disabled'}>🏁 ${allSteps()?B('Hacer el MCQ final','Take the final quiz'):B('Completa todos los pasos','Complete all the steps')}</button></div></div>`;
 if(c.mode==='result')return `<div class="nav"><div class="in"><button class="btn ghost" data-act="retest">${B('Repetir','Retake')}</button>${enTarea()?'':`<button class="btn" data-act="volver">${B('Volver a mis prácticas','Back to my practice')}</button>`}</div></div>`;
 return '';}
function quizDoneHTML(){const lv=LV(),p=S.cur.p,nx=IDX()[p+1];return `<div class="card" style="text-align:center">${neuroPaso(p)}<div class="q" style="margin:8px 0">${B('¡Paso','Step')} ${p+1} ${B('completo!','complete!')}</div><p style="color:var(--suave)">${B('Ya tiene su ✓ en el índice.','It now has its ✓ in the index.')}</p>
 <div style="display:grid;gap:10px;margin-top:12px"><button class="btn" data-go="${p+1}">${B('Ir a','Go to')} ${L(nx.name)} ›</button><button class="btn ghost" data-go="${p}">${B('Volver a leer este paso','Read this step again')}</button></div></div>`;}
function draw(){
 document.getElementById('dev').dataset.level='prea1';document.documentElement.dataset.level='prea1';
 const c=S.cur;let main='';
 if(c.mode==='read')main=pageHTML();
 else if(c.mode==='quiz')main=S.Q.cur?qHTML(S.Q,`${B('Comprueba el paso','Check step')} ${c.p+1}`,LV().stepQ[c.p].length):quizDoneHTML();
 else if(c.mode==='sum')main=sumHTML();
 else if(c.mode==='lock')main=`<div class="card lockcard"><div style="font-size:48px">🔒</div><div class="q">${B('El MCQ final se abre al completar todos los pasos','The final quiz opens after all the steps')}</div><p style="color:var(--suave)">${B('Te faltan','Missing')}: ${[...Array(N()).keys()].filter(k=>!stepDone(k)).map(k=>B('paso','step')+' '+(k+1)).join(', ')}</p></div>`;
 else if(c.mode==='test')main=S.T.cur?qHTML(S.T,`🏁 ${B('MCQ final','Final quiz')}`,LV().test.length):'';
 else if(c.mode==='result')main=resultHTML();
 scr.innerHTML=header()+`<div class="wrap"><nav class="idx"><h4>${B('ÍNDICE','INDEX')}</h4>${idxItems()}${progHTML()}</nav><div class="main">${main}<div class="foot">${B('Material protegido © JUCUM English Center','Protected material © JUCUM English Center')}</div></div></div>`+navHTML();
 fitFormulas();ajustaTitulo();guarda();
 const fb=scr.querySelector('.fb');if(fb){const r=fb.getBoundingClientRect(),sr=scr.getBoundingClientRect();if(r.bottom>sr.bottom-90)scr.scrollTop+=r.bottom-(sr.bottom-100);}
}
function goPrev(){const c=S.cur,lv=LV();try{speechSynthesis.cancel()}catch(e){}
 if(c.mode==='read'){if(c.s>0)c.s--;else if(c.p>0){S.cur={p:c.p-1,s:lv.slides[c.p-1].length-1,mode:'read'};}else return;}
 else if(c.mode==='sum'){S.cur={p:N()-1,s:lv.slides[N()-1].length-1,mode:'read'};}
 else return;draw();scr.scrollTop=0;}
function goNext(){const c=S.cur;
 if(c.mode==='read'||c.mode==='sum'||c.mode==='quiz'||c.mode==='test'){const b=document.querySelector('#scr .nav .btn:not(.back):not([disabled])');if(b)b.click();}}
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;
 if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();goPrev();}
 else if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();goNext();}});
function fitFormulas(){scr.querySelectorAll('.formula,.estr').forEach(f=>{f.style.fontSize='';let fs=100;while(f.scrollWidth>f.clientWidth+1&&fs>60){fs-=5;f.style.fontSize=fs+'%';}});}
/* ===== hojas ===== */
function closeModal(){const m=document.querySelector('#dev .modal');if(m)m.remove();}
function sheet(html,onclick){closeModal();const md=document.createElement('div');md.className='modal';md.innerHTML=`<div class="sheet">${html}</div>`;md.onclick=e=>{if(e.target===md){md.remove();return;}onclick&&onclick(e,md);};document.getElementById('dev').appendChild(md);return md;}
function openIndex(){sheet(`<h3>☰ ${B('Índice','Index')}</h3>${idxItems()}${progHTML()}`,e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go);});}
function openSettings(){const paint=md=>{md.querySelector('.sheet').innerHTML=`<h3>⚙ ${B('Ajustes','Settings')}</h3>
 <div class="setrow"><span>${B('Idioma de las instrucciones','Instructions language')}</span><div class="seg"><button data-lang="es" class="${LANG==='es'?'on':''}">ES</button><button data-lang="en" class="${LANG==='en'?'on':''}">EN</button></div></div>
 <div class="setrow"><span>${B('Acento del audio','Audio accent')}</span><div class="seg"><button data-acc="en-US" class="${ACC==='en-US'?'on':''}">US</button><button data-acc="en-GB" class="${ACC==='en-GB'?'on':''}">UK</button></div></div>
 <div class="setrow"><span>🐞 ${B('¿Viste un error?','Found a mistake?')}</span><button class="btn ghost sm" style="padding:10px 14px;font-size:15px" data-x="report">${B('Reportar','Report')}</button></div>
 ${enTarea()?'':`<div class="setrow volver"><button class="btn" data-x="volver">‹ ${B('Volver a mis prácticas','Back to my practice')}</button></div>`}`;};
 const md=sheet('',(e,md)=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.lang){LANG=b.dataset.lang;draw();paint(md);}else if(b.dataset.acc){ACC=b.dataset.acc;paint(md);}else if(b.dataset.x==='volver'){volver();}else if(b.dataset.x==='report'){md.querySelector('.sheet').innerHTML=`<h3>🐞 ${B('Reportar un problema','Report a problem')}</h3><textarea class="inp" rows="3" placeholder="${B('¿Qué viste?','What did you see?')}"></textarea><button class="btn" style="margin-top:10px" data-x="sent">${B('Enviar','Send')}</button>`;}else if(b.dataset.x==='sent'){const tx=(md.querySelector('textarea')||{}).value||'';if(!tx.trim())return;try{window.JUCUM_CONNECT.report('['+LV().topic+' · '+(S.cur.mode==='result'?'resultado':S.cur.mode==='test'?'MCQ final':S.cur.mode==='sum'?'hoja resumen':'paso '+(S.cur.p+1))+'] '+tx.trim());}catch(err){}md.querySelector('.sheet').innerHTML=`<h3>✔ ${B('¡Gracias! Lo revisaremos.','Thanks! We will check it.')}</h3>`;}});paint(md);}
/* ===== eventos ===== */
scr.addEventListener('click',e=>{
 const el=e.target.closest('[data-say],[data-go],[data-act],[data-pick],[data-yn],[data-chip],[data-unchip]');if(!el)return;const d=el.dataset;
 if(d.say!=null){say(d.say);return;}
 if(d.go!=null){if(!el.disabled)go(+d.go);return;}
 const X=S.cur.mode==='quiz'?S.Q:S.T;
 if(d.pick!=null){if(X.ans)return;const k=+d.pick;X.pick=k;answer(X,!!X.cur.it.opts[k].ok);return;}
 if(d.yn!=null){if(X.ans)return;const v=d.yn==='true';X.pick=v;answer(X,v===X.cur.it.ok);return;}
 if(d.chip!=null){if(X.ans)return;const k=+d.chip;if(!X.chips.includes(k)){X.chips.push(k);draw();}return;}
 if(d.unchip!=null){if(X.ans)return;X.chips=X.chips.filter(x=>x!==+d.unchip);draw();return;}
 switch(d.act){
  case 'index':openIndex();break;
  case 'settings':openSettings();break;
  case 'volver':volver();break;
  case 'prev':goPrev();break;
  case 'next':{const lv=LV(),c=S.cur,last=c.s===lv.slides[c.p].length-1;
   if(!last){c.s++;draw();scr.scrollTop=0;}
   else if(lv.stepQ[c.p].length&&!S.quizDone[c.p]){startQuiz(c.p);scr.scrollTop=0;}
   else go(c.p+1);break;}
  case 'qnext':{nextQ(X);if(S.cur.mode==='quiz'&&!S.Q.cur)S.quizDone[S.cur.p]=true;if(S.cur.mode==='test'&&!S.T.cur){finishTest();break;}draw();scr.scrollTop=0;break;}
  case 'checkChips':{const it=X.cur.it;answer(X,X.chips.map(k=>it.chunks[k]).join(' ')===it.ans);break;}
  case 'tr':X.sup.tr=!X.sup.tr;draw();break;
  case 'es':X.sup.es=!X.sup.es;draw();break;
  case 'retest':S.RES=null;S.T=null;go(N()+1);break;
 }
});
window.__dbg=()=>{const X=S.cur.mode==='quiz'?S.Q:(S.cur.mode==='test'?S.T:null);return {lv:LVK,mode:S.cur.mode,p:S.cur.p,s:S.cur.s,it:X&&X.cur?X.cur.it:null,ans:X?X.ans:null,retry:X&&X.cur?X.cur.retry:0};};
scr.addEventListener('scroll',()=>{const t=scr.scrollTop,m=scr.classList.contains('mini');if(!m&&t>24)scr.classList.add('mini');else if(m&&t<8)scr.classList.remove('mini');},{passive:true});
/* Neuro al completar un paso: un gesto distinto cada vez */
const GPASO=['guiño','risa','fuerte','brillante','idea'];
function neuroPaso(p){return `<div class="tz paso">${NEURO.nro(GPASO[p%GPASO.length],150)}</div>`;}
/* Neuro al terminar todo: se recarga y salta (si no aprueba, carga la mitad y lo anima) */
const finB=ok=>NEURO.fxR(2,ok?B('¡Energía completa!','Full energy!'):B('¡Tú puedes!','You can do it!'),4,ok)+NEURO.nro(ok?'celebra':'casi',150);
let finT=0;
function neuroFin(ok){const R=S.RES;
 if(R.f===2)return `<div class="tz ${ok?'car2':''}" id="nfin">${finB(ok)}</div>`;
 if(!R.f){R.f=1;clearTimeout(finT);finT=setTimeout(()=>{if(S.RES!==R)return;R.f=2;const n=document.getElementById('nfin');if(n){n.className='tz '+(ok?'car2':'');n.innerHTML=finB(ok);}},1500);}
 return `<div class="tz car1" id="nfin">${NEURO.fxR(1,'',ok?4:2,ok)}${NEURO.nro('recarga',150)}</div>`;}
/* Volver a la plataforma: ella recuerda la última sección abierta (Mi práctica), así que basta con ir a su inicio en la misma pestaña.
   Dentro de una tarea (iframe) no se muestra: el alumno ya está en la plataforma. */
const ESPEJO=false,PLATAFORMA='https://jucum-english-center.netlify.app/';
function volver(){if(S.RES){irPlataforma();return;}
 const n=IDX().filter((s,k)=>stepDone(k)).length;
 sheet(`<h3>${B('Aún no terminas este tema','You haven’t finished this topic yet')}</h3><p>${B('Llevas','You have')} ${n} ${B('de','of')} ${IDX().length}. ${B('Tus pasos con ✓ quedan guardados en este equipo. Tu nota se registra al terminar el MCQ final.','Your ✓ steps stay saved on this device. Your score is recorded when you finish the final quiz.')}</p><div style="display:grid;gap:10px;margin-top:14px"><button class="btn" data-x="quedo">${B('Seguir aquí','Stay here')}</button><button class="btn ghost" data-x="salgo">${B('Salir y seguir después','Leave and continue later')}</button></div>`,(e,md)=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='quedo')md.remove();else irPlataforma();});}
/* Pasos con ✓ guardados en el equipo (solo en producción; en el espejo cada tema empieza de cero) */
const LLAVE=()=>'jucum_resumen_v1:'+(new URLSearchParams(location.search).get('jucum_uid')||'')+':'+LVK;
function guarda(){if(ESPEJO)return;try{localStorage.setItem(LLAVE(),JSON.stringify({seen:S.seen.map(x=>[...x]),quiz:S.quizDone,sum:S.sumSeen}));}catch(e){}}
function restaura(){if(ESPEJO)return;try{const d=JSON.parse(localStorage.getItem(LLAVE())||'null');if(!d||d.seen.length!==N())return;S.seen=d.seen.map((a,i)=>new Set(a.filter(j=>j<LV().slides[i].length)));S.quizDone=LV().stepQ.map((q,i)=>!q.length||!!d.quiz[i]);S.sumSeen=!!d.sum;const k=[...Array(N()+1).keys()].find(i=>!stepDone(i));S.cur=k===undefined||k===N()?{p:N(),s:0,mode:'sum'}:{p:k,s:0,mode:'read'};}catch(e){}}
/* el título del tema se achica un poco si no entra completo */
function ajustaTitulo(){const n=scr.querySelector('.hdr .nm');if(!n)return;const m=scr.classList.contains('mini'),t=n.style;t.transition='none';t.fontSize='21px';const w=n.clientWidth-(m?14:0),r=n.scrollWidth>w+1?w/n.scrollWidth:1;t.fontSize='';void n.offsetWidth;t.transition='';if(r<1)t.setProperty('--nm',Math.max(14,Math.floor(210*r-1)/10)+'px');
 scr.querySelectorAll('.vs .es,.vs .in').forEach(e=>{let f=100;while(e.scrollWidth>e.clientWidth+1&&f>74){f-=4;e.style.fontSize=15.5*f/100+'px';}});}
const STK=["AH-01.png", "AH-02.png", "AH-03.png", "AH-04.png", "AH-05.png", "AH-06.png", "AH-07.png", "AH-08.png", "AH-09.png", "AY-01.png", "AY-02.png", "AY-03.png", "AY-04.png", "AY-05.png", "AY-06.png", "AY-07.png", "AY-08.png", "DP-02.png", "DP-08.png", "DP-11.png", "DP-16.png", "EX-07.png", "EX-08.png", "EX-09.png", "EX-13.png", "GIF-AH-01.gif", "GIF-AH-02.gif", "GIF-AY-01.gif", "GIF-ID-01.gif", "GIF-LU-01.gif", "GIF-OB-01.gif", "GIF-P1.gif", "GIF-PR-01.gif", "GIF-RU-01.gif", "ID-01.png", "ID-02.png", "ID-03.png", "ID-04.png", "ID-05.png", "ID-06.png", "ID-07.png", "ID-08.png", "ID-09.png", "ID-10.png", "ID-11.png", "ID-12.png", "LU-01.png", "LU-02.png", "LU-03.png", "LU-04.png", "LU-05.png", "LU-06.png", "LU-07.png", "LU-08.png", "LU-09.png", "LU-10.png", "LU-11.png", "LU-12.png", "OB-01.png", "OB-02.png", "OB-03.png", "OB-04.png", "OB-05.png", "OB-06.png", "OB-07.png", "OB-08.png", "OB-09.png", "OB-10.png", "OB-11.png", "OB-12.png", "OB-13.png", "P-01.png", "P-02.png", "P-03.png", "P-04.png", "P-05.png", "P-06.png", "P-07.png", "P-08.png", "PL-07.png", "PR-01.png", "PR-02.png", "PR-03.png", "PR-04.png", "PR-05.png", "PR-06.png", "RU-01.png", "RU-02.png", "RU-03.png", "RU-04.png", "RU-05.png", "RU-06.png", "RU-07.png", "RU-08.png", "RU-09.png", "S-03.png"];
STK.forEach(f=>IMG[f.replace(/\.\w+$/,'')]=BASE+'stickers/'+f);
/* ===== PRODUCCIÓN ===== */
function enTarea(){try{return window.parent!==window;}catch(e){return true;}}
function irPlataforma(){const m=document.querySelector('script[src*="jucum-connect.js"]');location.href=m&&m.src?m.src.replace(/jucum-connect\.js.*$/,''):PLATAFORMA;}
let MODO=null;
function aparato(){const m=innerWidth>=820?'desk':'phone';const d=document.getElementById('dev');d.className='device '+m;if(MODO!==m){MODO=m;DEV=m;if(S)draw();}else fitFormulas();}
/* La tarjeta de nota de la plataforma sale encima del resultado: Neuro se recarga cuando el alumno la cierra. */
function esperaTarjeta(){let vista=false,n=0;const t=setInterval(()=>{const hay=!!document.getElementById('jec-rc-btn');if(hay)vista=true;
 if((vista&&!hay)||++n>1200||!S.RES){clearInterval(t);if(vista&&S.RES&&S.cur.mode==='result'){S.RES.f=0;draw();scr.scrollTop=0;}}},250);}
function iniciar(k){LVK=k;MODO=null;reset();aparato();addEventListener('resize',aparato);try{speechSynthesis.getVoices();}catch(e){}}
