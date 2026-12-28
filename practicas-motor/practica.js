/* JUCUM English Center · motor de las prácticas de gramática (Fill in, Identification, Transform) */
(()=>{
const YO=document.currentScript.src,RAIZ=YO.replace(/practicas-motor\/practica\.js.*$/,''),IMG=RAIZ+'practicas-motor/img/',STK=RAIZ+'resumenes/stickers/',NEU=RAIZ+'resumenes/img/neuro/';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DK='#4a1014',ln=(d,w=11)=>`<path d="${d}" fill="none" stroke="${DK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EP=[[225,280],[377,274]];
const eye=(t,i)=>{const [x,y]=EP[i],op=(a,b)=>`<g class="ey e${i+1}"><g class="pu"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${DK}"/><circle cx="${x+3}" cy="${y-b*.4}" r="${a*.46}" fill="#fff"/>${a>22?`<circle cx="${x-7}" cy="${y+14}" r="5" fill="#fff"/>`:''}</g></g>`;
 if(t==='arco'||t==='guiño'&&i)return ln(`M${x-23},${y+9}q23,-36 46,0`,12);if(t==='cerrado')return ln(`M${x-22},${y}q22,20 44,0`);
 if(t==='x')return ln(`M${x-17},${y-17}l34,34m0,-34l-34,34`);if(t==='estrella')return `<path d="M${x},${y-34}l10,22 24,3 -18,16 5,24 -21,-12 -21,12 5,-24 -18,-16 24,-3z" fill="#ffc83d" stroke="${DK}" stroke-width="6" stroke-linejoin="round"/>`;
 return t==='grande'?op(26,38):op(19,31)};
const BR={n:['M187,226q20,-30 45,-12','M364,212q22,-16 45,4'],alto:['M185,208q20,-32 47,-14','M364,194q24,-18 47,4'],pena:['M186,226q24,-4 44,-28','M368,196q20,24 46,26'],reto:['M186,204q22,2 46,24','M366,220q22,-22 46,-26'],duda:['M187,228q20,-12 45,-4','M362,194q24,-22 48,0']};
const BO={ríe:`<path d="M268,322q36,5 74,-2q2,52 -36,53q-37,0 -38,-51z" fill="#741019"/><ellipse cx="305" cy="359" rx="23" ry="13" fill="#ee5a78"/>`,carcajada:`<path d="M256,316q50,7 100,-2q0,76 -49,77q-50,0 -51,-75z" fill="#741019"/><ellipse cx="307" cy="372" rx="30" ry="16" fill="#ee5a78"/>`,sonríe:ln('M272,332q32,30 66,0'),o:`<ellipse cx="306" cy="346" rx="16" ry="20" fill="#741019"/>`,triste:ln('M277,354q29,-26 58,0'),onda:ln('M268,344q12,-15 25,0t25,0t25,0'),lengua:ln('M268,330q36,32 74,0')+'<path d="M300,347q24,2 30,-10q12,34 -10,36q-20,0 -20,-26z" fill="#d92f57"/>',medio:ln('M284,344q20,8 42,-6')};
const G={saluda:['abierto','n','ríe','ola','','r'],feliz:['abierto','n','sonríe','quieto'],celebra:['arco','alto','carcajada','salta','','r'],piensa:['mira','duda','medio','piensa','?'],idea:['lentes','alto','sonríe','quieto','💡'],casi:['abierto','pena','sonríe','quieto'],risa:['arco','n','carcajada','risa'],guiño:['guiño','alto','ríe','ola','','r'],notemiro:['cerrado','alto','sonríe','quieto'],recarga:['cerrado','reto','sonríe','quieto'],sorpresa:['grande','alto','o','susto','!'],pica:['x','pena','carcajada','risa','🔥'],mareado:['x','pena','onda','marea','💫'],preocupado:['abierto','pena','onda','quieto','💧'],triste:['abierto','pena','triste','cae'],dormido:['cerrado','','o','duerme','z'],fuerte:['abierto','reto','ríe','quieto','cinta'],imparable:['estrella','alto','carcajada','salta','cinta','r'],enojado:['abierto','reto','onda','quieto'],envidia:['mira','reto','medio','quieto'],dorado:['abierto','alto','carcajada','quieto','','r'],vuela:['abierto','alto','carcajada','salta','',''],brillante:['estrella','alto','carcajada','salta','','r']};
const im=(n,c='',p='n')=>`<image href="${NEU}${p=='n'?'n-'+n:p+'-'+n}.webp" width="600" height="600" class="${c}"/>`;
const nro=(m,w,a='tap',fg='',ov='')=>{const [e,b,o,mv,x,ray]=G[m],or='n',y=e==='lentes'?'abierto':e,t=x==='z'?'<g class="zz"><text x="455" y="150" font-size="90">z</text><text x="520" y="80" font-size="64">z</text></g>':x==='cinta'?'<path d="M93,178Q285,96 466,166" fill="none" stroke="#e4002b" stroke-width="27"/><path d="M96,176l-66,-22m66,22l-60,34" stroke="#b80022" stroke-width="19" stroke-linecap="round"/>':x?`<text x="475" y="120" font-size="104">${x}</text>`:'';
 return `<svg class="nro w-${mv}${or==='o'?' oro':''}" role="img" aria-label="Neuro: ${m}" viewBox="0 0 600 600" style="width:${w}px;" fill="${DK}" font-family="Fredoka,sans-serif" font-weight="600"><g class="bd">${fg}${ray?im('b-rayos','ry'):''}${im('b-izq','al')}${im('b-der','ar')}${im('b-cuerpo')}${ray?im('rayos','ry'):''}${im('pies','',or)}${im('izq','al',or)}${im('der','ar',or)}${im('cuerpo','',or)}${b?BR[b].map(d=>ln(d,10)).join(''):''}<g ${e==='mira'?'style="--gx:9px;--gy:-10px"':''}>${eye(y,0)}${eye(y,1)}</g>${e==='lentes'?`<g fill="none" stroke="${DK}" stroke-width="9"><circle cx="225" cy="280" r="54"/><circle cx="377" cy="274" r="54"/><path d="M279,274q22,-14 44,-2"/></g>`:''}${BO[o]}${t}${ov}</g></svg>`};

const nr=(g,w)=>nro(g,w);
const FW={ariela:126,joe2:175,adelaida:164,giuliana:161,lillibella:162,yoel:134},TW={joe:201,ariela:267,sigue:319,listas:414,d:414,w:368,v:426,casi:355};
const an=(n,h)=>`<i class="fr an" style="width:${h*FW[n]/300}px;height:${h}px;background-image:url(${IMG}f-${n}.webp)"></i>`,
 tx=(n,h)=>`<i class="fr an" style="width:${h*TW[n]/300}px;height:${h}px;background-image:url(${IMG}t-${n}.webp)" role="img" aria-label="${{joe:'Joe',ariela:'Ariela',sigue:'Joe, Neuro',listas:'Lillibella, Neuro'}[n]||'Neuro'}"></i>`,
 dibu=p=>`<div class="dibu"><img src="${STK}${p}" alt=""></div>`;
let T,K,L,Q=[],i=0,A,act=0,fails=0,first=0,total=0,done=0,note='',fase=0,mis=[],st=0,rep=0,fin=null,aj=null,rzn=null,ronda=0;
let LG='es',AC='en-US';try{LG=localStorage.jucum_act_lang||'es';AC=localStorage.jucum_act_acc||'en-US'}catch(x){}
const lg=()=>L=='b'?'en':LG,Z=(a,b)=>lg()=='en'?b:a,X=v=>Array.isArray(v)?Z(v[0],v[1]):v||'',PS=()=>({p:75,a:78,b:85}[L]);
const enTarea=()=>{try{return window.parent!==window}catch(e){return true}};
/* ── azar ── orden nuevo en cada intento, sin patrones */
const R=n=>Math.floor(Math.random()*n),azar=a=>{a=[...a];for(let n=a.length-1;n>0;n--){const k=R(n+1);[a[n],a[k]]=[a[k],a[n]]}return a};
let ult=[];
/* o[0] es la correcta. Nunca queda tres veces seguidas en el mismo lugar, y al repetir una pregunta cambia de lugar */
function mezcla(o,antes){let r,p,n=0;do{r=azar(o);p=r.indexOf(o[0]);n++}while(n<60&&(p===antes||ult.length>1&&ult[0]===p&&ult[1]===p));ult=[p,...ult].slice(0,2);return r}
function fichas(k,m){const f=[...k,...m];let r,n=0;do{r=azar(f.map((t,x)=>[t,x]));n++}while(n<60&&(r[0][1]===0||r.some((v,x)=>x&&v[1]===r[x-1][1]+1&&v[1]<k.length&&r[x-2]&&r[x-2][1]===v[1]-2)));return r}
/* banco: no repite preguntas hasta agotarlas */
const llave=()=>'jucum_prac_v1:'+(new URLSearchParams(location.search).get('jucum_uid')||'')+':'+T.id+':'+K;
function saca(pool,n,que){let v={};try{v=JSON.parse(localStorage.getItem(llave())||'{}')}catch(x){}let us=v[que]||[];n=Math.min(n,pool.length);
 let lib=azar(pool.filter(z=>!us.includes(z.id))),r=lib.slice(0,n);if(r.length<n){const f=azar(pool.filter(z=>!r.includes(z))).slice(0,n-r.length);r=[...r,...f];us=r.map(z=>z.id)}else us=[...us,...r.map(z=>z.id)];
 v[que]=us;try{localStorage.setItem(llave(),JSON.stringify(v))}catch(x){}return r}
/* ── rondas ── */
const QUIEN=['yoel','giuliana','joe2','lillibella','adelaida','ariela'];
const otro=t=>{const p=azar(QUIEN).filter(n=>!t.toLowerCase().includes(n.replace('2','')));return p[0]};
function arma(){ult=[];const D=T;let q=[];
 if(K=='f'){const e={...D.e,t:'esc',id:'E'};q=[e,...saca(D.f,10-e.k.length,'f').map(z=>({...z,t:'esc',av:/^(I|You|We|My|Our)\b|^“|^«|\?/.test(z.x)?otro(z.x):null}))]}
 if(K=='i'){const b=saca(D.i,10,'i'),con=b.filter(z=>z.w.length),bien=new Set(azar(b).slice(0,3+R(3)));b.forEach(z=>{if(!z.w.length)bien.add(z)});
  q=b.map(z=>{if(bien.has(z))return{t:'det',id:z.id,x:z.ok,e:null,ok:z.ok,tr:z.tr,why:z.por};const w=z.w[R(z.w.length)];return{t:'det',id:w.id,x:w.x,e:w.e,fx:w.fx,ok:z.ok,tr:z.tr,why:w.why}});
  let n=0;do{q=azar(q);n++}while(n<60&&q.some((z,x)=>x>1&&!z.e==!q[x-1].e&&!z.e==!q[x-2].e&&x>2&&!z.e==!q[x-3].e))}
 if(K=='t'){const d=D.d.map((z,n)=>({...z,t:'tiles',id:'D'+(n+1)})),p=D.p?[{...D.p,t:'tiles',id:'P'}]:[],falta=10-d.length-p.length;let b=saca(D.t,falta,'t');
  let nf=0;b=b.map(z=>L=='p'||L=='a'&&z.m&&nf<Math.ceil(falta/2)?(nf++,{...z,t:'tiles'}):{...z,t:'write'});
  const B=azar([...b,...p]);q=[d[0],...B.slice(0,4),d[1],...B.slice(4)]}
 return q}
const pts=z=>z.t=='esc'?z.k.length:1;
function prepara(z){const a=z.ord||{};z.ord={};if(z.t=='esc')z.ord.o=z.o.map((o,n)=>mezcla(o,a.o?a.o[n].indexOf(o[0]):-1));if(z.t=='det'&&z.fx)z.ord.f=mezcla(z.fx,a.f?a.f.indexOf(z.fx[0]):-1);if(z.t=='tiles')z.ord.t=fichas(z.k,z.m)}
const q=()=>Q[i];
function reset(){const z=q();A=z&&{esc:{},det:{},tiles:[],write:''}[z.t];if(z&&typeof A=='object')A=z.t=='tiles'?[]:{};act=0;fails=0;done=0;note='';fase=0}
function start(set){i=0;first=0;mis=[];st=0;fin=null;rep=set?1:0;Q=set?azar(set):arma();ult=[];Q.forEach(prepara);total=Q.reduce((n,z)=>n+pts(z),0);ronda++;reset();draw();$('sc').scrollTop=0}
/* ── corregir ── */
const norm=s=>{s=' '+String(s).toLowerCase().replace(/[’`´‘]/g,"'").replace(/[.,!?¿¡;:"“”]/g,' ').replace(/\s+/g,' ').trim()+' ';
 return s.replace(/ can't /g,' can not ').replace(/ cannot /g,' can not ').replace(/ won't /g,' will not ').replace(/n't /g,' not ').replace(/'ll /g,' will ').replace(/'re /g,' are ').replace(/ i'm /g,' i am ').replace(/ (i|you|we|they)'ve /g,' $1 have ').replace(/ (i|you|we|they|he|she)'d /g,' $1 would ').trim()};
const vars=s=>{const a=norm(s),r=/(^| )(he|she|it|that|there|here|what|where|who|when|how)'s /;return r.test(a+' ')?[(a+' ').replace(r,'$1$2 is ').trim(),(a+' ').replace(r,'$1$2 has ').trim(),a]:[a]};
const igual=(a,l)=>{const x=vars(a);return l.some(b=>vars(b).some(c=>x.includes(c)))};
const wd=x=>x.split(' '),dicho=()=>A.map(n=>[...q().k,...q().m][n]).join(' ');
function full(){const z=q();return z.t=='esc'?z.k.every((_,n)=>A[n]):z.t=='det'?(fase?A.f!=null:A.v!=null):z.t=='tiles'?A.length>1:!!A.trim()}
function right(){const z=q();if(z.t=='esc')return z.k.every((v,n)=>A[n]==v);if(z.t=='det')return z.e?(fase?A.f==z.fx[0]:A.v!='ok'&&A.v>=z.e[0]&&A.v<=z.e[1]):A.v=='ok';if(z.t=='tiles')return igual(dicho(),z.r);return igual(A,z.r)}
function solve(){const z=q();if(z.t=='esc')z.k.forEach((v,n)=>A[n]=v);else if(z.t=='det'){A=z.e?{v:z.e[0],f:z.fx[0]}:{v:'ok'};fase=z.e?1:0}else if(z.t=='tiles')A=z.k.map((_,n)=>n);else A=z.r[0]}
const entera=z=>z.t=='esc'?z.x.replace(/\{(\d)\}/g,(_,n)=>z.k[n]):z.t=='det'?z.ok:z.t=='tiles'?z.k.join(' ')+z.p:z.r[0];
const GEN={f:['Lee toda la oración con tu respuesta. ¿Quién hace la acción y cuándo?','Read the whole sentence with your answer. Who does the action, and when?'],i:['Lee la oración en voz alta, palabra por palabra. ¿Dónde suena raro?','Read the sentence out loud, word by word. Where does it sound strange?'],t:['¿De quién hablas primero y qué hace? Empieza por ahí.','Who are you talking about first, and what do they do? Start there.']};
const why=()=>X(q().why)||X(T.r),pista=()=>{const z=q(),h=lg()=='es'&&z.h;return fails==1?h||X(T.h):h?X(T.h):X(GEN[K])};
function part(){const z=q();if(z.t=='esc'&&z.k.length>1){const b=z.k.filter((v,n)=>A[n]==v).length;return Z(`Vas bien en ${b} de ${z.k.length}. `,`You have ${b} of ${z.k.length} right. `)}return''}
function check(){const z=q();if(z.t=='esc'&&!fails)first+=z.k.filter((v,n)=>A[n]==v).length;
 if(right()){if(z.t=='det'&&z.e&&!fase){fase=1;note='';draw();return}done=1;if(!fails){if(z.t!='esc')first++;st++}note=why()}
 else{if(!fails)mis.push(z);fails++;st=0;note=pista()}draw()}
function next(){i++;if(i<Q.length)reset();else cierra();draw();$('sc').scrollTop=0}
function cierra(){const n=Math.round(100*first/total);fin={n,ok:n>=PS()};if(!rep){window.JUCUM_OWN_PANEL=true;window.dispatchEvent(new CustomEvent('jucum:done',{detail:{score:n,pass:PS(),xp:0,finished:fin.ok}}))}}
/* ── quién interviene ── */
function coach(){if(!note)return'';if(done==2)return[q().t=='write'?tx('joe',112):an('ariela',104),Z('La respuesta es esta','This is the answer'),note,'no'];
 if(done)return st&&st%3==0?[an('giuliana',104),Z('¡3 seguidas al primer intento!','3 in a row on the first try!'),note,'ok']:[nr(fails?'guiño':'feliz',92),fails?Z('¡Ahora sí!','You got it!'):Z('¡Muy bien!','Well done!'),note,'ok'];
 return fails==1?[tx('casi',88),Z('Una pista','A hint'),note,'no']:[tx('joe',112),Z('Vamos por partes','Step by step'),part()+note,'no']}
/* ── pantallas ── */
const oir=()=>done?`<button class="oir" data-oir>🔊 ${Z('Escuchar la oración','Listen to the sentence')}</button>`:'';
const head=(t,s)=>`<div><h3>${esc(t)}</h3>${s?`<div class="es">${esc(s)}</div>`:''}</div>`;
function body(z){const trad=done&&z.tr&&lg()=='es'?`<div class="esp"><b>Traducción</b><br>${esc(z.tr)}</div>`:'';
 if(z.t=='esc'){const g=esc(z.x).replace(/\{(\d)\}/g,(_,n)=>`<button class="gap${A[n]?' on':''}${done?' good':note&&A[n]!=z.k[n]?' bad':''}${z.k.length>1&&act==n&&!done?' ya':''}${(A[n]||'').length>16?' lar':''}" data-hu="${n}" aria-label="${Z('Espacio','Gap')} ${+n+1}">${A[n]?esc(A[n]):'?'}</button>`);
  return head(z.k.length>1?Z('Completa el mensaje','Complete the message'):Z('Completa la oración','Complete the sentence'),z.k.length>1?Z('Toca cada espacio y elige.','Tap each gap and choose.'):Z('Elige la opción correcta.','Choose the correct option.'))+(z.pic?dibu(z.pic):'')+(z.av?`<div class="esna gl"><div class="glo"><p lang="en">${g}</p></div>${an(z.av,130)}</div>`:`<div class="cua gde"><p lang="en" style="line-height:2.1">${g}</p></div>`)+(done?'':`<div class="chips opz" role="group" aria-label="${Z('Opciones','Options')}">${z.ord.o[act].map(c=>`<button class="chip${A[act]==c?' on':''}" data-el="${esc(c)}">${esc(c)}</button>`).join('')}</div>`)+oir()+trad}
 if(z.t=='det'){const w=wd(z.x);return `<div class="clu">${tx('d',74)}<div><small>${Z('Oración','Sentence')} ${i+1} ${Z('de','of')} ${Q.length}</small><b>${Z('¿Hay un error? Toca la palabra.','Is there a mistake? Tap the word.')}</b></div></div><div class="cua gde"><div class="txt pal" lang="en">${w.map((t,n)=>{const m=fase&&z.e&&n>=z.e[0]&&n<=z.e[1];return `<button class="${m?done?'on tac':'fue':A.v===n?'on':''}" data-pa="${n}">${esc(t)}</button>`}).join(' ')}</div></div>`
  +(done?`<div class="esp bien"><b lang="en">✓ ${esc(z.ok)}</b></div>`+oir()+trad:fase?`<div class="fix"><p><span class="casi1">${Z('¡La encontraste!','You found it!')}</span> ${Z('¿Cómo queda bien?','What is the correct form?')}</p><div class="chips">${z.ord.f.map(o=>`<button class="chip${A.f===o?' on':''}" data-fx="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`:`<button class="vst${A.v=='ok'?' sel':''}" data-bien>✓ ${Z('Está bien, no hay error','It is correct, no mistakes')}</button>`)}
 const dice=z.d?`<div class="esna${done?' fin2':''}"><div class="glo"><p lang="en">${esc(done?z.re:z.d)}</p></div>${an(z.av,140)}</div>`:'',dato=z.src?`<div class="cua gde"><p>${esc(z.src)}</p></div>`:z.cue?`<div class="cua gde con"><div class="cue" lang="en">${z.cue.map(c=>`<span>${esc(c)}</span>`).join('')}</div>${tx('ariela',84)}</div>`:'';
 if(z.t=='tiles'){const F=[...z.k,...z.m];return head(z.d?Z('Contesta con estas palabras','Answer with these words'):z.pic?Z('Mira el dibujo y arma la oración','Look at the picture and make the sentence'):Z('Arma la oración','Make the sentence'),z.d||z.pic?Z('Sobran algunas palabras.','There are some extra words.'):X(z.q).replace(/^Escribe/,'Forma').replace(/^Write/,'Make'))+dice+(z.pic?dibu(z.pic):'')+dato+`<div class="fila${done?' good':''}" lang="en">${A.length?A.map(n=>`<button class="chip on${done?' good':''}" data-qu="${n}">${esc(F[n])}</button>`).join('')+(done?`<b>${z.p}</b>`:''):`<span>${Z('Toca las palabras en orden','Tap the words in order')}</span>`}</div>`+(done?oir()+trad:`<div class="chips">${z.ord.t.map(([t,n])=>`<button class="chip${A.includes(n)?' used':''}" data-po="${n}" ${A.includes(n)?'disabled':''}>${esc(t)}</button>`).join('')}</div>`)}
 return head(Z('Escribe la oración completa','Write the full sentence'),X(z.q))+dato+`<input class="inp" id="inp" aria-label="${Z('Tu oración','Your sentence')}" placeholder="${Z('Escribe aquí','Write here')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(A)}" ${done?'disabled':''}>`+(done?`<div class="esp bien"><b lang="en">✓ ${esc(z.r[0])}</b></div>`:'')+oir()+trad}
const F=(k,c,t)=>`<button class="${c}" ${k}>${t}</button>`;
function end(){const {n,ok}=fin,cerca=n>=PS()-25,otra=Z('Jugar otra ronda','Play another round'),vol=enTarea()?'':F('data-vol','lk','← '+Z('Volver a mis prácticas','Back to my practice'));
 if(rep){$('sc').innerHTML=`<div class="fin">${mis.length?an('lillibella',190):tx('listas',180)}<h3>${mis.length?Z('Cada vez cuesta menos','It gets easier each time'):Z('¡Ya las tienes!','You’ve got them!')}</h3><p>${mis.length?Z('Todavía queda algo por afirmar. Puedes repasarlo otra vez.','There is still something to practice. You can review it again.'):Z('Corregiste lo que te faltaba. Ahora juega otra ronda para mejorar tu nota.','You fixed your mistakes. Now play another round to improve your score.')}</p></div>`;$('ft').innerHTML=(mis.length?F('data-rep','go',Z('Repasar otra vez','Review again'))+F('data-again','lk',otra):F('data-again','go',otra))+vol;return}
 $('sc').innerHTML=(ok?`<div class="fin"><div class="fami" role="img" aria-label="${Z('La familia JUCUM celebra','The JUCUM family celebrates')}"></div><h3>${Z('¡Ronda aprobada!','You passed!')}</h3><b>${n} %</b></div>`:`<div class="fin">${cerca?tx('casi',170):tx('sigue',200)}<h3>${cerca?Z('¡Estuviste cerca!','So close!'):Z('Respira. Lo vemos por partes.','Take a breath. Let’s go step by step.')}</h3><p><strong>${n} %</strong> ${Z('al primer intento. Se aprueba con','on the first try. You pass with')} ${PS()}&nbsp;%.</p></div>`)
 +(mis.length?`<div class="rep"><h4>${ok?Z('Para recordar','To remember'):Z('Para repasar','To review')}</h4>${mis.slice(0,4).map(z=>`<div><b lang="en">${esc(entera(z))}</b><span>${esc(X(z.why)||X(T.r))}</span></div>`).join('')}</div>`:'');
 $('ft').innerHTML=(mis.length?F('data-rep','go',Z('Practicar las que fallé','Practice the ones I missed'))+F('data-again','lk',otra):F('data-again','go',otra))+vol}
function foot(){const c=coach();$('ft').innerHTML=(c?`<div class="co ${c[3]}" role="status"><span>${c[0]}</span><div><b>${esc(c[1])}</b>${esc(c[2])}</div></div>`:'')+(done?F('data-next','go',Z('Siguiente','Next')):F('data-chk'+(full()?'':' disabled'),'go',Z('Comprobar','Check'))+(fails>1?F('data-see','lk',Z('Ver la respuesta','Show the answer')):''))}
const NOM={f:'Fill in',i:'Identification',t:'Transform'};
function draw(){$('ht').textContent=NOM[K];$('hs').textContent=(rep?Z('Repaso','Review')+' · ':'')+T.g;$('sc').lang=lg();$('bk').hidden=enTarea();
 $('pb').innerHTML=Q.map((_,n)=>`<i class="${n<i?'y':n==i?'h':''}"></i>`).join('');if(fin)end();else{$('sc').innerHTML=body(q());foot()}hoja()}
/* ── voz ── */
function say(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/—/g,' '));u.lang=AC;u.rate=L=='p'?.85:.95;const v=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-')==AC);if(v.length)u.voice=v[0];speechSynthesis.speak(u)}catch(e){}}
/* ── ⚙ ajustes ── */
const RZ=()=>[Z('La respuesta correcta parece equivocada','The correct answer looks wrong'),Z('Hay más de una respuesta posible','There is more than one possible answer'),Z('Hay un error de escritura','There is a spelling mistake'),Z('El dibujo no corresponde','The picture does not match'),Z('La pista confunde','The hint is confusing'),Z('Otro','Other')];
const medio=()=>!fin&&(i>0||fails>0||done||Object.keys(A||{}).length>0),pid=()=>fin?'final':q().id;
function hoja(){const o=$('hoja');if(!aj){o.innerHTML='';return}
 const sg=(k,v,l)=>`<div class="sg">${l.map(x=>`<button data-aj="${k}:${x[0]}" aria-pressed="${v==x[0]}">${x[1]}</button>`).join('')}</div>`,c=`<button class="cx" data-aj="x" aria-label="${Z('Cerrar','Close')}">✕</button>`,cab=t=>`<header><h3>${t}</h3>${c}</header>`;
 o.innerHTML=`<div class="hj" data-aj="x"><div class="aju" role="dialog" aria-label="${Z('Ajustes','Settings')}">${aj=='menu'?cab('⚙ '+Z('Ajustes','Settings'))+(enTarea()?'':`<div class="fl"><span>${Z('Mis prácticas','My practice')}</span><button class="bt" data-aj="salir">← ${Z('Volver','Go back')}</button></div>`)+(L=='b'?'':`<div class="fl"><span>${Z('Idioma de las indicaciones','Instructions language')}</span>${sg('l',LG,[['es','ES'],['en','EN']])}</div>`)+`<div class="fl"><span>${Z('Acento del audio','Audio accent')}</span>${sg('a',AC,[['en-US','US'],['en-GB','UK']])}</div><div class="fl"><span>🐞 ${Z('¿Viste un error?','Found a mistake?')}</span><button class="bt" data-aj="rep">${Z('Reportar','Report')}</button></div>`
 :aj=='rep'?cab('🐞 '+Z('¿Qué viste?','What did you see?'))+`<div class="rz">${RZ().map((t,n)=>`<button class="op${rzn===n?' on':''}" aria-pressed="${rzn===n}" data-aj="r:${n}">${t}</button>`).join('')}</div><textarea id="rtx" aria-label="${Z('Detalle','Details')}" placeholder="${Z('Cuéntanos más, si quieres','Tell us more, if you want')}"></textarea><button class="go" data-aj="env" ${rzn==null?'disabled':''}>${Z('Enviar reporte','Send report')}</button>`
 :aj=='ok'?cab('✓ '+Z('¡Gracias!','Thank you!'))+`<p>${Z('Tu reporte incluye la pregunta exacta. Tu nota no cambia.','Your report includes the exact question. Your grade does not change.')}</p><button class="go" data-aj="x">${Z('Seguir practicando','Keep practicing')}</button>`
 :cab(Z('¿Salir de la práctica?','Leave the practice?'))+`<p>${Z('Esta ronda no se guarda si sales ahora.','This round is not saved if you leave now.')}</p><button class="go" data-aj="x">${Z('Seguir practicando','Keep practicing')}</button><button class="lk" data-aj="ya">${Z('Salir a mis prácticas','Leave')}</button>`}</div></div>`}
function sale(){try{speechSynthesis.cancel()}catch(x){}const s=document.querySelector('script[src*="jucum-connect.js"]');location.href=s?s.src.replace(/jucum-connect\.js.*$/,''):'https://jucum-english-center.netlify.app/'}
function clicAj(v){const [k,x]=v.split(':');if(k=='x')aj=null;else if(k=='salir'){if(!medio())return sale();aj='conf'}else if(k=='ya')return sale();
 else if(k=='l'){LG=x;try{localStorage.jucum_act_lang=x}catch(y){}if(note)note=done?why():pista();const s=$('sc').scrollTop;draw();$('sc').scrollTop=s;return}
 else if(k=='a'){AC=x;try{localStorage.jucum_act_acc=x}catch(y){}}else if(k=='rep'){aj='rep';rzn=null}else if(k=='r'){const t=$('rtx').value;rzn=+x;hoja();$('rtx').value=t;return}
 else if(k=='env'){const z=fin?null:q();try{window.JUCUM_CONNECT.report('['+NOM[K]+' · '+T.g+' · '+pid()+(z?' · «'+entera(z)+'»':'')+'] '+RZ()[rzn]+($('rtx').value.trim()?': '+$('rtx').value.trim():''))}catch(e){}aj='ok'}hoja()}
/* ── eventos ── */
document.addEventListener('click',e=>{let b=e.target.closest('.ph button');if(!b&&e.target.matches('.hj'))b=e.target;if(!b)return;const d=b.dataset;
 if(b.id=='aj'){aj='menu';return hoja()}if(b.id=='bk'||'vol'in d){if(b.id=='bk'&&medio()){aj='conf';return hoja()}return sale()}if('aj'in d)return clicAj(d.aj);
 if('again'in d)return start();if('rep'in d)return start(mis);if('next'in d)return next();if('chk'in d)return check();if('oir'in d)return say(entera(q()));
 if('see'in d){solve();done=2;note=why();return draw()}
 if(done||fin)return;
 if('hu'in d)act=+d.hu;else if('el'in d){A[act]=d.el;const n=q().k.findIndex((_,n)=>!A[n]);if(n>=0)act=n}
 else if('pa'in d){if(fase)return;A=A.v===+d.pa?{}:{v:+d.pa}}else if('fx'in d)A.f=d.fx;else if('bien'in d)A=A.v=='ok'?{}:{v:'ok'};
 else if('po'in d)A.push(+d.po);else if('qu'in d)A.splice(A.indexOf(+d.qu),1);else return;
 note='';const s=$('sc').scrollTop;draw();$('sc').scrollTop=s});
document.addEventListener('input',e=>{if(e.target.id=='inp'){A=e.target.value;note='';foot()}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='inp'&&full()&&!done){e.preventDefault();check()}});
window.practica=(k,t)=>{T=window.JUCUM_PRACTICAS[k];T.id=T.l+'-'+k;K=t;L=T.l;document.body.dataset.l=L;
 document.body.insertAdjacentHTML('afterbegin',`<div class="ph" id="ph"><div class="hd"><div class="f"><button class="bk" id="bk" aria-label="Volver a mis prácticas · Back">←</button><div style="flex:1"><b id="ht"></b><small id="hs"></small></div><button class="bk" id="aj" aria-label="Ajustes · Settings">⚙</button></div><div class="pip" id="pb"></div></div><div class="sc" id="sc"></div><div class="ft" id="ft"></div><div id="hoja"></div></div>`);
 if(L=='b')document.documentElement.lang='en';start()};
window.__p={get s(){return{Q,i,fin,first,total,fails,done,fase,A,note,ronda}},q,solve,right,full,check,next,start,draw,entera,arma,prepara,igual,pista,T:()=>T,set(a){A=a},setf(n){fails=n},falla(n){const z=q();if(z.t=='esc'){z.k.forEach((v,x)=>A[x]=z.ord.o[x].find(o=>o!=v))}else if(z.t=='det'){A=z.e?{v:'ok'}:{v:0}}else if(z.t=='tiles'){A=[1,0]}else A='zzz';}};
})();
