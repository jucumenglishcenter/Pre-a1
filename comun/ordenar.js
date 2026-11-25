/* 🧩 ORDENA LA ORACIÓN · motor común (ORDENAR-V1 · 25-nov-2026) — JUCUM English Center
 * Aprobado con la usuaria en «Propuesta - Ordena la oracion v3 progresiva.html».
 * Cada material (m#/practicas/ordenar.html) define window.ORD = { title, sub, reportId, pass, intro, NEW, D } y carga este archivo.
 * Niveles 2·2·5·6: 1 Con guía (partes con nombre y color + porqués antes de armar) · 2 Solo colores (la oye o la lee y se esconde)
 * · 3 Solo español («💡 Ver las partes») · 4 Por tu cuenta (pregunta en inglés, oración nueva).
 * Cada oración: bloques [texto, rol, glosa] + bloque(s) trampa (tr) con su porqué. Al comprobar: si acierta, solo los porqués NUEVOS
 * (clave why[i][0] no vista en la sesión); si falla, explicación completa. Lo fallado vuelve 4 oraciones después (cuenta el 1.er intento).
 * Nota = aciertos al 1.er intento / total → evento jucum:done (jucum-connect.js guarda la nota). */
(function(){
const O=window.ORD||{}, D=O.D||[], PASS=O.pass||75, LVN=O.levels||[2,2,5,6], XPQ=2;
const RO={S:{n:'Sujeto',e:'👤',h:'de quién hablas',c:'#1565C0',b:'#E3F2FD'},V:{n:'Verbo',e:'🔗',h:'la acción o am / is / are',c:'#E65100',b:'#FFF3E0'},X:{n:'Ayudante',e:'🛠',h:'do / does / don\'t…',c:'#AD1457',b:'#FCE4EC'},I:{n:'Acción -ing',e:'🎬',h:'lo que pasa ahora',c:'#EF6C00',b:'#FFF8E1'},N:{n:'Negación',e:'🚫',h:'not',c:'#C62828',b:'#FFEBEE'},O:{n:'Objeto',e:'🎯',h:'qué cosa o a quién',c:'#6A1B9A',b:'#F3E5F5'},C:{n:'Complemento',e:'📦',h:'qué es o cómo es',c:'#2E7D32',b:'#E8F5E9'},L:{n:'Lugar',e:'📍',h:'dónde',c:'#6D4C41',b:'#EFEBE9'},T:{n:'Tiempo',e:'⏰',h:'cuándo o cada cuánto',c:'#00838F',b:'#E0F7FA'},H:{n:'Hay',e:'✋',h:'there is / there are',c:'#00796B',b:'#E0F2F1'},Q:{n:'Pregunta',e:'❓',h:'what, where, how…',c:'#4527A0',b:'#EDE7F6'},A:{n:'Sí / No',e:'✅',h:'yes, no',c:'#546E7A',b:'#ECEFF1'}};
const LVL=[null,{t:'1 · Con guía',ic:'🧭',h:'Nivel 1 · Con guía',p:'Vas a ver la oración ya armada, con cada parte en su color y con su nombre. Lee por qué va en ese orden y ármala igual.'},
{t:'2 · Solo colores',ic:'🎨',h:'Nivel 2 · Solo colores',p:'¡Ya conoces las partes! Ahora los nombres se van y los colores se quedan.',gone:['✖ Los nombres de las partes','✖ La oración a la vista mientras armas (la escuchas o la lees un momento)']},
{t:'3 · Solo español',ic:'🇪🇸',h:'Nivel 3 · Solo español',p:'Ahora solo tienes el español. Si te trabas, puedes pedir «💡 Ver las partes».',gone:['✖ La oración en inglés','✖ Los colores y los huecos']},
{t:'4 · Por tu cuenta',ic:'🚀',h:'Nivel 4 · Por tu cuenta',p:'Te pregunto sobre las historias en inglés y armas la respuesta tú solo. ¡Tú puedes!',gone:['✖ El español (solo si tocas 🌐)','✖ Las ayudas']}];
const lvOf=i=>{let s=0;for(let k=0;k<LVN.length;k++){s+=LVN[k];if(i<s)return k+1;}return LVN.length;};
const CSS=`*{box-sizing:border-box}body{margin:0;background:#FBF7EE;font-family:Nunito,sans-serif;color:#3A3226;-webkit-tap-highlight-color:transparent}
.om{max-width:520px;margin:0 auto;padding:12px 12px 40px;display:flex;flex-direction:column;gap:12px}
.oh{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #E3DCC9;border-radius:18px;padding:8px 10px}
.oh .bk{all:unset;cursor:pointer;width:40px;height:40px;border-radius:12px;background:#FFF0DF;display:grid;place-items:center;font-size:22px;font-weight:900;color:#7A4A00}
.oh .ti{flex:1;display:flex;flex-direction:column;min-width:0}.oh .ti b{font-family:Fredoka;font-weight:600;font-size:17px;color:#3A2A14}.oh .ti span{font-size:12px;font-weight:800;color:#8A7F6C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.oh .au{all:unset;cursor:pointer;height:40px;padding:0 10px;border-radius:12px;border:2px solid #E3DCC9;font-size:13px;font-weight:900;display:flex;align-items:center;gap:4px;color:#3A2A14}
.phone{background:#fff;border:1px solid #E3DCC9;border-radius:24px;box-shadow:0 10px 30px rgba(80,50,10,.07);padding:14px 14px 16px;min-height:540px;display:flex;flex-direction:column;gap:12px}
.top{display:flex;align-items:center;gap:10px}.top .t{flex:1;font-size:12px;font-weight:900;color:#8A7F6C}.cnt{font-size:12px;font-weight:900;color:#8A7F6C}
.bar{height:8px;background:#F1EBDD;border-radius:9px;overflow:hidden}.bar i{display:block;height:100%;background:#E8730C;border-radius:9px;transition:width .3s}
.lvls{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.lv{font-size:10.5px;font-weight:900;text-align:center;padding:5px 3px;border-radius:9px;background:#F3EEE2;color:#9A8F7B;line-height:1.2}.lv.on{background:#3A2A14;color:#fff}.lv.done{background:#FFE7C7;color:#7A4A00}
.prompt{border-radius:18px;background:#FFFBF2;border:1px solid #EDE3CC;padding:12px 14px;display:flex;flex-direction:column;gap:9px}
.plab{font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#B34700}
.pmain{font-family:Fredoka;font-weight:500;font-size:21px;line-height:1.3;color:#3A2A14;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.psub{font-size:14px;font-weight:800;color:#6B6152}
.spk{all:unset;cursor:pointer;flex:none;width:44px;height:44px;border-radius:13px;background:#FFE7C7;display:grid;place-items:center;font-size:20px}
.mini{all:unset;cursor:pointer;font-size:12.5px;font-weight:900;color:#7A4A00;background:#fff;border:1.5px solid #E3DCC9;border-radius:99px;padding:8px 12px;align-self:flex-start}
.model{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end}.part{display:flex;flex-direction:column;align-items:center;gap:2px}
.part .rl{font-size:10px;font-weight:900;letter-spacing:.03em;white-space:nowrap}.part .pt{font-family:Fredoka;font-weight:600;font-size:18px;padding:4px 9px;border-radius:9px}.part .gl{font-size:11.5px;font-weight:800;color:#6B6152}
.peek{font-family:Fredoka;font-weight:600;font-size:22px;color:#1E4E8C;background:#EEF5FF;border-radius:12px;padding:8px 12px}
.whys{display:flex;flex-direction:column;gap:7px}.wq{background:#fff;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;font-size:13.5px;font-weight:700;line-height:1.5;color:#4A4336}.wq>b{font-family:Fredoka;font-weight:600;font-size:15px;color:#3A2A14}
.prompt .wq{border:1px solid #EDE3CC}
.slots{display:flex;flex-wrap:wrap;gap:8px;min-height:66px;padding:8px;border:2px dashed #E3DCC9;border-radius:16px;align-items:center}
.slots.ok{border:2px solid #7CC488;background:#F1FAF2}.slots.no{border:2px solid #E59A9A;background:#FFF5F5}
.slot{min-width:70px;min-height:48px;border-radius:12px;border:2px dashed #CFC6B2;display:flex;align-items:center;justify-content:center;padding:2px 8px;font-size:11px;font-weight:900;color:#9A8F7B}
.phd{font-size:13px;font-weight:800;color:#A89D88;padding:0 6px}
.blocks{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;padding:4px 0}
.blk{all:unset;cursor:pointer;min-height:46px;padding:0 15px;border-radius:12px;display:inline-flex;align-items:center;font-weight:900;font-size:16.5px;background:#fff;border:2px solid #D9D0BD;box-shadow:0 3px 0 #D9D0BD;color:#3A2A14}
.blk:active{transform:translateY(2px)}.blk.used{opacity:.18;pointer-events:none}.blk.trap{text-decoration:line-through;background:#FDECEC!important;border-color:#E59A9A!important;color:#8E1F1F!important}
.fb{border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:9px;font-size:14.5px;font-weight:700;line-height:1.5}
.fb.ok{background:#E7F6E9;color:#1E5E26}.fb.no{background:#FDECEC;color:#7E1C1C}.fb .h{font-family:Fredoka;font-weight:600;font-size:17px}
.say{display:flex;gap:10px;align-items:center;background:#fff;border-radius:12px;padding:8px 10px;color:#3A2A14}.say b{font-family:Fredoka;font-weight:600;font-size:18px}
.parts{background:#fff;border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;color:#3A2A14}
.lbl{font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#8A7F6C}
.br{background:#FFF8E8;color:#5A4210;border-radius:12px;padding:8px 10px;font-size:13.5px}
.btn{all:unset;cursor:pointer;text-align:center;min-height:50px;border-radius:14px;background:#E8730C;color:#fff;font-family:Fredoka;font-weight:600;font-size:17px;box-shadow:0 4px 0 #B85A08;display:flex;align-items:center;justify-content:center;flex:1;padding:0 14px}
.btn[disabled]{opacity:.35;pointer-events:none}.btn.ghost{background:#fff;color:#7A4A00;border:2px solid #E3DCC9;box-shadow:0 3px 0 #E3DCC9;flex:0 0 auto}
.row{display:flex;gap:8px}.again{align-self:flex-start;font-size:11.5px;font-weight:900;padding:4px 10px;border-radius:99px;background:#EDE7FA;color:#4A2A8A}
.intro{flex:1;display:flex;flex-direction:column;gap:14px;justify-content:center;text-align:center;padding:10px 4px}
.intro .ic{font-size:50px}.intro h2{font-family:Fredoka;font-weight:600;font-size:24px;margin:0;color:#3A2A14}.intro p{margin:0;font-size:15px;font-weight:700;line-height:1.55;color:#4A4336}
.gone{display:flex;flex-direction:column;gap:8px;text-align:left;background:#FAF7F0;border-radius:14px;padding:10px 12px;font-size:13.5px;font-weight:800;line-height:1.5}
.newc{border-radius:18px;background:#F4F0FF;border:1px solid #DCD2F5;padding:14px;display:flex;flex-direction:column;gap:10px}
.newc h3{margin:0;font-family:Fredoka;font-weight:600;font-size:19px;color:#3B2272}.newc p{margin:0;font-size:14.5px;font-weight:700;line-height:1.55;color:#3A3226}
.end{display:flex;flex-direction:column;gap:12px;align-items:center;text-align:center;padding:20px 6px}.end .big{font-family:Fredoka;font-size:46px;font-weight:600;color:#E8730C}.end ul{text-align:left;margin:0;padding-left:18px;font-size:14px;font-weight:700;line-height:1.6}
.pass{border-radius:12px;padding:9px 12px;font-size:14px;font-weight:900;width:100%}.pass.y{background:#E7F6E9;color:#1E5E26}.pass.n{background:#FFF4E0;color:#7A4A00}
.toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#3A2A14;color:#fff;font-weight:800;font-size:14px;padding:10px 16px;border-radius:12px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:9}.toast.show{opacity:1}
.foot{text-align:center;font-size:11px;font-weight:800;color:#A89D88}`;
const st0=document.createElement('style');st0.textContent=CSS;document.head.appendChild(st0);
let AUDIO=true;try{AUDIO=localStorage.getItem('jucum_ordenar_audio')!=='0';}catch(e){}
const canSpeak=()=>{try{return 'speechSynthesis' in window;}catch(e){return false;}};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sentOf=(it,ws)=>{let s=cap(ws.join(' '));return s+(it.q?'?':(/[.?!]$/.test(s)?'':'.'));};
const right=it=>sentOf(it,it.b.map(x=>x[0]));
const esc=t=>String(t).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
const say=t=>{if(!AUDIO||!canSpeak())return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g,''));u.lang='en-US';u.rate=.82;speechSynthesis.speak(u);}catch(e){}};
const spk=t=>AUDIO&&canSpeak()?`<button class="spk" onclick="ORDX.say('${esc(t)}')" aria-label="Escuchar">🔊</button>`:'';
const shuf=a=>{let o,g=0;do{o=a.slice();for(let k=o.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[o[k],o[j]]=[o[j],o[k]];}g++;}while(g<20&&o.length>1&&o.every((v,k)=>v===a[k]));return o;};
const col=r=>`background:${RO[r].b};border-color:${RO[r].c}66;box-shadow:0 3px 0 ${RO[r].c}55;color:${RO[r].c}`;
const partHtml=(t,r,gl)=>`<span class="part"><span class="rl" style="color:${RO[r].c}">${RO[r].e} ${RO[r].n}</span><span class="pt" style="background:${RO[r].b};color:${RO[r].c}">${t}</span>${gl?`<span class="gl">${gl}</span>`:''}</span>`;
const formula=f=>`<div class="model">${f.map((r,k)=>(k?'<span style="font-weight:900;color:#B0A58F;padding-bottom:8px">+</span>':'')+`<span class="part"><span class="pt" style="background:${RO[r].b};color:${RO[r].c};font-size:14.5px">${RO[r].e} ${RO[r].n}</span></span>`).join('')}</div>`;
const whyHtml=a=>`<div class="whys">${a.map(w=>`<div class="wq"><b>🤔 ${w[1]}</b><span>${w[2]}</span></div>`).join('')}</div>`;
let st;
function start(){st={q:D.map((_,i)=>({i,again:false})),pos:0,first:{},failed:[],helped:0,seenL:{},seenN:{},seenW:{},cur:null,t0:Date.now(),done:false};load();}
function load(){const e=st.q[st.pos];if(!e){st.cur=null;finish();draw();return;}const it=D[e.i],lv=lvOf(e.i);
 const pool=it.b.map((x,k)=>({t:x[0],r:x[1],k})).concat(Object.entries(it.tr||{}).map(([t,v])=>({t,r:v[0],k:-1,trap:t})));
 let stage='build';if(!e.again&&(O.NEW||{})[e.i]&&!st.seenN[e.i])stage='new';if(!e.again&&!st.seenL[lv])stage='intro';
 st.cur={e,it,lv,pool:shuf(pool),place:[],res:null,stage,hid:false,help:false,showEs:false};draw();if(stage==='build')autoSay();}
