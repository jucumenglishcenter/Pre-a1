/* Pre-A1 · m7 */
LEVELS.was={key:'was',label:'Pre-A1 · M7',topic:'Was and were',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('was · were')},{name:F('No y preguntas','No and questions')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Antes y ahora',html:lines(['Para hablar de antes, <b>ser</b> y <b>estar</b> cambian.'])+
     tarjetasUno([{id:'AY-01',em:'🤒',w:'Ayer <b>estaba</b> enferma. Ahora <b>está</b> bien.',tr:'antes → ahora'},{id:'AY-02',em:'🏞️',w:'Ellos <b>estaban</b> en el río.',tr:'antes'}]),
     rec:'está → <b>estaba</b> · es → <b>era</b>'}),
   ()=>({t:'Muchas palabras, dos en inglés',html:lines(['El español tiene muchas: era, fui, estaba, estuve…','El inglés tiene <b>dos</b>.'])+
     formula([{t:'am · is'},'→',{t:'<em>was</em>',res:1}])+formula([{t:'are'},'→',{t:'<em>were</em>',res:1}])+
     neuro('cada palabra de hoy tiene su palabra de ayer.'),
     rec:'am, is → <b>was</b> · are → <b>were</b>',res:['ayer','was','were']})],
  [()=>({t:'was: una persona',html:formula([{t:'I · he · she · it'},'+',{t:'<em>was</em>'}])+
     tarjetasUno([{id:'AY-01',em:'🤒',w:'Lillibella <b>was</b> sick yesterday. Now she is fine.',tr:'Estaba enferma ayer. Ahora está bien.',say:'Lillibella was sick yesterday. Now she is fine.'}])+
     ex('I <b>was</b> at home yesterday.','Ayer estuve en casa.'),
     rec:'I, he, she, it → <b>was</b>'}),
   ()=>({t:'were: you y varios',html:formula([{t:'you · we · they'},'+',{t:'<em>were</em>'}])+
     tarjetasUno([{id:'AY-02',em:'🏞️',w:'They <b>were</b> at the river.',tr:'Ellos estaban en el río.',say:'They were at the river.'}])+
     ex('We <b>were</b> happy.','Estábamos felices.')+tarjetas([{em:'📅',w:'<b>yesterday</b>',tr:'ayer',say:'yesterday'},{em:'🌙',w:'<b>last night</b>',tr:'anoche',say:'last night'}]),
     rec:'you, we, they → <b>were</b>',res:['I was','she was','you were','they were']})],
  [()=>({t:'Decir que no',html:formula([{t:'was + not'},'=',{t:'<em>wasn’t</em>',res:1}])+formula([{t:'were + not'},'=',{t:'<em>weren’t</em>',res:1}])+
     tarjetasUno([{id:'AY-03',em:'🛒',w:'Joe <b>wasn’t</b> at home. He <b>was</b> at the market.',tr:'Joe no estaba en casa. Estaba en el mercado.',say:"Joe wasn't at home. He was at the market."}])+
     ex('They <b>weren’t</b> at school.','No estaban en la escuela.'),
     rec:'<b>wasn’t</b> · <b>weren’t</b>'}),
   ()=>({t:'Da la vuelta para preguntar',html:dlg([{id:'adelaida',en:'<b>Was</b> Joe at home?',es:'¿Joe estaba en casa?'},{id:'yoel',me:1,en:'No, he <b>wasn’t</b>.',es:'No.'}])+
     dlg([{id:'ariela',en:'Where <b>were</b> you?',es:'¿Dónde estaban ustedes?'},{id:'giuliana',me:1,en:'We <b>were</b> at the river.',es:'Estábamos en el río.'}]),
     rec:'<b>Was</b> he…? · <b>Were</b> you…?',res:['wasn’t','weren’t','Was he…?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · ser y estar','«<b>era</b>» · «<b>estaba</b>»','dos verbos','<b>was</b>','uno solo','was')+vsRow('2 · Nacer','«<b>Nací</b> en Lima.»','una palabra','I <b>was born</b> in Lima.','tres palabras','I was born in Lima.')+vsRow('3 · you','«Tú <b>estabas</b>»','','You <b>were</b>','aunque sea uno','you were')+
     ojo('<span class="no">They was</span> → They <b>were</b>.'),
     rec:'I was · you <b>were</b> · he was · they <b>were</b>',res:['am, is → was','are → were','I was born…']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«Ayer Joe ___ en el mercado.»'),op('estaba',['está','«Ayer» es antes: <b>estaba</b>.'],['es','Dónde y antes: <b>estaba</b>.']),'ayer → <b>estaba</b>.'),
   Q1('esp',hoy('¿Cuántas palabras tiene el inglés para era, estaba, fui, estuve?'),op('Dos',['Más de diez','Solo <b>was</b> y <b>were</b>.']),'<b>was</b> y <b>were</b>.'),
   Q1('esp',hoy('is → ayer = …'),op('was',['were','<b>were</b> viene de are.'],['is','is es para ahora.']),'is → <b>was</b>.')],
  [Q1('was',{ctx:fig('AY-01','🤒'),s:'Lillibella ___ sick yesterday.'},op('was',['is','<b>yesterday</b> es ayer: <b>was</b>.'],['were','she → <b>was</b>.']),'she + ayer → <b>was</b>.',{tr:'Lillibella estaba enferma ayer.'}),
   Q1('were',{ctx:fig('AY-02','🏞️'),s:'They ___ at the river.'},op('were',['was','they → <b>were</b>.'],['be','Se usa la forma <b>were</b>.']),'they → <b>were</b>.',{tr:'Estaban en el río.'}),
   Q1('was',{s:'I ___ at home last night.'},op('was',['were','I → <b>was</b>.'],['am','<b>last night</b> es anoche: <b>was</b>.']),'I → <b>was</b>.',{tr:'Anoche estuve en casa.'})],
  [Q1('neg',{ctx:fig('AY-03','🛒'),s:'Joe ___ at home. He was at the market.'},op('wasn’t',['weren’t','Joe = he: <b>wasn’t</b>.'],['didn’t','No hay otro verbo: <b>wasn’t</b>.']),'he → <b>wasn’t</b>.',{tr:'Joe no estaba en casa.'}),
   Q1('ask',{s:'___ you at school yesterday?'},op('Were',['Was','you → <b>Were</b>.'],['Are','<b>yesterday</b> es ayer: <b>Were</b>.']),'you + ayer → <b>Were</b>.',{tr:'¿Estabas en la escuela ayer?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Ella estaba enferma?»'),chunks:['Was','she','sick'],ans:'Was she sick',punct:'?',why:F('<b>Was</b> va al inicio.')}],
  [Q1('vs',hoy('¿Cómo se dice «Nací en Lima»?'),op('I was born in Lima.',['I born in Lima.','Falta <b>was</b>.'],['I am born in Lima.','Ya pasó: <b>was</b> born.']),'I <b>was born</b>.'),
   Q1('vs',hoy('¿Cómo se dice «Estábamos felices»?'),op('We were happy.',['We was happy.','we → <b>were</b>.'],['We are happy.','Eso es ahora.']),'we → <b>were</b>.'),
   Q1('now',hoy('¿Cuál es de ahora?'),op('She is fine.',['She was fine.','<b>was</b> es antes.']),'<b>is</b> = ahora.')]
 ],
 test:[
  G1('was',{s:'He ___ at the market yesterday.'},op('was',['were','he → <b>was</b>.'],['is','yesterday: <b>was</b>.']),'he → <b>was</b>.',{tr:'Ayer él estaba en el mercado.'}),
  G1('were',{s:'You ___ at school last night.'},op('were',['was','you → siempre <b>were</b>.'],['are','<b>last night</b> es anoche: <b>were</b>.']),'you → <b>were</b>.',{tr:'Anoche estabas en la escuela.'}),
  G1('neg',{s:'They ___ happy. They were sad.'},op('weren’t',['wasn’t','they → <b>weren’t</b>.'],['aren’t','<b>They were sad</b> es antes: <b>weren’t</b>.']),'they → <b>weren’t</b>.',{tr:'No estaban felices. Estaban tristes.'}),
  G1('ask',{ctx:fig('AY-03','🛒'),q:F('Was Joe at home?')},op('No, he wasn’t.',['No, he isn’t.','Preguntan con <b>Was</b>: <b>wasn’t</b>.'],['Yes, he was.','Míralo: estaba en el mercado.']),'No, he <b>wasn’t</b>.',{tr:'¿Joe estaba en casa?'}),
  G1('vs',hoy('Elige la oración correcta.'),op('I was born in December.',['I born in December.','Falta <b>was</b>.'],['I were born in December.','I → <b>was</b>.']),'I <b>was born</b>.'),
  R1('ask',{ctx:()=>chatCtx('WhatsApp de Ariela',[{id:'ariela',en:'Where were you yesterday?',es:'¿Dónde estuviste ayer?'}]),q:F('Estuviste en casa. ¿Qué respondes?')},op('I was at home.',['I am at home.','Eso es ahora. Ayer: <b>was</b>.'],['I were at home.','I → <b>was</b>.']),'I <b>was</b> at home.'),
  R1('now',{ctx:()=>noteCtx('📝 Nota de la enfermera','Yoel was sick on Monday. He is fine now.'),q:F('¿Cómo está Yoel ahora?')},op('Está bien',['Está enfermo','<b>was sick</b> es antes. Ahora: <b>is fine</b>.']),'He <b>is</b> fine now.'),
  R1('were',oye('They were at the river.'),opi(['AY-02','En el río'],['AY-03','En el mercado','Escuchaste <b>at the river</b> = en el río.']),'<b>at the river</b>.')
 ],
 tags:{esp:[F('era, estaba'),0],was:[F('I, he, she, it + was'),1],were:[F('you, we, they + were'),1],neg:[F('wasn’t · weren’t'),2],ask:[F('Was he…? Were you…?'),2],now:[F('¿antes o ahora?'),3],vs:[F('I was born…'),3]},
 matome:()=>formula([{t:'am · is'},'→',{t:'<em>was</em>',res:1}])+formula([{t:'are'},'→',{t:'<em>were</em>',res:1}])+tarjetasUno([{id:'AY-01',em:'🤒',w:'She <b>was</b> sick yesterday.',tr:'I, he, she, it',say:'She was sick yesterday.'},{id:'AY-02',em:'🏞️',w:'They <b>were</b> at the river.',tr:'you, we, they',say:'They were at the river.'},{id:'AY-03',em:'🛒',w:'<b>Was</b> Joe at home? — No, he <b>wasn’t</b>.',tr:'preguntar y negar',say:"Was Joe at home? No, he wasn't."}])+ojo('<span class="no">They was</span> → They <b>were</b>.')+enRes('was','were','I was born…')+neuro('di dónde estuviste ayer: <b>I was at</b>…')
};
LEVELS.past={key:'past',label:'Pre-A1 · M7',topic:'Past verbs',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Verbos con ‑ed','Verbs with ‑ed')},{name:F('Verbos que cambian','Verbs that change')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Algo que ya terminó',html:lines(['Para una acción que ya pasó y <b>terminó</b>, el verbo cambia.'])+
     tarjetas([{id:'AY-04',em:'🧹',w:'limpi<b>ó</b>',tr:'limpia → limpió'},{id:'AY-05',em:'🍃',w:'cocin<b>ó</b>',tr:'cocina → cocinó'},{id:'AY-06',em:'🍦',w:'com<b>ió</b>',tr:'come → comió'},{id:'EX-13',em:'🧳',w:'f<b>ue</b>',tr:'va → fue'}]),
     rec:'ayer + acción terminada → <b>pasado</b>'}),
   ()=>({t:'Dos grupos en inglés',html:tarjetasUno([{em:'🟢',w:'Grupo 1: solo agrega <b>‑ed</b>',tr:'clean → cleaned'},{em:'🟠',w:'Grupo 2: <b>cambia</b> la palabra',tr:'eat → ate'}])+
     neuro('buena noticia: el pasado es igual para todos. I cleaned, she cleaned, they cleaned.'),
     rec:'El pasado <b>no lleva s</b> con he o she.',res:['‑ed','cambia','igual para todos']})],
  [()=>({t:'Grupo 1: + ed',html:formula([{t:'cook'},'+',{t:'<em>ed</em>'},'=',{t:'cook<em>ed</em>',res:1}])+
     tarjetasUno([{id:'AY-04',em:'🧹',w:'Adelaida clean<b>ed</b> the office.',tr:'Adelaida limpió la oficina.',say:'Adelaida cleaned the office.'},{id:'AY-05',em:'🍃',w:'Ariela cook<b>ed</b> juane.',tr:'Ariela cocinó juane.',say:'Ariela cooked juane.'},{id:'RU-02',em:'⚽',w:'Yoel play<b>ed</b> soccer yesterday.',tr:'Yoel jugó fútbol ayer.',say:'Yoel played soccer yesterday.'}]),
     rec:'verbo + <b>‑ed</b>'}),
   ()=>({t:'Cómo suena ‑ed',html:tarjetasUno([{em:'🔉',w:'cook<b>ed</b> · walk<b>ed</b>',tr:'suena como una t: «cukt»',say:'cooked. walked.'},{em:'🔉',w:'play<b>ed</b> · clean<b>ed</b>',tr:'suena como una d: «pleid»',say:'played. cleaned.'},{em:'🔉',w:'want<b>ed</b>',tr:'después de t o d: «uóntid»',say:'wanted'}])+
     ojo('no digas «cuk-ed». La <b>e</b> casi nunca suena.'),
     rec:'cooked es <b>una</b> sílaba.',res:['cleaned','cooked','played']})],
  [()=>({t:'Grupo 2: apréndelos con su dibujo',html:tarjetasUno([{id:'GIF-AY-01',em:'🍦',w:'Lillibella <b>ate</b> an ice cream.',tr:'eat → ate · comió',say:'Lillibella ate an ice cream.'},{id:'AY-07',em:'🐒',w:'Yoel <b>saw</b> a monkey.',tr:'see → saw · vio',say:'Yoel saw a monkey.'},{id:'AY-08',em:'👒',w:'Ariela <b>bought</b> a hat.',tr:'buy → bought · compró',say:'Ariela bought a hat.'},{id:'EX-13',em:'🧳',w:'Adelaida <b>went</b> to Lima.',tr:'go → went · fue',say:'Adelaida went to Lima.'}]),
     rec:'ate · saw · bought · went'}),
   ()=>({t:'Los más usados',html:`<div class="ctx"><table><tr><th>hoy</th><th>ayer</th><th></th></tr>${[['go','went','ir'],['eat','ate','comer'],['see','saw','ver'],['buy','bought','comprar'],['have','had','tener'],['drink','drank','beber']].map(r=>`<tr><td>${r[0]}</td><td><b class="mk">${r[1]}</b> ${SAY(r[0]+'. '+r[1]+'.')}</td><td>${r[2]}</td></tr>`).join('')}</table></div>`+
     neuro('no los aprendas todos hoy. Elige <b>dos</b> y úsalos en una frase tuya.'),
     rec:'No llevan ‑ed: <span class="no">goed</span> → <b>went</b>',res:['went','ate','saw','bought','had']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Las personas','«comí» · «comió» · «comieron»','cambia','<b>ate</b>','igual para todos','I ate. She ate. They ate.')+vsRow('2 · Quién','«Fui a Lima.»','sin «yo»','<b>I</b> went to Lima.','siempre con I','I went to Lima.')+vsRow('3 · Sin was','«Comí.»','un verbo','I <b>ate</b>.','un verbo, sin was','I ate.')+
     ojo('<span class="no">I was ate.</span> → I <b>ate</b>. <span class="no">She wents</span> → She <b>went</b>.'),
     rec:'pasado: <b>sin s, sin was</b>',res:['I ate','she ate','they ate']})]
 ],
 stepQ:[
  [Q1('esp',hoy('¿Cuál ya terminó?'),op('Ariela cocinó.',['Ariela cocina.','Eso es rutina.'],['Ariela está cocinando.','Eso pasa ahora.']),'cocin<b>ó</b> → ya terminó.'),
   Q1('esp',hoy('En inglés, ¿el pasado cambia con he o she?'),op('No, es igual para todos',['Sí, lleva s','La s es solo del presente. Pasado: she <b>cooked</b>.']),'I cooked, she <b>cooked</b>.'),
   Q1('esp',hoy('¿Qué hace el grupo 1?'),op('Agrega ‑ed',['Cambia toda la palabra','Ese es el grupo 2: eat → ate.']),'cook → cook<b>ed</b>.')],
  [Q1('ed',{ctx:fig('AY-04','🧹'),s:'Adelaida ___ the office.'},op('cleaned',['clean','Ya terminó: clean<b>ed</b>.'],['was clean','Un solo verbo, sin was: <b>cleaned</b>.']),'clean → clean<b>ed</b>.',{tr:'Adelaida limpió la oficina.'}),
   Q1('ed',{s:'Yoel ___ soccer yesterday.'},op('played',['plays','<b>yesterday</b> es ayer: <b>played</b>.'],['playeds','El pasado no lleva s.']),'play → play<b>ed</b>.',{tr:'Yoel jugó fútbol ayer.',ctx:fig('RU-02','⚽')}),
   Q1('ed',oye('Ariela cooked juane.'),opi(['AY-05','Cocinó juane'],['AY-04','Limpió','Escuchaste <b>cooked juane</b> = cocinó juane.']),'<b>cooked</b> = cocinó.')],
  [Q1('irr',{ctx:fig('AY-07','🐒'),s:'Yoel ___ a monkey.'},op('saw',['seed','see no lleva ‑ed: cambia a <b>saw</b>.'],['sees','Ya pasó: <b>saw</b>.']),'see → <b>saw</b>.',{tr:'Yoel vio un mono.'}),
   Q1('irr',{ctx:fig('AY-06','🍦'),s:'Lillibella ___ an ice cream.'},op('ate',['eated','eat no lleva ‑ed: cambia a <b>ate</b>.'],['eats','El palito ya está vacío: <b>ate</b>.']),'eat → <b>ate</b>.',{tr:'Lillibella comió un helado.'}),
   Q1('irr',hoy('go → ayer = …'),op('went',['goed','go no lleva ‑ed: <b>went</b>.'],['was','<b>was</b> viene de is. Ir: <b>went</b>.']),'go → <b>went</b>.')],
  [Q1('vs',hoy('¿Cómo se dice «Fui a Lima»?'),op('I went to Lima.',['Went to Lima.','En inglés hay que decir quién: <b>I</b>.'],['I was to Lima.','«Fui» de ir es <b>went</b>.']),'<b>I went</b>.'),
   Q1('vs',hoy('¿Cómo se dice «Ella compró un sombrero»?'),op('She bought a hat.',['She boughts a hat.','El pasado no lleva s.'],['She was bought a hat.','Un solo verbo, sin was.']),'She <b>bought</b>.'),
   {type:'chips',tag:'vs',q:F('Arma la oración: «Comimos juane.»'),chunks:['We','ate','juane'],ans:'We ate juane',punct:'.',why:F('eat → <b>ate</b>, igual para todos.')}]
 ],
 test:[
  G1('ed',{ctx:fig('AY-05','🍃'),s:'Ariela ___ juane.'},op('cooked',['cook','Ya está listo: cook<b>ed</b>.'],['was cook','Un solo verbo: <b>cooked</b>.']),'cook → cook<b>ed</b>.',{tr:'Ariela cocinó juane.'}),
  G1('irr',{ctx:fig('AY-08','👒'),s:'Ariela ___ a hat.'},op('bought',['buyed','buy no lleva ‑ed: <b>bought</b>.'],['buys','Ya lo tiene puesto: <b>bought</b>.']),'buy → <b>bought</b>.',{tr:'Ariela compró un sombrero.'}),
  G1('irr',{ctx:fig('EX-13','🧳'),s:'Adelaida ___ to Lima yesterday.'},op('went',['goes','<b>yesterday</b> es ayer: <b>went</b>.'],['goed','go no lleva ‑ed: <b>went</b>.']),'go → <b>went</b>.',{tr:'Adelaida fue a Lima ayer.'}),
  G1('time',{s:'I ___ rice every day.'},op('eat',['ate','<b>every day</b> es rutina: <b>eat</b>.'],['eating','‑ing nunca va solo. Rutina: <b>eat</b>.']),'every day → <b>eat</b>.',{tr:'Como arroz todos los días.'}),
  G1('vs',hoy('Elige la oración correcta.'),op('He saw a dog.',['He saws a dog.','El pasado no lleva s.'],['He was saw a dog.','Un solo verbo, sin was.']),'He <b>saw</b>.'),
  R1('irr',{ctx:()=>noteCtx('📔 Diario de Yoel','I went to the river. I saw a monkey. I ate rice and fish.'),q:F('¿Qué vio Yoel?')},op('Un mono',['Un pez','El pescado lo <b>comió</b> (ate). Vio: <b>saw a monkey</b>.'],['Un perro','Dice <b>a monkey</b> = un mono.']),'I <b>saw</b> a monkey.'),
  R1('vs',{ctx:()=>chatCtx('WhatsApp de Giuliana',[{id:'giuliana',en:'I went to the market yesterday. And you?',es:'Ayer fui al mercado. ¿Y tú?'}]),q:F('Tú jugaste fútbol. ¿Qué respondes?')},op('I played soccer.',['I play soccer.','Eso es rutina. Ayer: play<b>ed</b>.'],['I was play soccer.','Un solo verbo: I <b>played</b>.']),'ayer → play<b>ed</b>.'),
  R1('irr',oye('Lillibella ate an ice cream.','Escucha. ¿Qué pasó?'),opi(['AY-06','Comió un helado'],['AY-08','Compró un sombrero','Escuchaste <b>ate an ice cream</b> = comió un helado.']),'<b>ate</b> = comió.')
 ],
 tags:{esp:[F('acción terminada'),0],ed:[F('verbos con ‑ed'),1],irr:[F('went · ate · saw · bought'),2],time:[F('¿rutina o ayer?'),3],vs:[F('sin s, sin was'),3]},
 matome:()=>tarjetas([{id:'AY-04',em:'🧹',w:'clean<b>ed</b>',tr:'limpió',say:'cleaned'},{id:'AY-05',em:'🍃',w:'cook<b>ed</b>',tr:'cocinó',say:'cooked'},{id:'AY-06',em:'🍦',w:'eat → <b>ate</b>',tr:'comió',say:'ate'},{id:'AY-07',em:'🐒',w:'see → <b>saw</b>',tr:'vio',say:'saw'},{id:'AY-08',em:'👒',w:'buy → <b>bought</b>',tr:'compró',say:'bought'},{id:'EX-13',em:'🧳',w:'go → <b>went</b>',tr:'fue',say:'went'}])+ojo('<span class="no">goed</span> · <span class="no">I was ate</span> → <b>went</b> · I <b>ate</b>.')+enRes('+ ed','o cambia','igual para todos')+neuro('cuenta tu día de ayer en 3 frases: <b>I went</b>… <b>I ate</b>… <b>I saw</b>…')
};
LEVELS.repaso={key:'repaso',label:'Pre-A1 · M7',topic:'Repaso final',pass:75,rate:0.72,
 steps:[{name:F('Quién y qué','Who and what')},{name:F('Dónde y cuándo','Where and when')},{name:F('Rutina, ahora y ayer','Routine, now, yesterday')},{name:F('Preguntar y negar','Questions and no')}],
 slides:[
  [()=>({t:'Yo, tú, él… y be',html:tarjetasUno([{id:'GIF-P1',em:'👋',w:'I <b>am</b> Ariela. I’m <b>a</b> teacher.',tr:'I + am · profesión con a',say:"I am Ariela. I'm a teacher."},{id:'EX-09',em:'🐱',w:'She <b>is</b> Lillibella. <b>Her</b> cat is orange.',tr:'she → her',say:'She is Lillibella. Her cat is orange.'},{id:'OB-10',em:'📗',w:'It’s <b>Joe’s</b> book.',tr:'primero el dueño',say:"It's Joe's book."}]),
     rec:'I am · she is · they are'}),
   ()=>({t:'Señalar y contar',html:tarjetas([{id:'OB-06',em:'✏️',w:'<b>This</b> is…',tr:'cerca · uno',say:'This is my pencil.'},{id:'OB-07',em:'🐦',w:'<b>That</b> is…',tr:'lejos · uno',say:'That is a bird.'},{id:'OB-08',em:'👟',w:'<b>These</b> are…',tr:'cerca · varios',say:'These are my shoes.'},{id:'OB-09',em:'⛰️',w:'<b>Those</b> are…',tr:'lejos · varios',say:'Those are mountains.'}])+
     ex('<b>a</b> book · <b>an</b> umbrella · two book<b>s</b>','un libro · un paraguas · dos libros'),
     rec:'consonante → a · vocal → an · varios → <b>-s</b>',res:['be','a · an · -s','this · those','’s']})],
  [()=>({t:'Lugares',html:tarjetasUno([{id:'LU-02',em:'🐦',w:'<b>There are</b> three birds.',tr:'hay · varios',say:'There are three birds.'},{id:'LU-07',em:'🐱',w:'The cat is <b>in</b> the box.',tr:'a → the: ya lo conoces',say:'The cat is in the box.'}])+
     tarjetas([{id:'LU-08',em:'🐱',w:'<b>on</b>',say:'on'},{id:'LU-09',em:'🐱',w:'<b>under</b>',say:'under'},{id:'LU-10',em:'🐱',w:'<b>next to</b>',say:'next to'},{id:'LU-11',em:'🐱',w:'<b>behind</b>',say:'behind'}]),
     rec:'uno → there <b>is</b> · varios → there <b>are</b>'}),
   ()=>({t:'Tiempos',html:tarjetas([{em:'🕖',w:'<b>at</b> 7:00',tr:'hora',say:'at seven'},{id:'EX-08',em:'🥋',w:'<b>on</b> Saturday',tr:'día',say:'on Saturday'},{id:'RU-09',em:'🎂',w:'<b>in</b> December',tr:'mes',say:'in December'},{id:'RU-07',em:'🌙',w:'<b>at</b> night',tr:'especial',say:'at night'}])+
     neuro('de pequeño a grande: <b>at</b> hora, <b>on</b> día, <b>in</b> mes.'),
     rec:'hora <b>at</b> · día <b>on</b> · mes <b>in</b>',res:['there is · are','in · on · under','at · on · in']})],
  [()=>({t:'Tres momentos',html:tarjetasUno([{id:'RU-02',em:'⚽',w:'Yoel play<b>s</b> soccer.',tr:'rutina: he + s',say:'Yoel plays soccer.'},{id:'DP-16',em:'🏃',w:'Yoel <b>is</b> run<b>ning</b>.',tr:'ahora: is + ‑ing',say:'Yoel is running.'},{id:'AY-07',em:'🐒',w:'Yoel <b>saw</b> a monkey.',tr:'ayer: terminó',say:'Yoel saw a monkey.'}]),
     rec:'siempre · ahora · ayer'}),
   ()=>({t:'La palabra que te avisa',html:`<div class="ctx"><table><tr><th>pista</th><th>verbo</th></tr><tr><td>every day · on Mondays</td><td>play<b class="mk">s</b> ${SAY('He plays every day.')}</td></tr><tr><td>now</td><td><b class="mk">is</b> play<b class="mk">ing</b> ${SAY('He is playing now.')}</td></tr><tr><td>yesterday · last night</td><td>play<b class="mk">ed</b> · <b class="mk">was</b> ${SAY('He played yesterday.')}</td></tr></table></div>`+
     tarjetas([{id:'AH-08',em:'🏊',w:'He <b>can</b> swim.',tr:'habilidad',say:'Yoel can swim.'},{id:'AY-01',em:'🤒',w:'She <b>was</b> sick.',tr:'is → was',say:'She was sick yesterday.'}]),
     rec:'Busca la pista: <b>every day, now, yesterday</b>',res:['plays','is playing','played']})],
  [()=>({t:'¿Quién ayuda?',html:`<div class="ctx"><table><tr><th>si hay…</th><th>no</th><th>¿?</th></tr><tr><td>am, is, are</td><td><b class="mk">isn’t</b></td><td><b class="mk">Is</b> she…?</td></tr><tr><td>verbo solo</td><td><b class="mk">don’t · doesn’t</b></td><td><b class="mk">Do · Does</b>…?</td></tr><tr><td>can</td><td><b class="mk">can’t</b></td><td><b class="mk">Can</b> you…?</td></tr><tr><td>was, were</td><td><b class="mk">wasn’t</b></td><td><b class="mk">Was</b> he…?</td></tr></table></div>`+
     neuro('mira el verbo: él te dice qué ayudante usar.'),
     rec:'be, can → solos · otros verbos → <b>do, does</b>'}),
   ()=>({t:'Preguntas con dato',html:tarjetas([{id:'PR-04',em:'🍚',w:'<b>What</b> do you eat?',tr:'qué',say:'What do you eat?'},{id:'EX-07',em:'🏢',w:'<b>Where</b> does she work?',tr:'dónde',say:'Where does she work?'},{id:'AH-06',em:'🧽',w:'<b>What</b> are you do<b>ing</b>?',tr:'ahora',say:'What are you doing?'},{id:'PR-06',em:'🚌',w:'<b>How</b> do you go?',tr:'cómo',say:'How do you go to school?'}])+
     ojo('<span class="no">Where you live?</span> → Where <b>do</b> you live?'),
     rec:'palabra + ayudante + quién + verbo',res:['isn’t','don’t','can’t','wasn’t']})]
 ],
 stepQ:[
  [Q1('m12',{ctx:fig('OB-08','👟'),s:'___ are my shoes.'},op('These',['This','Son dos zapatos: <b>these</b>.'],['Those','Los tiene en las manos: <b>these</b>.']),'cerca y varios → <b>These</b>.',{tr:'Estos son mis zapatos.'}),
   Q1('m12',{s:'Adelaida is ___ friend. Her office is big.'},op('my',['me','«Mi» es <b>my</b>.'],['I','«Mi» es <b>my</b>.']),'mi → <b>my</b>.',{tr:'Adelaida es mi amiga. Su oficina es grande.'}),
   Q1('m12',hoy('¿Cómo se dice «Soy estudiante»?'),op('I’m a student.',['I’m student.','Falta <b>a</b>.'],['Am a student.','Falta <b>I</b>.']),'I’m <b>a</b> student.')],
  [Q1('m3',{ctx:fig('LU-09','🐱'),s:'The cat is ___ the table.'},op('under',['on','<b>on</b> es encima. Está debajo.'],['in','<b>in</b> es adentro. Está debajo.']),'debajo → <b>under</b>.',{tr:'El gato está debajo de la mesa.'}),
   Q1('m3',{s:'There ___ two parks.'},op('are',['is','Son dos: <b>are</b>.'],['have','«Hay» = there <b>are</b>.']),'varios → <b>there are</b>.',{tr:'Hay dos parques.'}),
   Q1('m4t',{s:'I study ___ Monday at 9:00.'},op('on',['in','<b>in</b> es para meses. Día: <b>on</b>.'],['the','«el lunes» = <b>on</b> Monday.']),'día → <b>on</b>.',{tr:'Estudio el lunes a las 9.'})],
  [Q1('time',{s:'Joe ___ English every day.'},op('teaches',['is teaching','<b>every day</b> es rutina.'],['teach','Joe = he: teach<b>es</b>.']),'rutina + he → <b>teaches</b>.',{tr:'Joe enseña inglés todos los días.'}),
   Q1('time',{ctx:fig('AH-01','🍲'),s:'Look! Ariela ___.'},op('is cooking',['cooks','La estás viendo ahora: <b>is cooking</b>.'],['cooking','Falta <b>is</b>.']),'ahora → <b>is cooking</b>.',{tr:'¡Mira! Ariela está cocinando.'}),
   Q1('time',{ctx:fig('EX-13','🧳'),s:'Adelaida ___ to Lima yesterday.'},op('went',['goes','<b>yesterday</b>: <b>went</b>.'],['is going','<b>yesterday</b> ya pasó: <b>went</b>.']),'ayer → <b>went</b>.',{tr:'Adelaida fue a Lima ayer.'})],
  [Q1('aux',{s:'She ___ drink coffee.'},op('doesn’t',['isn’t','<b>drink</b> es un verbo solo: <b>doesn’t</b>.'],['don’t','she → <b>doesn’t</b>.']),'she + verbo → <b>doesn’t</b>.',{tr:'Ella no toma café.'}),
   Q1('aux',{s:'___ you swim? — Yes, I can.'},op('Can',['Do','Responden con <b>can</b>: preguntaron con <b>Can</b>.'],['Are','<b>swim</b> no lleva ‑ing: <b>Can</b>.']),'Yes, I can → <b>Can</b> you…?',{tr:'¿Sabes nadar? — Sí.'}),
   {type:'chips',tag:'aux',q:F('Arma la pregunta: «¿Dónde vives?»'),chunks:['Where','do','you','live'],ans:'Where do you live',punct:'?',why:F('Where + <b>do</b> + you + verbo.')}]
 ],
 test:[
  G1('m12',{s:'It’s ___ umbrella.'},op('an',['a','<b>umbrella</b> empieza con vocal.'],['the an','Va una sola: <b>an</b>.']),'vocal → <b>an</b>.',{ctx:fig('OB-02','☂️'),tr:'Es un paraguas.'}),
  G1('m3',{ctx:fig('LU-12','🔴'),s:'The ball is ___ the boxes.'},op('between',['behind','<b>behind</b> es detrás. Está en el medio.'],['under','<b>under</b> es debajo. Está en el medio.']),'en el medio → <b>between</b>.',{tr:'La pelota está entre las cajas.'}),
  G1('m4t',{s:'My birthday is ___ December.'},op('in',['on','<b>on</b> es para días. Mes: <b>in</b>.'],['at','<b>at</b> es para horas. Mes: <b>in</b>.']),'mes → <b>in</b>.',{ctx:fig('RU-09','🎂'),tr:'Mi cumpleaños es en diciembre.'}),
  G1('time',{s:'They ___ at the river yesterday.'},op('were',['are','<b>yesterday</b>: <b>were</b>.'],['was','they → <b>were</b>.']),'they + ayer → <b>were</b>.',{ctx:fig('AY-02','🏞️'),tr:'Ayer estaban en el río.'}),
  G1('time',{ctx:fig('S-03','🐶'),s:'The dog ___ now.'},op('is sleeping',['sleeps','<b>now</b> = ahora: <b>is sleeping</b>.'],['sleeping','Falta <b>is</b>.']),'now → <b>is</b> …<b>ing</b>.',{tr:'El perro está durmiendo ahora.'}),
  G1('aux',{s:'___ Joe play the guitar?'},op('Does',['Is','<b>play</b> es un verbo solo: <b>Does</b>.'],['Do','Joe = he: <b>Does</b>.']),'he + verbo → <b>Does</b>.',{ctx:fig('PR-02','🎸'),tr:'¿Joe toca la guitarra?'}),
  R1('aux',{ctx:()=>chatCtx('Una nueva compañera',[{id:'giuliana',en:'Hi! Where are you from?',es:'¡Hola! ¿De dónde eres?'}]),q:F('¿Qué respondes?')},op('I’m from Peru.',['Yes, I am.','<b>Where</b> pide un lugar.'],['I from Peru.','Falta <b>am</b>: I’m from Peru.']),'Where…? → <b>I’m from</b>…'),
  R1('time',{ctx:()=>noteCtx('📔 Diario de Lillibella','I get up at 7:00 every day. Yesterday was Sunday. I was in bed at 9:00!'),q:F('¿A qué hora se levanta normalmente?')},op('A las 7:00',['A las 9:00','A las 9:00 estaba en la cama <b>yesterday</b> = ayer, porque era domingo.']),'<b>every day</b> → 7:00.'),
  R1('m12',{ctx:()=>noteCtx('🎒 En la clase','Encuentras un cinturón rojo. Es de Giuliana.'),q:F('¿Qué dices?')},op('It’s Giuliana’s belt.',['It’s the belt of Giuliana.','Con personas: Giuliana<b>’s</b> belt.'],['It’s Giuliana belt.','Falta <b>’s</b>.']),'Giuliana<b>’s</b> belt.'),
  R1('aux',oye("Lillibella can't lift the box."),opi(['DP-08','No puede levantarla'],['LU-10','Gato y caja','Escuchaste <b>can’t lift the box</b> = no puede levantar la caja.']),'<b>can’t lift</b> = no puede levantar.')
 ],
 tags:{m12:[F('Módulos 1 y 2: be, a/an, this, ’s'),0],m3:[F('Módulo 3: there is y lugares'),1],m4t:[F('Módulo 4: at, on, in'),1],time:[F('rutina, ahora y ayer'),2],aux:[F('preguntar y negar'),3]},
 matome:()=>tarjetasUno([{id:'RU-02',em:'⚽',w:'He play<b>s</b>. · He <b>doesn’t</b> play.',tr:'rutina',say:"He plays. He doesn't play."},{id:'DP-16',em:'🏃',w:'He <b>is</b> run<b>ning</b>. · He <b>isn’t</b> running.',tr:'ahora',say:"He is running. He isn't running."},{id:'AY-07',em:'🐒',w:'He <b>saw</b> a monkey. · He <b>was</b> happy.',tr:'ayer',say:'He saw a monkey. He was happy.'},{id:'AH-08',em:'🏊',w:'He <b>can</b> swim. · He <b>can’t</b> cook.',tr:'habilidad',say:"He can swim. He can't cook."}])+enRes('every day','now','yesterday','can')+neuro('¡llegaste al final de Pre-A1! Cuéntale a alguien quién eres, qué haces y qué hiciste ayer.')
};
