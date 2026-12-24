/* Pre-A1 · m2 */
LEVELS.aan={key:'aan',label:'Pre-A1 · M2',topic:'A, an and plurals',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('¿a o an?','a or an?')},{name:F('Más de uno','More than one')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Uno solo: un, una',html:lines(['Para hablar de <b>una cosa</b> decimos <span class="k">un</span> o <span class="k">una</span>.','Depende de la palabra: ¿es masculina o femenina?'])+
     tarjetas([{id:'OB-01',em:'📘',w:'<b>un</b> libro',tr:'masculino'},{em:'🍎',w:'<b>una</b> manzana',tr:'femenino'}])+
     neuro('el inglés no tiene masculino ni femenino para las cosas. ¡Una preocupación menos!'),
     rec:'uno solo → <b>un</b> · <b>una</b>'}),
   ()=>({t:'Varios: la palabra crece',html:lines(['Si hay más de uno, la palabra crece: lleva <span class="k">-s</span> o <span class="k">-es</span>.'])+
     tarjetas([{id:'OB-03',em:'🍎',w:'manzana → manzana<b>s</b>'},{em:'🌸',w:'flor → flor<b>es</b>'},{em:'✏️',w:'lápiz → lápi<b>ces</b>',tr:'cambia un poco'}]),
     rec:'En inglés pasa lo mismo: <b>-s</b> o <b>-es</b>.',res:['un · una','-s','-es']})],
  [()=>({t:'a: antes de consonante',html:lines(['<span class="k">a</span> significa <b>un</b> y también <b>una</b>.'])+
     tarjetas([{id:'OB-01',em:'📘',w:'<b>a</b> book',tr:'un libro',say:'a book'},{id:'P-03',em:'🐶',w:'<b>a</b> dog',tr:'un perro',say:'a dog'},{id:'ID-08',em:'🎒',w:'<b>a</b> backpack',tr:'una mochila',say:'a backpack'},{id:'P-08',em:'🧑‍🏫',w:'<b>a</b> teacher',tr:'un profesor',say:'a teacher'}])+
     ex('It’s <b>a</b> book.','Es un libro.'),
     rec:'b, c, d, t… → <b>a</b>'}),
   ()=>({t:'an: antes de vocal',html:tarjetas([{id:'OB-02',em:'☂️',w:'<b>an</b> umbrella',tr:'un paraguas',say:'an umbrella'},{em:'🍎',w:'<b>an</b> apple',tr:'una manzana',say:'an apple'},{em:'🥚',w:'<b>an</b> egg',tr:'un huevo',say:'an egg'},{em:'🍊',w:'<b>an</b> orange',tr:'una naranja',say:'an orange'}])+
     ex('It’s <b>an</b> umbrella.','Es un paraguas.')+neuro('la <b>n</b> es un puente: <b>an-apple</b>. Dilo rápido y verás que suena mejor.'),
     rec:'a, e, i, o, u → <b>an</b>',res:['a book','an apple']})],
  [()=>({t:'Casi siempre: + s',html:tarjetasUno([{id:'OB-03',em:'🍎',w:'one apple → two apple<b>s</b>',tr:'una manzana → dos manzanas',say:'one apple. two apples.'},{em:'📚',w:'one book → three book<b>s</b>',tr:'un libro → tres libros',say:'one book. three books.'}])+
     ojo('con varios <b>no</b> va a ni an: <span class="no">a books</span> → <b>books</b>.'),
     rec:'más de uno → <b>-s</b>, sin a ni an'}),
   ()=>({t:'Algunas cambian más',html:tarjetasUno([{id:'OB-04',em:'📦',w:'bo<b>x</b> → box<b>es</b>',tr:'caja → cajas · termina en x, s, ch, sh: + es',say:'box. boxes.'},{id:'OB-05',em:'👶',w:'bab<b>y</b> → bab<b>ies</b>',tr:'bebé → bebés · consonante + y: ies',say:'baby. babies.'}])+
     ex('They are <b>boxes</b>.','Son cajas.')+ex('They are <b>babies</b>.','Son bebés.'),
     rec:'apple<b>s</b> · box<b>es</b> · bab<b>ies</b>',res:['+ s','x → xes','y → ies']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · ¿Qué mira?','«un» · «una»','mira si es masculino o femenino','<b>a</b> · <b>an</b>','mira el sonido que sigue','a book. an apple.')+vsRow('2 · La profesión','«Soy profesora.»','sin «una»','I am <b>a</b> teacher.','siempre con a','I am a teacher.')+vsRow('3 · Varios','«unos libros»','unos, unas','<b>books</b>','sin a ni an','books')+
     ojo('<span class="no">I am teacher.</span> → I am <b>a</b> teacher.'),
     rec:'En inglés, la profesión lleva <b>a</b> o <b>an</b>.',res:['a + consonante','an + vocal','I am a…']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«___ manzana.» ¿Qué va?'),op('una',['un','«manzana» es femenina: <b>una</b> manzana.'],['unos','«unos» es para varios. Es una sola: <b>una</b>.']),'manzana → <b>una</b>.'),
   Q1('esp',hoy('¿Cuál es el plural de «flor»?'),op('flores',['flors','En español, después de consonante va <b>-es</b>: flores.'],['flor','Si hay varias, la palabra crece: <b>flores</b>.']),'flor → flor<b>es</b>.'),
   Q1('esp',hoy('En inglés, ¿un libro es masculino o femenino?'),op('Ninguno de los dos',['Masculino, como en español','En inglés las cosas no son masculinas ni femeninas.'],['Femenino','En inglés las cosas no son masculinas ni femeninas.']),'Las cosas no tienen género en inglés.')],
  [Q1('aan',{ctx:fig('OB-02','☂️'),s:'It’s ___ umbrella.'},op('an',['a','<b>umbrella</b> empieza con vocal: <b>an</b>.'],['one','<b>one</b> es el número 1. Aquí va <b>an</b>.']),'Vocal → <b>an</b>.',{tr:'Es un paraguas.'}),
   Q1('aan',{ctx:fig('OB-01','📘'),s:'It’s ___ book.'},op('a',['an','<b>book</b> empieza con b, consonante: <b>a</b>.'],['two','<b>two</b> es dos. Hay un solo libro: <b>a</b>.']),'Consonante → <b>a</b>.',{tr:'Es un libro.'}),
   Q1('aan',oye('It’s an umbrella.'),opi(['OB-02','Paraguas'],['OB-01','Libro','Escuchaste <b>an umbrella</b> = un paraguas. Libro es <b>a book</b>.']),'<b>an umbrella</b> = un paraguas.')],
  [Q1('plural',hoy('Hay dos. ¿Cómo se dice?','two ___'),op('apples',['apple','Son dos: la palabra lleva <b>-s</b>.'],['an apple','<b>an</b> es para una sola. Son dos: <b>apples</b>.']),'two apple<b>s</b>.',{ctx:fig('OB-03','🍎'),tr:'dos manzanas'}),
   Q1('plural2',hoy('El plural de «box» es…'),op('boxes',['boxs','Termina en <b>x</b>: lleva <b>-es</b>.'],['boxies','El cambio a <b>-ies</b> es para palabras con y, como baby.']),'box → box<b>es</b>.'),
   Q1('plural2',oye('They are babies.'),opi(['OB-05','Bebés'],['OB-04','Cajas','Escuchaste <b>babies</b> = bebés. Cajas es <b>boxes</b>.']),'<b>babies</b> = bebés.')],
  [Q1('vs',hoy('¿Cómo se dice «Soy profesora»?'),op('I am a teacher.',['I am teacher.','En inglés la profesión lleva <b>a</b>: I am <b>a</b> teacher.'],['I am an teacher.','<b>teacher</b> empieza con t: <b>a</b> teacher.']),'Profesión → con <b>a</b> o <b>an</b>.'),
   Q1('vs',hoy('¿Cómo se dice «Son libros»?'),op('They are books.',['They are a books.','Con varios no va <b>a</b>.'],['They are book.','Son varios: book<b>s</b>.']),'Varios → <b>books</b>, sin a.'),
   Q1('aan',hoy('«Una mochila» es…'),op('a backpack',['an backpack','<b>backpack</b> empieza con b: <b>a</b>. No importa que sea «una».'],['una backpack','«una» es español. En inglés: <b>a</b> backpack.']),'un y una → <b>a</b>.')]
 ],
 test:[
  G1('aan',{s:'It’s ___ egg.'},op('an',['a','<b>egg</b> empieza con vocal: <b>an</b>.'],['two','<b>It’s</b> habla de uno solo: <b>an</b> egg.']),'Vocal → <b>an</b>.',{tr:'Es un huevo.'}),
  G1('aan',{ctx:fig('P-03','🐶'),s:'It’s ___ dog.'},op('a',['an','<b>dog</b> empieza con d: <b>a</b>.'],['—','Es uno solo: necesita <b>a</b>.']),'Consonante → <b>a</b>.',{tr:'Es un perro.'}),
  G1('plural',{ctx:fig('OB-04','📦'),s:'They are ___.'},op('boxes',['a box','<b>a</b> es para una sola. Son dos: <b>boxes</b>.'],['boxs','Termina en x: <b>-es</b>.']),'box → <b>boxes</b>.',{tr:'Son cajas.'}),
  G1('plural2',hoy('El plural de «baby» es…'),op('babies',['babys','Consonante + y → <b>ies</b>.'],['babyes','La <b>y</b> se va: bab<b>ies</b>.']),'baby → bab<b>ies</b>.'),
  G1('vs',hoy('Elige la oración correcta.'),op('I am a student.',['I am student.','Falta <b>a</b>: I am <b>a</b> student.'],['I am an student.','<b>student</b> empieza con s: <b>a</b> student.']),'I am <b>a</b> student.'),
  R1('plural',{ctx:()=>noteCtx('🛒 Lista de compras','3 oranges<br>1 umbrella<br>2 books'),q:F('¿Qué vas a comprar?')},op('Dos libros',['Dos paraguas','La lista dice <b>1</b> umbrella. Los dos son <b>books</b>.'],['Una naranja','Dice <b>3</b> orange<b>s</b>: son tres naranjas.']),'<b>2 books</b> = dos libros.'),
  R1('aan',{ctx:()=>chatCtx('Joe te muestra un dibujo',[{id:'joe',en:'What is it?',es:'¿Qué es?'}])+fig('OB-02','☂️')(),q:F('¿Qué respondes?')},op('It’s an umbrella.',['It’s a umbrella.','<b>umbrella</b> empieza con vocal: <b>an</b>.'],['Is an umbrella.','Falta el pronombre: <b>It</b>’s an umbrella.']),'It’s <b>an</b> umbrella.'),
  R1('plural',oye('Two apples, please.','Escucha. ¿Cuántas manzanas pide?'),op('Dos',['Una','Escuchaste <b>two apples</b> = dos.'],['Diez','Escuchaste <b>two</b> = 2. Diez es <b>ten</b>.']),'<b>two apples</b> = dos manzanas.')
 ],
 tags:{esp:[F('un, una y plurales en español'),0],aan:[F('a o an'),1],plural:[F('más de uno: -s'),2],plural2:[F('boxes · babies'),2],vs:[F('I am a teacher · books'),3]},
 matome:()=>tarjetas([{id:'OB-01',em:'📘',w:'<b>a</b> book',tr:'antes de consonante',say:'a book'},{id:'OB-02',em:'☂️',w:'<b>an</b> umbrella',tr:'antes de vocal',say:'an umbrella'},{id:'OB-03',em:'🍎',w:'apple<b>s</b>',tr:'casi siempre + s',say:'apples'},{id:'OB-04',em:'📦',w:'box<b>es</b>',tr:'x, s, ch, sh + es',say:'boxes'},{id:'OB-05',em:'👶',w:'bab<b>ies</b>',tr:'y → ies',say:'babies'},{id:'P-08',em:'🧑‍🏫',w:'I am <b>a</b> teacher.',tr:'la profesión lleva a',say:'I am a teacher.'}])+ojo('<span class="no">a books</span> → <b>books</b>.')+enRes('a + consonante','an + vocal','varios → -s')+neuro('mira tu mesa y nombra 5 cosas con <b>a</b> o <b>an</b>.')
};

