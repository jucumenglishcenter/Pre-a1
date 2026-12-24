/* Pre-A1 · m1 */
LEVELS.pron={key:'pron',label:'Pre-A1 · M1',topic:'Subject pronouns',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Las palabras en inglés','The words in English')},{name:F('Cambia el nombre','Replace the name')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Palabras para no repetir el nombre',html:lines(['No repetimos el nombre todo el tiempo.','Usamos palabras cortas: <span class="k">yo</span>, <span class="k">tú</span>, <span class="k">él</span>, <span class="k">ella</span>…','Se llaman <b>pronombres</b>.'])+
     tarjetas([{id:'joe',w:'Joe → <b>él</b>'},{id:'adelaida',w:'Adelaida → <b>ella</b>'},{id:'ID-04',em:'🧑‍🏫',w:'Joe y Ariela → <b>ellos</b>'},{id:'ID-03',em:'👭',w:'Lillibella y yo → <b>nosotras</b>',tr:'habla Giuliana'}]),
     rec:'El pronombre toma el lugar del nombre.'}),
   ()=>({t:'En español a veces no se ve',html:lines(['En español podemos quitar el pronombre.','El verbo ya dice quién es.'])+
     tarjetasUno([{id:'joe',w:'<b>Yo</b> soy Joe. = Soy Joe.',tr:'«soy» ya dice que es yo'},{id:'ID-07',em:'😄',w:'<b>Ellos</b> están felices. = Están felices.',tr:'«están» ya dice que son ellos'}])+
     ojo('en inglés <b>no</b> se puede quitar. Siempre se dice.'),
     rec:'Español: se puede quitar. Inglés: <b>siempre</b> va.',res:['yo','tú','él · ella','nosotros','ellos']})],
  [()=>({t:'Una persona',html:tarjetas([{id:'GIF-P1',em:'🙋',w:'<b>I</b>',tr:'yo',say:'I'},{id:'P-02',em:'🫵',w:'<b>you</b>',tr:'tú · usted',say:'you'},{id:'ID-01',em:'👨',w:'<b>he</b>',tr:'él',say:'he'},{id:'ID-02',em:'👩',w:'<b>she</b>',tr:'ella',say:'she'}])+
     ex('<b>He</b> is Joe.','Él es Joe.')+ex('<b>She</b> is Adelaida.','Ella es Adelaida.')+
     ojo('<b>I</b> siempre va con mayúscula.'),
     rec:'él → <b>he</b> · ella → <b>she</b>'}),
   ()=>({t:'Una cosa o un animal: it',html:lines(['El inglés tiene una palabra más: <span class="k">it</span>.','Es para <b>una cosa</b> o <b>un animal</b>.'])+
     tarjetas([{id:'P-03',em:'🐶',w:'<b>It</b> is a dog.',tr:'Es un perro.',say:'It is a dog.'},{id:'OB-01',em:'📘',w:'<b>It</b> is a book.',tr:'Es un libro.',say:'It is a book.'}])+
     neuro('en español no traducimos <b>it</b>. Solo decimos «Es un libro».'),
     rec:'cosa o animal → <b>it</b>'}),
   ()=>({t:'Varias personas',html:tarjetas([{id:'ID-03',em:'👭',w:'<b>we</b>',tr:'nosotros · nosotras',say:'we'},{id:'P-02',em:'🫵',w:'<b>you</b>',tr:'ustedes',say:'you'},{id:'ID-04',em:'🧑‍🏫',w:'<b>they</b>',tr:'ellos · ellas',say:'they'}],'tres')+
     ex('<b>We</b> are friends.','Nosotras somos amigas.')+ex('<b>They</b> are teachers.','Ellos son profesores.'),
     rec:'yo + otra persona → <b>we</b>',res:['I · you','he · she · it','we · you · they']})],
  [()=>({t:'Quita el nombre, pon el pronombre',html:tarjetasUno([{id:'joe',w:'<s>Joe</s> → <b>He</b> is a teacher.',tr:'Él es profesor.',say:'He is a teacher.'},{id:'lillibella',w:'<s>Lillibella</s> → <b>She</b> is happy.',tr:'Ella está feliz.',say:'She is happy.'},{id:'OB-01',em:'📘',w:'<s>The book</s> → <b>It</b> is blue.',tr:'Es azul.',say:'It is blue.'}]),
     rec:'un hombre → he · una mujer → she · una cosa → it'}),
   ()=>({t:'Cuando son dos o más',html:tarjetasUno([{id:'ID-04',em:'🧑‍🏫',w:'<s>Joe and Ariela</s> → <b>They</b>',tr:'ellos',say:'They are teachers.'},{id:'ID-03',em:'👭',w:'<s>Lillibella and I</s> → <b>We</b>',tr:'nosotras (yo estoy en el grupo)',say:'We are friends.'}])+
     neuro('busca la palabra <b>I</b>. Si «yo» estoy en el grupo, es <b>we</b>. Si no estoy, es <b>they</b>.'),
     rec:'con «yo» → <b>we</b> · sin «yo» → <b>they</b>',res:['he','she','it','we','they']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El pronombre se dice','«Es un libro.»','sin pronombre','<b>It</b> is a book.','siempre con pronombre','It is a book.')+vsRow('2 · Ellos y ellas','«ellos» · «ellas»','dos palabras','<b>they</b>','una sola','they')+vsRow('3 · Tú, usted, ustedes','«tú» · «usted» · «ustedes»','tres palabras','<b>you</b>','una sola','you')+
     ojo('<span class="no">Is a book.</span> → <b>It</b> is a book.'),
     rec:'En inglés <b>siempre</b> hay pronombre o nombre.',res:['It is…','they','you']})]
 ],
 stepQ:[
  [mq({tag:'esp',q:F('«Adelaida es amable.» ¿Qué palabra reemplaza a Adelaida?'),opts:[{t:'ella',ok:1},{t:'él',fb:F('«él» es para un hombre. Adelaida es mujer: <b>ella</b>.')},{t:'ellos',fb:F('«ellos» es para varios. Adelaida es una sola: <b>ella</b>.')}],why:F('Adelaida → <b>ella</b>.')}),
   mq({tag:'esp',q:F('«Joe y Ariela son profesores.» ¿Quiénes son?'),opts:[{t:'ellos',ok:1},{t:'él',fb:F('«él» es uno solo. Aquí hay dos personas: <b>ellos</b>.')},{t:'nosotros',fb:F('«nosotros» te incluye a ti. Aquí hablas de otras dos personas: <b>ellos</b>.')}],why:F('Joe y Ariela → <b>ellos</b>.')}),
   mq({tag:'esp',q:F('En inglés, ¿puedes quitar el pronombre?'),opts:[{t:'No, siempre se dice',ok:1},{t:'Sí, igual que en español',fb:F('Solo en español. En inglés el pronombre <b>siempre</b> se dice.')}],why:F('Inglés → <b>siempre</b> con pronombre.')})],
  [mq({tag:'words',say:'She',hideSay:true,q:F('Escucha y elige el dibujo.'),opts:[{id:'ID-02',em:'👩',t:'Adelaida',ok:1},{id:'ID-01',em:'👨',t:'Joe',fb:F('Escuchaste <b>she</b> = ella. Joe sería <b>he</b>.')}],why:F('<b>she</b> = ella.')}),
   mq({tag:'it',ctx:()=>`<div class="fig1">${stk('OB-01','📘')}</div>`,s:'___ is a book.',opts:[{t:'It',ok:1},{t:'He',fb:F('<b>he</b> es para un hombre. Un libro es una cosa: <b>it</b>.')},{t:'She',fb:F('<b>she</b> es para una mujer. Un libro es una cosa: <b>it</b>.')}],why:F('Una cosa → <b>it</b>.'),tr:'Es un libro.'}),
   mq({tag:'words',say:'They are teachers.',hideSay:true,q:F('Escucha y elige el dibujo.'),opts:[{id:'ID-04',em:'🧑‍🏫',t:'Joe y Ariela',ok:1},{id:'ID-01',em:'👨',t:'Joe',fb:F('Escuchaste <b>they</b> = ellos. Joe solo sería <b>he</b>.')}],why:F('<b>they</b> = ellos.')})],
  [mq({tag:'swap',q:F('Cambia el nombre: «Yoel is a student.»'),opts:[{t:'He is a student.',ok:1},{t:'She is a student.',fb:F('Yoel es un chico: <b>he</b>.')},{t:'It is a student.',fb:F('<b>it</b> es para cosas y animales. Yoel es una persona: <b>he</b>.')}],why:F('Yoel → <b>he</b>.')}),
   mq({tag:'swap',q:F('Cambia los nombres: «Giuliana and Yoel are happy.»'),opts:[{t:'They are happy.',ok:1},{t:'We are happy.',fb:F('No aparece <b>I</b>. «Yo» no estoy en el grupo: <b>they</b>.')},{t:'She are happy.',fb:F('Son dos personas: <b>they</b>.')}],why:F('Dos personas, sin «yo» → <b>they</b>.')}),
   mq({tag:'swap',q:F('Habla Lillibella: «Giuliana and I are friends.» Es igual a…'),opts:[{t:'We are friends.',ok:1},{t:'They are friends.',fb:F('Dice <b>and I</b>: ella está en el grupo. Es <b>we</b>.')},{t:'I are friends.',fb:F('Son dos, ella y Giuliana: <b>we</b>.')}],why:F('Giuliana + I → <b>we</b>.')})],
  [mq({tag:'vs',q:F('¿Cómo se dice «Es un perro»?'),opts:[{t:'It is a dog.',ok:1},{t:'Is a dog.',fb:F('Falta el pronombre. En inglés siempre se dice: <b>It</b> is a dog.')},{t:'He is a dog.',fb:F('Para un animal usamos <b>it</b>.')}],why:F('«Es…» = <b>It is</b>…')}),
   mq({tag:'vs',q:F('¿Cuál significa «ellas»?'),opts:[{t:'they',ok:1},{t:'she',fb:F('<b>she</b> es una sola: ella. «ellas» son varias: <b>they</b>.')},{t:'we',fb:F('<b>we</b> es nosotros o nosotras.')}],why:F('ellos y ellas → <b>they</b>.')}),
   mq({tag:'vs',q:F('Hablas con tus amigos: «ustedes». ¿Qué palabra usas?'),opts:[{t:'you',ok:1},{t:'they',fb:F('<b>they</b> es ellos. Les hablas a ellos de frente: <b>you</b>.')},{t:'yous',fb:F('No cambia: tú, usted y ustedes son <b>you</b>.')}],why:F('tú · usted · ustedes → <b>you</b>.')})]
 ],
 test:[
  mq({part:'g',tag:'words',ctx:()=>`<div class="fig1">${stk('ID-01','👨')}</div>`,s:'___ is Joe.',opts:[{t:'He',ok:1},{t:'She',fb:F('<b>she</b> es ella. Joe es hombre: <b>he</b>.')},{t:'They',fb:F('<b>they</b> es para varios. Joe es uno: <b>he</b>.')}],why:F('Joe → <b>he</b>.'),tr:'Él es Joe.'}),
  mq({part:'g',tag:'it',ctx:()=>`<div class="fig1">${stk('OB-02','☂️')}</div>`,s:'___ is red.',opts:[{t:'It',ok:1},{t:'She',fb:F('Un paraguas es una cosa: <b>it</b>.')},{t:'He',fb:F('En español decimos «el paraguas», pero en inglés las cosas son <b>it</b>.')}],why:F('Una cosa → <b>it</b>.'),tr:'Es rojo.'}),
  mq({part:'g',tag:'swap',q:F('«Joe and Ariela» es igual a…'),opts:[{t:'they',ok:1},{t:'we',fb:F('No dice <b>I</b>: «yo» no estoy en el grupo. Es <b>they</b>.')},{t:'he',fb:F('Son dos personas: <b>they</b>.')}],why:F('Dos personas, sin «yo» → <b>they</b>.')}),
  mq({part:'g',tag:'swap',q:F('«Yoel and I» es igual a…'),opts:[{t:'we',ok:1},{t:'they',fb:F('Dice <b>and I</b>: «yo» estoy en el grupo. Es <b>we</b>.')},{t:'he',fb:F('Son dos: Yoel y yo. Es <b>we</b>.')}],why:F('Yoel + yo → <b>we</b>.')}),
  mq({part:'g',tag:'vs',q:F('Elige la oración correcta.'),opts:[{t:'It is a book.',ok:1},{t:'Is a book.',fb:F('Falta el pronombre: <b>It</b> is a book.')},{t:'Is a book it.',fb:F('El pronombre va al inicio: <b>It</b> is a book.')}],why:F('Siempre con pronombre: <b>It is</b>…')}),
  mq({part:'r',tag:'words',ctx:()=>chatCtx('Un mensaje de Yoel',[{id:'yoel',en:'This is Adelaida.',es:'Esta es Adelaida.'}]),s:'Oh! ___ is nice.',q:F('Hablas de Adelaida. ¿Qué dices?'),opts:[{t:'She',ok:1},{t:'He',fb:F('Adelaida es mujer: <b>she</b>.')},{t:'It',fb:F('<b>it</b> no se usa para personas: <b>she</b>.')}],why:F('Adelaida → <b>she</b>.'),tr:'¡Oh! Ella es amable.'}),
  mq({part:'r',tag:'words',say:'Hi! We are friends!',hideSay:true,q:F('Escucha. ¿Quién habla?'),opts:[{id:'ID-03',em:'👭',t:'Dos amigas',ok:1},{id:'P-01',em:'🙋',t:'Una persona sola',fb:F('Escuchaste <b>we</b> = nosotras. Una sola diría <b>I</b>.')}],why:F('<b>We are friends</b> = Somos amigas.')}),
  mq({part:'r',tag:'words',ctx:()=>noteCtx('📷 Foto de la clase','<b>Teachers:</b> Joe, Ariela<br><b>Student:</b> Yoel'),q:F('Según la foto, ¿qué oración es correcta?'),opts:[{t:'They are teachers: Joe and Ariela.',ok:1},{t:'He is a teacher: Yoel.',fb:F('Yoel es el alumno (<b>student</b>).')},{t:'She is a teacher: Joe.',fb:F('Joe es hombre: <b>he</b>.')}],why:F('Joe and Ariela → <b>they</b>.')})
 ],
 tags:{esp:[F('pronombres en español'),0],words:[F('I · you · he · she · we · they'),1],it:[F('it: cosa o animal'),1],swap:[F('cambia el nombre'),2],vs:[F('siempre con pronombre'),3]},
 matome:()=>tarjetas([{id:'P-01',em:'🙋',w:'<b>I</b>',tr:'yo',say:'I'},{id:'P-02',em:'🫵',w:'<b>you</b>',tr:'tú · usted · ustedes',say:'you'},{id:'ID-01',em:'👨',w:'<b>he</b>',tr:'él',say:'he'},{id:'ID-02',em:'👩',w:'<b>she</b>',tr:'ella',say:'she'},{id:'P-03',em:'🐶',w:'<b>it</b>',tr:'cosa o animal',say:'it'},{id:'ID-03',em:'👭',w:'<b>we</b>',tr:'nosotros · nosotras',say:'we'},{id:'ID-04',em:'🧑‍🏫',w:'<b>they</b>',tr:'ellos · ellas',say:'they'}])+
   ojo('siempre va: <span class="no">Is a book.</span> → <b>It</b> is a book.')+`<div class="resumen"><b>En resumen</b><span class="chip">con «yo» → we</span><span class="chip">sin «yo» → they</span><span class="chip">cosa → it</span></div>`+neuro('señala a alguien de tu casa y di <b>he</b> o <b>she</b>. ¡Así se queda!')
};

