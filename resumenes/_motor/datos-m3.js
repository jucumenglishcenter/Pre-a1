/* Pre-A1 · m3 */
LEVELS.there={key:'there',label:'Pre-A1 · M3',topic:'There is, there are',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('there is · there are')},{name:F('No hay y ¿hay?','No and questions')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'«Hay»: una sola palabra',html:lines(['Para decir que algo existe en un lugar usamos <span class="k">hay</span>.','No cambia: sirve para uno y para muchos.'])+
     tarjetas([{id:'LU-01',em:'🌳',w:'<b>Hay</b> un árbol.',tr:'uno'},{id:'LU-02',em:'🐦',w:'<b>Hay</b> tres pájaros.',tr:'varios'}]),
     rec:'uno o varios → <b>hay</b>'}),
   ()=>({t:'«Hay» no es «está»',html:tarjetasUno([{id:'LU-01',em:'🌳',w:'<b>Hay</b> un árbol en el parque.',tr:'digo que existe'},{id:'P-05',em:'🛋️',w:'Joe <b>está</b> en casa.',tr:'digo dónde está alguien que ya conozco'}])+
     neuro('si puedes decir «hay», en inglés será <b>there is</b> o <b>there are</b>.'),
     rec:'existe → <b>hay</b> · dónde → <b>está</b>',res:['hay','está']})],
  [()=>({t:'Uno: there is · Varios: there are',html:tarjetasUno([{id:'LU-01',em:'🌳',w:'<b>There is</b> a tree in the park.',tr:'Hay un árbol en el parque.',say:'There is a tree in the park.'},{id:'LU-02',em:'🐦',w:'<b>There are</b> three birds.',tr:'Hay tres pájaros.',say:'There are three birds.'}])+
     ojo('mira <b>cuántos</b> hay. En español no importaba. En inglés, sí.'),
     rec:'uno → <b>there is</b> · varios → <b>there are</b>'}),
   ()=>({t:'La forma corta',html:formula([{t:'There is'},'=',{t:'<em>There’s</em>',res:1}])+
     tarjetas([{id:'P-03',em:'🐶',w:'<b>There’s</b> a dog.',tr:'Hay un perro.',say:"There's a dog."},{id:'OB-02',em:'☂️',w:'<b>There’s</b> an umbrella.',tr:'Hay un paraguas.',say:"There's an umbrella."}])+
     ex('<b>There are</b> two boxes.','Hay dos cajas.')+lines(['<b>There are</b> no se acorta al escribir.']),
     rec:'There’s + <b>a, an</b> · There are + <b>two, three…</b>',res:['There’s a…','There are two…']})],
  [()=>({t:'Para decir «no hay»',html:tarjetasUno([{id:'LU-03',em:'🚲',w:'There <b>isn’t</b> a car. There is a bike.',tr:'No hay un auto. Hay una bicicleta.',say:"There isn't a car. There is a bike."},{em:'📭',w:'There <b>aren’t</b> two letters. There is one.',tr:'No hay dos cartas. Hay una.',say:"There aren't two letters. There is one."}]),
     rec:'uno → <b>there isn’t</b> · varios → <b>there aren’t</b>'}),
   ()=>({t:'Para preguntar «¿hay?»',html:formula([{t:'There <em>is</em>…'},'→',{t:'<em>Is</em> there…?',res:1}])+
     dlg([{id:'ariela',en:'<b>Is there</b> a river?',es:'¿Hay un río?'},{id:'yoel',me:1,en:'Yes, <b>there is</b>.',es:'Sí.'}])+`<div class="fig1">${stk('LU-04','🏞️')}</div>`+
     dlg([{id:'joe',en:'<b>Are there</b> two trees?',es:'¿Hay dos árboles?'},{id:'lillibella',me:1,en:'No, <b>there aren’t</b>.',es:'No.'}]),
     rec:'<b>Is there</b> a…? · <b>Are there</b> two…?',res:['there isn’t','Is there…?','Yes, there is.']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Hay','«Hay» uno, «hay» dos','no cambia','<b>is</b> · <b>are</b>','cambia según cuántos','There is one. There are two.')+vsRow('2 · No uses «have»','«Hay un perro.»','','<b>There is</b> a dog.','existe: there is','There is a dog.')+vsRow('3 · Preguntar','«¿Hay un río?»','mismo orden','<b>Is there</b> a river?','da la vuelta','Is there a river?')+
     ojo('<span class="no">Have a dog in the park.</span> → <b>There is</b> a dog in the park.'),
     rec:'Hay = <b>there is</b> o <b>there are</b>.',res:['uno → is','varios → are']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«___ dos perros en el parque.»'),op('Hay',['Hayn','<b>hay</b> no cambia, aunque sean varios.'],['Está','«está» dice dónde está alguien. Para decir que existen: <b>hay</b>.']),'uno o varios → <b>hay</b>.'),
   Q1('esp',hoy('¿En cuál digo que algo existe?'),op('Hay un río.',['Joe está en casa.','Ahí digo <b>dónde</b> está Joe.'],['Ella es Adelaida.','Ahí digo <b>quién</b> es.']),'existe → <b>hay</b>.'),
   Q1('esp',hoy('En español, ¿«hay» cambia si son varios?'),op('No, es igual',['Sí, cambia','Decimos «hay uno» y «hay diez»: no cambia. En inglés, sí.']),'<b>hay</b> no cambia.')],
  [Q1('isare',{ctx:fig('LU-02'),s:'There ___ three birds.'},op('are',['is','Son tres: <b>are</b>.'],['am','<b>am</b> es solo para I.']),'tres → there <b>are</b>.',{tr:'Hay tres pájaros.'}),
   Q1('isare',{ctx:fig('LU-01'),s:'There ___ a tree.'},op('is',['are','Es un solo árbol: <b>is</b>.'],['have','Para «hay» no se usa have: there <b>is</b>.']),'uno → there <b>is</b>.',{tr:'Hay un árbol.'}),
   Q1('isare',oye('There are two boxes.'),opi(['OB-04','Dos cajas'],['LU-07','Una caja','Escuchaste <b>there are two</b> = hay dos.']),'<b>There are two boxes</b> = Hay dos cajas.')],
  [Q1('neg',{ctx:fig('LU-03'),s:'There ___ a car.'},op('isn’t',['aren’t','<b>a car</b> es uno solo: <b>isn’t</b>.'],['no is','El «no» va después: <b>isn’t</b>.']),'No hay un auto → there <b>isn’t</b> a car.',{tr:'No hay un auto.'}),
   Q1('ask',{ctx:fig('LU-04'),q:F('Is there a river?')},op('Yes, there is.',['Yes, it is.','Te preguntan con <b>is there</b>: respondes con <b>there is</b>.'],['No, there isn’t.','Mira el dibujo: sí hay un río.']),'Is there…? → Yes, <b>there is</b>.',{tr:'¿Hay un río?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Hay un perro?»'),chunks:['Is','there','a dog'],ans:'Is there a dog',punct:'?',why:F('Primero <b>Is</b>, después <b>there</b>.')}],
  [Q1('vs',hoy('¿Cómo se dice «Hay un gato»?'),op('There is a cat.',['Have a cat.','«Hay» no es have: <b>There is</b>.'],['Is a cat.','Falta <b>There</b>: There is a cat.']),'Hay → <b>There is</b>.'),
   Q1('vs',hoy('¿Cómo se dice «Hay cuatro libros»?'),op('There are four books.',['There is four books.','Son cuatro: <b>are</b>.'],['There are four book.','Son varios: book<b>s</b>.']),'cuatro → There <b>are</b> four book<b>s</b>.'),
   Q1('ask',hoy('¿Cómo preguntas «¿Hay dos parques?»?'),op('Are there two parks?',['There are two parks?','Da la vuelta: <b>Are there</b>…?'],['Is there two parks?','Son dos: <b>Are</b> there…?']),'dos → <b>Are there</b>…?')]
 ],
 test:[
  G1('isare',{s:'There ___ an umbrella.'},op('is',['are','<b>an umbrella</b> es uno: <b>is</b>.'],['has','«Hay» es there <b>is</b>.']),'uno → <b>is</b>.',{tr:'Hay un paraguas.'}),
  G1('isare',{ctx:fig('OB-05'),s:'There ___ two babies.'},op('are',['is','Son dos: <b>are</b>.'],['be','Se usa la forma <b>are</b>.']),'dos → <b>are</b>.',{tr:'Hay dos bebés.'}),
  G1('neg',{s:'There ___ three dogs. There are two.'},op('aren’t',['isn’t','<b>three dogs</b> son varios: <b>aren’t</b>.'],['not are','El not va después: <b>aren’t</b>.']),'varios → <b>aren’t</b>.',{tr:'No hay tres perros. Hay dos.'}),
  G1('ask',{s:'___ there a park?'},op('Is',['Are','<b>a park</b> es uno: <b>is</b>.'],['Have','«¿Hay?» es <b>Is there</b>…?']),'<b>Is there</b> a…?',{tr:'¿Hay un parque?'}),
  G1('vs',hoy('Elige la oración correcta.'),op('There are three birds.',['There is three birds.','Son tres: <b>are</b>.'],['Are three birds.','Falta <b>There</b>.']),'<b>There are</b> three birds.'),
  R1('isare',{ctx:()=>noteCtx('🏨 Hotel Río','2 parks · 1 river · 1 market'),q:F('Según el anuncio, ¿qué hay cerca del hotel?')},op('There are two parks.',['There are two rivers.','Dice <b>1 river</b>: There is one river.'],['There is a school.','El anuncio no habla de una escuela.']),'2 parks → <b>There are</b> two parks.'),
  R1('ask',{ctx:()=>chatCtx('Un mensaje de Giuliana',[{id:'giuliana',en:'Is there a park in Tingo María?',es:'¿Hay un parque en Tingo María?'}]),q:F('Sí hay. ¿Qué respondes?')},op('Yes, there is.',['Yes, there are.','<b>a park</b> es uno: there <b>is</b>.'],['Yes, is.','Falta <b>there</b>: Yes, there is.']),'Is there…? → <b>Yes, there is.</b>'),
  R1('neg',oye("There isn't a car. There is a bike."),opi(['LU-03','Una bicicleta'],['PR-06','Un bus','Escuchaste <b>there is a bike</b> = hay una bicicleta.']),'<b>There is a bike</b> = Hay una bicicleta.')
 ],
 tags:{esp:[F('«hay» en español'),0],isare:[F('there is · there are'),1],neg:[F('there isn’t · there aren’t'),2],ask:[F('Is there…? Are there…?'),2],vs:[F('hay no es have'),3]},
 matome:()=>tarjetas([{id:'LU-01',em:'🌳',w:'<b>There is</b> a tree.',tr:'uno',say:'There is a tree.'},{id:'LU-02',em:'🐦',w:'<b>There are</b> three birds.',tr:'varios',say:'There are three birds.'},{id:'LU-03',em:'🚲',w:'There <b>isn’t</b> a car.',tr:'no hay',say:"There isn't a car."},{id:'LU-04',em:'🏞️',w:'<b>Is there</b> a river?',tr:'Yes, there is.',say:'Is there a river? Yes, there is.'}])+ojo('«hay» no es <b>have</b>: <span class="no">Have a dog</span> → <b>There is</b> a dog.')+enRes('uno → is','varios → are','Is there…?')+neuro('mira tu cuarto y di 3 cosas con <b>There is</b> o <b>There are</b>.')
};