function autoSay(){const c=st.cur;if(c&&c.lv<=2&&AUDIO)setTimeout(()=>say(right(c.it)),350);}
function go(){const c=st.cur;if(c.stage==='intro'){st.seenL[c.lv]=1;c.stage=((O.NEW||{})[c.e.i]&&!st.seenN[c.e.i])?'new':'build';}else if(c.stage==='new'){st.seenN[c.e.i]=1;c.stage='build';}draw();if(c.stage==='build')autoSay();}
function tap(z){const c=st.cur;if(c.res)return;c.place.push(z);draw();}
function out(n){const c=st.cur;if(c.res)return;c.place.splice(n,1);draw();}
function help(){const c=st.cur;if(!c.help){c.help=true;st.helped++;}draw();}
function check(){const c=st.cur,it=c.it,got=c.place.map(z=>c.pool[z]);let res;const tp=got.find(g=>g.k===-1);
 if(tp)res={ok:false,msg:it.tr[tp.trap][1]};
 else{const miss=it.b.map((_,k)=>k).filter(k=>!got.some(g=>g.k===k));
  if(miss.length){const m=(it.miss||{})[miss[0]];res={ok:false,msg:m||('Te faltó <b>'+it.b[miss[0]][0]+'</b>. '+(it.om||''))};}
  else{const ks=got.map(g=>g.k);res=[it.b.map((_,k)=>k)].concat(it.alt||[]).some(o=>o.length===ks.length&&o.every((v,k)=>v===ks[k]))?{ok:true}:{ok:false,msg:it.om||'Revisa el orden.'};}}
 const W=it.why||[];res.whys=res.ok?W.filter(w=>!st.seenW[w[0]]):W;W.forEach(w=>st.seenW[w[0]]=1);
 c.res=res;const e=c.e;if(!e.again)st.first[e.i]=res.ok;
 if(!res.ok&&!e.again){st.failed.push(e.i);st.q.splice(Math.min(st.pos+4,st.q.length),0,{i:e.i,again:true});}
 draw();setTimeout(()=>say(res.ok?sentOf(it,got.map(g=>g.t)):right(it)),250);}