LEVELS.be={key:'be',label:'Pre-A1 · M1',topic:'Verb to be',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('am · is · are')},{name:F('Para decir «no»','Saying “no”')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Ser y estar',html:lines(['En español usamos <b>dos</b> verbos para hablar de nosotros.','<span class="k">ser</span>: quién eres o cómo eres.','<span class="k">estar</span>: cómo te sientes o dónde estás.'])+
     tarjetas([{id:'ariela',w:'Yo <b>soy</b> Ariela.',tr:'quién soy'},{id:'yoel',w:'Yoel <b>es</b> alto.',tr:'cómo es'},{id:'lillibella',w:'Lillibella <b>está</b> feliz.',tr:'cómo está'},{id:'P-05',em:'🛋️',w:'Joe <b>está</b> en casa.',tr:'dónde está'}]),
     rec:'ser = quién o cómo es · estar = cómo o dónde está.'}),
   ()=>({t:'Cambia según la persona',html:lines(['El verbo cambia según <b>quién</b> habla.'])+
     tarjetas([{id:'P-01',em:'🙋',w:'yo <b>soy</b> · <b>estoy</b>'},{id:'P-02',em:'🫵',w:'tú <b>eres</b> · <b>estás</b>'},{id:'lillibella',w:'ella <b>es</b> · <b>está</b>'},{id:'P-04',em:'👧👦',w:'ellos <b>son</b> · <b>están</b>'}]),
     rec:'En inglés, ser y estar son <b>una sola palabra</b>. ¡Más fácil!',res:['soy · estoy','eres · estás','es · está','son · están']})],
  [()=>({t:'Una palabra, tres formas',html:neuro('<b>be</b> = ser y estar. Cambia a <b>am</b>, <b>is</b> o <b>are</b> según la persona.')+
     tarjetas([{id:'GIF-P1',em:'🙋',w:'I <b>am</b>',tr:'yo soy · estoy',say:'I am'},{id:'P-02',em:'🫵',w:'you <b>are</b>',tr:'tú eres · estás',say:'you are'},{id:'yoel',w:'he <b>is</b>',tr:'él es · está',say:'he is'},{id:'lillibella',w:'she <b>is</b>',tr:'ella es · está',say:'she is'},{id:'P-03',em:'🐶',w:'it <b>is</b>',tr:'es · está (cosa o animal)',say:'it is'},{id:'P-04',em:'👧👦',w:'we · they <b>are</b>',tr:'somos · son',say:'we are. they are.'}]),
     rec:'I → <b>am</b> · he, she, it → <b>is</b> · you, we, they → <b>are</b>',res:['I am','he · she · it is','you · we · they are']}),
   ()=>({t:'Con la familia JUCUM',html:tarjetasUno([{id:'P-08',em:'🧑‍🏫',w:'Joe <b>is</b> my teacher.',tr:'Joe es mi profesor.',say:'Joe is my teacher.'},{id:'ariela',w:'I <b>am</b> Ariela. I <b>am</b> a teacher too.',tr:'Soy Ariela. También soy profesora.',say:'I am Ariela. I am a teacher too.'},{id:'lillibella',w:'Lillibella <b>is</b> happy.',tr:'Lillibella está feliz.',say:'Lillibella is happy.'},{id:'P-04',em:'👧👦',w:'Giuliana, Yoel and Lillibella <b>are</b> friends.',tr:'Giuliana, Yoel y Lillibella son amigos.',say:'Giuliana, Yoel and Lillibella are friends.'}])+
     lines(['Forma corta: I am → <span class="k">I’m</span> · she is → <span class="k">she’s</span> · they are → <span class="k">they’re</span>']),
     rec:'La misma palabra sirve para <b>ser</b> y para <b>estar</b>.'})],
  [()=>({t:'Para decir «no»',html:formula([{t:'am · is · are'},'+',{t:'<em>not</em>',s:'no'},'=',{t:'isn’t · aren’t',res:1,s:'formas cortas'}])+
     tarjetasUno([{id:'P-06',em:'🥱',w:'I’<b>m not</b> sad. I’m tired.',tr:'No estoy triste. Estoy cansada.',say:"I'm not sad. I'm tired."},{id:'P-05',em:'🛋️',w:'Joe <b>isn’t</b> at school. He’s at home.',tr:'Joe no está en la escuela. Está en casa.',say:"Joe isn't at school. He's at home."},{id:'P-04',em:'😊',w:'We <b>aren’t</b> sad. We’re happy.',tr:'No estamos tristes. Estamos felices.',say:"We aren't sad. We're happy."}])+
     ojo('el <b>not</b> va <b>después</b> de am, is, are. <span class="no">I no am</span> → I’m not.'),
     rec:'is not = <b>isn’t</b> · are not = <b>aren’t</b> · I am not = <b>I’m not</b>'})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · La edad','«Tengo 7 años.»','con «tener»','I <b>am</b> 7.','con «be»',"I am seven.")+vsRow('2 · El sujeto','«Es lunes.»','sin sujeto','<b>It</b> is Monday.','siempre hay sujeto','It is Monday.')+
     ojo('nunca digas <span class="no">I have 7 years</span>. La edad va con <b>be</b>.'),
     rec:'Edad → <b>I am</b> 7 · sin persona → <b>It is</b>…',res:['I am 7','It is Monday']})]
 ],
 stepQ:[
  [mq({tag:'serestar',q:F('Completa: «Yo ___ Ariela.»'),opts:[{t:'soy',ok:1},{t:'estoy',fb:F('«estoy» es para cómo o dónde estás. Para decir quién eres usamos <b>soy</b>.')},{t:'eres',fb:F('«eres» es para tú. Con yo va <b>soy</b>.')}],why:F('Quién eres → <b>soy</b>.')}),
   mq({tag:'serestar',q:F('Completa: «Lillibella ___ feliz.»'),opts:[{t:'está',ok:1},{t:'es',fb:F('Feliz ahora mismo es cómo se siente: <b>está</b>.')},{t:'estoy',fb:F('«estoy» es para yo. Con ella va <b>está</b>.')}],why:F('Cómo se siente → <b>está</b>.')}),
   mq({tag:'serestar',q:F('¿Cuántas palabras tiene el inglés para «ser» y «estar»?'),opts:[{t:'Una: be',ok:1},{t:'Dos, igual que el español',fb:F('En inglés las dos son la misma palabra: <b>be</b>.')},{t:'Tres',fb:F('Tiene una sola palabra, <b>be</b>, con tres formas: am, is, are.')}],why:F('<b>be</b> = ser y estar.')})],
  [mq({tag:'be',s:'I ___ Ariela.',opts:[{t:'am',ok:1},{t:'is',fb:F('<b>is</b> es para he, she, it. Con I va <b>am</b>.')},{t:'are',fb:F('<b>are</b> es para you, we, they. Con I va <b>am</b>.')}],why:F('I → <b>am</b>.'),tr:'Soy Ariela.'}),
   mq({tag:'be',s:'Joe ___ a teacher.',opts:[{t:'is',ok:1},{t:'am',fb:F('<b>am</b> es solo para I. Joe es «él»: <b>is</b>.')},{t:'are',fb:F('Joe es una persona: <b>is</b>.')}],why:F('Joe = he → <b>is</b>.'),tr:'Joe es profesor.'}),
   mq({tag:'be',say:'She is happy.',hideSay:true,q:F('Escucha y elige el dibujo.'),opts:[{id:'lillibella',t:'Lillibella',ok:1},{id:'yoel',t:'Yoel',fb:F('Escuchaste <b>she</b> = ella. Yoel es un chico: sería <b>he</b>.')}],why:F('<b>She is happy</b> = Ella está feliz.')})],
  [mq({tag:'neg',s:'Joe ___ at home.',opts:[{t:'isn’t',ok:1},{t:'aren’t',fb:F('Joe es uno: <b>isn’t</b>. «aren’t» es para varios.')},{t:'no is',fb:F('El <b>not</b> va después: is not = <b>isn’t</b>.')}],why:F('is not = <b>isn’t</b>.'),tr:'Joe no está en casa.'}),
   mq({tag:'neg',s:'We ___ sad.',opts:[{t:'aren’t',ok:1},{t:'isn’t',fb:F('We son varios: <b>aren’t</b>.')},{t:'not are',fb:F('El <b>not</b> va después de are: <b>aren’t</b>.')}],why:F('are not = <b>aren’t</b>.'),tr:'No estamos tristes.'}),
   mq({tag:'neg',q:F('Elige la oración correcta.'),opts:[{t:'I’m not tired.',ok:1},{t:'I no am tired.',fb:F('En inglés el «no» va <b>después</b>: I’m not.')},{t:'I amn’t tired.',fb:F('Esa forma no existe. Se dice <b>I’m not</b>.')}],why:F('I am not = <b>I’m not</b>.')})],
  [mq({tag:'edad',q:F('¿Cómo se dice «Tengo 10 años»?'),opts:[{t:'I am 10.',ok:1},{t:'I have 10 years.',fb:F('La edad en inglés va con <b>be</b>: I am 10.')},{t:'I have 10.',fb:F('La edad va con <b>be</b>, no con «have».')}],why:F('Edad → <b>I am</b> + número.')}),
   mq({tag:'sujeto',q:F('¿Cómo se dice «Es lunes»?'),opts:[{t:'It is Monday.',ok:1},{t:'Is Monday.',fb:F('En inglés siempre hay sujeto: <b>It</b> is Monday.')},{t:'It are Monday.',fb:F('It va con <b>is</b>.')}],why:F('Sin persona → <b>It is</b>.')}),
   mq({tag:'serestar',q:F('¿Cómo se dice «Estoy en casa»?'),opts:[{t:'I am at home.',ok:1},{t:'I is at home.',fb:F('Con I va <b>am</b>.')},{t:'I have at home.',fb:F('«Estar» en inglés es <b>be</b>: I am.')}],why:F('Estoy = <b>I am</b>.')})]
 ],
 test:[
  mq({part:'g',tag:'be',s:'She ___ happy.',opts:[{t:'is',ok:1},{t:'am',fb:F('<b>am</b> es solo para I.')},{t:'are',fb:F('She es una: <b>is</b>.')}],why:F('She → <b>is</b>.'),tr:'Ella está feliz.'}),
  mq({part:'g',tag:'be',s:'They ___ at school.',opts:[{t:'are',ok:1},{t:'is',fb:F('They son varios: <b>are</b>.')},{t:'am',fb:F('<b>am</b> es solo para I.')}],why:F('They → <b>are</b>.'),tr:'Ellos están en la escuela.'}),
  mq({part:'g',tag:'neg',s:'I ___ tired.',opts:[{t:'’m not',ok:1},{t:'no am',fb:F('El not va después: <b>I’m not</b>.')},{t:'isn’t',fb:F('Con I va <b>am not</b> = I’m not.')}],why:F('<b>I’m not</b> tired.'),tr:'No estoy cansada.'}),
  mq({part:'g',tag:'be',say:'He is a teacher.',hideSay:true,q:F('Escucha y elige el dibujo.'),opts:[{id:'P-08',em:'🧑‍🏫',t:'Joe',ok:1},{id:'lillibella',t:'Lillibella',fb:F('Escuchaste <b>he</b> = él. Lillibella sería <b>she</b>.')}],why:F('<b>He is a teacher</b> = Él es profesor.')}),
  mq({part:'g',tag:'edad',q:F('¿Cómo se dice «Tengo 9 años»?'),opts:[{t:'I am 9.',ok:1},{t:'I have 9 years.',fb:F('La edad va con <b>be</b>.')},{t:'I is 9.',fb:F('Con I va <b>am</b>.')}],why:F('<b>I am 9</b>.')}),
  mq({part:'r',tag:'be',ctx:()=>noteCtx('🪪 Tarjeta de la clase','<b>Name:</b> Yoel<br><b>Teacher:</b> Joe<br><b>Class:</b> Pre-A1'),q:F('Según la tarjeta, ¿qué oración es correcta?'),opts:[{t:'Joe is the teacher.',ok:1},{t:'Yoel is the teacher.',fb:F('La tarjeta dice <b>Teacher: Joe</b>. Yoel es el alumno.')},{t:'Joe are the teacher.',fb:F('Joe es una persona: <b>is</b>.')}],why:F('Joe <b>is</b> the teacher.')}),
  mq({part:'r',tag:'be',ctx:()=>chatCtx('WhatsApp de Giuliana',[{id:'giuliana',en:'Hi! Are you at home?',es:'¡Hola! ¿Estás en casa?'}]),q:F('¿Qué le respondes?'),opts:[{t:'Yes, I am.',ok:1},{t:'Yes, I is.',fb:F('Con I va <b>am</b>: Yes, I am.')},{t:'Yes, I have.',fb:F('Te pregunta con <b>are</b>: respondes con <b>am</b>.')}],why:F('Are you…? → <b>Yes, I am.</b>')}),
  mq({part:'r',tag:'be',say:'Hi! I am Lillibella. I am happy!',hideSay:true,q:F('Escucha. ¿Quién habla y cómo está?'),opts:[{id:'lillibella',t:'Lillibella · feliz',ok:1},{id:'P-07',em:'😢',t:'Lillibella · triste',fb:F('Escuchaste <b>happy</b> = feliz.')},{id:'yoel',t:'Yoel · feliz',fb:F('Escuchaste <b>I am Lillibella</b>.')}],why:F('«Soy Lillibella. ¡Estoy feliz!»')})
 ],
 tags:{serestar:[F('ser y estar'),0],be:[F('am · is · are'),1],neg:[F('isn’t · aren’t'),2],edad:[F('la edad: I am 7'),3],sujeto:[F('siempre sujeto: It is'),3]},
 matome:()=>tarjetas([{id:'P-01',em:'🙋',w:'I <b>am</b>',tr:'yo soy · estoy',say:'I am'},{id:'lillibella',w:'he · she · it <b>is</b>',tr:'es · está',say:'she is'},{id:'P-04',em:'👧👦',w:'you · we · they <b>are</b>',tr:'eres · somos · son',say:'they are'},{em:'🚫',w:'<b>isn’t · aren’t</b>',tr:'no es · no está',say:"isn't. aren't."}])+
   ojo('la edad va con <b>be</b>: I am 7. <span class="no">I have 7 years</span>.')+`<div class="resumen"><b>En resumen</b><span class="chip">be = ser y estar</span><span class="chip">am · is · are</span><span class="chip">+ not</span></div>`+neuro('esta hoja es tu <b>ficha de repaso</b>. ¡Vuelve a ella antes del examen!')
};