LEVELS.this={key:'this',label:'Pre-A1 · M2',topic:'This, that, these, those',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Uno: this · that','One: this · that')},{name:F('Varios: these · those','Many: these · those')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'¿Cerca o lejos?',html:lines(['Para señalar algo, pensamos: ¿está <b>cerca</b> o <b>lejos</b>?'])+
     tarjetas([{id:'OB-06',em:'✏️',w:'<b>este</b> lápiz',tr:'cerca'},{id:'OB-07',em:'🐦',w:'<b>ese</b> pájaro',tr:'lejos'}]),
     rec:'cerca → <b>este</b> · lejos → <b>ese</b>, <b>aquel</b>'}),
   ()=>({t:'¿Uno o varios?',html:lines(['También cambia si hay <b>varios</b>.'])+
     tarjetas([{id:'OB-08',em:'👟',w:'<b>estos</b> zapatos',tr:'cerca · varios'},{id:'OB-09',em:'⛰️',w:'<b>esas</b> montañas',tr:'lejos · varias'}])+
     neuro('haz siempre dos preguntas: ¿cerca o lejos? ¿uno o varios?'),
     rec:'Dos preguntas: <b>distancia</b> y <b>cantidad</b>.',res:['este · esta','ese · esa','estos · esos']})],
  [()=>({t:'Uno solo',html:tarjetasUno([{id:'OB-06',em:'✏️',w:'<b>This</b> is my pencil.',tr:'Este es mi lápiz. (cerca)',say:'This is my pencil.'},{id:'GIF-OB-01',em:'🐦',w:'<b>That</b> is a bird.',tr:'Ese es un pájaro. (lejos)',say:'That is a bird.'}])+
     ojo('<b>This</b> suena corto, con los labios relajados. La <b>th</b> va con la lengua entre los dientes.'),
     rec:'cerca → <b>this</b> · lejos → <b>that</b>'}),
   ()=>({t:'Para presentar y preguntar',html:dlg([{id:'yoel',en:'<b>This</b> is Lillibella.',es:'Ella es Lillibella. (la presento)'},{id:'adelaida',me:1,en:'Hi, Lillibella!',es:'¡Hola, Lillibella!'}])+
     dlg([{id:'ariela',en:'What’s <b>that</b>?',es:'¿Qué es eso?'},{id:'yoel',me:1,en:'It’s a bird.',es:'Es un pájaro.'}]),
     rec:'Para presentar a alguien: <b>This is</b>…',res:['This is…','What’s that?']})],
  [()=>({t:'Varios',html:tarjetasUno([{id:'OB-08',em:'👟',w:'<b>These</b> are my shoes.',tr:'Estos son mis zapatos. (cerca)',say:'These are my shoes.'},{id:'OB-09',em:'⛰️',w:'<b>Those</b> are mountains.',tr:'Esas son montañas. (lejos)',say:'Those are mountains.'}])+
     ojo('varios → <b>are</b>. <span class="no">These is</span> → These <b>are</b>.'),
     rec:'cerca → <b>these</b> · lejos → <b>those</b>'}),
   ()=>({t:'El mapa completo',html:`<div class="ctx"><table><tr><th></th><th>uno</th><th>varios</th></tr><tr><td>👇 cerca</td><td><b class="mk">this</b> ${SAY('this')}</td><td><b class="mk">these</b> ${SAY('these')}</td></tr><tr><td>👉 lejos</td><td><b class="mk">that</b> ${SAY('that')}</td><td><b class="mk">those</b> ${SAY('those')}</td></tr></table></div>`+
     neuro('<b>this</b> crece y se vuelve <b>these</b>. <b>that</b> crece y se vuelve <b>those</b>.'),
     rec:'this → <b>these</b> · that → <b>those</b>',res:['this is','these are','that is','those are']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Este, esta, esto','«este» · «esta» · «esto»','tres palabras','<b>this</b>','una sola','this')+vsRow('2 · Ese, aquel','«ese» · «aquel»','dos distancias','<b>that</b>','una sola: lejos','that')+vsRow('3 · Presentar','«Ella es Lillibella.»','ella','<b>This</b> is Lillibella.','this, no she','This is Lillibella.')+
     ojo('<span class="no">This are my shoes.</span> → <b>These are</b> my shoes.'),
     rec:'this, that + <b>is</b> · these, those + <b>are</b>',res:['this = este · esta','that = ese · aquel']})]
 ],
 stepQ:[
  [Q1('esp',{ctx:fig('OB-06'),q:F('Yoel tiene el lápiz en la mano. ¿Cómo dice?')},op('este lápiz',['aquel lápiz','«aquel» es para algo lejos. Lo tiene en la mano: <b>este</b>.'],['estos lápices','Es un solo lápiz: <b>este</b>.']),'Cerca y uno → <b>este</b>.'),
   Q1('esp',hoy('Unas montañas están lejos. ¿Cómo decimos?'),op('esas montañas',['estas montañas','«estas» es para algo cerca.'],['esa montaña','Son varias: <b>esas</b>.']),'Lejos y varias → <b>esas</b>.'),
   Q1('esp',hoy('¿Qué dos preguntas te haces para señalar algo?'),op('¿Cerca o lejos? ¿Uno o varios?',['¿Grande o pequeño?','El tamaño no importa. Importa la <b>distancia</b> y la <b>cantidad</b>.'],['¿De quién es?','Eso lo dicen my, your, his… Aquí importa la <b>distancia</b> y la <b>cantidad</b>.']),'<b>Distancia</b> y <b>cantidad</b>.')],
  [Q1('uno',{ctx:fig('OB-07'),s:'___ is a bird.'},op('That',['This','Está lejos, en la rama: <b>that</b>.'],['Those','<b>those</b> es para varios. Es un solo pájaro: <b>that</b>.']),'Lejos y uno → <b>that</b>.',{tr:'Ese es un pájaro.'}),
   Q1('uno',{ctx:fig('OB-06'),s:'___ is my pencil.'},op('This',['That','Lo tiene en la mano, está cerca: <b>this</b>.'],['These','<b>these</b> es para varios. Es un solo lápiz: <b>this</b>.']),'Cerca y uno → <b>this</b>.',{tr:'Este es mi lápiz.'}),
   Q1('uno',hoy('Presentas a tu amiga Giuliana. ¿Qué dices?'),op('This is Giuliana.',['She is a Giuliana.','Los nombres no llevan <b>a</b>. Para presentar: <b>This is</b> Giuliana.'],['These is Giuliana.','Giuliana es una: <b>This is</b>.']),'Presentar → <b>This is</b>…')],
  [Q1('varios',{ctx:fig('OB-08'),s:'___ are my shoes.'},op('These',['This','<b>this</b> es para uno solo. Son dos zapatos: <b>these</b>.'],['Those','Los tiene en las manos, están cerca: <b>these</b>.']),'Cerca y varios → <b>these</b>.',{tr:'Estos son mis zapatos.'}),
   Q1('varios',oye('Those are mountains.'),opi(['OB-09','Lejos'],['OB-08','Cerca','Escuchaste <b>those… mountains</b> = esas montañas, lejos.']),'<b>Those are mountains</b> = Esas son montañas.'),
   Q1('varios',{s:'Those ___ my books.'},op('are',['is','<b>those</b> son varios: <b>are</b>.'],['am','<b>am</b> es solo para I.']),'those → <b>are</b>.',{tr:'Esos son mis libros.'})],
  [Q1('vs',hoy('¿Cuál significa «esta»?'),op('this',['these','<b>these</b> es estos, estas: varios.'],['that','<b>that</b> es para algo lejos: esa, aquella.']),'este, esta, esto → <b>this</b>.'),
   Q1('vs',hoy('¿Cómo se dice «Estos son mis libros»?'),op('These are my books.',['This are my books.','Son varios: <b>these</b>.'],['These is my books.','Son varios: <b>are</b>.']),'<b>These are</b>…'),
   {type:'chips',tag:'vs',q:F('Arma la oración: «Ese es un perro.»'),chunks:['That','is','a dog'],ans:'That is a dog',punct:'.',why:F('Lejos y uno → <b>That is</b>…')}]
 ],
 test:[
  G1('uno',{ctx:fig('OB-06'),s:'___ is a pencil.'},op('This',['That','Lo tiene en la mano: está cerca. <b>This</b>.'],['These','Es un solo lápiz: <b>this</b>.']),'Cerca y uno → <b>this</b>.',{tr:'Este es un lápiz.'}),
  G1('varios',{ctx:fig('OB-09'),s:'___ are mountains.'},op('Those',['That','Son varias: <b>those</b>.'],['These','Están lejos: <b>those</b>.']),'Lejos y varias → <b>those</b>.',{tr:'Esas son montañas.'}),
  G1('varios',{s:'These ___ my shoes.'},op('are',['is','<b>these</b> son varios: <b>are</b>.'],['am','<b>am</b> es solo para I.']),'these → <b>are</b>.',{tr:'Estos son mis zapatos.'}),
  G1('mapa',hoy('El plural de «this» es…'),op('these',['those','<b>those</b> es el plural de that.'],['thises','No lleva -s: cambia a <b>these</b>.']),'this → <b>these</b>.'),
  G1('uno',oye('That is a bird.'),opi(['OB-07','Lejos, un pájaro'],['LU-02','Tres pájaros','Escuchaste <b>that is a bird</b>: uno solo.']),'<b>That is a bird</b> = Ese es un pájaro.'),
  R1('uno',{ctx:()=>noteCtx('🏫 En la escuela','Llegas con tu hermano Beto. Joe no lo conoce.'),q:F('¿Cómo lo presentas?')},op('This is my brother, Beto.',['He is a my brother, Beto.','No van juntos <b>a</b> y <b>my</b>. Para presentar: <b>This is my</b> brother.'],['Those are my brother, Beto.','Es una persona: <b>This is</b>.']),'Presentar → <b>This is</b>…'),
  R1('mapa',{ctx:()=>chatCtx('Una vendedora te ayuda',[{id:'ariela',en:'These shoes or those shoes?',es:'¿Estos zapatos o esos zapatos?'}]),q:F('Quieres los que están lejos. ¿Qué respondes?')},op('Those shoes, please.',['These shoes, please.','<b>these</b> son los de cerca. Los de lejos: <b>those</b>.'],['That shoes, please.','Son varios: <b>those</b>.']),'Lejos y varios → <b>those</b>.'),
  R1('uno',{ctx:()=>chatCtx('En el parque',[{id:'lillibella',en:'What’s that?',es:'¿Qué es eso?'}])+fig('OB-07')(),q:F('¿Qué respondes?')},op('It’s a bird.',['They’re birds.','Hay un solo pájaro: <b>It’s a bird</b>.'],['Is a bird.','Falta el pronombre: <b>It</b>’s a bird.']),'What’s that? → <b>It’s</b> a…')
 ],
 tags:{esp:[F('cerca o lejos, uno o varios'),0],uno:[F('this · that'),1],varios:[F('these · those + are'),2],mapa:[F('el mapa completo'),2],vs:[F('this = este, esta, esto'),3]},
 matome:()=>tarjetas([{id:'OB-06',em:'✏️',w:'<b>This</b> is…',tr:'cerca · uno',say:'This is my pencil.'},{id:'OB-07',em:'🐦',w:'<b>That</b> is…',tr:'lejos · uno',say:'That is a bird.'},{id:'OB-08',em:'👟',w:'<b>These</b> are…',tr:'cerca · varios',say:'These are my shoes.'},{id:'OB-09',em:'⛰️',w:'<b>Those</b> are…',tr:'lejos · varios',say:'Those are mountains.'}])+ojo('<span class="no">This are</span> → <b>These are</b>.')+enRes('¿cerca o lejos?','¿uno o varios?')+neuro('toca algo cerca y di <b>This is</b>… Luego señala algo lejos: <b>That is</b>…')
};