function next(){st.pos++;load();window.scrollTo(0,0);}
function score(){const ok=Object.values(st.first).filter(Boolean).length;return {ok,pct:Math.round(ok/D.length*100)};}
function finish(){if(st.done)return;st.done=true;const {ok,pct}=score(),passed=pct>=PASS;
 try{window.JUCUM_OWN_PANEL=true;window.dispatchEvent(new CustomEvent('jucum:done',{detail:{score:pct,xp:passed?ok*XPQ:0,finished:passed}}));}catch(e){}}
function fbBody(c){const it=c.it,r=c.res,W=it.why||[],parts=`<div class="parts"><span class="lbl">🔍 Las partes de esta oración</span><div class="model">${it.b.map(x=>partHtml(x[0],x[1],x[2])).join('')}</div></div>`;
 if(!r.ok||r.open)return parts+whyHtml(W)+(it.br?`<div class="br">🌉 ${it.br}</div>`:'');
 if(r.whys.length)return parts+`<span class="lbl" style="color:#1E5E26">🆕 Lo nuevo de esta oración</span>`+whyHtml(r.whys)+(r.whys.length<W.length?'<button class="mini" onclick="ORDX.open()">🔍 Ver la explicación completa</button>':'');
 return '<span style="font-size:13.5px">Ya sabes por qué va en este orden.</span><button class="mini" onclick="ORDX.open()">🔍 Ver la explicación otra vez</button>';}
