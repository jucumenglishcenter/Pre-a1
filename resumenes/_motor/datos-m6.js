/* Pre-A1 · m6 */
LEVELS.pc={key:'pc',label:'Pre-A1 · M6',topic:'Present continuous',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('am, is, are + ‑ing')},{name:F('Cómo se escribe ‑ing','Spelling ‑ing')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Lo que pasa ahora',html:lines(['Para algo que pasa <b>en este momento</b> usamos <span class="k">estar</span> + <span class="k">‑ando</span>, <span class="k">‑iendo</span>.'])+
     tarjetas([{id:'AH-01',em:'🍲',w:'Ariela está cocin<b>ando</b>.'},{id:'DP-16',em:'🏃',w:'Yoel está corr<b>iendo</b>.'}]),
     rec:'estar + <b>‑ando</b>, <b>‑iendo</b> = ahora'}),
   ()=>({t:'¿Siempre o ahora?',html:tarjetasUno([{id:'RU-02',em:'⚽',w:'Yoel <b>juega</b> fútbol.',tr:'siempre: es su rutina'},{id:'DP-16',em:'🏃',w:'Yoel <b>está corriendo</b>.',tr:'ahora mismo: lo estoy viendo'}])+
     neuro('imagina que tomas una foto. Lo que se ve en la foto va con <b>‑ing</b>.'),
     rec:'rutina → presente · ahora → <b>‑ing</b>',res:['ahora','‑ando','‑iendo']})],
  [()=>({t:'Dos piezas juntas',html:formula([{t:'She'},'+',{t:'<em>is</em>',s:'está'},'+',{t:'cook<em>ing</em>',s:'cocinando'}])+
     tarjetasUno([{id:'GIF-AH-01',em:'🍲',w:'Ariela <b>is</b> cook<b>ing</b>.',tr:'Ariela está cocinando.',say:'Ariela is cooking.'},{id:'AH-02',em:'🎤',w:'They <b>are</b> sing<b>ing</b>.',tr:'Ellas están cantando.',say:'They are singing.'},{id:'S-03',em:'🐶',w:'The dog <b>is</b> sleep<b>ing</b>.',tr:'El perro está durmiendo.',say:'The dog is sleeping.'}]),
     rec:'<b>am, is, are</b> + verbo<b>‑ing</b>'}),
   ()=>({t:'Con cada persona',html:`<div class="ctx"><table><tr><th>quién</th><th>be</th><th>verbo</th></tr><tr><td>I</td><td><b class="mk">am</b></td><td>cook<b class="mk">ing</b> ${SAY('I am cooking.')}</td></tr><tr><td>he · she · it</td><td><b class="mk">is</b></td><td>cook<b class="mk">ing</b> ${SAY('She is cooking.')}</td></tr><tr><td>you · we · they</td><td><b class="mk">are</b></td><td>cook<b class="mk">ing</b> ${SAY('They are cooking.')}</td></tr></table></div>`+
     ex('I<b>’m</b> study<b>ing</b> now.','Estoy estudiando ahora.')+neuro('ya conoces am, is, are. Solo agrega un verbo con <b>‑ing</b>.'),
     rec:'I<b>’m</b> · she<b>’s</b> · they<b>’re</b> + ‑ing',res:['I’m cooking','she’s cooking','they’re cooking']})],
  [()=>({t:'Casi siempre: + ing',html:tarjetas([{id:'AH-01',em:'🍲',w:'cook → cook<b>ing</b>',tr:'cocinar',say:'cook. cooking.'},{id:'AH-03',em:'🖍️',w:'draw → draw<b>ing</b>',tr:'dibujar',say:'draw. drawing.'},{id:'AH-02',em:'🎤',w:'sing → sing<b>ing</b>',tr:'cantar',say:'sing. singing.'},{em:'📚',w:'study → study<b>ing</b>',tr:'estudiar',say:'study. studying.'}])+
     ex('Lillibella is <b>drawing</b>.','Lillibella está dibujando.'),
     rec:'verbo + <b>ing</b>'}),
   ()=>({t:'Dos cambios pequeños',html:tarjetasUno([{em:'✍️',w:'writ<b>e</b> → writ<b>ing</b>',tr:'escribir · termina en e: la e se va',say:'write. writing.'},{id:'DP-16',em:'🏃',w:'run → ru<b>nn</b>ing',tr:'correr · corto: la última letra se repite',say:'run. running.'}])+
     ex('Yoel is <b>running</b>.','Yoel está corriendo.')+ojo('<span class="no">writeing</span> → <b>writing</b>.'),
     rec:'write → <b>writing</b> · run → <b>running</b>',res:['cooking','writing','running']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Dos piezas','«Está cocinando.»','está + ‑ando','She <b>is</b> cook<b>ing</b>.','is + ‑ing','She is cooking.')+vsRow('2 · Una sola ‑ing','«‑ando», «‑iendo»','dos finales','<b>‑ing</b>','uno solo','cooking. running.')+vsRow('3 · Ahora mismo','«¿Qué haces? <b>Cocino</b>.»','también vale','I<b>’m</b> cook<b>ing</b>.','ahora: siempre ‑ing',"I'm cooking.")+
     ojo('<span class="no">She cooking.</span> → She <b>is</b> cooking.'),
     rec:'Nunca ‑ing solo: siempre con <b>am, is, are</b>.',res:['be + ‑ing','now']})]
 ],
 stepQ:[
  [Q1('esp',hoy('¿Cuál dice lo que pasa ahora?'),op('Ariela está cocinando.',['Ariela cocina los domingos.','Eso es una rutina, no lo que pasa ahora.']),'está + ‑ando → <b>ahora</b>.'),
   Q1('esp',hoy('«Ellas ___ cantando.»'),op('están',['son','Con ‑ando usamos <b>estar</b>.'],['está','Son dos: <b>están</b>.']),'ellas <b>están</b> cantando.'),
   Q1('esp',hoy('¿Cuándo usas ‑ing en inglés?'),op('Para algo que pasa ahora',['Para lo que haces todos los días','La rutina va sin ‑ing: I <b>play</b>.']),'ahora → <b>‑ing</b>.')],
  [Q1('be',{ctx:fig('AH-02','🎤'),s:'They ___ singing.'},op('are',['is','they → <b>are</b>.'],['—','Falta una pieza: <b>are</b>.']),'they → <b>are</b> + ‑ing.',{tr:'Ellas están cantando.'}),
   Q1('ing',{ctx:fig('AH-01','🍲'),s:'Ariela is ___.'},op('cooking',['cook','Después de is, para «ahora», va <b>‑ing</b>.'],['cooks','<b>cooks</b> es para la rutina y va sin is.']),'is + cook<b>ing</b>.',{tr:'Ariela está cocinando.'}),
   Q1('ing',oye('The dog is sleeping.'),opi(['S-03','El perro duerme'],['P-03','El perro está sentado','Escuchaste <b>is sleeping</b> = está durmiendo.']),'<b>is sleeping</b> = está durmiendo.')],
  [Q1('sp',hoy('write + ing = …'),op('writing',['writeing','La <b>e</b> del final se va.'],['writting','Solo una t: wri<b>t</b>ing.']),'write → <b>writing</b>.'),
   Q1('sp',{ctx:fig('DP-16','🏃'),s:'Yoel is ___.'},op('running',['runing','La n se repite: ru<b>nn</b>ing.'],['runs','Después de is va <b>‑ing</b>.']),'run → ru<b>nn</b>ing.',{tr:'Yoel está corriendo.'}),
   Q1('sp',{ctx:fig('AH-03','🖍️'),s:'Lillibella is ___.'},op('drawing',['draw','Falta <b>‑ing</b>.'],['drawwing','La w no se repite: <b>drawing</b>.']),'draw → draw<b>ing</b>.',{tr:'Lillibella está dibujando.'})],
  [Q1('vs',hoy('¿Cómo se dice «Estoy estudiando»?'),op('I’m studying.',['I studying.','Falta <b>am</b>: I’m studying.'],['I’m study.','Falta <b>‑ing</b>.']),'I<b>’m</b> study<b>ing</b>.'),
   Q1('now',hoy('¿Cuál es una rutina?'),op('I play soccer on Saturdays.',['I’m playing soccer now.','<b>now</b> = ahora mismo.']),'on Saturdays → <b>rutina</b>.'),
   {type:'chips',tag:'vs',q:F('Arma la oración: «Ellos están comiendo.»'),chunks:['They','are','eating'],ans:'They are eating',punct:'.',why:F('<b>are</b> + eat<b>ing</b>.')}]
 ],
 test:[
  G1('be',{s:'I ___ reading.'},op('am',['is','I → <b>am</b>.'],['—','Falta una pieza: <b>am</b>.']),'I → <b>am</b> + ‑ing.',{tr:'Estoy leyendo.'}),
  G1('ing',{ctx:fig('AH-03','🖍️'),s:'Lillibella is ___.'},op('drawing',['draws','<b>draws</b> es rutina y va sin is.'],['draw','Falta <b>‑ing</b>.']),'is + draw<b>ing</b>.',{tr:'Lillibella está dibujando.'}),
  G1('sp',hoy('run + ing = …'),op('running',['runing','La n se repite: ru<b>nn</b>ing.'],['runeing','No va una e: ru<b>nn</b>ing.']),'run → <b>running</b>.'),
  G1('now',{s:'Joe ___ English every day.'},op('teaches',['is teaching','<b>every day</b> = todos los días: es rutina.'],['teaching','‑ing nunca va solo, y aquí es rutina: <b>teaches</b>.']),'every day → rutina: <b>teaches</b>.',{tr:'Joe enseña inglés todos los días.'}),
  G1('vs',hoy('Elige la oración correcta.'),op('She is eating.',['She eating.','Falta <b>is</b>.'],['She is eat.','Falta <b>‑ing</b>.']),'<b>is</b> + eat<b>ing</b>.'),
  R1('now',{ctx:()=>chatCtx('Llamada de Giuliana',[{id:'giuliana',en:'Hi! Are you at home?',es:'¡Hola! ¿Estás en casa?'}]),q:F('Sí, y estás estudiando. ¿Qué respondes?')},op('Yes, I am. I’m studying.',['Yes, I am. I study.','Eso es rutina. Ahora mismo: <b>I’m studying</b>.'],['Yes, I am. I studying.','Falta <b>am</b>: I’m studying.']),'ahora → I<b>’m</b> study<b>ing</b>.'),
  R1('ing',{ctx:()=>noteCtx('📸 Foto de la familia','Ariela is cooking. Yoel is running. The dog is sleeping.'),q:F('¿Quién está corriendo?')},op('Yoel',['Ariela','Ariela <b>is cooking</b> = cocina.'],['El perro','El perro <b>is sleeping</b> = duerme.']),'Yoel <b>is running</b>.'),
  R1('ing',oye('They are singing.'),opi(['AH-02','Cantan'],['RU-03','Estudian','Escuchaste <b>singing</b> = cantando.']),'<b>singing</b> = cantando.')
 ],
 tags:{esp:[F('ahora: estar + ‑ando'),0],be:[F('am, is, are antes de ‑ing'),1],ing:[F('verbo + ‑ing'),1],sp:[F('writing · running'),2],now:[F('¿rutina o ahora?'),3],vs:[F('las dos piezas'),3]},
 matome:()=>formula([{t:'She'},'+',{t:'<em>is</em>'},'+',{t:'cook<em>ing</em>'}])+tarjetas([{id:'AH-01',em:'🍲',w:'She <b>is</b> cook<b>ing</b>.',tr:'está cocinando',say:'Ariela is cooking.'},{id:'AH-02',em:'🎤',w:'They <b>are</b> sing<b>ing</b>.',tr:'están cantando',say:'They are singing.'},{em:'✍️',w:'write → writ<b>ing</b>',tr:'la e se va',say:'writing'},{id:'DP-16',em:'🏃',w:'run → ru<b>nn</b>ing',tr:'se repite la n',say:'running'}])+ojo('<span class="no">She cooking</span> → She <b>is</b> cooking.')+enRes('am, is, are','+ ‑ing','ahora')+neuro('mira a tu alrededor: ¿qué hace cada persona? <b>He is</b>… <b>She is</b>…')
};
LEVELS.pcq={key:'pcq',label:'Pre-A1 · M6',topic:'Is she sleeping?',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Decir que no','Saying no')},{name:F('Preguntar','Asking')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'No está… ¿Está…?',html:tarjetasUno([{id:'AH-04',em:'🏖️',w:'Joe <b>no está</b> enseñando. Está descansando.',tr:'digo que no'},{id:'AH-05',em:'🎧',w:'<b>¿</b>Adelaida está durmiendo<b>?</b> No. Está escuchando música.',tr:'pregunto'}]),
     rec:'<b>no</b> está + ‑ando · ¿está + ‑ando?'}),
   ()=>({t:'Aquí no hay do',html:lines(['Ya tienes <span class="k">am</span>, <span class="k">is</span>, <span class="k">are</span>.','Ellos hacen todo: niegan y preguntan.'])+
     formula([{t:'She <em>is</em> sleeping'},'→',{t:'She <em>isn’t</em> sleeping',res:1}])+formula([{t:'She <em>is</em> sleeping'},'→',{t:'<em>Is</em> she sleeping?',res:1}])+
     neuro('si ves <b>‑ing</b>, olvida don’t y do. Usa am, is, are.'),
     rec:'con ‑ing → <b>am, is, are</b>, nunca do',res:['isn’t','aren’t','Is she…?']})],
  [()=>({t:'be + not + ‑ing',html:formula([{t:'He'},'+',{t:'<em>isn’t</em>'},'+',{t:'teaching'}])+
     tarjetasUno([{id:'AH-04',em:'🏖️',w:'Joe <b>isn’t</b> teaching. He’s resting.',tr:'Joe no está enseñando. Está descansando.',say:"Joe isn't teaching. He's resting."}])+
     ex('I<b>’m not</b> working.','No estoy trabajando.')+ex('They <b>aren’t</b> studying.','No están estudiando.'),
     rec:'I’m <b>not</b> · he <b>isn’t</b> · they <b>aren’t</b>'}),
   ()=>({t:'No estoy… Estoy…',html:dlg([{id:'joe',en:'You’re sleeping!',es:'¡Estás durmiendo!'},{id:'adelaida',me:1,en:'I<b>’m not</b> sleeping. I’m listening to music.',es:'No estoy durmiendo. Estoy escuchando música.'}])+`<div class="fig1">${stk('AH-05','🎧')}</div>`,
     rec:'Di que no y después di <b>qué sí</b>.',res:['I’m not','isn’t','aren’t']})],
  [()=>({t:'Da la vuelta',html:formula([{t:'They <em>are</em> playing'},'→',{t:'<em>Are</em> they playing?',res:1}])+
     dlg([{id:'ariela',en:'<b>Are</b> they play<b>ing</b>?',es:'¿Están jugando?'},{id:'yoel',me:1,en:'Yes, they <b>are</b>.',es:'Sí.'}])+`<div class="fig1">${stk('AH-07','🐶')}</div>`+
     dlg([{id:'giuliana',en:'<b>Is</b> Adelaida sleep<b>ing</b>?',es:'¿Adelaida está durmiendo?'},{id:'joe',me:1,en:'No, she <b>isn’t</b>.',es:'No.'}]),
     rec:'<b>Are</b> they…? → Yes, they <b>are</b>.'}),
   ()=>({t:'¿Qué estás haciendo?',html:formula([{t:'<em>What</em>'},'+',{t:'are you'},'+',{t:'do<em>ing</em>?'}])+
     dlg([{id:'lillibella',en:'What <b>are</b> you do<b>ing</b>?',es:'¿Qué estás haciendo?'},{id:'yoel',me:1,en:'I’m wash<b>ing</b> the dishes.',es:'Estoy lavando los platos.'}])+`<div class="fig1">${stk('GIF-AH-02','🧽')}</div>`+
     ojo('responde con el verbo nuevo: <span class="no">I’m doing the dishes washing.</span> → I’m <b>washing</b> the dishes.'),
     rec:'<b>What are you doing?</b> → I’m …ing.',res:['Is she…ing?','Are they…ing?','What are you doing?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El no','«<b>No</b> está durmiendo.»','no va antes','She is<b>n’t</b> sleeping.','not va después',"She isn't sleeping.")+vsRow('2 · Preguntar','«¿Está durmiendo?»','solo la voz','<b>Is</b> she sleeping?','da la vuelta','Is she sleeping?')+vsRow('3 · ¿Qué haces?','«¿Qué <b>haces</b>?» (ahora)','presente','What <b>are</b> you do<b>ing</b>?','siempre ‑ing','What are you doing?')+
     ojo('<span class="no">She doesn’t sleeping.</span> → She <b>isn’t</b> sleeping.'),
     rec:'‑ing + <b>isn’t</b> · verbo solo + <b>doesn’t</b>',res:['She isn’t sleeping','She doesn’t sleep']})]
 ],
 stepQ:[
  [Q1('esp',hoy('Joe descansa en la hamaca. ¿Qué es verdad?'),op('Joe no está enseñando.',['Joe está enseñando.','Está en la hamaca: <b>no</b> está enseñando.']),'<b>no está</b> enseñando.',{ctx:fig('AH-04','🏖️')}),
   Q1('esp',hoy('Con ‑ing, ¿qué palabra niega?'),op('isn’t, aren’t',['don’t, doesn’t','Esas van con el verbo solo. Con ‑ing: <b>isn’t, aren’t</b>.']),'‑ing → <b>isn’t, aren’t</b>.'),
   Q1('esp',hoy('¿Cómo se pregunta con am, is, are?'),op('Van al inicio',['Se agrega Do','Con be no hace falta Do: <b>Is</b> she…?']),'<b>Is</b> she sleeping?')],
  [Q1('neg',{ctx:fig('AH-04','🏖️'),s:'Joe ___ teaching.'},op('isn’t',['doesn’t','<b>teaching</b> lleva ‑ing: va con <b>isn’t</b>.'],['aren’t','Joe = he: <b>isn’t</b>.']),'he + ‑ing → <b>isn’t</b>.',{tr:'Joe no está enseñando.'}),
   Q1('neg',{s:'I ___ sleeping.'},op('’m not',['don’t','Con ‑ing: I<b>’m not</b>.'],['’m no','La palabra es <b>not</b>.']),'I<b>’m not</b> + ‑ing.',{tr:'No estoy durmiendo.'}),
   {type:'chips',tag:'neg',q:F('Arma la oración: «Ellos no están jugando.»'),chunks:['They','aren’t','playing'],ans:'They aren’t playing',punct:'.',why:F('they + <b>aren’t</b> + ‑ing.')}],
  [Q1('ask',{ctx:fig('AH-07','🐶'),s:'___ they playing?'},op('Are',['Do','<b>playing</b> lleva ‑ing: va con <b>Are</b>.'],['Is','they → <b>Are</b>.']),'they + ‑ing → <b>Are</b>…?',{tr:'¿Están jugando?'}),
   Q1('short',{ctx:fig('AH-05','🎧'),q:F('Is Adelaida sleeping?')},op('No, she isn’t.',['No, she doesn’t.','Preguntan con <b>Is</b>: respondes con <b>isn’t</b>.'],['Yes, she is.','Mira los audífonos: está escuchando música.']),'Is she…? → No, she <b>isn’t</b>.',{tr:'¿Adelaida está durmiendo?'}),
   Q1('what',{ctx:fig('AH-06','🧽'),q:F('What are you doing? (Eres Yoel.)')},op('I’m washing the dishes.',['I wash the dishes.','Es ahora mismo: I<b>’m</b> wash<b>ing</b>.'],['Yes, I am.','<b>What</b> pide un dato, no un sí.']),'What are you doing? → <b>I’m …ing</b>.',{tr:'¿Qué estás haciendo?'})],
  [Q1('vs',hoy('¿Cómo se dice «No está lloviendo ahora»? (rain = llover)'),op('It isn’t raining now.',['It doesn’t raining now.','Con ‑ing: <b>isn’t</b>.'],['No is raining now.','Falta <b>It</b>, y not va después: it is<b>n’t</b>.']),'It <b>isn’t</b> raining.'),
   Q1('vs',hoy('Llamas a un amigo. «¿Qué haces?» es…'),op('What are you doing?',['What do you do?','Eso pregunta por tu trabajo o rutina. Ahora: <b>are you doing</b>.'],['What you doing?','Falta <b>are</b>.']),'ahora → What <b>are</b> you do<b>ing</b>?'),
   Q1('mix',hoy('¿Cuál es correcta?'),op('Is she eating?',['Does she eating?','Con ‑ing: <b>Is</b>.'],['Is she eat?','Falta <b>‑ing</b>.']),'<b>Is</b> + she + eat<b>ing</b>?')]
 ],
 test:[
  G1('neg',{s:'We ___ working. It’s Sunday!'},op('aren’t',['don’t','<b>working</b> lleva ‑ing: <b>aren’t</b>.'],['isn’t','we → <b>aren’t</b>.']),'we + ‑ing → <b>aren’t</b>.',{tr:'No estamos trabajando. ¡Es domingo!'}),
  G1('mix',{s:'She ___ drink coffee every day.'},op('doesn’t',['isn’t','<b>drink</b> no lleva ‑ing y es rutina: <b>doesn’t</b>.'],['aren’t','Es rutina y she: <b>doesn’t</b>.']),'verbo solo → <b>doesn’t</b>.',{tr:'Ella no toma café todos los días.'}),
  G1('ask',{s:'___ he cooking?'},op('Is',['Does','<b>cooking</b> lleva ‑ing: <b>Is</b>.'],['Are','he → <b>Is</b>.']),'he + ‑ing → <b>Is</b>…?',{tr:'¿Él está cocinando?'}),
  G1('short',{ctx:fig('AH-07','🐶'),q:F('Are they playing?')},op('Yes, they are.',['Yes, they do.','Preguntan con <b>Are</b>: respondes con <b>are</b>.'],['Yes, they’re.','En la respuesta corta con sí no se acorta: <b>they are</b>.']),'Yes, they <b>are</b>.',{tr:'¿Están jugando?'}),
  G1('vs',hoy('«Joe no está enseñando.»'),op('Joe isn’t teaching.',['Joe not is teaching.','<b>not</b> va después de is: is<b>n’t</b>.'],['Joe isn’t teach.','Falta <b>‑ing</b>.']),'<b>isn’t</b> + teach<b>ing</b>.'),
  R1('what',{ctx:()=>chatCtx('WhatsApp de Lillibella',[{id:'lillibella',en:'What are you doing?',es:'¿Qué estás haciendo?'}]),q:F('Estás comiendo. ¿Qué respondes?')},op('I’m eating.',['I eat.','Es ahora mismo: I<b>’m</b> eat<b>ing</b>.'],['I’m doing eating.','Basta con el verbo: I’m <b>eating</b>.']),'I<b>’m</b> eat<b>ing</b>.'),
  R1('ask',{ctx:()=>noteCtx('📞 En la oficina','Quieres hablar con Joe. No sabes si está enseñando ahora.'),q:F('¿Qué preguntas?')},op('Is Joe teaching?',['Does Joe teach?','Eso pregunta por su trabajo. Ahora mismo: <b>Is</b> Joe teach<b>ing</b>?'],['Is teaching Joe?','El orden: Is + <b>Joe</b> + teaching.']),'ahora → <b>Is</b> Joe teach<b>ing</b>?'),
  R1('neg',oye("Joe isn't teaching. He's resting.",'Escucha. ¿Qué hace Joe?'),opi(['AH-04','Descansa'],['P-08','Enseña','Escuchaste <b>isn’t teaching</b> = no está enseñando.']),'He’s <b>resting</b> = está descansando.')
 ],
 tags:{esp:[F('no está · ¿está?'),0],neg:[F('isn’t, aren’t + ‑ing'),1],ask:[F('Is she…ing?'),2],short:[F('Yes, they are · No, she isn’t'),2],what:[F('What are you doing?'),2],mix:[F('isn’t …ing o doesn’t + verbo'),3],vs:[F('el orden de not'),3]},
 matome:()=>tarjetasUno([{id:'AH-04',em:'🏖️',w:'He <b>isn’t</b> teach<b>ing</b>.',tr:'No está enseñando.',say:"He isn't teaching."},{id:'AH-07',em:'🐶',w:'<b>Are</b> they play<b>ing</b>? — Yes, they <b>are</b>.',tr:'¿Están jugando? — Sí.',say:'Are they playing? Yes, they are.'},{id:'AH-06',em:'🧽',w:'<b>What are you doing?</b> — I’m wash<b>ing</b> the dishes.',tr:'¿Qué estás haciendo?',say:"What are you doing? I'm washing the dishes."}])+ojo('<span class="no">She doesn’t sleeping</span> → She <b>isn’t</b> sleeping.')+enRes('isn’t …ing','Is she …ing?','sin do')+neuro('escríbele a un amigo: <b>What are you doing?</b>')
};
LEVELS.can={key:'can',label:'Pre-A1 · M6',topic:'Can and can’t',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('can · can’t')},{name:F('Can you…?')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Saber y poder',html:lines(['Para una habilidad, el español usa <span class="k">saber</span> o <span class="k">poder</span>.'])+
     tarjetas([{id:'AH-08',em:'🏊',w:'Yoel <b>sabe</b> nadar.'},{id:'DP-08',em:'📦',w:'<b>No puede</b> levantar la caja.'}]),
     rec:'habilidad → <b>sabe</b> o <b>puede</b>'}),
   ()=>({t:'En inglés, solo can',html:lines(['El inglés usa <b>una sola palabra</b> para las dos.'])+
     formula([{t:'sabe nadar'},'→',{t:'<em>can</em> swim',res:1}])+formula([{t:'puede nadar'},'→',{t:'<em>can</em> swim',res:1}])+
     neuro('<b>can</b> es la palabra más tranquila: nunca cambia. I can, he can, they can.'),
     rec:'saber hacer, poder → <b>can</b>',res:['can','can’t']})],
  [()=>({t:'can + verbo',html:formula([{t:'Yoel'},'+',{t:'<em>can</em>'},'+',{t:'swim'}])+
     tarjetasUno([{id:'AH-08',em:'🏊',w:'Yoel <b>can</b> swim.',tr:'Yoel sabe nadar.',say:'Yoel can swim.'},{id:'EX-08',em:'🥋',w:'Giuliana <b>can</b> do karate.',tr:'Giuliana sabe karate.',say:'Giuliana can do karate.'}])+
     ojo('ni can ni el verbo llevan s: <span class="no">He cans swims</span> → He <b>can swim</b>.'),
     rec:'todos + <b>can</b> + verbo solo'}),
   ()=>({t:'can’t: no puede, no sabe',html:formula([{t:'can + not'},'=',{t:'<em>can’t</em>',res:1}])+
     tarjetasUno([{id:'DP-08',em:'📦',w:'Lillibella <b>can’t</b> lift the box.',tr:'No puede levantar la caja.',say:"Lillibella can't lift the box."},{id:'AH-09',em:'🐟',w:'A fish <b>can’t</b> walk. It <b>can</b> swim.',tr:'Un pez no puede caminar. Puede nadar.',say:"A fish can't walk. It can swim."}]),
     rec:'no puede, no sabe → <b>can’t</b>',res:['can swim','can’t walk']})],
  [()=>({t:'Pregunta con Can',html:formula([{t:'<em>Can</em>'},'+',{t:'Giuliana'},'+',{t:'ride a bike?'}])+
     dlg([{id:'joe',en:'<b>Can</b> Giuliana ride a bike?',es:'¿Giuliana sabe montar bicicleta?'},{id:'ariela',me:1,en:'Yes, she <b>can</b>.',es:'Sí.'}])+`<div class="fig1">${stk('DP-02','🚲')}</div>`,
     rec:'<b>Can</b> va al inicio. Sin do ni does.'}),
   ()=>({t:'La respuesta corta',html:dlg([{id:'yoel',en:'<b>Can</b> you swim?',es:'¿Sabes nadar?'},{id:'adelaida',me:1,en:'No, I <b>can’t</b>.',es:'No.'}])+
     lines(['También sirve para pedir ayuda:'])+dlg([{id:'lillibella',en:'<b>Can</b> you help me?',es:'¿Me puedes ayudar?'},{id:'joe',me:1,en:'Yes, I <b>can</b>!',es:'¡Sí!'}])+
     neuro('escucha bien: <b>can</b> suena corto y rápido. <b>can’t</b> suena más largo y fuerte.'),
     rec:'Yes, I <b>can</b>. · No, I <b>can’t</b>.',res:['Can you…?','Yes, I can.','No, I can’t.']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Saber y poder','«<b>sabe</b> nadar» · «<b>puede</b> nadar»','dos verbos','<b>can</b> swim','una palabra','can swim')+vsRow('2 · Sin «to»','«nad<b>ar</b>»','infinitivo','can <b>swim</b>','sin to','can swim')+vsRow('3 · Preguntar','«¿Sabes nadar?»','solo la voz','<b>Can</b> you swim?','sin do','Can you swim?')+
     ojo('<span class="no">I can to swim.</span> → I can <b>swim</b>.'),
     rec:'can + verbo: <b>sin s, sin to, sin do</b>',res:['sin s','sin to','sin do']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«Yoel sabe nadar.» ¿De qué habla?'),op('De una habilidad',['De algo que hace ahora','«Ahora» sería «está nadando».']),'saber + verbo → <b>habilidad</b>.'),
   Q1('esp',hoy('En inglés, «sabe nadar» y «puede nadar» usan…'),op('la misma palabra: can',['dos palabras distintas','Las dos son <b>can</b>.']),'las dos → <b>can</b>.'),
   Q1('esp',hoy('¿Cambia «can» con he o she?'),op('No, nunca cambia',['Sí, lleva s','<b>can</b> es igual para todos: he can.']),'<b>can</b> nunca cambia.')],
  [Q1('can',{ctx:fig('AH-08','🏊'),s:'Yoel can ___.'},op('swim',['swims','Después de can va el verbo solo: <b>swim</b>.'],['to swim','Después de can no va to.']),'can + <b>swim</b>.',{tr:'Yoel sabe nadar.'}),
   Q1('cant',{ctx:fig('DP-08','📦'),s:'Lillibella ___ lift the box.'},op('can’t',['can','Mira su cara: ¡no puede! <b>can’t</b>.'],['doesn’t can','can no necesita ayudante: <b>can’t</b>.']),'no puede → <b>can’t</b>.',{tr:'No puede levantar la caja.'}),
   Q1('cant',{ctx:fig('AH-09','🐟'),q:F('¿Qué es verdad de un pez?')},op('It can’t walk.',['It can’t swim.','Los peces sí nadan: it <b>can</b> swim.'],['It can walk.','No tiene pies: it <b>can’t</b> walk.']),'A fish <b>can’t</b> walk.')],
  [Q1('ask',{ctx:fig('DP-02','🚲'),s:'___ Giuliana ride a bike?'},op('Can',['Does','Eso pregunta si lo hace siempre. La habilidad: <b>Can</b>.'],['Is','<b>ride</b> no lleva ‑ing. La habilidad: <b>Can</b>.']),'habilidad → <b>Can</b>…?',{tr:'¿Giuliana sabe montar bicicleta?'}),
   Q1('ask',{q:F('Can you swim?')},op('Yes, I can.',['Yes, I do.','Preguntan con <b>Can</b>: respondes con <b>can</b>.'],['Yes, I am.','Preguntan con <b>Can</b>: respondes con <b>can</b>.']),'Can you…? → Yes, I <b>can</b>.',{tr:'¿Sabes nadar?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Sabes cocinar?»'),chunks:['Can','you','cook'],ans:'Can you cook',punct:'?',why:F('<b>Can</b> + you + verbo.')}],
  [Q1('vs',hoy('¿Cómo se dice «Sé hablar inglés»?'),op('I can speak English.',['I can to speak English.','Después de can no va <b>to</b>.'],['I know speak English.','La habilidad es <b>can</b>, no know.']),'saber hacer → <b>can</b>.'),
   Q1('vs',hoy('¿Cuál es correcta?'),op('She can cook.',['She cans cook.','can no lleva s.'],['She can cooks.','El verbo va solo: <b>cook</b>.']),'She <b>can cook</b>.'),
   Q1('ask',hoy('¿Cómo se dice «¿Me puedes ayudar?»?'),op('Can you help me?',['Do you can help me?','can no necesita do.'],['You can help me?','<b>Can</b> va al inicio.']),'<b>Can you</b> help me?')]
 ],
 test:[
  G1('can',{ctx:fig('EX-08','🥋'),s:'Giuliana can ___ karate.'},op('do',['does','Después de can va el verbo solo: <b>do</b>.'],['to do','Después de can no va to.']),'can + <b>do</b>.',{tr:'Giuliana sabe karate.'}),
  G1('cant',{s:'A dog ___ read.'},op('can’t',['can','¡Los perros no leen! <b>can’t</b>.'],['isn’t','La habilidad: <b>can’t</b>.']),'no puede → <b>can’t</b>.',{tr:'Un perro no puede leer.'}),
  G1('ask',{s:'___ they speak English?'},op('Can',['Are','<b>speak</b> no lleva ‑ing: <b>Can</b>.'],['Cans','can nunca lleva s.']),'<b>Can</b> they…?',{tr:'¿Ellos saben hablar inglés?'}),
  G1('vs',hoy('Elige la oración correcta.'),op('He can play the guitar.',['He can plays the guitar.','El verbo va solo: <b>play</b>.'],['He can to play the guitar.','No va <b>to</b>.']),'can + <b>play</b>.'),
  G1('ask',{q:F('Can Joe teach English?')},op('Yes, he can.',['Yes, he cans.','can nunca lleva s.'],['Yes, he does.','Preguntan con <b>Can</b>: he <b>can</b>.']),'Yes, he <b>can</b>.',{ctx:fig('P-08','🧑‍🏫'),tr:'¿Joe sabe enseñar inglés?'}),
  R1('cant',{ctx:()=>tableCtx('¿Qué saben hacer?',['','swim','cook'],[['Yoel','✅','❌'],['Ariela','❌','✅']]),q:F('Según la tabla, ¿qué es verdad?')},op('Yoel can’t cook.',['Ariela can swim.','Ariela tiene ❌ en swim.'],['Yoel can’t swim.','Yoel tiene ✅ en swim.']),'Yoel ❌ cook → <b>can’t</b> cook.'),
  R1('ask',{ctx:()=>noteCtx('📦 Una caja pesada','No puedes levantar una caja. Joe está cerca.'),q:F('¿Qué le dices?')},op('Can you help me, please?',['Can I help you?','Eso ofrece ayuda. Tú la necesitas: Can <b>you</b> help <b>me</b>?'],['Do you help me?','Para pedir algo: <b>Can</b> you…?']),'pedir ayuda → <b>Can you help me?</b>'),
  R1('can',oye('Yoel can swim.','Escucha. ¿Qué sabe hacer Yoel?'),opi(['AH-08','Nadar'],['AH-02','Cantar','Escuchaste <b>swim</b> = nadar. Cantar es <b>sing</b>.']),'<b>can swim</b> = sabe nadar.')
 ],
 tags:{esp:[F('saber y poder'),0],can:[F('can + verbo solo'),1],cant:[F('can’t'),1],ask:[F('Can you…?'),2],vs:[F('sin s, sin to, sin do'),3]},
 matome:()=>tarjetas([{id:'AH-08',em:'🏊',w:'He <b>can</b> swim.',tr:'sabe nadar',say:'Yoel can swim.'},{id:'DP-08',em:'📦',w:'She <b>can’t</b> lift it.',tr:'no puede',say:"Lillibella can't lift the box."},{id:'DP-02',em:'🚲',w:'<b>Can</b> she ride a bike?',tr:'Yes, she can.',say:'Can Giuliana ride a bike? Yes, she can.'},{em:'🙋',w:'<b>Can</b> you help me?',tr:'pedir ayuda',say:'Can you help me?'}])+ojo('<span class="no">He cans</span> · <span class="no">can to swim</span> · <span class="no">Do you can</span>')+enRes('sin s','sin to','sin do')+neuro('di 3 cosas que sabes hacer: <b>I can</b>…')
};

