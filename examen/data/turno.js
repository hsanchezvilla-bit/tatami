/* Datos de los turnos: signos con zona [signo, zona, porqué, 0 = no se usa para tocar, o zonas que también valen], valores del caso [qué, valor, 0 normal / 1 alterado, porqué] y errores que no se hacen */
(function(){
const A=window.TURNO={};
const t=(id,sg,vi,no)=>A[id]={sg,vi,no};
t('hta',[
['Sin síntomas, casi siempre','piel','Por eso se pesquisa tomando la PA en cada control',0],
['Cefalea occipital en la mañana','cabeza','Puede aparecer, pero no sirve para diagnosticar'],
['Hipertrofia del ventrículo izquierdo','torax','El corazón empuja contra más resistencia'],
['Cintura de 106 cm','abdomen','Obesidad abdominal: en hombres el riesgo sube desde 90 cm'],
['Albúmina en la orina (RAC)','abdomen','Señal temprana de daño del riñón',0]],
[['PA','168/102 mmHg',1,'Rango de etapa 2. Falta confirmar con perfil de PA'],['IMC','31 kg/m²',1,'Obesidad desde 30'],['Cintura','106 cm',1,'En hombres el riesgo sube desde 90 cm']],
[['Dar el diagnóstico con una sola toma de 168/102','Se confirma con perfil de PA o MAPA. Solo una PA ≥180/110 confirma de inmediato'],
['Suspender el remedio cuando la PA se normaliza','La PA está normal gracias al tratamiento'],
['Tomar la PA apenas llega y conversando','Necesita 5 minutos de reposo, vejiga vacía y silencio']]);
t('dlp',[
['Sin síntomas hasta la complicación','piel','Se descubre con el perfil lipídico',0],
['Xantelasmas en los párpados','cabeza','Depósitos de colesterol, sobre todo en formas familiares'],
['Arco corneal antes de los 45 años','cabeza','Hace sospechar una dislipidemia familiar'],
['Placa en las coronarias','torax','El LDL oxidado inflama la pared de la arteria'],
['Xantomas en el tendón de Aquiles','piernas','Típicos de la hipercolesterolemia familiar']],
[['LDL','182 mg/dL',1,'Está sobre cualquier meta de tratamiento'],['HDL','38 mg/dL',1,'En mujeres se espera 50 o más'],['Triglicéridos','240 mg/dL',1,'Lo deseable es menos de 150']],
[['Dejar la estatina cuando el LDL baja','El LDL bajó por la estatina: si se deja, vuelve a subir'],
['No dar importancia a un dolor muscular con estatina','Puede ser miopatía: se avisa y se pide CK'],
['Esperar síntomas para tratar','El primer síntoma puede ser un infarto']]);
t('obesidad',[
['Acantosis nigricans','cuello','Piel oscura y gruesa: marca resistencia a la insulina'],
['Cintura de 108 cm','abdomen','En mujeres el riesgo sube desde 80 cm'],
['Disnea de esfuerzo','torax','Más masa que mover y tórax que se expande menos'],
['Dolor de rodillas','piernas','Sobrecarga de la articulación'],
['Ronquido y sueño de día','cabeza','Sospecha de apnea del sueño (SAHOS)',0]],
[['IMC','36 kg/m²',1,'Obesidad tipo II: 35 a 39,9'],['Cintura','108 cm',1,'En mujeres el riesgo sube desde 80 cm'],['Glicemia en ayunas','112 mg/dL',1,'Rango de prediabetes: 100 a 125. Falta confirmar']],
[['Decirle que le falta voluntad','El estigma aleja de los controles. Es una enfermedad crónica'],
['Poner como meta el IMC normal en 3 meses','Bajar 5 a 10 % ya mejora la PA, la glicemia y los lípidos'],
['Indicar una dieta extrema sin control','Se pierde músculo y el peso se recupera']]);
t('dm',[
['Visión borrosa','cabeza','La glicemia alta altera el cristalino y daña la retina'],
['Mucha sed y boca seca','cabeza','Compensa el agua que se pierde por la orina'],
['Orina mucho (poliuria)','pelvis','La glucosa arrastra agua en la orina','abdomen'],
['Hormigueo en los pies','piernas','Neuropatía: pierde la sensibilidad protectora'],
['Temblor y sudor de madrugada','piel','Hipoglicemia por el peak de la NPH de la noche',0]],
[['HbA1c','9,4 %',1,'Meta habitual: menos de 7 %'],['Monofilamento','Alterado',1,'Perdió la sensibilidad protectora: pie en riesgo']],
[['Subir la NPH porque despierta sudando','Puede ser hipoglicemia nocturna: primero se mide la glicemia'],
['Tratar una hipoglicemia con chocolate','La grasa retrasa la absorción. Se dan 15 g de azúcar y se mide a los 15 minutos'],
['Dar jugo a una persona inconsciente','Se aspira. Va glucosa EV o glucagón']]);
t('pie',[
['Úlcera en la planta que no duele','piernas','Neuropatía: no siente la presión del zapato'],
['No siente el monofilamento','piernas','Se perdió la sensibilidad protectora'],
['Piel seca y callosidades','piernas','La neuropatía autonómica quita el sudor y la presión forma callo'],
['Retinopatía','cabeza','La misma microangiopatía en otro órgano'],
['Fiebre y glicemias descontroladas','piel','Sospecha de infección',0]],
[['HbA1c','8,8 %',1,'Meta habitual: menos de 7 %. Alta, cicatriza más lento'],['Pulso pedio','Presente',0,'No hay isquemia evidente'],['Monofilamento','No lo siente',1,'Neuropatía: sin sensibilidad protectora']],
[['Poner agua oxigenada dentro de la úlcera','Daña el tejido de granulación. Se usa suero fisiológico'],
['Dejar que camine apoyando la úlcera','Sin descarga la úlcera no cierra'],
['Remojar los pies en agua caliente','No siente: se quema y la piel se macera']]);
t('cad',[
['Aliento a manzana','cabeza','La acetona sale por el pulmón'],
['Respiración de Kussmaul','torax','Elimina CO₂ para compensar la acidosis'],
['Dolor abdominal y vómitos','abdomen','La acidosis retarda el vaciamiento del estómago'],
['Orina mucho (poliuria)','pelvis','Diuresis osmótica: por ahí se deshidrata','abdomen'],
['Mucosas secas y taquicardia','piel','Perdió varios litros de agua',0]],
[['HGT','480 mg/dL',1,'Hiperglicemia grave'],['FR','30 rpm, profunda',1,'Kussmaul: compensa la acidosis'],['FC','124 lpm',1,'Taquicardia por hipovolemia'],['Glasgow','14',1,'Compromiso leve de conciencia']],
[['Partir la insulina con el potasio bajo','La insulina mete potasio a la célula y puede producir una arritmia'],
['Cortar la insulina cuando la glicemia llega a 250','Se agrega glucosa y la insulina sigue hasta cerrar la cetosis'],
['Dar bicarbonato a todos','Solo con pH menor de 7,0']]);
t('ic',[
['Ingurgitación yugular','cuello','La sangre se devuelve desde el corazón derecho'],
['Crepitaciones en las bases','torax','Líquido en los alvéolos por el corazón izquierdo'],
['Tercer ruido','torax','Ventrículo dilatado que se llena rápido'],
['Edema con fóvea','piernas','Congestión venosa y retención de sodio y agua'],
['Subió 4 kg en una semana','piel','Es líquido, no grasa',0]],
[['SatO₂','89 % ambiental',1,'Hipoxemia por congestión pulmonar'],['PA','150/90 mmHg',1,'Elevada: aumenta el trabajo del corazón'],['FEVI','30 %',1,'Reducida: 40 % o menos'],['Peso','+4 kg en una semana',1,'Retiene líquido']],
[['Acostarlo plano','Vuelve más sangre al pulmón. Va semisentado'],
['Dar un AINE para el dolor','Retiene sodio y agua y descompensa la IC'],
['Pesarlo cada día a una hora distinta','Se pesa a la misma hora, en ayunas y con la misma ropa']]);
t('sca',[
['Dolor opresivo por más de 20 minutos','torax','El músculo se queda sin oxígeno y no cede con reposo'],
['Dolor que baja por el brazo izquierdo','brazos','Comparten la vía nerviosa'],
['Dolor que sube al cuello','cuello','Irradiación típica, igual que a la mandíbula'],
['Sudor frío','piel','Descarga adrenérgica',0],
['Crepitaciones','torax','Killip II: el corazón empieza a fallar']],
[['SatO₂','96 %',0,'Sin hipoxemia: no necesita O₂'],['FC','96 lpm',0,'Dentro de 60 a 100'],['ECG','SDST en V1 a V4',1,'Infarto de la pared anterior'],['Dolor','Opresivo, 40 minutos',1,'Es isquemia hasta demostrar lo contrario']],
[['Poner O₂ con SatO₂ de 96 %','Solo se da con SatO₂ menor de 90 %'],
['Dar nitroglicerina con PAS menor de 90','Produce hipotensión grave. Tampoco en infarto de ventrículo derecho'],
['Esperar las troponinas si hay SDST','El ECG basta: cada minuto se pierde músculo']]);
t('arritmias',[
['Pulso irregular','brazos','Los latidos llegan sin ritmo ni fuerza constante','cuello torax'],
['Palpitaciones','torax','Las aurículas fibrilan y el ventrículo responde rápido'],
['Mareo o síncope','cabeza','Baja el gasto y llega menos sangre al cerebro'],
['Comisura desviada','cabeza','Un trombo de la aurícula puede causar un ACV',0],
['A veces, ninguna molestia','piel','FA silente: se descubre tomando el pulso',0]],
[['Pulso','128 lpm irregular',1,'FA con respuesta rápida'],['PA','128/78 mmHg',0,'Hemodinámicamente estable'],['CHA₂DS₂-VASc','5 puntos',1,'Riesgo alto de embolia: necesita anticoagulación']],
[['Contar el pulso 15 segundos','En la FA se cuenta un minuto completo, apical y radial'],
['Duplicar la dosis de anticoagulante si olvidó una','Sube el riesgo de sangrado'],
['Cardiovertir una FA de más de 48 h sin anticoagular, si está estable','Puede soltar un trombo']]);
t('tvp',[
['Una sola pierna hinchada','piernas','El trombo no deja volver la sangre'],
['Pantorrilla roja, caliente y con dolor','piernas','La pared de la vena se inflama'],
['Disnea súbita','torax','El trombo pudo llegar al pulmón: TEP'],
['Parto reciente','pelvis','En el puerperio la sangre coagula más','abdomen'],
['Venas superficiales marcadas','piernas','La sangre busca otro camino']],
[['FC','88 lpm',0,'Sin taquicardia que sugiera TEP'],['SatO₂','98 %',0,'Sin hipoxemia que sugiera TEP'],['Pantorrilla izquierda','+4 cm',1,'Más de 3 cm de diferencia es sospechoso']],
[['Masajear la pantorrilla','Puede desprender el trombo'],
['Frotar después de la enoxaparina','Aumenta los hematomas'],
['Descartar la TVP porque el Homans salió negativo','Es poco sensible: se usa Wells y eco-doppler']]);
t('acv',[
['Comisura desviada','cabeza','Se afecta la vía que mueve la cara del lado opuesto'],
['Un brazo que cae','brazos','La motora cruza: lesión izquierda, brazo derecho'],
['No encuentra las palabras','cabeza','Afasia: daño del hemisferio dominante'],
['Tos o voz húmeda al tragar','cuello','Disfagia: riesgo de aspiración','cabeza'],
['Fibrilación auricular','torax','De ahí salió el trombo','brazos cuello']],
[['PA','196/104 mmHg',1,'Para trombolizar debe estar bajo 185/110'],['HGT','132 mg/dL',0,'Descarta la hipoglicemia, que imita un ACV'],['Glasgow','14',1,'Lo normal es 15'],['Evolución','70 minutos',0,'Está dentro de la ventana de 4,5 h']],
[['Darle una aspirina con agua al llegar','Nada por boca sin tamizaje, y falta la TC para descartar sangre'],
['Bajar la PA a 120/80','La penumbra vive de esa presión'],
['Poner una sonda nasogástrica recién trombolizado','Puede sangrar: se evitan las punciones y sondas']]);
t('acvh',[
['Cefalea intensa y vómitos','cabeza','La sangre ocupa espacio y sube la PIC'],
['Rigidez de nuca','cuello','Aparece si hay sangre en el espacio subaracnoideo'],
['Un brazo sin fuerza','brazos','Hemiparesia del lado opuesto al hematoma'],
['Pupilas desiguales','cabeza','Alarma: posible herniación'],
['Respiración irregular','torax','Con HTA y bradicardia forma la tríada de Cushing']],
[['PA','210/112 mmHg',1,'Hace crecer el hematoma'],['FC','62 lpm',0,'Normal, pero si baja hay que pensar en Cushing'],['INR','3,4',1,'Sobre el rango de 2 a 3: sangra más'],['Glasgow','12',1,'Compromiso moderado']],
[['Trombolizar','Aumenta el sangrado'],
['Dar su acenocumarol de la noche','Se suspende y se revierte'],
['Cama plana y cabeza hacia un lado','Dificulta el drenaje venoso y sube la PIC']]);
t('acvh-pe',[
['Cefalea y luces (fosfenos)','cabeza','Preeclampsia grave: vasoespasmo y edema'],
['Epigastralgia','abdomen','Distensión de la cápsula del hígado'],
['Hemiplejia izquierda','brazos','El hematoma está en el hemisferio derecho'],
['Se pierde el reflejo patelar','piernas','Primera señal de toxicidad por magnesio'],
['Útero y sangrado','pelvis','Puérpera reciente: controlar loquios y retracción','abdomen']],
[['PA','201/116 mmHg',1,'Sobre 160/110 es crisis hipertensiva'],['Plaquetas','320.000',0,'Sin HELLP'],['Diuresis','2 mL/kg/h',0,'Suficiente para eliminar el magnesio'],['T°','36,7 °C',0,'Normotermia: protege el cerebro'],['FC','105 lpm',1,'Taquicardia']],
[['Dar metilergonovina si sangra','Contrae los vasos y sube más la PA'],
['Suspender el magnesio porque ya nació','Se mantiene 24 h después del parto'],
['Seguir el magnesio aunque no haya reflejo patelar','Se detiene y se tiene listo el gluconato de calcio']]);
t('epilepsia',[
['Mordedura lateral de la lengua','cabeza','Los músculos de la mandíbula se contraen'],
['Labios morados','cabeza','Apnea en la fase tónica'],
['Sacudidas rítmicas','brazos','Fase clónica: descarga sincronizada'],
['Se orina','pelvis','Se relaja el esfínter','abdomen'],
['Confusión después de la crisis','cabeza','Período postictal']],
[['Duración de la crisis','7 minutos',1,'Desde los 5 minutos es estado epiléptico']],
[['Ponerle algo entre los dientes','Se fracturan los dientes y se obstruye la vía aérea'],
['Sujetarlo con fuerza','Se lesiona. Se protege la cabeza y se lateraliza'],
['Dar agua apenas termina','Sigue confundido: puede aspirar']]);
t('neumonia',[
['Confusión de inicio brusco','cabeza','En el adulto mayor puede ser el primer signo'],
['Crepitaciones y soplo tubario','torax','El alvéolo está lleno de exudado'],
['Dolor al respirar hondo','torax','La pleura está inflamada'],
['Manos frías y llene lento','brazos','Sospecha de sepsis'],
['Fiebre, a veces ausente','piel','A mayor edad, menos fiebre',0]],
[['SatO₂','87 % ambiental',1,'Insuficiencia respiratoria'],['FR','30 rpm',1,'Suma un punto en CURB-65'],['T°','38,2 °C',1,'Fiebre'],['Diastólica','58 mmHg',1,'60 o menos suma en CURB-65']],
[['Esperar todos los exámenes para dar el antibiótico','La primera dosis va en la primera hora'],
['Amarrarla porque está confundida','La contención empeora el delirium'],
['Darle comida si tose al tragar','Puede aspirar: primero se evalúa la deglución']]);
t('epoc',[
['Labios fruncidos','cabeza','Mantiene abiertos los bronquios al botar el aire'],
['Usa los músculos del cuello','cuello','El diafragma aplanado ya no alcanza'],
['Tórax en tonel','torax','El aire queda atrapado'],
['Edema de tobillos','piernas','Cor pulmonale: falla el lado derecho'],
['Expectoración con más pus','torax','Signo de exacerbación infecciosa',0]],
[['SatO₂','84 %',1,'Meta en EPOC: 88 a 92 %'],['pH','7,31',1,'Acidosis: normal 7,35 a 7,45'],['PaCO₂','58 mmHg',1,'Retiene CO₂: normal 35 a 45'],['FR','28 rpm',1,'Taquipnea: normal 12 a 20']],
[['Subir el O₂ hasta 99 %','Retiene más CO₂. La meta es 88 a 92 %'],
['Sedarlo porque está ansioso','Deprime la respiración'],
['Dejar el inhalador cuando se siente mejor','La mantención evita las exacerbaciones']]);
t('epa',[
['Esputo rosado y espumoso','cabeza','Líquido del alvéolo con glóbulos rojos','torax'],
['Ingurgitación yugular','cuello','El corazón no logra vaciarse'],
['Crepitaciones hasta la mitad del tórax','torax','El líquido inundó los alvéolos'],
['Manos frías y sudorosas','brazos','Vasoconstricción por la adrenalina'],
['Edema de tobillos','piernas','Congestión del circuito mayor']],
[['SatO₂','82 %',1,'Hipoxemia grave'],['FR','36 rpm',1,'Taquipnea grave'],['PA','210/110 mmHg',1,'EPA hipertensivo: permite la nitroglicerina'],['FC','120 lpm',1,'Taquicardia']],
[['Acostarla para examinarla','Se ahoga más. Va sentada, con las piernas colgando'],
['Dar nitroglicerina con PAS menor de 90','Cae la presión y el flujo coronario'],
['Pasar suero rápido','Agrega más líquido al pulmón']]);
t('apendicitis',[
['Dolor en el punto de McBurney','abdomen','El peritoneo de esa zona ya está inflamado','pelvis'],
['Blumberg','abdomen','Duele al soltar: irritación peritoneal','pelvis'],
['Rovsing','abdomen','Se aprieta a la izquierda y duele a la derecha','pelvis'],
['Dolor al estirar la cadera','piernas','Signo del psoas'],
['Sin hambre','piel','La anorexia casi siempre está',0]],
[['Leucocitos','15.800',1,'Inflamación aguda: normal hasta 11.000'],['Blumberg','Positivo',1,'Irritación peritoneal']],
[['Poner calor en el abdomen','Aumenta la inflamación y el riesgo de perforación'],
['Dar un laxante o un enema','Puede perforar el apéndice'],
['Negarle analgesia hasta que lo vea el cirujano','Aliviar no impide el diagnóstico']]);
t('apendicitis-f',[
['Dolor en el punto de McBurney','abdomen','El peritoneo de esa zona ya está inflamado','pelvis'],
['Blumberg débil','abdomen','Duele al soltar: empieza a irritarse el peritoneo','pelvis'],
['Ruidos hipoactivos y sin gases','abdomen','El intestino se frena por la inflamación: íleo reflejo','pelvis'],
['Facies dolorosa','cabeza','EVA 7/10'],
['Sin hambre y con un vómito','piel','Suman 2 puntos en Alvarado',0]],
[['Leucocitos','14.500',1,'Inflamación aguda: normal hasta 11.000'],['Neutrófilos','82 %',1,'Sobre 75 % suma 1 punto en Alvarado'],['PCR','68 mg/L',1,'Inflamación: lo normal es menos de 5'],['T°','37,6 °C',1,'Febrícula: suma 1 punto desde 37,3'],['PA','115/75 mmHg',0,'Normal: está estable'],['Creatinina','1,0 mg/dL',0,'Riñón normal']],
[['Pasar la ceftriaxona con Ringer lactato','Precipita con el calcio: va en suero fisiológico'],
['Creer que mejoró porque el dolor se fue de golpe','Puede haberse perforado: controlar abdomen y FC, y avisar'],
['Hacer firmar el consentimiento solo a Ignacio','Tiene 17 años: consienten sus padres, y a él se le informa y se le escucha'],
['Esperar 8 horas para volver a preguntar por el dolor','Se reevalúa a los 30-60 minutos de la analgesia']]);
t('biliar',[
['Murphy','abdomen','Corta la inspiración: la vesícula inflamada choca con la mano'],
['Escleras amarillas','cabeza','Bilirrubina retenida: posible cálculo en el colédoco'],
['Orina oscura (coluria)','pelvis','La bilirrubina sale por el riñón','abdomen'],
['Dolor que llega a la escápula derecha','piel','Irradiación por el nervio frénico',0],
['Fiebre con calofríos','piel','Con ictericia y dolor es la tríada de Charcot: colangitis',0]],
[['T°','38,4 °C',1,'Fiebre: inflamación de la vesícula'],['Murphy','Positivo',1,'Apunta a colecistitis'],['Bilirrubina','Normal',0,'No hay obstrucción del colédoco']],
[['Darle un té con comida para que pase','Va en régimen cero: comer contrae la vesícula'],
['Esperar si hay fiebre, ictericia y dolor','Puede ser colangitis: es urgencia'],
['Mandarla a la casa sin signos de alarma','Tiene que saber cuándo volver']]);
t('cirrosis',[
['Escleras amarillas','cabeza','El hígado no elimina la bilirrubina'],
['Confusión y sueño cambiado','cabeza','Encefalopatía por amonio'],
['Arañas vasculares','torax','Exceso de estrógenos que el hígado no degrada'],
['Ascitis','abdomen','Hipertensión portal y albúmina baja'],
['Asterixis','brazos','Las manos aletean: encefalopatía']],
[['Bilirrubina','4,2 mg/dL',1,'Normal hasta 1,2'],['INR','1,9',1,'El hígado no fabrica factores: puede sangrar'],['Albúmina','2,6 g/dL',1,'Normal 3,5 a 5. Favorece la ascitis']],
[['Darle una benzodiazepina para dormir','Empeora la encefalopatía'],
['Quitarle las proteínas','Pierde músculo. Se mantienen, con colación nocturna'],
['Dar ibuprofeno para el dolor','Los AINE dañan el riñón y pueden hacerlo sangrar']]);
t('pancreatitis',[
['Dolor en faja hacia la espalda','abdomen','El páncreas está detrás del estómago'],
['Cullen','abdomen','Moretón alrededor del ombligo: hemorragia'],
['Grey Turner','abdomen','Moretón en los flancos: hemorragia'],
['Escleras amarillas','cabeza','Cálculo en el colédoco'],
['Taquicardia','torax','Pierde líquido al tercer espacio']],
[['Lipasa','1.800 U/L',1,'Más de 3 veces lo normal: criterio de Atlanta'],['FC','112 lpm',1,'Hipovolemia por tercer espacio']],
[['Dejarla en ayuno por una semana','La nutrición enteral precoz protege el intestino'],
['Dar antibiótico para prevenir','Solo si hay infección'],
['Negar el opioide por miedo','El dolor es intenso y el opioide es parte del manejo']]);
t('gastrico',[
['Palidez','cabeza','Anemia por sangrado lento'],
['Ganglio sobre la clavícula','cuello','Nódulo de Virchow: enfermedad avanzada'],
['Dolor en la boca del estómago','abdomen','El tumor invade la pared'],
['Deposiciones negras','pelvis','Melena: sangre digerida','abdomen'],
['Se llena con poco','abdomen','Saciedad precoz: el estómago se distiende menos',0]],
[['Hb','8,9 g/dL',1,'Anemia: en hombres se espera 13 o más'],['Peso','−9 kg en 3 meses',1,'Desnutrición'],['Deposiciones','Negras',1,'Sangrado digestivo alto']],
[['Ocultarle el diagnóstico porque la familia lo pide','Tiene derecho a saber: Ley 20.584'],
['Dar AINE para el dolor','Aumenta el sangrado'],
['Tres comidas grandes después de la gastrectomía','Produce dumping. Van porciones chicas y frecuentes']]);
t('colon',[
['Estoma rojo y húmedo','abdomen','Buena irrigación: así debe verse'],
['Estoma morado o negro','abdomen','Isquemia: avisar de inmediato'],
['Sangre en las deposiciones','pelvis','El tumor sangra al pasar la deposición','abdomen'],
['Palidez','cabeza','Anemia por sangrado crónico'],
['Abdomen hinchado sin gases','abdomen','Sospecha de obstrucción',0]],
[['Estoma','Rojo y húmedo',0,'Está bien irrigado'],['Estoma','Morado y seco',1,'Isquemia: avisar de inmediato'],['Piel periestomal','Indemne',0,'La placa está bien recortada']],
[['Recortar la placa 1 cm más grande','El efluente quema la piel. Son 2 a 3 mm'],
['Limpiar la piel con alcohol','Irrita. Se usa agua tibia y se seca bien'],
['Obligarla a mirar el estoma el primer día','El duelo toma tiempo: se avanza a su ritmo']]);
t('hbp',[
['Globo vesical','pelvis','La vejiga llena se palpa sobre el pubis','abdomen'],
['Chorro débil','pelvis','La próstata aprieta la uretra','abdomen'],
['Dolor en el flanco','abdomen','La orina se devuelve hacia el riñón','pelvis'],
['Inquieto o confuso','cabeza','En el adulto mayor la retención puede dar delirium']],
[['Horas sin orinar','10 h',1,'Retención aguda'],['Dolor','EVA 9',1,'La vejiga está distendida']],
[['Inflar el balón antes de ver orina','Puede romper la uretra'],
['Forzar la sonda si hay resistencia','Crea una falsa vía'],
['Darle un antigripal con descongestionante','Cierra el cuello de la vejiga: así llegó a urgencia']]);
t('renal',[
['Palidez','cabeza','Falta eritropoyetina: anemia'],
['Crepitaciones','torax','Sobrecarga de volumen'],
['Frémito y soplo en la fístula','brazos','Es normal: la fístula funciona'],
['Edema','piernas','No elimina el agua'],
['Picazón','piel','Toxinas urémicas y fósforo alto',0]],
[['Potasio','6,4 mEq/L',1,'Normal 3,5 a 5: riesgo de paro'],['Peso','+3 kg sobre el seco',1,'Sobrecarga de volumen']],
[['Tomar la PA en el brazo de la fístula','Se puede trombosar'],
['Usar sustituto de sal','Es cloruro de potasio'],
['Darle un AINE','Daña la función renal que le queda']]);
t('politrauma',[
['Tráquea desviada','cuello','Neumotórax a tensión: descomprimir'],
['Ojos de mapache','cabeza','Fractura de la base del cráneo'],
['No se escucha un pulmón','torax','Neumotórax o hemotórax'],
['Pelvis inestable','pelvis','Puede esconder litros de sangre'],
['Pierna deformada','piernas','Fractura: alinear, inmovilizar y ver pulsos']],
[['PA','86/54 mmHg',1,'Shock clase III'],['FC','128 lpm',1,'Taquicardia: sube antes de que baje la PA'],['Glasgow','13',1,'TEC leve a moderado'],['Tiempo desde el accidente','50 minutos',0,'El ácido tranexámico sirve hasta las 3 h']],
[['Poner sonda nasogástrica con ojos de mapache','Puede entrar al cráneo. Va orogástrica'],
['Esperar que baje la PA para pensar en shock','La hipotensión es tardía'],
['Sacar el objeto que tiene clavado','Está tapando el vaso: se fija']]);
t('cadera',[
['Pierna más corta y girada hacia afuera','piernas','El fragmento se desplazó y tiran los músculos'],
['Dolor en la ingle','pelvis','Ahí se proyecta la cadera','piernas'],
['Desorientada y agitada','cabeza','Delirium: dolor, encierro y fármacos'],
['Talón enrojecido','piernas','Lesión por presión en etapa inicial'],
['No puede apoyar el pie','piernas','Impotencia funcional',0]],
[['Dolor','EVA 8',1,'Dolor intenso: la analgesia es prioridad'],['Pierna derecha','Acortada y rotada',1,'Fractura desplazada'],['Conciencia','Desorientada desde ayer',1,'Sospecha de delirium: se confirma con CAM']],
[['Hacerla caminar para probar','Se desplaza más la fractura'],
['Amarrarla porque se saca la vía','Empeora el delirium'],
['Operar a las dos semanas','Se recomienda dentro de 24 a 48 h']]);
t('quemados',[
['Vibrisas chamuscadas y hollín','cabeza','Inhaló humo caliente'],
['Voz ronca y estridor','cuello','La vía aérea se está cerrando: intubar temprano','cabeza'],
['Quemadura que rodea el brazo','brazos','Aprieta como torniquete: controlar pulsos, puede necesitar escarotomía'],
['Orina escasa','pelvis','Falta volumen: se guía por la diuresis','abdomen'],
['Zona blanca que no duele','piel','Tipo B: destruyó los nervios',0]],
[['FC','120 lpm',1,'Dolor e hipovolemia'],['Voz','Ronca',1,'Injuria inhalatoria'],['Garcés','133 puntos',1,'Crítico']],
[['Poner hielo','Quema más y enfría a la persona. Agua corriente 10 a 20 min'],
['Contar las 8 h de Parkland desde que llegó','Se cuentan desde la hora de la quemadura'],
['Confiar en una SatO₂ de 95 % tras un incendio','El monóxido de carbono engaña al sensor']]);
t('p-laringitis',[
['Tos perruna','cuello','Edema bajo la glotis','cabeza'],
['Estridor al inspirar','cuello','El aire pasa por una laringe estrecha'],
['Tiraje','torax','Se hunden los espacios entre las costillas'],
['Agitado o somnoliento','cabeza','Está cansándose o le falta oxígeno'],
['Empeora de noche','piel','Muy característico',0]],
[['FR · 2 años','40 rpm',1,'Normal a su edad: 22 a 37'],['Estridor','En reposo',1,'Ya es grado II'],['T°','37,8 °C',1,'Febrícula: es viral']],
[['Mirarle la garganta con bajalengua si babea y está en trípode','Puede ser epiglotitis y cerrarse la vía aérea'],
['Separarlo de su mamá para nebulizar','Llora y empeora la obstrucción'],
['Dar antibiótico','Casi siempre es viral']]);
t('p-sbo',[
['Aleteo nasal','cabeza','Abre la nariz para que entre más aire'],
['Costillas que se hunden','torax','Retracción: trabajo respiratorio aumentado'],
['Sibilancias','torax','Bronquiolos tapados con moco'],
['Pañales más secos','pelvis','Se agota al succionar y toma menos leche','abdomen'],
['Pausas al respirar','torax','Apnea: signo de gravedad en menores de 3 meses']],
[['FR · 4 meses','62 rpm',1,'Normal a su edad: 30 a 50'],['SatO₂','91 %',1,'Necesita oxígeno: meta 93 % o más'],['Tal','9 puntos',1,'Obstrucción grave']],
[['Dar antibiótico de rutina','Es viral'],
['Alimentarla rápido con FR de 62','Puede aspirar. Tomas cortas y nariz limpia'],
['Darle un jarabe para la tos','No sirve y puede deprimirla']]);
t('p-asma',[
['Habla entrecortado','cabeza','No le alcanza el aire para una frase'],
['Usa los músculos del cuello','cuello','Crisis al menos moderada'],
['Sibilancias','torax','Bronquios cerrados'],
['Tórax silente','torax','Casi no entra aire: es más grave que las sibilancias'],
['Tos de noche o al correr','torax','Indica que el asma no está controlada',0]],
[['FR · 8 años','34 rpm',1,'Normal a su edad: 18 a 25'],['FC · 8 años','128 lpm',1,'Normal a su edad: 75 a 118'],['SatO₂','92 %',1,'Hipoxemia leve']],
[['Usar el inhalador directo a la boca','Con aerocámara llega mucho más al pulmón'],
['Tranquilizarse si dejó de silbar y está somnoliento','Es tórax silente: gravedad extrema'],
['Darle un sedante','Deprime la respiración']]);
t('p-neumonia',[
['Aleteo nasal','cabeza','Le cuesta respirar'],
['Quejido','cabeza','Cierra la glotis para no colapsar el alvéolo',0],
['Crepitaciones','torax','Alvéolos llenos de exudado'],
['Dolor de guatita','abdomen','La neumonía de la base se siente en el abdomen'],
['Respira muy rápido','torax','Es el signo más útil para sospecharla']],
[['T°','39,2 °C',1,'Fiebre alta'],['FR · 3 años','48 rpm',1,'Normal a su edad: 20 a 28'],['SatO₂','94 %',0,'Sin hipoxemia: puede tratarse en casa']],
[['Dar aspirina para la fiebre','Riesgo de síndrome de Reye'],
['Dejar el antibiótico cuando baja la fiebre','Se completa el tratamiento indicado'],
['Darle un jarabe para cortar la tos','La tos limpia la vía aérea']]);
t('p-shock',[
['Ojos hundidos','cabeza','Perdió mucha agua'],
['Corazón muy rápido','torax','El niño compensa con la frecuencia'],
['Pulso radial débil','brazos','Vasoconstricción'],
['Piernas moteadas y frías','piernas','La sangre se guarda para los órganos'],
['Pañal seco por 8 horas','pelvis','El riñón no recibe sangre','abdomen']],
[['PA · 1 año','70/40 mmHg',1,'Mínima esperable: 72'],['FC · 1 año','190 lpm',1,'Normal a su edad: 98 a 140'],['Llene capilar','4 segundos',1,'Normal: hasta 2'],['Lactato','5 mmol/L',1,'Falta oxígeno en los tejidos']],
[['Esperar la hipotensión para actuar','En niños es tardía: ya está descompensado'],
['Seguir buscando vena por 10 minutos','A los 90 s o 2 intentos se pone intraósea'],
['Pasar el bolo con suero glucosado','Va cristaloide isotónico: SF o Ringer']]);
t('p-diarrea',[
['Ojos hundidos','cabeza','Deshidratación'],
['Llora sin lágrimas y boca seca','cabeza','Falta agua'],
['Signo del pliegue','abdomen','La piel demora en volver'],
['Pañal seco','pelvis','El riñón ahorra agua','abdomen'],
['Pide agua con ansias','piel','Bebe con avidez: plan B',0]],
[['Peso','−6 %',1,'Deshidratación moderada'],['FC · 18 meses','150 lpm',1,'Normal a su edad: 98 a 140'],['Llene capilar','2 segundos',0,'Perfusión conservada: no es shock']],
[['Darle bebida cola o jugo','El azúcar arrastra más agua. Va SRO'],
['Suspender la leche materna','Se mantiene siempre'],
['Darle loperamida','Contraindicada en niños pequeños: riesgo de íleo']]);
t('p-apendicitis',[
['Dolor abajo a la derecha','abdomen','Partió en el ombligo y migró','pelvis'],
['Camina encorvado y no quiere saltar','piernas','El movimiento irrita el peritoneo'],
['Blumberg','abdomen','Duele al soltar','pelvis'],
['Decaído y con fiebre','cabeza','Respuesta inflamatoria',0]],
[['T°','38,1 °C',1,'Fiebre'],['FC · 9 años','110 lpm',0,'Normal a su edad: 75 a 118'],['Leucocitos','16.000',1,'Inflamación aguda']],
[['Ponerle un guatero','Aumenta el riesgo de perforación'],
['Dejar a la mamá afuera','Tiene derecho a estar acompañado'],
['Darle agua mientras espera','Régimen cero: va a pabellón']]);
t('p-nefrotico',[
['Ojos hinchados en la mañana','cabeza','Baja la albúmina y el agua sale del vaso'],
['Ascitis','abdomen','Líquido en el peritoneo'],
['Orina con espuma','pelvis','Lleva proteínas','abdomen'],
['Edema con fóvea','piernas','Presión oncótica baja'],
['Fiebre y dolor abdominal','abdomen','Sospecha de peritonitis',0]],
[['Albúmina','1,8 g/dL',1,'Normal 3,5 a 5'],['PA · 4 años','98/60 mmHg',0,'Normal a su edad'],['FC · 4 años','110 lpm',0,'Normal a su edad: 80 a 120'],['Proteína/creatinina en orina','6',1,'Rango nefrótico: más de 2']],
[['Suspender la prednisona de golpe','Puede causar insuficiencia suprarrenal'],
['Esperar en casa si tiene fiebre','Se infecta fácil: hay que consultar'],
['Ponerle una vacuna viva con corticoides en dosis altas','Puede enfermar: se posterga según indicación']]);
t('p-shu',[
['Palidez','cabeza','Los glóbulos rojos se rompen'],
['Puntos rojos en las piernas','piernas','Petequias: faltan plaquetas'],
['Casi no orina','pelvis','Microtrombos en el riñón','abdomen'],
['PA alta para su edad','brazos','El riñón falla y retiene líquido'],
['Diarrea con sangre días antes','abdomen','Por ahí entró la toxina Shiga','pelvis']],
[['Hb','6,5 g/dL',1,'Anemia grave'],['Plaquetas','45.000',1,'Normal desde 150.000'],['Potasio','5,9 mEq/L',1,'Vigilar el ECG'],['PA · 2 años','118/76 mmHg',1,'Alta para su edad']],
[['Darle antibiótico para la diarrea con sangre','Puede liberar más toxina'],
['Cortar la diarrea con un antiperistáltico','La toxina queda más tiempo adentro'],
['Hidratarla libremente si no orina','Se sobrecarga: balance estricto']]);
t('p-convfebril',[
['Mirada fija o desviada','cabeza','Descarga eléctrica de la corteza'],
['Sacudidas de los dos brazos','brazos','Crisis generalizada'],
['Oído rojo','cabeza','Otitis: la causa de la fiebre',0],
['Cuello blando','cuello','Sin rigidez: hace menos probable una meningitis'],
['Sueño breve después','cabeza','Se recupera pronto y por completo']],
[['T°','39,5 °C',1,'Fiebre alta'],['Glasgow','15',0,'Recuperó la conciencia'],['Signos meníngeos','Ausentes',0,'Hace menos probable una meningitis']],
[['Bañarla con agua fría o alcohol','Tirita, sube la fiebre y el alcohol intoxica'],
['Ponerle una cuchara en la boca','Lesiona y obstruye'],
['Dejar un anticonvulsivante diario','No se usa de rutina en la crisis simple']]);
t('p-meningitis',[
['Fontanela abombada','cabeza','Sube la presión dentro del cráneo'],
['Llanto que no calma','cabeza','Irritación de las meninges'],
['Rigidez de nuca','cuello','En lactantes puede faltar'],
['Manchas que no desaparecen al apretar','piernas','Púrpura: sospecha de meningococo'],
['Manos frías','brazos','Puede estar entrando en shock séptico']],
[['T°','39,8 °C',1,'Fiebre alta'],['FC · 10 meses','170 lpm',1,'Normal a su edad: 100 a 160'],['Llene capilar','3 segundos',1,'Mala perfusión'],['Glucosa en LCR','20 mg/dL',1,'Baja: la bacteria la consume']],
[['Atrasar el antibiótico por la punción lumbar','Cada hora cuenta: no se retrasa'],
['Entrar sin mascarilla','Aislamiento por gotitas las primeras 24 h'],
['Olvidar a los contactos','Reciben quimioprofilaxis si es meningococo']]);
t('p-tec',[
['Hematoma en la cabeza','cabeza','Puede esconder una fractura'],
['Pupilas desiguales','cabeza','Alarma: posible herniación'],
['Cuello inmovilizado','cuello','Puede haber lesión cervical'],
['Respiración irregular','torax','Parte de la tríada de Cushing'],
['Vomitó 2 veces','cabeza','Puede subir la PIC',0]],
[['Glasgow','11',1,'TEC moderado: 9 a 12'],['FC · 5 años','100 lpm',0,'Normal a su edad: 80 a 120'],['PA · 5 años','110/70 mmHg',0,'Normal: evita la hipotensión'],['SatO₂','96 %',0,'Meta: más de 94 %']],
[['Taponar el oído si sale líquido claro','Puede ser LCR: se deja fluir en una gasa'],
['Poner sonda por la nariz con ojos de mapache','Puede entrar al cráneo'],
['Dejarlo dormir sin controlarlo','Se controla Glasgow y pupilas cada hora']]);
t('p-quemaduras',[
['Flictenas','piel','Tipo A: muy dolorosa',0],
['Bordes rectos en «guante»','brazos','Inmersión: hace sospechar maltrato'],
['Bordes rectos en «calcetín»','piernas','Inmersión: hace sospechar maltrato'],
['Pecho rojo con salpicaduras','torax','Típico del líquido caliente que se vuelca'],
['Orina escasa','pelvis','Falta volumen','abdomen']],
[['FC · 3 años','150 lpm',1,'Normal a su edad: 80 a 120'],['FLACC','8 puntos',1,'Dolor intenso'],['Garcés','72 puntos',1,'Grave: gran quemado']],
[['Ponerle hielo o pasta de dientes','Agua corriente 10 a 20 minutos'],
['Dejarla destapada mucho rato','Los niños se enfrían rápido'],
['Callar si la historia no calza','Se protege a la niña y se denuncia']]);
t('p-dm1',[
['Aliento a manzana','cabeza','Acetona'],
['Respiración de Kussmaul','torax','Compensa la acidosis'],
['Dolor abdominal','abdomen','Es por la cetoacidosis'],
['Volvió a orinarse en la noche','pelvis','Poliuria: primera pista en un niño','abdomen'],
['Dolor de cabeza en el tratamiento','cabeza','Alarma: edema cerebral']],
[['Glicemia','480 mg/dL',1,'Hiperglicemia grave'],['pH','7,12',1,'CAD moderada: 7,1 a 7,19'],['HCO₃','7 mEq/L',1,'Acidosis metabólica'],['Glasgow','14',1,'Vigilar edema cerebral']],
[['Partir con un bolo de insulina EV','Va en infusión continua, después de la primera hora de suero'],
['Reponer todo el líquido en 4 horas','Riesgo de edema cerebral: 24 a 48 h'],
['Decir que fue por comer dulces','La DM1 es autoinmune']]);

/* Signos que delatan una patología. ok: temas donde también podría verse, así nunca se usa de intruso ahí */
window.INTRUSO=[['Murphy positivo',['biliar','pancreatitis']],['Respiración de Kussmaul',['cad','p-dm1','dm','pie','renal','p-shu','p-shock','p-diarrea']],['Tos perruna',['p-laringitis','p-sbo','p-neumonia','p-convfebril']],['Globo vesical',['hbp','dm','pie','colon','cadera','politrauma','acv','acvh','acvh-pe']],['Asterixis',['cirrosis','renal','epoc','p-shu']],['Úlcera en la planta del pie',['pie','dm','renal','cad']],['Pierna acortada y girada hacia afuera',['cadera','politrauma','p-tec']],['Esputo rosado y espumoso',['epa','ic','sca','renal','arritmias','hta','quemados','p-nefrotico','p-shu']],['Dolor en faja hacia la espalda',['pancreatitis','biliar','gastrico','cad','dlp']],['Orina con espuma',['p-nefrotico','renal','dm','pie','hta','p-shu','acvh-pe','obesidad','ic','epa','cad','p-dm1']],['Tórax en tonel',['epoc','p-asma']],['Signo de Rovsing',['apendicitis','apendicitis-f','p-apendicitis']],['Acantosis nigricans',['obesidad','dm','pie','dlp','hta','gastrico']],['Mordedura lateral de la lengua',['epilepsia','p-convfebril','p-meningitis','p-tec','acvh-pe','acvh','acv','politrauma','p-shu','arritmias','p-dm1','cad','dm']],['Placa de colostomía',['colon']],['Vibrisas chamuscadas',['quemados','p-quemaduras','politrauma','p-tec']]];

/* Ritmos: k = dibujo, n = nombre, p = pista visual, h = qué se hace */
window.RITMOS=[
['rs','Ritmo sinusal','P antes de cada QRS, regular, 60 a 100 lpm','Nada: es lo normal'],
['bs','Bradicardia sinusal','P antes de cada QRS, menos de 60 lpm','Si hay síntomas: atropina 1 mg EV cada 3 a 5 min, máximo 3 mg'],
['fa','Fibrilación auricular','Sin onda P y RR irregular','Control de frecuencia y anticoagular según riesgo. Inestable: cardioversión sincronizada'],
['fl','Flutter auricular','Ondas en dientes de sierra','Se maneja parecido a la FA'],
['tsv','Taquicardia supraventricular','QRS angosto, regular y muy rápido, sin P visible','Maniobras vagales y adenosina 6 mg en bolo rápido. Inestable: cardioversión sincronizada'],
['tv','Taquicardia ventricular','QRS ancho, regular y rápido','Sin pulso: desfibrilar y RCP. Con pulso e inestable: cardioversión. Estable: amiodarona'],
['tdp','Torsades de pointes','El QRS gira alrededor de la línea de base','Sulfato de magnesio. Sin pulso: desfibrilar'],
['fv','Fibrilación ventricular','Caos: no hay QRS','Desfibrilar de inmediato y RCP'],
['as','Asistolia','Línea casi plana','No se desfibrila: RCP y adrenalina 1 mg cada 3 a 5 min'],
['bav','Bloqueo AV completo','P y QRS van cada uno por su lado','Marcapasos. La atropina suele fallar'],
['st','Elevación del ST','El ST despega sobre la línea de base','Reperfundir: angioplastía o trombólisis'],
['tk','T picudas por hiperkalemia','T altas, angostas y puntiagudas','Gluconato de calcio EV primero: protege el corazón']];
window.RITMOT={arritmias:['fa','fl','tsv','bav'],sca:['st','fv','tv'],renal:['tk'],'p-shu':['tk'],ic:['fa'],acv:['fa'],cad:['tk'],politrauma:['as']};

/* Jeringa: [indicación, presentación, tamaño de jeringa, paso, mL correctos, cálculo, temas] */
window.JERINGA=[
['Furosemida 40 mg EV','Ampolla 20 mg / 2 mL',5,.5,4,'40 ÷ 20 × 2 = 4 mL (2 ampollas)',['ic','epa','renal']],
['Diazepam 5 mg EV','Ampolla 10 mg / 2 mL',3,.5,1,'5 ÷ 10 × 2 = 1 mL',['epilepsia']],
['Morfina 2 mg EV','Diluida a 1 mg / mL',10,.5,2,'2 ÷ 1 = 2 mL, lento en 4 a 5 min',['sca','cadera','politrauma','quemados','pancreatitis']],
['Amiodarona 300 mg','Ampolla 150 mg / 3 mL',10,.5,6,'300 ÷ 150 × 3 = 6 mL (2 ampollas)',['arritmias']],
['Enoxaparina 60 mg SC','Jeringa de 100 mg / mL',1,.1,.6,'60 ÷ 100 = 0,6 mL',['tvp']],
['Ketorolaco 15 mg EV, 70 años','Ampolla 30 mg / mL',1,.1,.5,'15 ÷ 30 = 0,5 mL',['cadera','biliar']],
['Dexametasona 0,6 mg/kg, 12 kg','Ampolla 4 mg / mL',3,.1,1.8,'0,6 × 12 = 7,2 mg. 7,2 ÷ 4 = 1,8 mL',['p-laringitis']],
['Ondansetrón 2 mg EV','Ampolla 4 mg / 2 mL',3,.5,1,'2 ÷ 4 × 2 = 1 mL',[]],
['Ondansetrón 4 mg EV','Ampolla 4 mg / 2 mL',3,.5,2,'4 ÷ 4 × 2 = 2 mL (1 ampolla), en 2 a 5 min',['apendicitis','apendicitis-f']],
['Fenitoína 1.000 mg','Ampolla 250 mg / 5 mL',20,1,20,'1.000 ÷ 250 × 5 = 20 mL (4 ampollas)',['epilepsia']],
['Levetiracetam 1.500 mg','Ampolla 500 mg / 5 mL',20,1,15,'1.500 ÷ 500 × 5 = 15 mL (3 ampollas)',['epilepsia','acvh-pe']],
['Gluconato de calcio 1 g','Ampolla al 10 %, 10 mL',10,.5,10,'10 % = 10 g en 100 mL = 1 g en 10 mL',['renal','acvh-pe']],
['Paracetamol 210 mg EV, 14 kg','Frasco 10 mg / mL',30,1,21,'15 mg/kg × 14 = 210 mg. 210 ÷ 10 = 21 mL',['p-quemaduras']],
['Ácido tranexámico 1 g','Ampolla 1 g / 10 mL',10,.5,10,'1 g = 10 mL (1 ampolla), en 10 min',['politrauma']],
['Metoclopramida 10 mg EV','Ampolla 10 mg / 2 mL',3,.5,2,'10 ÷ 10 × 2 = 2 mL',[]]];
/* Goteo: [mL, minutos, micro] · macrogotero 20 gotas/mL, microgotero 60 */
window.GOTEO=[[500,240],[1000,480],[1000,720],[500,360],[100,30],[100,60],[250,60],[250,180],[500,480],[1000,360],[100,120,1],[60,60,1],[50,60,1],[100,90,1]];
/* GES de cada caso: número, 0 = sin GES propio, sin entrada = no se pregunta (depende de si es ambulatorio o grave) */
window.GESN={hta:21,dlp:0,obesidad:0,dm:7,pie:7,cad:6,ic:0,sca:5,arritmias:0,tvp:0,acv:37,acvh:0,'acvh-pe':0,epilepsia:60,epoc:38,epa:0,apendicitis:0,'apendicitis-f':0,biliar:26,cirrosis:88,pancreatitis:0,gastrico:27,colon:70,hbp:35,renal:1,politrauma:48,cadera:0,quemados:55,'p-laringitis':19,'p-asma':39,'p-neumonia':19,'p-shock':0,'p-diarrea':0,'p-apendicitis':0,'p-nefrotico':0,'p-shu':0,'p-convfebril':0,'p-meningitis':0,'p-tec':49,'p-quemaduras':55,'p-dm1':6};
})();