function draw(){const P=document.getElementById('ordPhone');if(!P)return;const A=document.getElementById('ordAu');if(A)A.innerHTML=AUDIO?'🔊 Audio':'🔇 Sin audio';
 const total=st.q.length;
 if(!st.cur){const {ok,pct}=score(),passed=pct>=PASS,f=st.failed.map(i=>D[i]);
  P.innerHTML=`<div class="end"><div class="big">${pct}%</div><div class="pmain" style="justify-content:center">${passed?'¡Muy bien! 🎉':'¡Buen trabajo! 💪'}</div>
  <div class="pass ${passed?'y':'n'}">${passed?`✔ Aprobado · ${ok} de ${D.length} a la primera · +${ok*XPQ} XP`:`${ok} de ${D.length} a la primera. Necesitas ${PASS}% para aprobar: ¡inténtalo otra vez!`}</div>
  <p class="psub" style="margin:0">Llegaste al nivel 4: armaste oraciones tú solo.${st.helped?` Pediste «Ver las partes» ${st.helped} ${st.helped>1?'veces':'vez'}.`:''}</p>
  ${f.length?`<p class="psub" style="margin:0">Estas te costaron y ya las practicaste otra vez:</p><ul>${f.map(it=>`<li>${right(it)}</li>`).join('')}</ul>`:''}
  <div class="br" style="width:100%">⏰ Vuelve a hacerlo en <b>8–12 horas</b>: si las armas sin pensar, ya son tuyas.</div>
  <div class="row" style="width:100%"><button class="btn ghost" onclick="ORDX.back()">‹ Volver</button><button class="btn" onclick="ORDX.restart()">Empezar de nuevo</button></div></div>`;return;}
 const c=st.cur,it=c.it,lv=c.lv,I=O.intro||{};
 let h=`<div class="top"><span class="t">${LVL[lv].t}</span><span class="cnt">${st.pos+1} / ${total}</span></div><div class="bar"><i style="width:${st.pos/total*100}%"></i></div>`;
 h+=`<div class="lvls">${[1,2,3,4].map(k=>`<span class="lv ${k===lv?'on':k<lv?'done':''}">${LVL[k].t}</span>`).join('')}</div>`;
 if(c.stage==='intro'){const L=LVL[lv];h+=`<div class="intro"><div class="ic">${L.ic}</div><h2>${L.h}</h2><p>${L.p}</p>`;
  if(lv===1)h+=`<div class="gone">${formula(I.f||['S','V','C'])}${(I.parts||[]).map(p=>`<span><b style="color:${RO[p[0]].c}">${RO[p[0]].e} ${RO[p[0]].n}</b>: ${p[1]}</span>`).join('')}${I.why?`<span><b>¿Por qué en este orden?</b> ${I.why}</span>`:''}</div>`;
  else h+=`<div class="gone"><span class="lbl">Lo que se va</span>${L.gone.map(g=>`<span>${g}</span>`).join('')}</div>`;
  h+=`<button class="btn" style="flex:none" onclick="ORDX.go()">¡Vamos!</button></div>`;P.innerHTML=h;return;}
 if(c.stage==='new'){const N=O.NEW[c.e.i];h+=`<div class="newc"><h3>${N.h}</h3>${formula(N.f)}<p>${N.p}</p><div class="say">${spk(N.ex)}<b>${N.ex}</b></div></div><button class="btn" style="flex:none" onclick="ORDX.go()">Entendido</button>`;P.innerHTML=h;return;}
 if(c.e.again)h+=`<span class="again">🔁 Otra vez: esta te costó hace un rato</span>`;
 h+='<div class="prompt">';
 if(lv===1){h+=`<span class="plab">📖 Mira cómo se arma</span><div class="pmain">${spk(right(it))}<span class="psub" style="font-size:15px">${it.es}</span></div><div class="model">${it.b.map(x=>partHtml(x[0],x[1],'')).join('')}</div>${c.res?'':whyHtml(it.why||[])}`;if(!c.res)(it.why||[]).forEach(w=>st.seenW[w[0]]=1);}
 else if(lv===2){const aud=AUDIO&&canSpeak();h+=`<span class="plab">${aud?'🎧 Escucha y ármala':'👀 Léela, escóndela y ármala de memoria'}</span><div class="pmain">${spk(right(it))}<span>${it.es}</span></div>`;
  if(!aud&&!c.res)h+=c.hid?`<button class="mini" onclick="ORDX.peek()">👀 Verla otra vez (empiezas de nuevo)</button>`:`<span class="peek">${right(it)}</span><button class="btn" style="flex:none;min-height:44px;font-size:15px" onclick="ORDX.hide()">Ya la leí → esconder y armar</button>`;}
 else if(lv===3){h+=`<span class="plab">🇪🇸 ¿Cómo se dice en inglés?</span><div class="pmain">${it.es}</div>${c.res?'':c.help?`<span class="psub">💡 Colores encendidos: cada color es una parte de la oración.</span>`:`<button class="mini" onclick="ORDX.help()">💡 Ver las partes</button>`}`;}
 else{h+=`<span class="plab">💬 Responde con lo que pasó en la historia</span><div class="pmain">${spk(it.en)}<span>${it.en}</span></div>${c.showEs?`<span class="psub">🌐 ${it.es}</span>`:`<button class="mini" onclick="ORDX.es()">🌐 Ver en español</button>`}`;}
 h+='</div>';
 if(lv===2&&!(AUDIO&&canSpeak())&&!c.hid&&!c.res){P.innerHTML=h;return;}
 const colored=lv<=2||(lv===3&&c.help),slotted=lv<=2,ws=c.place.map(z=>c.pool[z]),cls=c.res?(c.res.ok?'ok':'no'):'';
 if(slotted){const n=Math.max(it.b.length,ws.length);h+=`<div class="slots ${cls}">${Array.from({length:n},(_,k)=>{const w=ws[k];if(w)return `<button class="blk${c.res&&w.k===-1?' trap':''}" style="${col(w.r)}" onclick="ORDX.out(${k})">${w.t}</button>`;const r=(it.b[k]||[])[1];return lv===1&&r?`<span class="slot" style="border-color:${RO[r].c}88;color:${RO[r].c}">${RO[r].e} ${RO[r].n}</span>`:`<span class="slot">${k+1}</span>`;}).join('')}</div>`;}
 else h+=`<div class="slots ${cls}">${ws.length?ws.map((w,n)=>`<button class="blk${c.res&&w.k===-1?' trap':''}" style="${colored?col(w.r):''}" onclick="ORDX.out(${n})">${w.t}</button>`).join(''):'<span class="phd">Toca los bloques en orden</span>'}</div>`;
 if(!c.res){h+=`<div class="blocks">${c.pool.map((p,z)=>`<button class="blk${c.place.includes(z)?' used':''}" style="${colored?col(p.r):''}" onclick="ORDX.tap(${z})">${p.t}</button>`).join('')}</div>`;
  h+=`<div class="row"><button class="btn ghost" onclick="ORDX.clear()" aria-label="Borrar">🧹</button><button class="btn" ${c.place.length?'':'disabled'} onclick="ORDX.check()">Comprobar</button></div>`;}
 else{const r=c.res;
  h+=`<div class="fb ${r.ok?'ok':'no'}"><span class="h">${r.ok?'✔ ¡Eso es!':'✘ Casi'}</span>${r.ok?'':`<span>${r.msg}</span>`}
  <div class="say">${spk(right(it))}<span>${r.ok?'':'Se dice: '}<b>${right(it)}</b><br><span style="font-size:13px;font-weight:800;color:#6B6152">🗣 ${AUDIO&&canSpeak()?'Escúchala y dila en voz alta':'Léela en voz alta 2 veces'}</span></span></div>
  ${fbBody(c)}${r.ok||c.e.again?'':'<span style="font-size:13px">🔁 Esta vuelve en un rato para que la intentes otra vez.</span>'}</div>
  <div class="row"><button class="btn" onclick="ORDX.next()">${st.pos+1<total?'Siguiente ›':'Ver resultado'}</button></div>`;}
 P.innerHTML=h;}