LEVELS.the={key:'the',label:'Pre-A1 · M3',topic:'The',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Una sola palabra: the','One word: the')},{name:F('¿a o the?','a or the?')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'el · la · los · las',html:lines(['Estas palabras hablan de algo que <b>ya sabemos</b> cuál es.'])+
     tarjetas([{id:'LU-05',em:'🚪',w:'<b>la</b> puerta'},{id:'PL-07',em:'☀️',w:'<b>el</b> sol'},{em:'📚',w:'<b>los</b> libros'},{em:'🌸',w:'<b>las</b> flores'}]),
     rec:'el · la · los · las = ya sabemos <b>cuál</b>'}),
   ()=>({t:'¿«un» o «el»?',html:lines(['La primera vez decimos <span class="k">un</span>.','Después ya lo conocemos y decimos <span class="k">el</span>.'])+
     tarjetasUno([{id:'P-03',em:'🐶',w:'Hay <b>un</b> perro.',tr:'primera vez: no lo conocías'},{id:'P-03',em:'🐶',w:'<b>El</b> perro es marrón.',tr:'ya sabes cuál'}]),
     rec:'primera vez → <b>un</b> · ya lo conozco → <b>el</b>',res:['un · una','el · la · los · las']})],
  [()=>({t:'el, la, los, las = the',html:neuro('cuatro palabras en español, <b>una sola</b> en inglés. ¡Nunca cambia!')+
     tarjetas([{id:'LU-05',em:'🚪',w:'<b>the</b> door',tr:'la puerta',say:'the door'},{id:'PL-07',em:'☀️',w:'<b>the</b> sun',tr:'el sol',say:'the sun'},{em:'📚',w:'<b>the</b> books',tr:'los libros',say:'the books'},{em:'🌸',w:'<b>the</b> flowers',tr:'las flores',say:'the flowers'}]),
     rec:'uno o varios → <b>the</b>'}),
   ()=>({t:'Cuándo se usa',html:tarjetasUno([{id:'LU-06',em:'🌕',w:'<b>The</b> moon is yellow.',tr:'La luna es amarilla. (solo hay una)',say:'The moon is yellow.'},{id:'LU-05',em:'🚪',w:'<b>The</b> door is open.',tr:'La puerta está abierta. (los dos la vemos)',say:'The door is open.'},{id:'PL-07',em:'☀️',w:'<b>The</b> sun is in <b>the</b> sky.',tr:'El sol está en el cielo. (solo hay uno)',say:'The sun is in the sky.'}]),
     rec:'solo hay uno · los dos sabemos cuál → <b>the</b>',res:['the moon','the door','the books']})],
  [()=>({t:'Primero a, después the',html:tarjetasUno([{id:'P-03',em:'🐶',w:'There is <b>a</b> dog.',tr:'Hay un perro. (primera vez)',say:'There is a dog.'},{id:'P-03',em:'🐶',w:'<b>The</b> dog is brown.',tr:'El perro es marrón. (ya lo conoces)',say:'The dog is brown.'}])+
     ex('This is <b>a</b> book. <b>The</b> book is blue.','Este es un libro. El libro es azul.'),
     rec:'primera vez → <b>a</b> · segunda vez → <b>the</b>'}),
   ()=>({t:'Una pregunta te ayuda',html:lines(['Pregúntate: ¿la otra persona <b>sabe cuál</b> es?'])+
     tarjetas([{em:'🤷',w:'No sabe cuál → <b>a · an</b>',tr:'a dog = cualquier perro'},{em:'👉',w:'Sabe cuál → <b>the</b>',tr:'the dog = ese perro'}])+
     ojo('con varios, <b>a</b> desaparece, pero <b>the</b> se queda: <b>the</b> dogs.'),
     rec:'¿Sabe cuál? Sí → <b>the</b> · No → <b>a, an</b>',res:['a dog','the dog','the dogs']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Una palabra','«el» · «la» · «los» · «las»','cuatro','<b>the</b>','una sola','the')+vsRow('2 · Nombres','«<b>El</b> profesor Joe»','con «el»','<b>Teacher Joe</b>','sin the','Teacher Joe')+vsRow('3 · Con dueño','«<b>el</b> libro de Joe»','con «el»','<b>Joe’s</b> book','sin the',"Joe's book")+
     ojo('<span class="no">the my book</span> → <b>my</b> book. Nunca van juntos.'),
     rec:'nombres, my, your, Joe’s → <b>sin the</b>',res:['the = el · la · los · las','my book','Joe']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«Hay un gato. ___ gato es anaranjado.»'),op('El',['Un','Ya sabemos cuál gato: <b>el</b>.'],['Los','Es un solo gato: <b>el</b>.']),'Ya lo conocemos → <b>el</b>.'),
   Q1('esp',hoy('¿Por qué decimos «la luna» y no «una luna»?'),op('Porque solo hay una y todos la conocemos',['Porque está lejos','La distancia no importa. Decimos «la» porque sabemos <b>cuál</b>.']),'Sabemos cuál → <b>la</b>.'),
   Q1('esp',hoy('¿Cuántas palabras tiene el inglés para el, la, los, las?'),op('Una',['Cuatro, igual que el español','En inglés las cuatro son una sola: <b>the</b>.'],['Dos','En inglés las cuatro son una sola: <b>the</b>.']),'Una sola: <b>the</b>.')],
  [Q1('the',{ctx:fig('LU-06'),s:'___ moon is yellow.'},op('The',['A','Solo hay una luna y todos la conocemos: <b>the</b>.'],['An','<b>an</b> va antes de vocal y para algo que no conocemos. Aquí: <b>the</b>.']),'Solo hay una → <b>the</b>.',{tr:'La luna es amarilla.'}),
   Q1('the',hoy('«Las flores» es…'),op('the flowers',['thes flowers','<b>the</b> nunca cambia. La -s va solo en flowers.'],['a flowers','<b>a</b> es para una sola. «Las» es <b>the</b>.']),'las → <b>the</b>.'),
   Q1('the',oye('The door is open.'),opi(['LU-05','Puerta abierta'],['LU-06','Luna','Escuchaste <b>the door</b> = la puerta.']),'<b>The door is open</b> = La puerta está abierta.')],
  [Q1('athe',{ctx:fig('P-03'),s:'There is a dog. ___ dog is brown.'},op('The',['A','Es la segunda vez: ya sabes cuál perro. <b>The</b>.'],['An','<b>dog</b> no empieza con vocal, y ya sabes cuál: <b>The</b>.']),'Segunda vez → <b>the</b>.',{tr:'Hay un perro. El perro es marrón.'}),
   Q1('athe',{ctx:fig('OB-02'),s:'There is ___ umbrella.'},op('an',['the','Es la primera vez que hablas del paraguas: <b>an</b>.'],['a','<b>umbrella</b> empieza con vocal: <b>an</b>.']),'Primera vez + vocal → <b>an</b>.',{tr:'Hay un paraguas.'}),
   Q1('athe',hoy('Tú y tu amigo ven la misma puerta. ¿Qué dices?'),op('The door is open.',['A door is open.','Los dos saben cuál puerta: <b>the</b>.'],['Door is open.','Falta <b>the</b>: The door is open.']),'Los dos saben cuál → <b>the</b>.')],
  [Q1('vs',hoy('¿Cómo se dice «el profesor Joe»?'),op('Teacher Joe',['the teacher Joe','Con nombres de personas no va <b>the</b>.'],['the Joe','Los nombres van solos: <b>Joe</b>.']),'Nombres → <b>sin the</b>.'),
   Q1('vs',hoy('¿Cuál es correcta?'),op('My book is blue.',['The my book is blue.','<b>the</b> y <b>my</b> nunca van juntos.'],['My the book is blue.','<b>my</b> y <b>the</b> nunca van juntos.']),'<b>my</b> book, sin the.'),
   Q1('the',hoy('«Los libros» es…'),op('the books',['the book','Son varios: book<b>s</b>.'],['books the','<b>the</b> va antes: the books.']),'los → <b>the</b> + book<b>s</b>.')]
 ],
 test:[
  G1('the',{ctx:fig('PL-07'),s:'___ sun is yellow.'},op('The',['A','Solo hay un sol: <b>the</b>.'],['—','En inglés también va: <b>The</b> sun.']),'Solo hay uno → <b>the</b>.',{tr:'El sol es amarillo.'}),
  G1('athe',{s:'This is a cat. ___ cat is happy.'},op('The',['A','Es la segunda vez: ya sabes cuál gato. <b>The</b>.'],['An','Ya sabes cuál gato: <b>The</b>.']),'Segunda vez → <b>the</b>.',{tr:'Este es un gato. El gato está feliz.'}),
  G1('athe',{s:'Look! It’s ___ bird.'},op('a',['the','Lo ves por primera vez: <b>a</b> bird.'],['an','<b>bird</b> empieza con b: <b>a</b>.']),'Primera vez → <b>a</b>.',{tr:'¡Mira! Es un pájaro.'}),
  G1('vs',hoy('¿Cuál está bien?'),op('Joe is my teacher.',['The Joe is my teacher.','Los nombres no llevan <b>the</b>.'],['Joe is the my teacher.','<b>the</b> y <b>my</b> no van juntos.']),'Nombres → sin <b>the</b>.'),
  G1('the',hoy('«La puerta» y «las puertas» son…'),op('the door · the doors',['the door · thes doors','<b>the</b> nunca cambia.'],['a door · a doors','«la» y «las» son <b>the</b>.']),'<b>the</b> nunca cambia.'),
  R1('the',{ctx:()=>chatCtx('En la clase',[{id:'joe',en:'The door is open. The window is closed.',es:'La puerta está abierta. La ventana está cerrada.'}]),q:F('¿Qué está abierto?')},op('La puerta',['La ventana','Dice <b>The window is closed</b> = cerrada.'],['Las dos','Solo la puerta está <b>open</b>.']),'<b>The door is open.</b>'),
  R1('athe',{ctx:()=>noteCtx('📖 Una historia corta','There is a girl. There is a cat. ___ girl is Lillibella.'),q:F('¿Qué palabra completa la historia?')},op('The',['A','Ya hablaste de la niña: sabes cuál es. <b>The</b> girl.'],['This','Podría señalarla, pero en una historia la segunda vez va <b>The</b> girl.']),'Ya apareció → <b>The</b> girl.'),
  R1('the',oye('The moon is yellow.'),opi(['LU-06','La luna'],['PL-07','El sol','Escuchaste <b>the moon</b> = la luna. El sol es <b>the sun</b>.']),'<b>the moon</b> = la luna.')
 ],
 tags:{esp:[F('un y el en español'),0],the:[F('the: el, la, los, las'),1],athe:[F('primero a, después the'),2],vs:[F('sin the: nombres y my'),3]},
 matome:()=>tarjetas([{id:'LU-05',em:'🚪',w:'<b>the</b> door',tr:'los dos sabemos cuál',say:'the door'},{id:'LU-06',em:'🌕',w:'<b>the</b> moon',tr:'solo hay una',say:'the moon'},{id:'P-03',em:'🐶',w:'<b>a</b> dog → <b>the</b> dog',tr:'primera vez → ya lo conozco',say:'a dog. the dog.'},{em:'📚',w:'<b>the</b> books',tr:'nunca cambia',say:'the books'}])+ojo('<span class="no">the Joe</span> · <span class="no">the my book</span> → <b>Joe</b> · <b>my</b> book.')+enRes('the = el · la · los · las','¿sabe cuál?')+neuro('mira por la ventana: <b>the sky</b>, <b>the sun</b>, <b>the moon</b>…')
};