LEVELS.poss_s={key:'poss_s',label:'Pre-A1 · M2',topic:'Possessive ’s',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('El dueño + ’s','The owner + ’s')},{name:F('¿Dueño o «is»?','Owner or “is”?')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'La cosa «de» alguien',html:lines(['En español usamos <span class="k">de</span> para decir quién es el dueño.','Primero va la cosa. Al final, el dueño.'])+
     tarjetas([{id:'OB-10',em:'📗',w:'el libro <b>de</b> Joe'},{id:'EX-09',em:'🐱',w:'el gato <b>de</b> Lillibella'}]),
     rec:'cosa + <b>de</b> + dueño'}),
   ()=>({t:'En inglés es al revés',html:lines(['El inglés pone <b>primero al dueño</b>.'])+
     formula([{t:'libro de <em>Joe</em>',s:'español'},'→',{t:'<em>Joe’s</em> book',s:'inglés',res:1}])+
     neuro('imagina que el dueño llega primero y dice: «¡Es mío!».'),
     rec:'Primero el <b>dueño</b>, después la cosa.',res:['de','el dueño primero']})],
  [()=>({t:'Agrega ’s al dueño',html:formula([{t:'Joe'},'+',{t:'<em>’s</em>'},'+',{t:'book'}])+
     tarjetasUno([{id:'OB-10',em:'📗',w:'It’s Joe<b>’s</b> book.',tr:'Es el libro de Joe.',say:"It's Joe's book."},{id:'OB-11',em:'🥋',w:'It’s Giuliana<b>’s</b> belt.',tr:'Es el cinturón de Giuliana.',say:"It's Giuliana's belt."},{id:'EX-09',em:'🐱',w:'It’s Lillibella<b>’s</b> cat.',tr:'Es el gato de Lillibella.',say:"It's Lillibella's cat."}]),
     rec:'dueño + <b>’s</b> + cosa'}),
   ()=>({t:'También con animales y con varias cosas',html:tarjetasUno([{id:'OB-13',em:'🥣',w:'It’s the dog<b>’s</b> bowl.',tr:'Es el plato del perro.',say:"It's the dog's bowl."},{id:'OB-12',em:'👓',w:'They’re Adelaida<b>’s</b> glasses.',tr:'Son los lentes de Adelaida.',say:"They're Adelaida's glasses."}])+
     dlg([{id:'joe',en:'<b>Whose</b> belt is this?',es:'¿De quién es este cinturón?'},{id:'yoel',me:1,en:'It’s Giuliana<b>’s</b>.',es:'Es de Giuliana.'}]),
     rec:'¿De quién…? = <b>Whose</b>…?',res:['Joe’s','the dog’s','Whose…?']})],
  [()=>({t:'El ’s tiene dos trabajos',html:tarjetasUno([{id:'OB-10',em:'📗',w:'Joe<b>’s</b> book',tr:'dueño: el libro de Joe',say:"Joe's book"},{id:'P-05',em:'🛋️',w:'Joe<b>’s</b> at home.',tr:'is: Joe está en casa',say:"Joe's at home."}])+
     lines(['Mira <b>qué viene después</b>.','¿Una cosa? → es el dueño.','¿Cómo o dónde está? → es <b>is</b>.']),
     rec:'’s + cosa → <b>dueño</b> · ’s + cómo o dónde → <b>is</b>'}),
   ()=>({t:'Cambia el nombre por his o her',html:tarjetasUno([{id:'OB-10',em:'📗',w:'Joe’s book → <b>his</b> book',tr:'el libro de Joe → su libro',say:"Joe's book. His book."},{id:'OB-12',em:'👓',w:'Adelaida’s glasses → <b>her</b> glasses',tr:'los lentes de Adelaida → sus lentes',say:"Adelaida's glasses. Her glasses."}])+
     ojo('<b>his</b> y <b>her</b> no llevan ’s: <span class="no">her’s glasses</span>.'),
     rec:'Joe’s → <b>his</b> · Adelaida’s → <b>her</b>',res:['dueño','is','his · her']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El orden','«el gato de Lillibella»','cosa + dueño','<b>Lillibella’s</b> cat','dueño + cosa',"Lillibella's cat")+vsRow('2 · «el» desaparece','«<b>el</b> libro de Joe»','con «el»','<b>Joe’s</b> book','sin «the»',"Joe's book")+vsRow('3 · El apóstrofo','no existe','','Joe<b>’</b>s','siempre va',"Joe's")+
     ojo('<span class="no">the book of Joe</span> → <b>Joe’s</b> book.'),
     rec:'Con personas, usa <b>’s</b>, no «of».',res:['Joe’s book','the dog’s bowl']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«El gato de Lillibella.» ¿Quién es la dueña?'),op('Lillibella',['El gato','El gato es de Lillibella: ella es la <b>dueña</b>.']),'La dueña es <b>Lillibella</b>.'),
   Q1('esp',hoy('En español, ¿qué palabra une la cosa con su dueño?'),op('de',['con','Decimos «el libro <b>de</b> Joe».'],['en','Decimos «el libro <b>de</b> Joe».']),'el libro <b>de</b> Joe.'),
   Q1('esp',hoy('En inglés, ¿quién va primero?'),op('El dueño',['La cosa','Eso es en español. En inglés el <b>dueño</b> va primero.']),'Primero el <b>dueño</b>.')],
  [Q1('s',{ctx:fig('OB-10'),s:'It’s ___ book.'},op('Joe’s',['Joe','Falta <b>’s</b> para decir que es el dueño.'],['of Joe','El dueño va primero y con <b>’s</b>: Joe’s book.']),'Joe + <b>’s</b>.',{tr:'Es el libro de Joe.'}),
   Q1('s',oye("It's Giuliana's belt."),opi(['OB-11','Cinturón de Giuliana'],['OB-12','Lentes de Adelaida','Escuchaste <b>Giuliana’s belt</b> = el cinturón de Giuliana.']),'<b>Giuliana’s belt</b> = el cinturón de Giuliana.'),
   {type:'chips',tag:'s',q:F('Arma la oración: «Es el gato de Lillibella.»'),ctx:fig('EX-09'),chunks:['It’s','Lillibella’s','cat'],ans:'It’s Lillibella’s cat',punct:'.',why:F('Primero la dueña: <b>Lillibella’s</b> cat.')}],
  [Q1('is',hoy('«Joe’s at home.» ¿Qué significa ’s?'),op('is: Joe está en casa',['dueño: algo de Joe','Después viene <b>at home</b>, un lugar. Es <b>is</b>.']),'’s + lugar → <b>is</b>.'),
   Q1('is',hoy('«Yoel’s backpack.» ¿Qué significa ’s?'),op('dueño: la mochila de Yoel',['is: Yoel es una mochila','Después viene una cosa, <b>backpack</b>. Es el <b>dueño</b>.']),'’s + cosa → <b>dueño</b>.'),
   Q1('his',hoy('«Adelaida’s glasses» es igual a…'),op('her glasses',['his glasses','Adelaida es ella: <b>her</b>.'],['she glasses','<b>she</b> es «ella». «Sus» de ella es <b>her</b>.']),'Adelaida’s → <b>her</b>.')],
  [Q1('vs',hoy('¿Cómo se dice «el plato del perro»?'),op('the dog’s bowl',['the bowl’s dog','Eso dice «el perro del plato». El dueño va primero: the <b>dog’s</b> bowl.'],['the dog bowl’s','El ’s va en el <b>dueño</b>: dog’s.']),'dueño + <b>’s</b> + cosa.'),
   Q1('vs',hoy('¿Cómo se dice «la mochila de Yoel»?'),op('Yoel’s backpack',['the Yoel’s backpack','Con un nombre no va <b>the</b>.'],['backpack Yoel’s','El dueño va <b>primero</b>.']),'<b>Yoel’s</b> backpack.'),
   Q1('whose',hoy('¿Cómo preguntas «¿De quién es este libro?»?'),op('Whose book is this?',['Who book is this?','<b>who</b> es «quién». «De quién» es <b>whose</b>.'],['Of who is this book?','Una sola palabra: <b>Whose</b>.']),'¿De quién? → <b>Whose</b>…?')]
 ],
 test:[
  G1('s',{ctx:fig('OB-12'),s:'They’re ___ glasses.'},op('Adelaida’s',['Adelaida','Falta <b>’s</b>.'],['Adelaidas','Falta el <b>apóstrofo</b>: Adelaida’s.']),'Adelaida + <b>’s</b>.',{tr:'Son los lentes de Adelaida.'}),
  G1('s',{ctx:fig('OB-13'),s:'It’s the ___ bowl.'},op('dog’s',['dogs','Sin apóstrofo dice «perros». El dueño es <b>dog’s</b>.'],['dog is','Aquí ’s es <b>dueño</b>, no «is».']),'El dueño es el perro → <b>dog’s</b>.',{tr:'Es el plato del perro.'}),
  G1('vs',hoy('«El libro de Joe» es…'),op('Joe’s book',['book’s Joe','El ’s va en el dueño, y el dueño va primero.'],['the book of the Joe','Con personas usamos <b>’s</b>: Joe’s book.']),'<b>Joe’s</b> book.'),
  G1('is',hoy('¿En cuál ’s significa «is»?'),op('Yoel’s happy.',['Yoel’s backpack','Después viene una cosa: ahí ’s es <b>dueño</b>.'],['Yoel’s book','Después viene una cosa: ahí ’s es <b>dueño</b>.']),'Yoel<b>’s</b> happy = Yoel <b>is</b> happy.'),
  G1('his',hoy('«Joe’s coffee» es igual a…'),op('his coffee',['her coffee','Joe es él: <b>his</b>.'],['he coffee','<b>he</b> es «él». «Su» de él es <b>his</b>.']),'Joe’s → <b>his</b>.'),
  R1('whose',{ctx:()=>chatCtx('Joe encuentra una mochila',[{id:'joe',en:'Whose backpack is this?',es:'¿De quién es esta mochila?'}]),q:F('Es de Yoel. ¿Qué respondes?')},op('It’s Yoel’s.',['It’s Yoel.','Eso dice «Es Yoel». Para «es de Yoel»: <b>Yoel’s</b>.'],['It’s of Yoel.','Usamos <b>’s</b>: It’s Yoel’s.']),'Es de Yoel → It’s <b>Yoel’s</b>.'),
  R1('s',{ctx:()=>noteCtx('📦 Caja de objetos perdidos','Belt: Giuliana<br>Glasses: Adelaida<br>Book: Joe'),q:F('Según la lista, ¿qué oración es correcta?')},op('It’s Giuliana’s belt.',['It’s Joe’s belt.','La lista dice <b>Belt: Giuliana</b>.'],['They’re Giuliana’s glasses.','La lista dice <b>Glasses: Adelaida</b>.']),'Belt: Giuliana → <b>Giuliana’s</b> belt.'),
  R1('s',oye("This is Lillibella's cat.",'Escucha. ¿De quién es el gato?'),opi(['lillibella','De Lillibella'],['yoel','De Yoel','Escuchaste <b>Lillibella’s cat</b>.']),'<b>Lillibella’s</b> cat = el gato de Lillibella.')
 ],
 tags:{esp:[F('la cosa «de» alguien'),0],s:[F('dueño + ’s + cosa'),1],whose:[F('Whose…? ¿De quién?'),1],is:[F('’s: dueño o is'),2],his:[F('Joe’s → his'),2],vs:[F('el orden: primero el dueño'),3]},
 matome:()=>formula([{t:'<em>Joe’s</em>',s:'dueño'},'+',{t:'book',s:'cosa'}])+tarjetas([{id:'OB-10',em:'📗',w:'Joe<b>’s</b> book',tr:'el libro de Joe',say:"Joe's book"},{id:'OB-13',em:'🥣',w:'the dog<b>’s</b> bowl',tr:'el plato del perro',say:"the dog's bowl"},{id:'P-05',em:'🛋️',w:'Joe<b>’s</b> at home.',tr:'aquí es «is»',say:"Joe's at home."},{em:'❓',w:'<b>Whose</b>…?',tr:'¿De quién?',say:'Whose book is this?'}])+ojo('<span class="no">the book of Joe</span> → <b>Joe’s</b> book.')+enRes('primero el dueño','’s','sin «the»')+neuro('nombra 3 cosas de tu familia: <b>my mom’s phone</b>, <b>my dad’s</b>…')
};

