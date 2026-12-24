/* Pre-A1 · m4 */
LEVELS.ps={key:'ps',label:'Pre-A1 · M4',topic:'Present simple',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('I, you, we, they')},{name:F('He, she, it: + s')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Lo que haces siempre',html:lines(['Usamos el <b>presente</b> para la rutina: lo que hacemos todos los días.'])+
     tarjetas([{id:'RU-01',em:'🌅',w:'Ariela se levant<b>a</b> temprano.'},{id:'RU-02',em:'⚽',w:'Yoel jueg<b>a</b> fútbol.'},{id:'RU-03',em:'📚',w:'Ellas estudi<b>an</b> inglés.'},{id:'P-08',em:'🧑‍🏫',w:'Joe enseñ<b>a</b> inglés.'}]),
     rec:'rutina → <b>presente</b>'}),
   ()=>({t:'El verbo cambia mucho',html:lines(['En español, el final del verbo dice <b>quién</b> lo hace.'])+
     tarjetas([{em:'🙋',w:'yo jueg<b>o</b>'},{em:'🫵',w:'tú jueg<b>as</b>'},{em:'👦',w:'él jueg<b>a</b>'},{em:'👭',w:'ellos jueg<b>an</b>'}])+
     neuro('en inglés solo hay <b>dos</b> formas: <b>play</b> y <b>plays</b>. ¡Mucho más fácil!'),
     rec:'español: muchas formas · inglés: <b>dos</b>',res:['rutina','play · plays']})],
  [()=>({t:'El verbo no cambia',html:formula([{t:'I · you · we · they'},'+',{t:'<em>play</em>',s:'verbo solo'}])+
     tarjetasUno([{id:'RU-03',em:'📚',w:'They <b>study</b> English.',tr:'Ellas estudian inglés.',say:'They study English.'},{id:'ariela',w:'I <b>teach</b> English.',tr:'Yo enseño inglés.',say:'I teach English.'}]),
     rec:'I, you, we, they → <b>verbo solo</b>'}),
   ()=>({t:'Verbos de todos los días',html:tarjetas([{em:'🍽️',w:'<b>eat</b>',tr:'comer',say:'eat'},{em:'🥛',w:'<b>drink</b>',tr:'beber',say:'drink'},{em:'💼',w:'<b>work</b>',tr:'trabajar',say:'work'},{em:'🏠',w:'<b>live</b>',tr:'vivir',say:'live'},{em:'📖',w:'<b>read</b>',tr:'leer',say:'read'},{em:'🌅',w:'<b>get up</b>',tr:'levantarse',say:'get up'}])+
     ex('We <b>live</b> in Tingo María.','Vivimos en Tingo María.')+ex('I <b>get up</b> early.','Me levanto temprano.'),
     rec:'We <b>live</b>, they <b>live</b>: es igual.',res:['I play','you play','we play','they play']})],
  [()=>({t:'La s de él y ella',html:formula([{t:'he · she · it'},'+',{t:'play<em>s</em>',s:'verbo + s',res:1}])+
     tarjetasUno([{id:'GIF-RU-01',em:'⚽',w:'Yoel play<b>s</b> soccer.',tr:'Yoel juega fútbol.',say:'Yoel plays soccer.'},{id:'RU-01',em:'🌅',w:'Ariela get<b>s</b> up early.',tr:'Ariela se levanta temprano.',say:'Ariela gets up early.'}])+
     ojo('Yoel = <b>he</b>. Ariela = <b>she</b>. Los nombres también llevan la <b>s</b>.'),
     rec:'he, she, it, un nombre → <b>+ s</b>'}),
   ()=>({t:'Tres que cambian más',html:tarjetasUno([{id:'P-08',em:'🧑‍🏫',w:'Joe teach<b>es</b> English.',tr:'teach → teaches · termina en ch, sh, s, x, o: + es',say:'Joe teaches English.'},{em:'📚',w:'She stud<b>ies</b> English.',tr:'study → studies · consonante + y: ies',say:'She studies English.'},{id:'EX-09',em:'🐱',w:'Lillibella <b>has</b> a cat.',tr:'have → has · cambia todo',say:'Lillibella has a cat.'}]),
     rec:'teach<b>es</b> · stud<b>ies</b> · <b>has</b>',res:['plays','teaches','studies','has']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · La s','«Yoel jueg<b>a</b>.»','cambia el final','Yoel play<b>s</b>.','la s no es plural','Yoel plays.')+vsRow('2 · Quién','«Juego fútbol.»','sin «yo»','<b>I</b> play soccer.','siempre con I','I play soccer.')+vsRow('3 · Sin «be»','«Yo juego.»','un verbo','I <b>play</b>.','un verbo, sin am','I play.')+
     ojo('<span class="no">I am play soccer.</span> → I <b>play</b> soccer.'),
     rec:'Un solo verbo: <b>I play</b>, <b>he plays</b>.',res:['quién + verbo','he, she, it + s']})]
 ],
 stepQ:[
  [Q1('esp',hoy('¿Cuál habla de una rutina?'),op('Yoel juega fútbol los sábados.',['Yoel está en casa.','Eso dice dónde está ahora. La rutina es lo que <b>hace</b> siempre.'],['Yoel es alto.','Eso dice cómo es. La rutina es lo que <b>hace</b> siempre.']),'Lo que hace siempre → <b>rutina</b>.'),
   Q1('esp',hoy('«Ellas ___ inglés.»'),op('estudian',['estudia','«estudia» va con ella, una sola.'],['estudio','«estudio» va con yo.']),'ellas → estudi<b>an</b>.'),
   Q1('esp',hoy('¿Cuántas formas tiene «play» en presente?'),op('Dos',['Cinco o seis, como en español','En inglés son solo <b>play</b> y <b>plays</b>.'],['Una','Son dos: <b>play</b> y <b>plays</b>.']),'<b>play</b> y <b>plays</b>.')],
  [Q1('they',{ctx:fig('RU-03','📚'),s:'They ___ English.'},op('study',['studies','<b>studies</b> va con he o she. Con they: <b>study</b>.'],['are study','Un solo verbo, sin are: They <b>study</b>.']),'they → <b>study</b>.',{tr:'Ellas estudian inglés.'}),
   Q1('they',{s:'I ___ soccer.'},op('play',['plays','La <b>s</b> es para he, she, it.'],['am play','Un solo verbo, sin am: I <b>play</b>.']),'I → <b>play</b>.',{tr:'Yo juego fútbol.'}),
   Q1('they',hoy('¿Qué significa «We live in Peru»?'),op('Vivimos en Perú.',['Ellos viven en Perú.','<b>We</b> es nosotros. Ellos es <b>they</b>.'],['Vivo en Perú.','<b>We</b> es nosotros. Yo es <b>I</b>.']),'We live = <b>vivimos</b>.')],
  [Q1('s',{ctx:fig('RU-02','⚽'),s:'Yoel ___ soccer.'},op('plays',['play','Yoel = <b>he</b>: necesita la <b>s</b>.'],['is play','Un solo verbo, sin is: Yoel <b>plays</b>.']),'he → play<b>s</b>.',{tr:'Yoel juega fútbol.'}),
   Q1('irr',{ctx:fig('EX-09','🐱'),s:'Lillibella ___ a cat.'},op('has',['have','Lillibella = <b>she</b>: <b>has</b>.'],['haves','<b>have</b> no lleva s: cambia a <b>has</b>.']),'she → <b>has</b>.',{tr:'Lillibella tiene un gato.'}),
   Q1('s',oye('Ariela gets up early.'),opi(['RU-01','Se levanta'],['ariela','Saluda','Escuchaste <b>gets up early</b> = se levanta temprano.']),'<b>gets up</b> = se levanta.')],
  [Q1('vs',hoy('¿Cómo se dice «Joe enseña inglés»?'),op('Joe teaches English.',['Joe teach English.','Joe = he: teach<b>es</b>.'],['Joe is teach English.','Un solo verbo, sin is: Joe <b>teaches</b>.']),'Joe teach<b>es</b> English.'),
   Q1('vs',hoy('¿Cómo se dice «Estudio inglés»?'),op('I study English.',['Study English.','En inglés hay que decir quién: <b>I</b>.'],['I am study English.','Un solo verbo, sin am.']),'<b>I</b> study.'),
   {type:'chips',tag:'vs',q:F('Arma la oración: «Ella vive en Lima.»'),chunks:['She','lives','in Lima'],ans:'She lives in Lima',punct:'.',why:F('she → live<b>s</b>.')}]
 ],
 test:[
  G1('s',{ctx:fig('RU-01','🌅'),s:'Ariela ___ up early.'},op('gets',['get','Ariela = she: get<b>s</b>.'],['is get','Un solo verbo, sin is.']),'she → get<b>s</b>.',{tr:'Ariela se levanta temprano.'}),
  G1('they',{s:'We ___ in Tingo María.'},op('live',['lives','La s es para he, she, it.'],['are live','Un solo verbo, sin are.']),'we → <b>live</b>.',{tr:'Vivimos en Tingo María.'}),
  G1('irr',{ctx:fig('P-08','🧑‍🏫'),s:'Joe ___ English.'},op('teaches',['teachs','Termina en <b>ch</b>: lleva <b>-es</b>.'],['teach','Joe = he: teach<b>es</b>.']),'teach → teach<b>es</b>.',{tr:'Joe enseña inglés.'}),
  G1('irr',hoy('Con «she», «study» cambia a…'),op('studies',['studys','Consonante + y → <b>ies</b>.'],['study','Con she cambia: stud<b>ies</b>.']),'study → stud<b>ies</b>.'),
  G1('vs',hoy('Elige la oración correcta.'),op('He has a dog.',['He have a dog.','Con he: <b>has</b>.'],['He is have a dog.','Un solo verbo: he <b>has</b>.']),'he → <b>has</b>.'),
  R1('s',{ctx:()=>noteCtx('🪪 Mi amigo','Name: Yoel<br>Sport: soccer<br>City: Tingo María'),q:F('¿Qué oración es correcta?')},op('He plays soccer.',['He play soccer.','Falta la <b>s</b>: he play<b>s</b>.'],['She plays soccer.','Yoel es <b>he</b>.']),'Yoel → <b>He plays</b>.'),
  R1('they',{ctx:()=>chatCtx('WhatsApp de Giuliana',[{id:'giuliana',en:'I get up early. I eat and I study.',es:'Me levanto temprano. Como y estudio.'}]),q:F('Cuéntale a otra persona. ¿Qué dices de Giuliana?')},op('She gets up early.',['She get up early.','Falta la <b>s</b>: she get<b>s</b> up.'],['I gets up early.','Hablas de ella: <b>She</b>.']),'I get up → She get<b>s</b> up.'),
  R1('irr',oye('Lillibella has a cat.','Escucha. ¿Qué tiene Lillibella?'),opi(['EX-09','Un gato'],['P-03','Un perro','Escuchaste <b>a cat</b> = un gato. Perro es <b>dog</b>.']),'<b>has a cat</b> = tiene un gato.')
 ],
 tags:{esp:[F('la rutina en español'),0],they:[F('I, you, we, they + verbo'),1],s:[F('he, she, it + s'),2],irr:[F('teaches · studies · has'),2],vs:[F('un solo verbo, sin am'),3]},
 matome:()=>tarjetas([{id:'RU-03',em:'📚',w:'They <b>study</b>.',tr:'I, you, we, they',say:'They study English.'},{id:'RU-02',em:'⚽',w:'He play<b>s</b>.',tr:'he, she, it + s',say:'Yoel plays soccer.'},{id:'P-08',em:'🧑‍🏫',w:'Joe teach<b>es</b>.',tr:'ch, sh, s, x, o + es',say:'Joe teaches English.'},{id:'EX-09',em:'🐱',w:'She <b>has</b> a cat.',tr:'have → has',say:'Lillibella has a cat.'}])+ojo('<span class="no">I am play</span> → I <b>play</b>.')+enRes('I play','he plays','she has')+neuro('di 3 cosas que haces todos los días: <b>I get up</b>, <b>I eat</b>…')
};
LEVELS.psn={key:'psn',label:'Pre-A1 · M4',topic:'Don’t and doesn’t',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('don’t')},{name:F('doesn’t')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'Solo agregamos «no»',html:lines(['Para negar, el español pone <span class="k">no</span> antes del verbo.'])+
     tarjetas([{id:'RU-04',em:'🥛',w:'<b>No</b> toma café.',tr:'Toma leche.'},{id:'RU-05',em:'🚶',w:'<b>No</b> toma el bus.',tr:'Camina.'}]),
     rec:'<b>no</b> + verbo'}),
   ()=>({t:'El inglés necesita ayuda',html:lines(['En inglés, «no» solo no alcanza.','Viene una palabra que ayuda: <span class="k">do</span>.'])+
     formula([{t:'do + not'},'=',{t:'<em>don’t</em>',res:1}])+formula([{t:'does + not'},'=',{t:'<em>doesn’t</em>',res:1}])+
     neuro('<b>do</b> aquí no significa «hacer». Solo es el ayudante del «no».'),
     rec:'no + verbo → <b>don’t</b>, <b>doesn’t</b> + verbo',res:['don’t','doesn’t']})],
  [()=>({t:'I, you, we, they: don’t',html:formula([{t:'They'},'+',{t:'<em>don’t</em>'},'+',{t:'play'}])+
     tarjetasUno([{id:'RU-06',em:'🏐',w:'They <b>don’t play</b> soccer. They play volleyball.',tr:'No juegan fútbol. Juegan vóley.',say:"They don't play soccer. They play volleyball."},{em:'☕',w:'I <b>don’t drink</b> coffee.',tr:'No tomo café.',say:"I don't drink coffee."}]),
     rec:'I, you, we, they → <b>don’t</b> + verbo'}),
   ()=>({t:'Úsalo para hablar de ti',html:dlg([{id:'joe',en:'I drink coffee.',es:'Yo tomo café.'},{id:'yoel',me:1,en:'I <b>don’t drink</b> coffee. I drink water.',es:'Yo no tomo café. Tomo agua.'}])+
     dlg([{id:'adelaida',en:'We work on Monday.',es:'Trabajamos el lunes.'},{id:'lillibella',me:1,en:'We <b>don’t work</b>. We study!',es:'Nosotras no trabajamos. ¡Estudiamos!'}]),
     rec:'I <b>don’t</b>… · We <b>don’t</b>…',res:['I don’t','you don’t','we don’t','they don’t']})],
  [()=>({t:'He, she, it: doesn’t',html:formula([{t:'She'},'+',{t:'<em>doesn’t</em>'},'+',{t:'drink'}])+
     tarjetasUno([{id:'RU-04',em:'🥛',w:'Lillibella <b>doesn’t drink</b> coffee. She drinks milk.',tr:'No toma café. Toma leche.',say:"Lillibella doesn't drink coffee. She drinks milk."},{id:'RU-05',em:'🚶',w:'Joe <b>doesn’t take</b> the bus. He walks.',tr:'No toma el bus. Camina.',say:"Joe doesn't take the bus. He walks."}]),
     rec:'he, she, it → <b>doesn’t</b> + verbo'}),
   ()=>({t:'La s se muda',html:lines(['La <b>s</b> ya está en do<b>es</b>n’t.','Por eso el verbo queda <b>solo</b>.'])+
     formula([{t:'She drink<em>s</em>'},'→',{t:'She do<em>es</em>n’t drink',res:1}])+
     ojo('<span class="no">She doesn’t drinks</span> → She doesn’t <b>drink</b>.')+
     neuro('hay una sola <b>s</b>. Si la tiene doesn’t, el verbo se queda sin ella.'),
     rec:'doesn’t + verbo <b>sin s</b>',res:['he doesn’t','she doesn’t','sin s']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El ayudante','«<b>No</b> juego.»','solo «no»','I <b>don’t</b> play.','do + not',"I don't play.")+vsRow('2 · La s','«Ella <b>no</b> come.»','','She <b>doesn’t</b> eat.','el verbo sin s',"She doesn't eat.")+vsRow('3 · Con be','«No soy alto.»','','I<b>’m not</b> tall.','con be no va don’t',"I'm not tall.")+
     ojo('<span class="no">I no play.</span> → I <b>don’t</b> play.'),
     rec:'verbo → <b>don’t</b> · am, is, are → <b>not</b>',res:['don’t','doesn’t','isn’t']})]
 ],
 stepQ:[
  [Q1('esp',hoy('¿Dónde va «no» en español?'),op('Antes del verbo',['Al final de la oración','Decimos «<b>no</b> juego», con «no» antes.']),'<b>no</b> + verbo.'),
   Q1('esp',hoy('En inglés, ¿qué necesita el «no»?'),op('Un ayudante: do o does',['Nada, va solo','«I no play» no es correcto. Necesita <b>do</b> o <b>does</b>.']),'<b>do</b> + not = don’t.'),
   Q1('esp',hoy('«I don’t play.» ¿Aquí «do» significa «hacer»?'),op('No, solo ayuda',['Sí, «hacer»','La oración dice «No juego». <b>do</b> solo ayuda al «no».']),'<b>do</b> es un ayudante.')],
  [Q1('dont',{ctx:fig('RU-06','🏐'),s:'They ___ soccer.'},op('don’t play',['no play','Falta el ayudante: <b>don’t</b> play.'],['doesn’t play','<b>doesn’t</b> es para he, she, it.']),'they → <b>don’t</b>.',{tr:'No juegan fútbol.'}),
   Q1('dont',{s:'I ___ drink coffee.'},op('don’t',['am not','Hay un verbo, <b>drink</b>: va con <b>don’t</b>.'],['doesn’t','<b>doesn’t</b> es para he, she, it.']),'I → <b>don’t</b>.',{tr:'No tomo café.'}),
   {type:'chips',tag:'dont',q:F('Arma la oración: «No trabajamos.»'),chunks:['We','don’t','work'],ans:'We don’t work',punct:'.',why:F('we + <b>don’t</b> + verbo.')}],
  [Q1('doesnt',{ctx:fig('RU-05','🚶'),s:'Joe ___ take the bus.'},op('doesn’t',['don’t','Joe = <b>he</b>: doesn’t.'],['isn’t','Hay un verbo, <b>take</b>: va con <b>doesn’t</b>.']),'he → <b>doesn’t</b>.',{tr:'Joe no toma el bus.'}),
   Q1('sins',{ctx:fig('RU-04','🥛'),s:'She doesn’t ___ coffee.'},op('drink',['drinks','La <b>s</b> ya está en doesn’t: <b>drink</b>.'],['drinking','Después de doesn’t va el verbo solo: <b>drink</b>.']),'doesn’t + <b>drink</b>.',{tr:'Ella no toma café.'}),
   Q1('doesnt',oye("Lillibella doesn't drink coffee. She drinks milk.",'Escucha. ¿Qué toma Lillibella?'),op('Leche',['Café','Escuchaste <b>doesn’t drink coffee</b> = no toma café.']),'She drinks <b>milk</b>.')],
  [Q1('vs',hoy('¿Cómo se dice «No juego fútbol»?'),op('I don’t play soccer.',['I no play soccer.','Falta el ayudante: <b>don’t</b>.'],['I’m not play soccer.','<b>play</b> es un verbo de acción: va con <b>don’t</b>.']),'I <b>don’t</b> play.'),
   Q1('be',hoy('¿Cómo se dice «No soy profesor»?'),op('I’m not a teacher.',['I don’t a teacher.','«Soy» es <b>am</b>: I’m <b>not</b>.'],['I don’t be a teacher.','Con am, is, are no va don’t: I’m <b>not</b>.']),'be → <b>not</b>, sin don’t.'),
   Q1('sins',hoy('¿Cuál es correcta?'),op('Yoel doesn’t live in Lima.',['Yoel doesn’t lives in Lima.','La s ya está en doesn’t: <b>live</b>.'],['Yoel don’t live in Lima.','Yoel = he: <b>doesn’t</b>.']),'doesn’t + <b>live</b>.')]
 ],
 test:[
  G1('dont',{s:'We ___ on Sunday.'},op('don’t work',['doesn’t work','<b>doesn’t</b> es para he, she, it.'],['no work','Falta el ayudante: <b>don’t</b>.']),'we → <b>don’t</b>.',{tr:'No trabajamos el domingo.'}),
  G1('doesnt',{s:'Adelaida ___ play soccer.'},op('doesn’t',['don’t','Adelaida = she: <b>doesn’t</b>.'],['isn’t','Hay un verbo, play: <b>doesn’t</b>.']),'she → <b>doesn’t</b>.',{tr:'Adelaida no juega fútbol.'}),
  G1('sins',{s:'He doesn’t ___ a car.'},op('have',['has','La s ya está en doesn’t: <b>have</b>.'],['haves','Después de doesn’t va el verbo solo: <b>have</b>.']),'doesn’t + <b>have</b>.',{tr:'Él no tiene auto.'}),
  G1('be',{s:'She ___ a teacher. She’s a student.'},op('isn’t',['doesn’t','No hay verbo de acción. «No es» = <b>isn’t</b>.'],['don’t','«No es» = <b>isn’t</b>.']),'no es → <b>isn’t</b>.',{tr:'No es profesora. Es estudiante.'}),
  G1('vs',hoy('Elige la oración correcta.'),op('I don’t like coffee.',['I no like coffee.','Falta el ayudante: <b>don’t</b>.'],['I not like coffee.','<b>not</b> necesita a do: <b>don’t</b>.']),'I <b>don’t</b> like.'),
  R1('doesnt',{ctx:()=>tableCtx('¿Quién hace qué?',['','Joe','Giuliana'],[['soccer','❌','✅'],['volleyball','✅','❌']]),q:F('Según la tabla, ¿qué es verdad?')},op('Joe doesn’t play soccer.',['Giuliana doesn’t play soccer.','Giuliana tiene ✅ en soccer.'],['Joe don’t play soccer.','Joe = he: <b>doesn’t</b>.']),'Joe ❌ soccer → <b>doesn’t play</b>.'),
  R1('dont',{ctx:()=>chatCtx('En casa de Ariela',[{id:'ariela',en:'Coffee?',es:'¿Café?'}]),q:F('Tú no tomas café. ¿Qué respondes?')},op('No, thank you. I don’t drink coffee.',['No, thank you. I doesn’t drink coffee.','Con I: <b>don’t</b>.'],['No, thank you. I’m not coffee.','Eso dice «No soy café».']),'I <b>don’t</b> drink coffee.'),
  R1('doesnt',oye("Joe doesn't take the bus. He walks.",'Escucha. ¿Cómo va Joe?'),opi(['RU-05','Camina'],['PR-06','En bus','Escuchaste <b>doesn’t take the bus</b> = no toma el bus.']),'<b>He walks</b> = camina.')
 ],
 tags:{esp:[F('«no» y su ayudante'),0],dont:[F('I, you, we, they + don’t'),1],doesnt:[F('he, she, it + doesn’t'),2],sins:[F('después de doesn’t, verbo sin s'),2],be:[F('con be no va don’t'),3],vs:[F('I no play → I don’t play'),3]},
 matome:()=>tarjetasUno([{id:'RU-06',em:'🏐',w:'They <b>don’t</b> play soccer.',tr:'I, you, we, they',say:"They don't play soccer."},{id:'RU-04',em:'🥛',w:'She <b>doesn’t</b> drink coffee.',tr:'he, she, it · verbo sin s',say:"She doesn't drink coffee."}])+ojo('<span class="no">I no play</span> · <span class="no">doesn’t drinks</span>')+enRes('don’t + verbo','doesn’t + verbo','be → not')+neuro('di 3 cosas que <b>no</b> haces: <b>I don’t</b>…')
};
LEVELS.ptime={key:'ptime',label:'Pre-A1 · M4',topic:'In, on, at: time',pass:75,rate:0.72,
 steps:[{name:F('En español','In Spanish')},{name:F('at · on')},{name:F('in')},{name:F('Español vs inglés','Spanish vs English')}],
 slides:[
  [()=>({t:'¿Cuándo pasa?',html:lines(['Para decir cuándo, el español cambia de palabra.'])+
     tarjetas([{em:'🕖',w:'<b>a</b> las 7'},{id:'EX-08',em:'🥋',w:'<b>los</b> sábados'},{id:'RU-08',em:'🍵',w:'<b>en</b> la mañana'},{id:'RU-09',em:'🎂',w:'<b>en</b> diciembre'}]),
     rec:'a las 7 · los sábados · en diciembre'}),
   ()=>({t:'El inglés usa tres',html:lines(['En inglés hay tres palabras: <span class="k">at</span>, <span class="k">on</span>, <span class="k">in</span>.','Depende del <b>tamaño</b> del tiempo.'])+
     tarjetasUno([{em:'🕖',w:'<b>at</b> → una hora',tr:'lo más pequeño'},{em:'📅',w:'<b>on</b> → un día',tr:'mediano'},{em:'🗓️',w:'<b>in</b> → un mes, un año',tr:'lo más grande'}])+
     neuro('de pequeño a grande: <b>at, on, in</b>.'),
     rec:'hora → <b>at</b> · día → <b>on</b> · mes → <b>in</b>',res:['at','on','in']})],
  [()=>({t:'at: la hora',html:tarjetasUno([{em:'🕖',w:'I get up <b>at</b> 7:00.',tr:'Me levanto a las 7.',say:'I get up at seven.'},{id:'RU-07',em:'🌙',w:'I sleep <b>at</b> night.',tr:'Duermo en la noche.',say:'I sleep at night.'}])+
     ojo('<b>at night</b> es especial: apréndela de memoria.'),
     rec:'hora → <b>at</b> · también <b>at night</b>'}),
   ()=>({t:'on: el día',html:tarjetasUno([{id:'EX-08',em:'🥋',w:'Giuliana trains <b>on</b> Saturdays.',tr:'Giuliana entrena los sábados.',say:'Giuliana trains on Saturdays.'},{em:'📅',w:'I study <b>on</b> Monday.',tr:'Estudio el lunes.',say:'I study on Monday.'}])+
     lines(['Los días llevan <b>mayúscula</b>: Monday, Saturday.']),
     rec:'días → <b>on</b>',res:['at 7:00','at night','on Monday']})],
  [()=>({t:'in: mes, año y partes del día',html:tarjetasUno([{id:'RU-09',em:'🎂',w:'My birthday is <b>in</b> December.',tr:'Mi cumpleaños es en diciembre.',say:'My birthday is in December.'},{id:'RU-08',em:'🍵',w:'Adelaida drinks tea <b>in the</b> morning.',tr:'Adelaida toma té en la mañana.',say:'Adelaida drinks tea in the morning.'}])+
     ex('<b>in the</b> afternoon','en la tarde')+ex('<b>in the</b> evening','al anochecer'),
     rec:'mes, año → <b>in</b> · mañana, tarde → <b>in the</b>'}),
   ()=>({t:'Un día completo',html:`<div class="ctx"><table><tr><th>¿cuándo?</th><th>palabra</th></tr><tr><td>7:00 · night</td><td><b class="mk">at</b> ${SAY('at seven. at night.')}</td></tr><tr><td>Monday · Saturday</td><td><b class="mk">on</b> ${SAY('on Monday. on Saturday.')}</td></tr><tr><td>December · 2026</td><td><b class="mk">in</b> ${SAY('in December. in 2026.')}</td></tr><tr><td>the morning · the afternoon</td><td><b class="mk">in</b> ${SAY('in the morning. in the afternoon.')}</td></tr></table></div>`+
     neuro('mañana y tarde van con <b>in the</b>. La noche es la rebelde: <b>at</b> night.'),
     rec:'in the morning, <b>pero</b> at night',res:['in December','in the morning','at night']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Los días','«<b>el</b> lunes»','con «el»','<b>on</b> Monday','on, sin the','on Monday')+vsRow('2 · La hora','«<b>a las</b> 7»','dos palabras','<b>at</b> 7:00','una sola','at seven')+vsRow('3 · La noche','«<b>en</b> la noche»','','<b>at</b> night','sin the','at night')+
     ojo('<span class="no">in Monday</span> · <span class="no">the Monday</span> → <b>on</b> Monday.'),
     rec:'at + hora · on + día · in + mes',res:['at','on','in']})]
 ],
 stepQ:[
  [Q1('esp',hoy('«Me levanto ___ las seis.»'),op('a',['en','Con la hora decimos «<b>a</b> las seis».'],['los','«los» va con días: los lunes.']),'hora → <b>a las</b>.'),
   Q1('esp',hoy('En inglés, ¿de qué depende la palabra?'),op('Del tamaño: hora, día o mes',['De si es masculino o femenino','Eso no existe en inglés para el tiempo. Importa el <b>tamaño</b>.']),'hora, día, mes → <b>at, on, in</b>.'),
   Q1('esp',hoy('¿Cuál es el tiempo más grande?'),op('un año',['un día','Un año tiene 365 días.'],['una hora','La hora es la más pequeña: va con <b>at</b>.']),'año → <b>in</b>.')],
  [Q1('at',{s:'I get up ___ 6:00.'},op('at',['on','<b>on</b> es para días. Hora: <b>at</b>.'],['in','<b>in</b> es para meses y años. Hora: <b>at</b>.']),'hora → <b>at</b>.',{tr:'Me levanto a las 6.'}),
   Q1('on',{ctx:fig('EX-08','🥋'),s:'Giuliana trains ___ Saturdays.'},op('on',['in','<b>in</b> es para meses. Día: <b>on</b>.'],['the','«los sábados» = <b>on</b> Saturdays.']),'día → <b>on</b>.',{tr:'Giuliana entrena los sábados.'}),
   Q1('at',{ctx:fig('RU-07','🌙'),s:'I sleep ___ night.'},op('at',['in the','<b>in the</b> va con morning. La noche: <b>at</b> night.'],['on','<b>on</b> es para días. La noche: <b>at</b> night.']),'<b>at</b> night.',{tr:'Duermo en la noche.'})],
  [Q1('in',{ctx:fig('RU-09','🎂'),s:'My birthday is ___ December.'},op('in',['on','<b>on</b> es para un día. Mes: <b>in</b>.'],['at','<b>at</b> es para la hora. Mes: <b>in</b>.']),'mes → <b>in</b>.',{tr:'Mi cumpleaños es en diciembre.'}),
   Q1('in',{ctx:fig('RU-08','🍵'),s:'Adelaida drinks tea ___ morning.'},op('in the',['at','<b>at</b> va con night. La mañana: <b>in the</b>.'],['in','Falta <b>the</b>: in <b>the</b> morning.']),'<b>in the</b> morning.',{tr:'Adelaida toma té en la mañana.'}),
   Q1('in',oye('I sleep at night.'),opi(['RU-07','En la noche'],['RU-08','En la mañana','Escuchaste <b>at night</b> = en la noche.']),'<b>at night</b> = en la noche.')],
  [Q1('vs',hoy('¿Cómo se dice «el lunes»?'),op('on Monday',['the Monday','Con días no va the: <b>on</b>.'],['in Monday','<b>in</b> es para meses: <b>on</b> Monday.']),'día → <b>on</b>.'),
   Q1('vs',hoy('¿Cómo se dice «a las ocho»?'),op('at eight',['at the eight','La hora no lleva the.'],['in eight','Hora: <b>at</b>.']),'hora → <b>at</b>.'),
   {type:'chips',tag:'vs',q:F('Arma la oración: «Trabajo en la mañana.»'),chunks:['I','work','in the','morning'],ans:'I work in the morning',punct:'.',why:F('mañana → <b>in the</b> morning.')}]
 ],
 test:[
  G1('at',{s:'The class is ___ 9:00.'},op('at',['on','<b>on</b> es para días.'],['in','<b>in</b> es para meses y años.']),'hora → <b>at</b>.',{tr:'La clase es a las 9.'}),
  G1('on',{s:'We don’t work ___ Sunday.'},op('on',['at','<b>at</b> es para la hora.'],['in','<b>in</b> es para meses.']),'día → <b>on</b>.',{tr:'No trabajamos el domingo.'}),
  G1('in',{s:'Her birthday is ___ May.'},op('in',['on','<b>May</b> es un mes: <b>in</b>.'],['at','<b>May</b> es un mes: <b>in</b>.']),'mes → <b>in</b>.',{tr:'Su cumpleaños es en mayo.'}),
  G1('in',{s:'He studies ___ afternoon.'},op('in the',['at','<b>at</b> va con night.'],['on','<b>on</b> va con días.']),'<b>in the</b> afternoon.',{tr:'Él estudia en la tarde.'}),
  G1('vs',hoy('Elige la correcta.'),op('at night',['in the night','La noche es especial: <b>at</b> night.'],['on night','<b>on</b> es para días.']),'<b>at</b> night.'),
  R1('on',{ctx:()=>noteCtx('🥋 Academia','Karate: Saturday, 5:00'),q:F('¿Cómo lo dices?')},op('Karate is on Saturday at 5:00.',['Karate is at Saturday on 5:00.','Están cambiadas: <b>on</b> + día, <b>at</b> + hora.'],['Karate is in Saturday at 5:00.','Día: <b>on</b> Saturday.']),'<b>on</b> Saturday, <b>at</b> 5:00.'),
  R1('in',{ctx:()=>chatCtx('WhatsApp de Yoel',[{id:'yoel',en:'I study in the morning and I play soccer at 4:00.',es:'Estudio en la mañana y juego fútbol a las 4.'}]),q:F('¿Cuándo estudia Yoel?')},op('En la mañana',['A las 4:00','A las 4:00 <b>juega fútbol</b>.']),'He studies <b>in the morning</b>.'),
  R1('in',oye('My birthday is in December.','Escucha. ¿Cuándo es su cumpleaños?'),op('En diciembre',['En septiembre','Escuchaste <b>December</b> = diciembre.'],['El domingo','Escuchaste <b>in December</b>, un mes.']),'<b>in December</b>.')
 ],
 tags:{esp:[F('¿cuándo? en español'),0],at:[F('at + hora · at night'),1],on:[F('on + día'),1],in:[F('in + mes · in the morning'),2],vs:[F('el lunes = on Monday'),3]},
 matome:()=>tarjetas([{em:'🕖',w:'<b>at</b> 7:00',tr:'hora',say:'at seven'},{id:'RU-07',em:'🌙',w:'<b>at</b> night',tr:'especial',say:'at night'},{id:'EX-08',em:'🥋',w:'<b>on</b> Saturday',tr:'día',say:'on Saturday'},{id:'RU-09',em:'🎂',w:'<b>in</b> December',tr:'mes',say:'in December'},{id:'RU-08',em:'🍵',w:'<b>in the</b> morning',tr:'parte del día',say:'in the morning'}])+ojo('<span class="no">the Monday</span> → <b>on</b> Monday.')+enRes('hora → at','día → on','mes → in')+neuro('di tu cumpleaños: <b>My birthday is in</b>…')
};