LEVELS.prep={key:'prep',label:'Pre-A1 · M3',topic:'Where is it?',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('in · on · under')},{name:F('next to · behind · between')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Decir dónde está algo',html:lines(['Usamos palabras de lugar:','<span class="k">en</span>, <span class="k">debajo de</span>, <span class="k">al lado de</span>, <span class="k">detrás de</span>…'])+
     tarjetas([{id:'LU-09',em:'🐱',w:'<b>debajo de</b> la mesa'},{id:'LU-10',em:'🐱',w:'<b>al lado de</b> la caja'}]),
     rec:'¿Dónde está? → una palabra de <b>lugar</b>'}),
   ()=>({t:'«En» puede confundir',html:lines(['En español, <span class="k">en</span> sirve para dos lugares distintos.'])+
     tarjetas([{id:'LU-07',em:'🐱',w:'<b>en</b> la caja',tr:'adentro'},{id:'LU-08',em:'🐱',w:'<b>en</b> la caja',tr:'encima'}])+
     neuro('el inglés los separa: una palabra para <b>adentro</b> y otra para <b>encima</b>.'),
     rec:'¿adentro o encima? Piénsalo siempre.',res:['en = adentro','en = encima']})],
  [()=>({t:'in · on · under',html:tarjetasUno([{id:'GIF-LU-01',em:'🐱',w:'The cat is <b>in</b> the box.',tr:'dentro de la caja',say:'The cat is in the box.'},{id:'LU-08',em:'🐱',w:'The cat is <b>on</b> the box.',tr:'encima de la caja',say:'The cat is on the box.'},{id:'LU-09',em:'🐱',w:'The cat is <b>under</b> the table.',tr:'debajo de la mesa',say:'The cat is under the table.'}]),
     rec:'adentro → <b>in</b> · encima → <b>on</b> · debajo → <b>under</b>'}),
   ()=>({t:'¿Dónde está? Where…?',html:formula([{t:'<em>Where</em>',s:'¿dónde?'},'+',{t:'is'},'+',{t:'the cat?'}])+
     dlg([{id:'lillibella',en:'<b>Where is</b> my cat?',es:'¿Dónde está mi gato?'},{id:'yoel',me:1,en:'It’s <b>in</b> the box!',es:'¡Está en la caja!'}])+
     dlg([{id:'adelaida',en:'<b>Where are</b> my books?',es:'¿Dónde están mis libros?'},{id:'ariela',me:1,en:'They’re <b>on</b> the table.',es:'Están en la mesa.'}]),
     rec:'uno → <b>Where is</b>…? · varios → <b>Where are</b>…?',res:['in','on','under','Where…?']})],
  [()=>({t:'next to · behind · between',html:tarjetasUno([{id:'LU-10',em:'🐱',w:'The cat is <b>next to</b> the box.',tr:'al lado de la caja',say:'The cat is next to the box.'},{id:'LU-11',em:'🐱',w:'The cat is <b>behind</b> the box.',tr:'detrás de la caja',say:'The cat is behind the box.'},{id:'LU-12',em:'🔴',w:'The ball is <b>between</b> the boxes.',tr:'entre las cajas',say:'The ball is between the boxes.'}])+
     ojo('<b>between</b> necesita <b>dos</b> cosas, una a cada lado.'),
     rec:'al lado → <b>next to</b> · detrás → <b>behind</b> · entre → <b>between</b>'}),
   ()=>({t:'El mapa del gato',html:tarjetas([{id:'LU-07',em:'🐱',w:'<b>in</b>',say:'in'},{id:'LU-08',em:'🐱',w:'<b>on</b>',say:'on'},{id:'LU-09',em:'🐱',w:'<b>under</b>',say:'under'},{id:'LU-10',em:'🐱',w:'<b>next to</b>',say:'next to'},{id:'LU-11',em:'🐱',w:'<b>behind</b>',say:'behind'},{id:'LU-12',em:'🔴',w:'<b>between</b>',say:'between'}]),
     rec:'Tapa las palabras y dilas mirando los dibujos.',res:['next to','behind','between']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · «En»','«en la caja» · «en la mesa»','una palabra','<b>in</b> the box · <b>on</b> the table','adentro o encima','in the box. on the table.')+vsRow('2 · Sin «de»','«al lado <b>de</b>», «debajo <b>de</b>»','con «de»','<b>next to</b>, <b>under</b>','sin «of»','next to. under.')+vsRow('3 · La respuesta','«Está en la caja.»','sin pronombre','<b>It’s</b> in the box.','con it',"It's in the box.")+
     ojo('<span class="no">under of the table</span> → <b>under</b> the table.'),
     rec:'Where is it? → <b>It’s</b> in, on, under…',res:['in ≠ on','under the…','It’s…']})]
 ],
 stepQ:[
  [Q1('esp',{ctx:fig('LU-08'),q:F('«El gato está en la caja.» ¿Dónde está en este dibujo?')},op('Encima',['Adentro','Míralo: está sentado sobre la caja cerrada. Está <b>encima</b>.'],['Debajo','La caja está abajo y el gato arriba: <b>encima</b>.']),'Aquí «en» = <b>encima</b>.'),
   Q1('esp',{ctx:fig('LU-09'),q:F('¿Dónde está el gato?')},op('debajo de la mesa',['encima de la mesa','La mesa está arriba y el gato abajo: <b>debajo</b>.'],['dentro de la mesa','El gato está en el suelo, <b>debajo</b> de la mesa.']),'<b>debajo de</b> la mesa.'),
   Q1('esp',hoy('¿Cómo separa el inglés los dos significados de «en»?'),op('Con dos palabras',['Usa una sola, como en español','El inglés tiene una para adentro y otra para encima: <b>in</b> y <b>on</b>.']),'adentro y encima son <b>dos</b> palabras.')],
  [Q1('p1',{ctx:fig('LU-07'),s:'The cat is ___ the box.'},op('in',['on','<b>on</b> es encima. El gato está adentro: <b>in</b>.'],['under','<b>under</b> es debajo. Está adentro: <b>in</b>.']),'adentro → <b>in</b>.',{tr:'El gato está en la caja.'}),
   Q1('p1',oye('The cat is under the table.'),opi(['LU-09','Debajo'],['LU-08','Encima','Escuchaste <b>under</b> = debajo. Encima es <b>on</b>.'],['LU-07','Adentro','Escuchaste <b>under</b> = debajo. Adentro es <b>in</b>.']),'<b>under</b> = debajo.'),
   Q1('where',{s:'___ is the cat? — It’s on the box.'},op('Where',['What','<b>What</b> es «qué». Preguntas por el lugar: <b>Where</b>.'],['Who','<b>Who</b> es «quién». Preguntas por el lugar: <b>Where</b>.']),'¿Dónde? → <b>Where</b>.',{tr:'¿Dónde está el gato? — Está encima de la caja.'})],
  [Q1('p2',{ctx:fig('LU-11'),s:'The cat is ___ the box.'},op('behind',['next to','<b>next to</b> es al lado. La caja lo tapa: está <b>behind</b>.'],['in','<b>in</b> es adentro. El gato está detrás: <b>behind</b>.']),'detrás → <b>behind</b>.',{tr:'El gato está detrás de la caja.'}),
   Q1('p2',{ctx:fig('LU-12'),s:'The ball is ___ the boxes.'},op('between',['next to','Tiene una caja a cada lado: <b>between</b>.'],['under','<b>under</b> es debajo. Está en el medio: <b>between</b>.']),'en el medio de dos → <b>between</b>.',{tr:'La pelota está entre las cajas.'}),
   Q1('p2',oye('The cat is next to the box.'),opi(['LU-10','Al lado'],['LU-11','Detrás','Escuchaste <b>next to</b> = al lado. Detrás es <b>behind</b>.'],['LU-08','Encima','Escuchaste <b>next to</b> = al lado. Encima es <b>on</b>.']),'<b>next to</b> = al lado.')],
  [Q1('vs',hoy('¿Cómo se dice «El libro está en la mesa»?'),op('The book is on the table.',['The book is in the table.','<b>in</b> es adentro. El libro está encima: <b>on</b>.'],['The book is under the table.','<b>under</b> es debajo.']),'encima → <b>on</b>.'),
   Q1('vs',hoy('¿Cómo se dice «debajo de la mesa»?'),op('under the table',['under of the table','En inglés no va «of»: <b>under the</b> table.'],['under to the table','Solo <b>next</b> lleva to. Aquí: <b>under the</b> table.']),'<b>under</b> + the table.'),
   {type:'chips',tag:'vs',q:F('Responde: «Está al lado de la caja.»'),chunks:['It’s','next to','the box'],ans:'It’s next to the box',punct:'.',why:F('Con pronombre: <b>It’s</b> next to…')}]
 ],
 test:[
  G1('p1',{ctx:fig('LU-08'),s:'The cat is ___ the box.'},op('on',['in','Está encima, no adentro: <b>on</b>.'],['behind','<b>behind</b> es detrás. Está encima: <b>on</b>.']),'encima → <b>on</b>.',{tr:'El gato está encima de la caja.'}),
  G1('p1',{ctx:fig('LU-09'),s:'The cat is ___ the table.'},op('under',['on','<b>on</b> es encima. Está debajo: <b>under</b>.'],['between','<b>between</b> necesita dos cosas. Está debajo: <b>under</b>.']),'debajo → <b>under</b>.',{tr:'El gato está debajo de la mesa.'}),
  G1('p2',{ctx:fig('LU-10'),s:'The cat is ___ the box.'},op('next to',['behind','La caja no lo tapa: está al lado, <b>next to</b>.'],['next','Falta <b>to</b>: next <b>to</b>.']),'al lado → <b>next to</b>.',{tr:'El gato está al lado de la caja.'}),
  G1('p2',oye('The ball is between the boxes.'),opi(['LU-12','En el medio'],['LU-10','Al lado','Escuchaste <b>the ball… between</b> = la pelota, en el medio.']),'<b>between</b> = entre.'),
  G1('where',{s:'___ are my shoes?'},op('Where',['What','Preguntas por el lugar: <b>Where</b>.'],['Who','<b>Who</b> es para personas. Lugar: <b>Where</b>.']),'¿Dónde? → <b>Where</b>.',{tr:'¿Dónde están mis zapatos?'}),
  R1('where',{ctx:()=>chatCtx('WhatsApp de Lillibella',[{id:'lillibella',en:'Where is my cat?',es:'¿Dónde está mi gato?'}])+fig('LU-07')(),q:F('Mira el dibujo. ¿Qué respondes?')},op('It’s in the box.',['It’s on the box.','Está adentro: <b>in</b>.'],['Is in the box.','Falta el pronombre: <b>It</b>’s in the box.']),'<b>It’s in</b> the box.'),
  R1('p2',{ctx:()=>noteCtx('🗺️ Un mensaje','The bank is between the park and the school.'),q:F('¿Qué hay a cada lado del banco?')},op('Un parque y una escuela',['Dos bancos','Hay un solo banco. A los lados: <b>the park</b> y <b>the school</b>.'],['Un río y un parque','Dice <b>the park and the school</b>.']),'<b>between</b> the park <b>and</b> the school.'),
  R1('p1',{ctx:()=>noteCtx('📝 Nota de mamá','Your lunch is on the table. Your bag is under the chair.'),q:F('¿Dónde está tu mochila (bag)?')},op('Debajo de la silla',['Encima de la mesa','Ahí está tu almuerzo (<b>lunch</b>).'],['Encima de la silla','Dice <b>under</b> the chair = debajo.']),'<b>under</b> the chair.')
 ],
 tags:{esp:[F('«en» en español'),0],p1:[F('in · on · under'),1],where:[F('Where is…?'),1],p2:[F('next to · behind · between'),2],vs:[F('in no es on, y sin «of»'),3]},
 matome:()=>tarjetas([{id:'LU-07',em:'🐱',w:'<b>in</b>',tr:'dentro de',say:'in the box'},{id:'LU-08',em:'🐱',w:'<b>on</b>',tr:'encima de',say:'on the box'},{id:'LU-09',em:'🐱',w:'<b>under</b>',tr:'debajo de',say:'under the table'},{id:'LU-10',em:'🐱',w:'<b>next to</b>',tr:'al lado de',say:'next to the box'},{id:'LU-11',em:'🐱',w:'<b>behind</b>',tr:'detrás de',say:'behind the box'},{id:'LU-12',em:'🔴',w:'<b>between</b>',tr:'entre',say:'between the boxes'}])+ojo('<span class="no">under of</span> → <b>under</b> the table.')+enRes('Where is it?','It’s in…','in ≠ on')+neuro('esconde algo en tu cuarto y pregunta: <b>Where is it?</b>')
};