LEVELS.beq={key:'beq',label:'Pre-A1 · M1',topic:'Questions with be',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Preguntar','Asking')},{name:F('Responder','Answering')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Preguntar en español',html:lines(['En español la pregunta puede tener <b>el mismo orden</b>.','Solo cambia la voz: sube al final.'])+
     tarjetasUno([{id:'P-05',em:'🛋️',w:'Joe está en casa.',tr:'lo afirmo'},{id:'P-05',em:'🛋️',w:'<b>¿</b>Joe está en casa<b>?</b>',tr:'lo pregunto: mismo orden, otra voz'}]),
     rec:'Español: cambia la <b>voz</b>. Y se escribe con ¿ ?'}),
   ()=>({t:'Responder en español',html:lines(['Para responder basta con <b>sí</b> o <b>no</b>.'])+
     tarjetas([{id:'yoel',w:'¿Eres alumno? — <b>Sí.</b>'},{id:'lillibella',w:'¿Es profesora? — <b>No.</b>'}])+
     ojo('en inglés, un «Yes» solo suena seco. Vas a aprender a decir un poquito más.'),
     rec:'En inglés la respuesta lleva <b>dos palabritas más</b>.',res:['¿ ?','sí','no']})],
  [()=>({t:'Da la vuelta',html:neuro('para preguntar, <b>am, is, are</b> saltan al inicio.')+
     formula([{t:'You <em>are</em>…',s:'afirmas'},'→',{t:'<em>Are</em> you…?',s:'preguntas',res:1}])+
     tarjetasUno([{id:'ID-05',em:'🎒',w:'<b>Are you</b> a student?',tr:'¿Eres alumno?',say:'Are you a student?'},{id:'P-05',em:'🛋️',w:'<b>Is Joe</b> at home?',tr:'¿Joe está en casa?',say:'Is Joe at home?'},{id:'ID-07',em:'😄',w:'<b>Are they</b> happy?',tr:'¿Ellos están felices?',say:'Are they happy?'}]),
     rec:'<b>Am · Is · Are</b> + persona + … ?'}),
   ()=>({t:'¿Is o Are?',html:tarjetas([{id:'joe',w:'<b>Is</b> he…?',tr:'¿él es…?',say:'Is he?'},{id:'lillibella',w:'<b>Is</b> she…?',tr:'¿ella es…?',say:'Is she?'},{id:'P-02',em:'🫵',w:'<b>Are</b> you…?',tr:'¿tú eres…?',say:'Are you?'},{id:'P-04',em:'👧👦',w:'<b>Are</b> they…?',tr:'¿ellos son…?',say:'Are they?'}])+
     lines(['Son las mismas formas que ya conoces. Solo cambian de lugar.']),
     rec:'he, she, it → <b>Is</b>…? · you, we, they → <b>Are</b>…?',res:['Is he…?','Are you…?','Are they…?']})],
  [()=>({t:'Responder con «sí»',html:formula([{t:'Yes,'},'+',{t:'persona'},'+',{t:'<em>am · is · are</em>'}])+
     dlg([{id:'joe',en:'Are <b>you</b> a student?',es:'¿Eres alumno?'},{id:'yoel',me:1,en:'Yes, <b>I am</b>.',es:'Sí.'}])+
     dlg([{id:'ariela',en:'Is <b>Joe</b> at home?',es:'¿Joe está en casa?'},{id:'adelaida',me:1,en:'Yes, <b>he is</b>.',es:'Sí.'}])+
     ojo('<span class="no">Yes, I’m.</span> → Yes, <b>I am</b>. Con «yes» no se acorta.'),
     rec:'Te preguntan con <b>you</b>, respondes con <b>I</b>.'}),
   ()=>({t:'Responder con «no»',html:formula([{t:'No,'},'+',{t:'persona'},'+',{t:'<em>isn’t · aren’t</em>'}])+
     tarjetasUno([{id:'ID-06',em:'📖',w:'Is Lillibella a teacher? — No, she <b>isn’t</b>.',tr:'No. Es alumna.',say:"No, she isn't. She's a student."},{id:'ID-07',em:'😄',w:'Are they sad? — No, they <b>aren’t</b>.',tr:'No. Están felices.',say:"No, they aren't. They're happy."},{id:'P-06',em:'🥱',w:'Are you happy? — No, <b>I’m not</b>.',tr:'No. Estoy cansada.',say:"No, I'm not. I'm tired."}]),
     rec:'No, I’m not · No, he <b>isn’t</b> · No, they <b>aren’t</b>',res:['Yes, I am','No, I’m not','Yes, he is','No, she isn’t']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El orden','«¿Tú eres alumno?»','mismo orden','<b>Are you</b> a student?','se da la vuelta','Are you a student?')+vsRow('2 · La persona','«¿Es profesora?»','no se dice «ella»','Is <b>she</b> a teacher?','siempre se dice','Is she a teacher?')+vsRow('3 · La respuesta','«Sí.»','una palabra','Yes, <b>I am</b>.','tres palabras','Yes, I am.')+
     ojo('en inglés solo hay <b>un</b> signo, al final: Are you happy<b>?</b>'),
     rec:'Primero <b>Are</b> o <b>Is</b>, después la persona.',res:['Are you…?','Is she…?','Yes, I am.']})]
 ],
 stepQ:[
  [mq({tag:'esp',q:F('En español, ¿qué cambia al preguntar «¿Joe está en casa?»?'),opts:[{t:'La voz y los signos ¿ ?',ok:1},{t:'Hay que agregar una palabra',fb:F('No se agrega nada: «Joe está en casa» y «¿Joe está en casa?» tienen las mismas palabras.')}],why:F('Mismo orden, otra <b>voz</b>.')}),
   mq({tag:'esp',q:F('¿Cuál es una pregunta?'),opts:[{t:'¿Yoel es alumno?',ok:1},{t:'Yoel es alumno.',fb:F('Eso es una afirmación. La pregunta lleva <b>¿ ?</b>')},{t:'Yoel no es alumno.',fb:F('Eso es una negación. La pregunta lleva <b>¿ ?</b>')}],why:F('Lleva <b>¿ ?</b>')}),
   mq({tag:'esp',q:F('En inglés, ¿cómo suena responder solo «Yes»?'),opts:[{t:'Un poco seco',ok:1},{t:'Es la única forma',fb:F('Se entiende, pero es más amable decir un poquito más: <b>Yes, I am</b>.')}],why:F('Más amable: <b>Yes, I am.</b>')})],
  [mq({tag:'ask',s:'___ you a student?',opts:[{t:'Are',ok:1},{t:'Is',fb:F('<b>Is</b> va con he, she, it. Con you va <b>are</b>.')},{t:'Am',fb:F('<b>Am</b> va solo con I. Con you va <b>are</b>.')}],why:F('you → <b>Are</b> you…?'),tr:'¿Eres alumno?'}),
   mq({tag:'ask',s:'___ Joe at home?',opts:[{t:'Is',ok:1},{t:'Are',fb:F('Joe es uno: <b>is</b>.')},{t:'Am',fb:F('<b>Am</b> va solo con I. Joe = he: <b>is</b>.')}],why:F('Joe = he → <b>Is</b> Joe…?'),tr:'¿Joe está en casa?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Ellos están felices?»'),chunks:['Are','they','happy'],ans:'Are they happy',punct:'?',why:F('Primero <b>Are</b>, después <b>they</b>.')}],
  [mq({tag:'short',ctx:()=>chatCtx('Joe te pregunta',[{id:'joe',en:'Are you a student?',es:'¿Eres alumno?'}]),q:F('Eres alumno. ¿Qué respondes?'),opts:[{t:'Yes, I am.',ok:1},{t:'Yes, you are.',fb:F('Te preguntan a ti: respondes con <b>I</b>. Yes, I am.')},{t:'Yes, I’m.',fb:F('Con «yes» no se acorta: <b>Yes, I am</b>.')}],why:F('Are you…? → Yes, <b>I am</b>.')}),
   mq({tag:'short',ctx:()=>`<div class="fig1">${stk('ID-06','📖')}</div>`,q:F('Is Lillibella a teacher?'),opts:[{t:'No, she isn’t.',ok:1},{t:'No, he isn’t.',fb:F('Lillibella es una chica: <b>she</b>.')},{t:'Yes, she is.',fb:F('Mira el dibujo: está estudiando. Es alumna: <b>No, she isn’t</b>.')}],why:F('Es alumna → <b>No, she isn’t</b>.'),tr:'¿Lillibella es profesora?'}),
   mq({tag:'short',ctx:()=>`<div class="fig1">${stk('ID-07','😄')}</div>`,q:F('Are they happy?'),opts:[{t:'Yes, they are.',ok:1},{t:'Yes, they is.',fb:F('Con they va <b>are</b>.')},{t:'No, they aren’t.',fb:F('Mira el dibujo: se están riendo. <b>Yes, they are</b>.')}],why:F('they → <b>are</b>.'),tr:'¿Ellos están felices?'})],
  [mq({tag:'vs',q:F('¿Cómo preguntas «¿Eres profesor?»?'),opts:[{t:'Are you a teacher?',ok:1},{t:'You are a teacher.',fb:F('Eso afirma. Para preguntar, <b>are</b> va primero.')},{t:'Are a teacher?',fb:F('Falta la persona: Are <b>you</b> a teacher?')}],why:F('<b>Are you</b>…?')}),
   mq({tag:'vs',q:F('¿Cómo preguntas «¿Está en casa?» (ella)?'),opts:[{t:'Is she at home?',ok:1},{t:'Is at home?',fb:F('En inglés siempre se dice la persona: Is <b>she</b> at home?')},{t:'She at home?',fb:F('Falta <b>is</b>, y va primero: <b>Is</b> she at home?')}],why:F('<b>Is she</b>…?')}),
   mq({tag:'vs',q:F('¿Cuál está bien escrita?'),opts:[{t:'Are you happy?',ok:1},{t:'¿Are you happy?',fb:F('En inglés solo va el signo del <b>final</b>.')},{t:'Are you happy.',fb:F('Es una pregunta: lleva <b>?</b> al final.')}],why:F('Un solo signo, al final.')})]
 ],
 test:[
  mq({part:'g',tag:'ask',s:'___ she a student?',opts:[{t:'Is',ok:1},{t:'Are',fb:F('Con she va <b>is</b>.')},{t:'Am',fb:F('<b>Am</b> va solo con I. Con she va <b>is</b>.')}],why:F('she → <b>Is</b> she…?'),tr:'¿Ella es alumna?'}),
  mq({part:'g',tag:'ask',s:'___ they at home?',opts:[{t:'Are',ok:1},{t:'Is',fb:F('They son varios: <b>are</b>.')},{t:'Am',fb:F('<b>Am</b> va solo con I. Con they va <b>are</b>.')}],why:F('they → <b>Are</b> they…?'),tr:'¿Ellos están en casa?'}),
  {type:'chips',part:'g',tag:'ask',q:F('Arma la pregunta: «¿Joe es profesor?»'),chunks:['Is','Joe','a teacher'],ans:'Is Joe a teacher',punct:'?',why:F('Primero <b>Is</b>, después <b>Joe</b>.')},
  mq({part:'g',tag:'short',s:'Is Joe a teacher? — Yes, ___.',opts:[{t:'he is',ok:1},{t:'she is',fb:F('Joe es hombre: <b>he</b> is.')},{t:'he’s',fb:F('Con «yes» no se acorta: Yes, <b>he is</b>.')}],why:F('Joe → Yes, <b>he is</b>.'),tr:'¿Joe es profesor? — Sí.'}),
  mq({part:'g',tag:'short',s:'Are you sad? — No, ___.',opts:[{t:'I’m not',ok:1},{t:'I not',fb:F('Falta <b>am</b>: I’<b>m</b> not.')},{t:'you aren’t',fb:F('Te preguntan a ti: respondes con <b>I</b>.')}],why:F('Are you…? → No, <b>I’m not</b>.'),tr:'¿Estás triste? — No.'}),
  mq({part:'r',tag:'short',ctx:()=>chatCtx('WhatsApp de Ariela',[{id:'ariela',en:'Hi! Are you at school?',es:'¡Hola! ¿Estás en la escuela?'}]),q:F('Estás en casa. ¿Qué respondes?'),opts:[{t:'No, I’m not. I’m at home.',ok:1},{t:'Yes, I am.',fb:F('Eso dice que sí estás en la escuela, y tú estás en <b>casa</b>.')},{t:'No, I aren’t.',fb:F('Con I se dice <b>I’m not</b>.')}],why:F('No, <b>I’m not</b>. I’m at home.')}),
  mq({part:'r',tag:'short',say:'Is Joe at home? Yes, he is.',hideSay:true,q:F('Escucha. ¿Dónde está Joe?'),opts:[{id:'P-05',em:'🛋️',t:'En casa',ok:1},{id:'P-08',em:'🧑‍🏫',t:'En clase',fb:F('Escuchaste <b>at home… Yes, he is</b> = sí, está en casa.')}],why:F('<b>Yes, he is</b> = sí, está en casa.')}),
  mq({part:'r',tag:'ask',ctx:()=>noteCtx('🪪 Primer día de clase','Ves a un chico nuevo con su mochila. Quieres saber si es alumno.'),q:F('¿Qué le preguntas?'),opts:[{t:'Are you a student?',ok:1},{t:'Am I a student?',fb:F('Eso pregunta por <b>ti</b>: ¿Soy alumno?')},{t:'Is you a student?',fb:F('Con you va <b>are</b>.')}],why:F('Le hablas a él: <b>Are you</b>…?')})
 ],
 tags:{esp:[F('preguntar en español'),0],ask:[F('Are you…? Is he…?'),1],short:[F('Yes, I am · No, I’m not'),2],vs:[F('el orden y la persona'),3]},
 matome:()=>formula([{t:'You <em>are</em>…'},'→',{t:'<em>Are</em> you…?',res:1}])+tarjetas([{id:'ID-05',em:'🎒',w:'<b>Are you</b>…?',tr:'Yes, I am. · No, I’m not.',say:'Are you a student? Yes, I am.'},{id:'joe',w:'<b>Is he</b>…?',tr:'Yes, he is. · No, he isn’t.',say:'Is he a teacher? Yes, he is.'},{id:'lillibella',w:'<b>Is she</b>…?',tr:'Yes, she is. · No, she isn’t.',say:'Is she a student? Yes, she is.'},{id:'ID-07',em:'😄',w:'<b>Are they</b>…?',tr:'Yes, they are. · No, they aren’t.',say:'Are they happy? Yes, they are.'}])+
   ojo('<span class="no">Yes, I’m.</span> → Yes, <b>I am</b>.')+`<div class="resumen"><b>En resumen</b><span class="chip">da la vuelta</span><span class="chip">you → I</span><span class="chip">un solo ?</span></div>`+neuro('pregúntale a un amigo: <b>Are you happy?</b> ¡Y espera su respuesta completa!')
};

