/* Pre-A1 · m5 */
LEVELS.psq={key:'psq',label:'Pre-A1 · M5',topic:'Do you…? Does he…?',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Do…?')},{name:F('Does…?')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Preguntar solo con la voz',html:lines(['En español, la pregunta y la respuesta pueden tener <b>las mismas palabras</b>.'])+
     tarjetasUno([{id:'PR-01',em:'🍉',w:'Te gusta la sandía.',tr:'lo afirmo'},{id:'PR-01',em:'🍉',w:'<b>¿</b>Te gusta la sandía<b>?</b>',tr:'pregunto: cambia la voz'}]),
     rec:'Solo cambia la <b>voz</b> y los signos ¿?'}),
   ()=>({t:'El inglés avisa al inicio',html:lines(['El inglés pone un ayudante <b>al comienzo</b>.','Es el mismo de don’t: <span class="k">do</span> o <span class="k">does</span>.'])+
     formula([{t:'¿Te gusta…?',s:'español'},'→',{t:'<em>Do</em> you like…?',s:'inglés',res:1}])+
     neuro('<b>Do</b> es como el signo «¿». Avisa: ¡viene una pregunta!'),
     rec:'<b>Do</b> y <b>Does</b> no se traducen.',res:['Do…?','Does…?']})],
  [()=>({t:'Do you…? Do they…?',html:formula([{t:'<em>Do</em>'},'+',{t:'you'},'+',{t:'like'},'+',{t:'…?'}])+
     dlg([{id:'adelaida',en:'<b>Do</b> you like watermelon?',es:'¿Te gusta la sandía?'},{id:'yoel',me:1,en:'Yes, I <b>do</b>.',es:'Sí.'}])+`<div class="fig1">${stk('PR-01','🍉')}</div>`,
     rec:'I, you, we, they → <b>Do</b>…?'}),
   ()=>({t:'La respuesta corta',html:dlg([{id:'joe',en:'<b>Do</b> they like spiders?',es:'¿A ellas les gustan las arañas?'},{id:'ariela',me:1,en:'No, they <b>don’t</b>.',es:'No.'}])+`<div class="fig1">${stk('PR-03','🕷️')}</div>`+
     ojo('se responde con el ayudante: <span class="no">Yes, I like.</span> → Yes, I <b>do</b>.'),
     rec:'Yes, I <b>do</b>. · No, I <b>don’t</b>.',res:['Do you…?','Yes, I do.','No, I don’t.']})],
  [()=>({t:'Does he…? Does she…?',html:formula([{t:'<em>Does</em>'},'+',{t:'Joe'},'+',{t:'play'},'+',{t:'…?'}])+
     dlg([{id:'giuliana',en:'<b>Does</b> Joe play the guitar?',es:'¿Joe toca la guitarra?'},{id:'yoel',me:1,en:'Yes, he <b>does</b>.',es:'Sí.'}])+`<div class="fig1">${stk('PR-02','🎸')}</div>`,
     rec:'he, she, it → <b>Does</b>…?'}),
   ()=>({t:'La s vuelve a mudarse',html:lines(['La <b>s</b> está en Do<b>es</b>. El verbo queda <b>solo</b>.'])+
     tarjetasUno([{id:'PR-02',em:'🎸',w:'He play<b>s</b>. → Do<b>es</b> he play?',tr:'Él toca. → ¿Él toca?',say:'He plays. Does he play?'},{id:'EX-09',em:'🐱',w:'She <b>has</b> a cat. → Does she <b>have</b> a cat?',tr:'Tiene un gato. → ¿Tiene un gato?',say:'She has a cat. Does she have a cat?'}])+
     ojo('<span class="no">Does he plays?</span> → Does he <b>play</b>?'),
     rec:'Does + verbo <b>sin s</b>',res:['Does he…?','Yes, he does.','No, she doesn’t.']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El inicio','«¿Hablas inglés?»','solo la voz','<b>Do</b> you speak English?','empieza con Do','Do you speak English?')+vsRow('2 · Responder','«Sí, me gusta.»','repite el verbo','Yes, I <b>do</b>.','repite el ayudante','Yes, I do.')+vsRow('3 · Con be','«¿Eres profesor?»','','<b>Are</b> you a teacher?','con be no va do','Are you a teacher?')+
     ojo('<span class="no">Do you are a teacher?</span> → <b>Are</b> you a teacher?'),
     rec:'verbo → <b>Do, Does</b> · ser, estar → <b>Are, Is</b>',res:['Do you like…?','Are you…?']})]
 ],
 stepQ:[
  [Q1('esp',hoy('En español, ¿qué cambia para preguntar?'),op('La voz y los signos ¿?',['Se agrega una palabra al inicio','Eso hace el inglés, con <b>Do</b>. En español cambia la <b>voz</b>.']),'Cambia la <b>voz</b>.'),
   Q1('esp',hoy('¿Qué hace «Do» al inicio?'),op('Avisa que es una pregunta',['Significa «hacer»','Aquí no se traduce. Solo <b>avisa</b> que viene una pregunta.']),'<b>Do</b> avisa: pregunta.'),
   Q1('esp',hoy('¿Cómo empieza «¿Te gusta el café?» en inglés?'),op('Do you…?',['You do…?','El ayudante va <b>al inicio</b>.'],['You like…?','Falta el ayudante al inicio: <b>Do</b> you like…?']),'<b>Do you</b> like…?')],
  [Q1('do',{ctx:fig('PR-01','🍉'),s:'___ you like watermelon?'},op('Do',['Are','<b>like</b> es un verbo: va con <b>Do</b>.'],['Does','<b>Does</b> es para he, she, it.']),'you + verbo → <b>Do</b>.',{tr:'¿Te gusta la sandía?'}),
   Q1('short',{ctx:fig('PR-03','🕷️'),q:F('Do they like spiders?')},op('No, they don’t.',['No, they aren’t.','Preguntan con <b>Do</b>: respondes con <b>don’t</b>.'],['Yes, they do.','Mira sus caras: ¡están asustadas!']),'Do they…? → No, they <b>don’t</b>.',{tr:'¿Les gustan las arañas?'}),
   {type:'chips',tag:'do',q:F('Arma la pregunta: «¿Juegas fútbol?»'),chunks:['Do','you','play','soccer'],ans:'Do you play soccer',punct:'?',why:F('<b>Do</b> + you + verbo.')}],
  [Q1('does',{ctx:fig('PR-02','🎸'),s:'___ Joe play the guitar?'},op('Does',['Do','Joe = he: <b>Does</b>.'],['Is','<b>play</b> es un verbo: va con <b>Does</b>.']),'he → <b>Does</b>.',{tr:'¿Joe toca la guitarra?'}),
   Q1('sins',{ctx:fig('EX-09','🐱'),s:'Does Lillibella ___ a cat?'},op('have',['has','La s ya está en Does: <b>have</b>.'],['haves','Con Does, el verbo va solo: <b>have</b>.']),'Does + <b>have</b>.',{tr:'¿Lillibella tiene un gato?'}),
   Q1('short',hoy('«Does Adelaida work?» Sí. ¿Qué respondes?'),op('Yes, she does.',['Yes, she do.','she → <b>does</b>.'],['Yes, she is.','Preguntan con <b>Does</b>: respondes con <b>does</b>.']),'Does she…? → Yes, she <b>does</b>.')],
  [Q1('vs',hoy('¿Cómo se dice «¿Hablas inglés?»?'),op('Do you speak English?',['You speak English?','Falta <b>Do</b> al inicio.'],['Are you speak English?','<b>speak</b> es un verbo: <b>Do</b> you…?']),'<b>Do</b> you speak…?'),
   Q1('be',hoy('¿Cómo se dice «¿Eres estudiante?»?'),op('Are you a student?',['Do you a student?','«Eres» es <b>are</b>: <b>Are</b> you…?'],['Do you are a student?','Con are no va Do.']),'ser, estar → <b>Are</b> you…?'),
   Q1('sins',hoy('¿Cuál es correcta?'),op('Does he live here?',['Does he lives here?','La s ya está en Does: <b>live</b>.'],['Do he live here?','he → <b>Does</b>.']),'Does he <b>live</b>…?')]
 ],
 test:[
  G1('do',{s:'___ they study English?'},op('Do',['Does','<b>Does</b> es para he, she, it.'],['Are','<b>study</b> es un verbo: <b>Do</b>.']),'they → <b>Do</b>.',{tr:'¿Ellos estudian inglés?'}),
  G1('does',{s:'___ she drink coffee?'},op('Does',['Do','she → <b>Does</b>.'],['Is','<b>drink</b> es un verbo: <b>Does</b>.']),'she → <b>Does</b>.',{tr:'¿Ella toma café?'}),
  G1('sins',{s:'Does Yoel ___ soccer?'},op('play',['plays','La s ya está en Does.'],['is play','Un solo verbo: <b>play</b>.']),'Does + <b>play</b>.',{tr:'¿Yoel juega fútbol?'}),
  G1('short',{q:F('Do you like English?')},op('Yes, I do.',['Yes, I am.','Preguntan con <b>Do</b>: Yes, I <b>do</b>.'],['Yes, I like.','Responde con el ayudante: Yes, I <b>do</b>.']),'Do you…? → Yes, I <b>do</b>.',{tr:'¿Te gusta el inglés?'}),
  G1('be',{s:'___ you happy?'},op('Are',['Do','<b>happy</b> no es un verbo: <b>Are</b> you happy?'],['Does','<b>happy</b> no es un verbo: <b>Are</b>.']),'¿Estás…? → <b>Are</b> you…?',{tr:'¿Estás feliz?'}),
  R1('short',{ctx:()=>chatCtx('En la cafetería',[{id:'ariela',en:'Do you drink coffee?',es:'¿Tomas café?'}]),q:F('Tú no tomas café. ¿Qué respondes?')},op('No, I don’t.',['No, I’m not.','Preguntan con <b>Do</b>: No, I <b>don’t</b>.'],['No, I doesn’t.','Con I: <b>don’t</b>.']),'No, I <b>don’t</b>.'),
  R1('do',{ctx:()=>noteCtx('🎤 Tu entrevista','Quieres saber si a tu compañero le gusta la música.'),q:F('¿Qué le preguntas?')},op('Do you like music?',['Does you like music?','Con you: <b>Do</b>.'],['Are you like music?','<b>like</b> es un verbo: <b>Do</b> you like…?']),'<b>Do you</b> like…?'),
  R1('does',oye('Does Joe play the guitar? Yes, he does.','Escucha. ¿Qué hace Joe?'),opi(['PR-02','Toca la guitarra'],['RU-05','Camina','Escuchaste <b>play the guitar</b> = tocar la guitarra.']),'Yes, he <b>does</b>.')
 ],
 tags:{esp:[F('preguntar con la voz o con Do'),0],do:[F('Do you…? Do they…?'),1],short:[F('Yes, I do · No, he doesn’t'),1],does:[F('Does he…? Does she…?'),2],sins:[F('Does + verbo sin s'),2],be:[F('Are you…? sin do'),3],vs:[F('la pregunta empieza con Do'),3]},
 matome:()=>tarjetasUno([{id:'PR-01',em:'🍉',w:'<b>Do</b> you like…? — Yes, I <b>do</b>.',tr:'I, you, we, they',say:'Do you like watermelon? Yes, I do.'},{id:'PR-02',em:'🎸',w:'<b>Does</b> Joe play…? — Yes, he <b>does</b>.',tr:'he, she, it',say:'Does Joe play the guitar? Yes, he does.'},{id:'PR-03',em:'🕷️',w:'<b>Do</b> they…? — No, they <b>don’t</b>.',tr:'respuesta con no',say:"Do they like spiders? No, they don't."}])+ojo('<span class="no">Does he plays?</span> → Does he <b>play</b>?')+enRes('Do + you','Does + he','verbo sin s')+neuro('hazle 3 preguntas a alguien: <b>Do you like</b>…?')
};
LEVELS.wh={key:'wh',label:'Pre-A1 · M5',topic:'Wh- questions',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Las palabras','The words')},{name:F('Cómo armarla','How to build it')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Pedir información',html:lines(['Hay preguntas que no se responden con sí o no. Piden un <b>dato</b>.'])+
     tarjetas([{id:'PR-04',em:'🍚',w:'<b>¿Qué</b> comes?'},{id:'EX-07',em:'🏢',w:'<b>¿Dónde</b> trabaja?'},{id:'RU-07',em:'🌙',w:'<b>¿Cuándo</b> duermes?'},{id:'PR-06',em:'🚌',w:'<b>¿Cómo</b> vas?'}]),
     rec:'qué · dónde · cuándo · cómo'}),
   ()=>({t:'La palabra va primero',html:lines(['En los dos idiomas, la palabra de pregunta va <b>al inicio</b>.'])+
     formula([{t:'¿<em>Qué</em> comes?'},'→',{t:'<em>What</em> do you eat?',res:1}])+
     neuro('después de <b>What</b> aparece tu viejo amigo: <b>do</b>.'),
     rec:'palabra + <b>do, does</b> + …',res:['¿qué?','¿dónde?','¿cuándo?','¿cómo?']})],
  [()=>({t:'What · Where · When · How',html:tarjetas([{id:'PR-04',em:'🍚',w:'<b>What</b>',tr:'qué → una cosa',say:'What'},{id:'EX-07',em:'🏢',w:'<b>Where</b>',tr:'dónde → un lugar',say:'Where'},{id:'RU-07',em:'🌙',w:'<b>When</b>',tr:'cuándo → un tiempo',say:'When'},{id:'PR-06',em:'🚌',w:'<b>How</b>',tr:'cómo → una manera',say:'How'}])+
     ex('<b>Who</b> is she?','¿Quién es ella? → una persona'),
     rec:'Mira la <b>respuesta</b>: ¿cosa, lugar, tiempo o persona?'}),
   ()=>({t:'Pregunta y respuesta',html:tarjetasUno([{id:'PR-04',em:'🍚',w:'<b>What</b> do you eat? — I eat rice and fish.',tr:'¿Qué comes? — Como arroz y pescado.',say:'What do you eat? I eat rice and fish.'},{id:'RU-07',em:'🌙',w:'<b>When</b> do you sleep? — At night.',tr:'¿Cuándo duermes? — En la noche.',say:'When do you sleep? At night.'},{id:'PR-06',em:'🚌',w:'<b>How</b> do you go to school? — By bus.',tr:'¿Cómo vas a la escuela? — En bus.',say:'How do you go to school? By bus.'}]),
     rec:'Where y When suenan distinto: escúchalas.',res:['What','Where','When','How','Who']})],
  [()=>({t:'Con do y does',html:formula([{t:'<em>What</em>'},'+',{t:'do'},'+',{t:'you'},'+',{t:'eat?'}])+formula([{t:'<em>Where</em>'},'+',{t:'does'},'+',{t:'she'},'+',{t:'work?'}])+
     tarjetasUno([{id:'GIF-PR-01',em:'🐦',w:'What <b>does</b> the toucan <b>eat</b>? — It eats fruit.',tr:'¿Qué come el tucán? — Come fruta.',say:'What does the toucan eat? It eats fruit.'},{id:'EX-07',em:'🏢',w:'Where <b>does</b> Adelaida <b>work</b>? — In an office.',tr:'¿Dónde trabaja Adelaida? — En una oficina.',say:'Where does Adelaida work? In an office.'}]),
     rec:'palabra + <b>do, does</b> + quién + verbo'}),
   ()=>({t:'Con be no hay do',html:tarjetasUno([{id:'LU-07',em:'🐱',w:'Where <b>is</b> the cat?',tr:'¿Dónde está el gato?',say:'Where is the cat?'},{em:'🙋',w:'What <b>is</b> your name?',tr:'¿Cuál es tu nombre?',say:'What is your name?'},{em:'🎂',w:'When <b>is</b> your birthday?',tr:'¿Cuándo es tu cumpleaños?',say:'When is your birthday?'}])+
     ojo('es, está → <b>is</b>, are. Otro verbo → <b>do</b>, does.'),
     rec:'Where <b>is</b> he? · Where <b>does</b> he work?',res:['What do you…?','Where does she…?','Where is…?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El ayudante','«¿Qué comes?»','sin ayudante','What <b>do</b> you eat?','con do','What do you eat?')+vsRow('2 · Tu nombre','«¿<b>Cuál</b> es tu nombre?»','cuál','<b>What</b> is your name?','what, no which','What is your name?')+vsRow('3 · Tu edad','«¿<b>Cuántos</b> años tienes?»','tener','<b>How old</b> are you?','con be','How old are you?')+
     ojo('<span class="no">Where you live?</span> → Where <b>do</b> you live?'),
     rec:'No olvides <b>do</b> o <b>does</b>.',res:['Where do you live?','How old are you?']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«¿___ vives? — En Lima.»'),op('Dónde',['Cuándo','La respuesta es un lugar: <b>dónde</b>.'],['Qué','La respuesta es un lugar: <b>dónde</b>.']),'lugar → <b>dónde</b>.'),
   Q1('esp',hoy('¿Cuál pide un dato, no un sí o un no?'),op('¿Qué comes?',['¿Comes arroz?','Esa se responde con sí o no.']),'<b>¿Qué…?</b> pide un dato.'),
   Q1('esp',hoy('En inglés, ¿dónde va la palabra de pregunta?'),op('Al inicio',['Al final','Va <b>al inicio</b>, igual que en español.']),'<b>What</b> do you eat?')],
  [Q1('word',{ctx:fig('RU-07','🌙'),s:'___ do you sleep? — At night.'},op('When',['Where','<b>At night</b> es un tiempo: <b>When</b>. Where es dónde.'],['What','<b>At night</b> es un tiempo: <b>When</b>.']),'tiempo → <b>When</b>.',{tr:'¿Cuándo duermes? — En la noche.'}),
   Q1('word',{ctx:fig('PR-06','🚌'),s:'___ do you go to school? — By bus.'},op('How',['When','<b>By bus</b> dice de qué manera: <b>How</b>.'],['Who','<b>Who</b> es quién. La manera: <b>How</b>.']),'manera → <b>How</b>.',{tr:'¿Cómo vas a la escuela? — En bus.'}),
   Q1('word',hoy('«¿Quién?» es…'),op('Who',['How','<b>How</b> es cómo.'],['Where','<b>Where</b> es dónde.']),'persona → <b>Who</b>.')],
  [Q1('build',{ctx:fig('PR-05','🐦'),s:'What ___ the toucan eat?'},op('does',['do','the toucan = it: <b>does</b>.'],['is','<b>eat</b> es un verbo: <b>does</b>.']),'it → <b>does</b>.',{tr:'¿Qué come el tucán?'}),
   {type:'chips',tag:'build',q:F('Arma la pregunta: «¿Dónde trabaja Adelaida?»'),ctx:fig('EX-07','🏢'),chunks:['Where','does','Adelaida','work'],ans:'Where does Adelaida work',punct:'?',why:F('Where + <b>does</b> + quién + verbo.')},
   Q1('be',{s:'Where ___ my book?'},op('is',['does','«¿Dónde <b>está</b>?» = Where <b>is</b>.'],['do','«¿Dónde <b>está</b>?» = Where <b>is</b>.']),'está → <b>is</b>.',{tr:'¿Dónde está mi libro?'})],
  [Q1('vs',hoy('¿Cómo se dice «¿Dónde vives?»?'),op('Where do you live?',['Where you live?','Falta <b>do</b>.'],['Where are you live?','<b>live</b> es un verbo: va con <b>do</b>.']),'Where <b>do</b> you live?'),
   Q1('vs',hoy('¿Cómo se dice «¿Cuántos años tienes?»?'),op('How old are you?',['How many years do you have?','Es traducción palabra por palabra. En inglés: <b>How old are you?</b>'],['How old do you have?','La edad va con be: How old <b>are</b> you?']),'edad → <b>How old are you?</b>'),
   Q1('vs',hoy('¿Cómo se dice «¿Cuál es tu nombre?»?'),op('What is your name?',['Which is your name?','Con el nombre usamos <b>What</b>.'],['What do your name?','«es» = <b>is</b>.']),'<b>What</b> is your name?')]
 ],
 test:[
  G1('word',{s:'___ do you live? — In Tingo María.'},op('Where',['When','<b>Tingo María</b> es un lugar: <b>Where</b>.'],['Who','<b>Who</b> es para personas.']),'lugar → <b>Where</b>.',{tr:'¿Dónde vives? — En Tingo María.'}),
  G1('word',{ctx:fig('PR-04','🍚'),s:'___ do you eat? — Rice and fish.'},op('What',['How','<b>Rice and fish</b> son cosas: <b>What</b>.'],['Where','<b>Rice and fish</b> son cosas: <b>What</b>.']),'cosa → <b>What</b>.',{tr:'¿Qué comes? — Arroz y pescado.'}),
  G1('build',{s:'When ___ she study?'},op('does',['do','she → <b>does</b>.'],['is','<b>study</b> es un verbo: <b>does</b>.']),'she → <b>does</b>.',{tr:'¿Cuándo estudia ella?'}),
  G1('build',{s:'What does he ___?'},op('drink',['drinks','La s ya está en does.'],['is drink','Un solo verbo: <b>drink</b>.']),'does + verbo <b>sin s</b>.',{tr:'¿Qué toma él?'}),
  G1('be',{s:'When ___ your birthday?'},op('is',['does','«¿Cuándo <b>es</b>?» = When <b>is</b>.'],['do','«¿Cuándo <b>es</b>?» = When <b>is</b>.']),'es → <b>is</b>.',{tr:'¿Cuándo es tu cumpleaños?'}),
  R1('word',{ctx:()=>chatCtx('Una nueva compañera',[{id:'giuliana',en:'Where do you live?',es:'¿Dónde vives?'}]),q:F('¿Qué respondes?')},op('In Tingo María.',['At 7:00.','<b>Where</b> pide un lugar, no una hora.'],['Yes, I do.','<b>Where</b> pide un lugar, no un sí.']),'Where → un <b>lugar</b>.'),
  R1('vs',{ctx:()=>noteCtx('📋 Formulario','Name: Yoel<br>Age: ___<br>City: Tingo María'),q:F('Falta la edad de Yoel. ¿Qué le preguntas?')},op('How old are you?',['How are you?','Eso pregunta cómo está. La edad: <b>How old</b>.'],['What is your name?','El nombre ya está: Yoel.']),'Age → <b>How old</b> are you?'),
  R1('build',oye('What does the toucan eat?','Escucha la pregunta. ¿Cuál es la respuesta?'),op('It eats fruit.',['In the tree.','Preguntaron <b>What</b> = qué, no dónde.'],['At night.','Preguntaron <b>What</b> = qué, no cuándo.']),'What does… eat? → <b>fruit</b>.')
 ],
 tags:{esp:[F('preguntas que piden un dato'),0],word:[F('What, Where, When, How, Who'),1],build:[F('palabra + do, does'),2],be:[F('Where is…? sin do'),2],vs:[F('How old are you? y What is your name?'),3]},
 matome:()=>tarjetas([{id:'PR-04',em:'🍚',w:'<b>What</b>',tr:'qué · cosa',say:'What do you eat?'},{id:'EX-07',em:'🏢',w:'<b>Where</b>',tr:'dónde · lugar',say:'Where does Adelaida work?'},{id:'RU-07',em:'🌙',w:'<b>When</b>',tr:'cuándo · tiempo',say:'When do you sleep?'},{id:'PR-06',em:'🚌',w:'<b>How</b>',tr:'cómo · manera',say:'How do you go to school?'},{em:'👤',w:'<b>Who</b>',tr:'quién · persona',say:'Who is she?'}])+formula([{t:'<em>Where</em>'},'+',{t:'do'},'+',{t:'you'},'+',{t:'live?'}])+ojo('<span class="no">Where you live?</span> → Where <b>do</b> you live?')+enRes('What','Where','When','How','Who')+neuro('entrevista a alguien con 3 preguntas.')
};