function toast(m){const t=document.getElementById('ordToast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2400);}
function back(){if(document.referrer){location.href=document.referrer;}else if(history.length>1){history.back();}else toast('Vuelve a tu práctica en la plataforma');}
function exitGuard(){if(st.cur&&st.pos>0&&!confirm('¿Salir? Tu avance de esta vez no se guarda hasta que termines.'))return;back();}
window.ORDX={say,tap,out,check,next,go,help,back,exitGuard,
 open(){st.cur.res.open=true;draw();},clear(){st.cur.place=[];draw();},peek(){st.cur.hid=false;st.cur.place=[];draw();},hide(){st.cur.hid=true;draw();},es(){st.cur.showEs=true;draw();},
 restart(){start();window.scrollTo(0,0);},audio(){AUDIO=!AUDIO;try{localStorage.setItem('jucum_ordenar_audio',AUDIO?'1':'0');}catch(e){}if(!AUDIO&&canSpeak())speechSynthesis.cancel();draw();}};
const root=document.getElementById('app');
root.innerHTML=`<div class="om"><div class="oh"><button class="bk" onclick="ORDX.exitGuard()" aria-label="Volver">‹</button><div class="ti"><b>${O.title||'🧩 Ordena la oración'}</b><span>${O.sub||''}</span></div><button class="au" id="ordAu" onclick="ORDX.audio()"></button></div><div class="phone" id="ordPhone"></div><div class="foot">Material protegido © JUCUM English Center</div></div><div class="toast" id="ordToast"></div>`;
document.addEventListener('contextmenu',e=>{if(e.target.closest('.om')){e.preventDefault();toast('Material protegido © JUCUM EC');}});
start();
})();