LEVELS.poss={key:'poss',label:'Pre-A1 · M1',topic:'Possessive adjectives',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('Las palabras en inglés','The words in English')},{name:F('Mira al dueño','Look at the owner')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Decir de quién es',html:lines(['Estas palabras dicen <b>de quién</b> es algo.'])+
     tarjetas([{id:'ID-08',em:'🎒',w:'<b>mi</b> mochila',tr:'es mía'},{id:'ID-09',em:'📘',w:'<b>tu</b> libro',tr:'es tuyo'},{id:'EX-09',em:'🐱',w:'<b>su</b> gato',tr:'es de ella'},{id:'ID-11',em:'🧑‍🏫',w:'<b>nuestro</b> profesor',tr:'es de nosotros'}]),
     rec:'mi · tu · su · nuestro'}),
   ()=>({t:'«Su» puede confundir',html:lines(['En español <span class="k">su</span> sirve para muchos dueños.'])+
     tarjetas([{id:'DP-11',em:'☕',w:'<b>su</b> café',tr:'de él'},{id:'EX-09',em:'🐱',w:'<b>su</b> gato',tr:'de ella'},{id:'ID-12',em:'📚',w:'<b>sus</b> libros',tr:'de ellos'}],'tres')+
     neuro('el inglés tiene <b>una palabra para cada dueño</b>. ¡Así nadie se confunde!'),
     rec:'su = de él, de ella, de ellos…',res:['mi','tu','su','nuestro']})],
  [()=>({t:'my · your · his · her',html:tarjetasUno([{id:'ID-08',em:'🎒',w:'<b>My</b> backpack is red.',tr:'Mi mochila es roja.',say:'My backpack is red.'},{id:'ID-09',em:'📘',w:'Here is <b>your</b> book.',tr:'Aquí está tu libro.',say:'Here is your book.'},{id:'DP-11',em:'☕',w:'<b>His</b> coffee is hot.',tr:'Su café está caliente. (de él)',say:'His coffee is hot.'},{id:'EX-09',em:'🐱',w:'<b>Her</b> cat is orange.',tr:'Su gato es anaranjado. (de ella)',say:'Her cat is orange.'}]),
     rec:'I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b>'}),
   ()=>({t:'its · our · their',html:tarjetasUno([{id:'GIF-ID-01',em:'🐶',w:'<b>Its</b> ball is blue.',tr:'Su pelota es azul. (del perro)',say:'Its ball is blue.'},{id:'ID-11',em:'🧑‍🏫',w:'<b>Our</b> teacher is Joe.',tr:'Nuestro profesor es Joe.',say:'Our teacher is Joe.'},{id:'ID-12',em:'📚',w:'<b>Their</b> books are new.',tr:'Sus libros son nuevos. (de ellos)',say:'Their books are new.'}]),
     rec:'it → <b>its</b> · we → <b>our</b> · they → <b>their</b>',res:['my · your','his · her · its','our · their']})],
  [()=>({t:'¿his o her? Mira al dueño',html:lines(['No mires la cosa. Mira <b>quién</b> la tiene.'])+
     tarjetas([{id:'joe',w:'Joe → <b>his</b> book',tr:'el dueño es él',say:'his book'},{id:'adelaida',w:'Adelaida → <b>her</b> book',tr:'la dueña es ella',say:'her book'},{id:'joe',w:'Joe → <b>his</b> bag',tr:'el dueño es él',say:'his bag'},{id:'adelaida',w:'Adelaida → <b>her</b> bag',tr:'la dueña es ella',say:'her bag'}])+
     neuro('<b>he → his</b> y <b>she → her</b>. ¡Empiezan casi igual!'),
     rec:'dueño él → <b>his</b> · dueña ella → <b>her</b>'}),
   ()=>({t:'No cambia con varios',html:lines(['Una cosa o muchas: la palabra es <b>la misma</b>.'])+
     tarjetas([{id:'OB-01',em:'📘',w:'<b>my</b> book',tr:'mi libro',say:'my book'},{em:'📚',w:'<b>my</b> books',tr:'mis libros',say:'my books'}])+
     ojo('<span class="no">mys books</span> no existe. La <b>s</b> va solo en books.'),
     rec:'my book · <b>my</b> books',res:['his','her','sin -s']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Su','«su perro»','¿de quién?','<b>his</b> · <b>her</b> · <b>their</b>','depende del dueño','his dog. her dog. their dog.')+vsRow('2 · Mi y mis','«mi libro» · «mis libros»','cambia','<b>my</b> book · <b>my</b> books','no cambia','my book. my books.')+vsRow('3 · Nuestro, nuestra','«nuestra clase»','cambia','<b>our</b> class','una sola palabra','our class')+
     ojo('<b>its</b> = su (de un animal o cosa). <b>it’s</b> = it is. ¡Suenan igual!'),
     rec:'Primero piensa: <b>¿de quién es?</b>',res:['his · her · their','my books','its ≠ it’s']})]
 ],
 stepQ:[
  [mq({tag:'esp',q:F('El libro es de ti y de mí. ¿Cómo decimos?'),opts:[{t:'nuestro libro',ok:1},{t:'su libro',fb:F('«su» es de él, de ella o de ellos. Es de los dos: <b>nuestro</b>.')},{t:'mi libro',fb:F('«mi» es solo mío. Es de los dos: <b>nuestro</b>.')}],why:F('de nosotros → <b>nuestro</b>.')}),
   mq({tag:'esp',q:F('«Su gato.» ¿De quién puede ser?'),opts:[{t:'De él, de ella o de ellos',ok:1},{t:'Solo de ella',fb:F('«Su» también sirve para él y para ellos.')},{t:'Mío',fb:F('Si es mío, digo <b>mi</b> gato.')}],why:F('<b>su</b> sirve para muchos dueños.')}),
   mq({tag:'esp',q:F('¿Cómo dice el inglés «su»?'),opts:[{t:'Con una palabra para cada dueño',ok:1},{t:'Con una sola palabra, como en español',fb:F('El inglés separa: una palabra para él, otra para ella y otra para ellos.')}],why:F('Cada dueño tiene su palabra.')})],
  [mq({tag:'words',ctx:()=>`<div class="fig1">${stk('ID-12','📚')}</div>`,s:'___ books are new.',opts:[{t:'Their',ok:1},{t:'His',fb:F('<b>his</b> es de él. Aquí son dos personas: <b>their</b>.')},{t:'Our',fb:F('<b>our</b> es de nosotros. Los libros son de ellos: <b>their</b>.')}],why:F('they → <b>their</b>.'),tr:'Sus libros son nuevos.'}),
   mq({tag:'words',say:'My backpack is red.',hideSay:true,q:F('Escucha y elige el dibujo.'),opts:[{id:'ID-08',em:'🎒',t:'Mochila roja',ok:1},{id:'OB-01',em:'📘',t:'Libro azul',fb:F('Escuchaste <b>backpack</b> = mochila y <b>red</b> = rojo.')}],why:F('<b>My backpack is red</b> = Mi mochila es roja.')}),
   mq({tag:'words',s:'We are students. ___ teacher is Joe.',opts:[{t:'Our',ok:1},{t:'Their',fb:F('Dice <b>We</b> = nosotros: <b>our</b>.')},{t:'We',fb:F('<b>we</b> es «nosotros». «Nuestro» es <b>our</b>.')}],why:F('we → <b>our</b>.'),tr:'Somos alumnos. Nuestro profesor es Joe.'})],
  [mq({tag:'owner',ctx:()=>`<div class="fig1">${stk('DP-11','☕')}</div>`,s:'___ coffee is hot.',opts:[{t:'His',ok:1},{t:'Her',fb:F('Mira al dueño: Joe es hombre. <b>his</b>.')},{t:'He',fb:F('<b>he</b> es «él». «Su» de él es <b>his</b>.')}],why:F('Joe = he → <b>his</b>.'),tr:'Su café está caliente.'}),
   mq({tag:'owner',ctx:()=>`<div class="fig1">${stk('EX-09','🐱')}</div>`,s:'___ cat is orange.',opts:[{t:'Her',ok:1},{t:'His',fb:F('«Gato» es masculino en español, pero miramos a la <b>dueña</b>: Lillibella. <b>her</b>.')},{t:'She',fb:F('<b>she</b> es «ella». «Su» de ella es <b>her</b>.')}],why:F('Lillibella = she → <b>her</b>.'),tr:'Su gato es anaranjado.'}),
   mq({tag:'plural',q:F('¿Cómo se dice «mis libros»?'),opts:[{t:'my books',ok:1},{t:'mys books',fb:F('<b>my</b> no cambia nunca. La s va solo en books.')},{t:'my book',fb:F('Son varios libros: book<b>s</b>.')}],why:F('<b>my</b> no cambia.')})],
  [mq({tag:'owner',q:F('Joe tiene un perro. «Su perro» es…'),opts:[{t:'his dog',ok:1},{t:'her dog',fb:F('<b>her</b> es de ella. Joe es él: <b>his</b>.')},{t:'your dog',fb:F('<b>your</b> es tuyo. El perro es de Joe: <b>his</b>.')}],why:F('de él → <b>his</b>.')}),
   mq({tag:'its',s:'The dog is happy. ___ ball is blue.',opts:[{t:'Its',ok:1},{t:'It’s',fb:F('<b>It’s</b> = it is. «Su» del perro es <b>its</b>, sin apóstrofo.')},{t:'It',fb:F('<b>it</b> es el perro. «Su» pelota es <b>its</b>.')}],why:F('del perro → <b>its</b>.'),tr:'El perro está feliz. Su pelota es azul.'}),
   mq({tag:'plural',q:F('¿Cómo se dice «nuestra clase»?'),opts:[{t:'our class',ok:1},{t:'we class',fb:F('<b>we</b> es «nosotros». «Nuestra» es <b>our</b>.')},{t:'their class',fb:F('<b>their</b> es de ellos. De nosotros: <b>our</b>.')}],why:F('nuestro y nuestra → <b>our</b>.')})]
 ],
 test:[
  mq({part:'g',tag:'words',s:'I am Yoel. ___ backpack is red.',opts:[{t:'My',ok:1},{t:'I',fb:F('<b>I</b> es «yo». «Mi» es <b>my</b>.')},{t:'Your',fb:F('<b>your</b> es tuyo. Habla Yoel de lo suyo: <b>my</b>.')}],why:F('I → <b>my</b>.'),tr:'Soy Yoel. Mi mochila es roja.'}),
  mq({part:'g',tag:'owner',s:'She is Adelaida. ___ office is big.',opts:[{t:'Her',ok:1},{t:'His',fb:F('Adelaida es ella: <b>her</b>.')},{t:'She',fb:F('<b>she</b> es «ella». «Su» de ella es <b>her</b>.')}],why:F('she → <b>her</b>.'),tr:'Ella es Adelaida. Su oficina es grande.'}),
  mq({part:'g',tag:'owner',s:'He is Joe. ___ book is green.',opts:[{t:'His',ok:1},{t:'Her',fb:F('Joe es él: <b>his</b>.')},{t:'He’s',fb:F('<b>He’s</b> = he is. «Su» de él es <b>his</b>.')}],why:F('he → <b>his</b>.'),tr:'Él es Joe. Su libro es verde.'}),
  mq({part:'g',tag:'words',s:'They are students. ___ teacher is Joe.',opts:[{t:'Their',ok:1},{t:'They',fb:F('<b>they</b> es «ellos». «Su» de ellos es <b>their</b>.')},{t:'Our',fb:F('<b>our</b> es de nosotros. Dice <b>They</b>: <b>their</b>.')}],why:F('they → <b>their</b>.'),tr:'Ellos son alumnos. Su profesor es Joe.'}),
  mq({part:'g',tag:'its',ctx:()=>`<div class="fig1">${stk('ID-10','🐶')}</div>`,s:'___ ball is blue.',opts:[{t:'Its',ok:1},{t:'It’s',fb:F('<b>It’s</b> = it is. Aquí va <b>its</b>, sin apóstrofo.')},{t:'Their',fb:F('Es un solo perro: <b>its</b>.')}],why:F('del perro → <b>its</b>.'),tr:'Su pelota es azul.'}),
  mq({part:'r',tag:'words',ctx:()=>chatCtx('Ariela te da un libro',[{id:'ariela',en:'Is this my book?',es:'¿Este es mi libro?'}]),q:F('El libro es de Ariela. ¿Qué respondes?'),opts:[{t:'Yes, it’s your book.',ok:1},{t:'Yes, it’s my book.',fb:F('<b>my</b> es mío, de quien habla. Es de Ariela y le hablas a ella: <b>your</b>.')},{t:'Yes, it’s you book.',fb:F('<b>you</b> es «tú». «Tu» libro es <b>your</b> book.')}],why:F('Le hablas a ella → <b>your</b> book.')}),
  mq({part:'r',tag:'owner',say:'Her cat is orange.',hideSay:true,q:F('Escucha. ¿De quién hablan?'),opts:[{id:'EX-09',em:'🐱',t:'Lillibella',ok:1},{id:'DP-11',em:'☕',t:'Joe',fb:F('Escuchaste <b>her</b> = de ella. De Joe sería <b>his</b>.')}],why:F('<b>her</b> cat = el gato de ella.')}),
  mq({part:'r',tag:'words',ctx:()=>noteCtx('🪪 Tarjeta de la clase','<b>Students:</b> Yoel, Lillibella<br><b>Teacher:</b> Joe'),q:F('Yoel y Lillibella presentan a su profesor. ¿Qué dicen?'),opts:[{t:'Our teacher is Joe.',ok:1},{t:'Their teacher is Joe.',fb:F('Hablan ellos mismos: «nuestro» = <b>our</b>.')},{t:'Our teacher is Yoel.',fb:F('La tarjeta dice <b>Teacher: Joe</b>.')}],why:F('Hablan ellos: we → <b>our</b>.')})
 ],
 tags:{esp:[F('mi, tu, su en español'),0],words:[F('my · your · our · their'),1],owner:[F('his o her: mira al dueño'),2],plural:[F('my book · my books'),2],its:[F('its y it’s'),3]},
 matome:()=>tarjetas([{id:'P-01',em:'🙋',w:'I → <b>my</b>',tr:'mi · mis',say:'my'},{id:'P-02',em:'🫵',w:'you → <b>your</b>',tr:'tu · tus · su (de usted)',say:'your'},{id:'joe',w:'he → <b>his</b>',tr:'su (de él)',say:'his'},{id:'adelaida',w:'she → <b>her</b>',tr:'su (de ella)',say:'her'},{id:'ID-10',em:'🐶',w:'it → <b>its</b>',tr:'su (de animal o cosa)',say:'its'},{id:'ID-03',em:'👭',w:'we → <b>our</b>',tr:'nuestro · nuestra',say:'our'},{id:'ID-12',em:'📚',w:'they → <b>their</b>',tr:'su (de ellos)',say:'their'}])+
   ojo('no lleva s: <span class="no">mys books</span> → <b>my</b> books.')+`<div class="resumen"><b>En resumen</b><span class="chip">mira al dueño</span><span class="chip">no cambia</span><span class="chip">its ≠ it’s</span></div>`+neuro('toca tus cosas y di <b>my book</b>, <b>my bag</b>, <b>my phone</b>…')
};



