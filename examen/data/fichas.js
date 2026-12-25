/* Fichas de medicamentos. La preparación, la dilución y los tiempos salen de documentos chilenos leídos el 23-12-2026 (ver FU);
   las dosis por peso y los signos de alarma siguen el capítulo de la app.
   tb.g = [etiqueta, cantidad, unidad, volumen mL, minutos] · tb.w = infusión por peso · tb.l = tabla fija */
(function(){
const PINO='https://hospitalelpino.gob.cl/wp/wp-content/uploads/2026/10/Guia-de-Dilucion-Medicamentos-Hospital-el-Pino-Version-2.0.1_2026.pdf';
window.FU={
pino:['Hospital El Pino (SSMS) · Guía de preparación y administración de medicamentos parenterales en adultos, v. 2.0.1','2026',PINO],
cvb:['Hospital Carlos van Buren · Manual de preparación y administración de fármacos inyectables para adultos, 3.ª ed.','2022','https://hospitalcarlosvanburen.cl/iaas/wp-content/uploads/2023/07/Protocolo-administracion-inyectables-.2022-1.pdf'],
iq:['Hospital de Iquique · Administración de antiinfecciosos EV en pediatría','sin fecha','https://www.hospitaliquique.cl/images/FARMACIA/Recomendaciones_pediatricos.pdf'],
ispv:['ISP · Folleto profesional de vancomicina 500 mg (Reg. B-3047/24)','2024','https://ispch.gob.cl/wp-content/uploads/2024/10/VANCOMICINA-POLVO-PARA-SOLUCION-INYECTABLE-500-mg-B-3047-24.pdf'],
ispe:['ISP · Folleto profesional de enoxaparina 40 mg/0,4 mL (Reg. B-2848)','2024','https://www.ispch.gob.cl/wp-content/uploads/2024/03/B-2848.pdf'],
dm1:['MINSAL · Guía clínica diabetes mellitus tipo 1 (cetoacidosis)','2013','https://docs.bvsalud.org/biblioref/2021/03/1151459/diabetes-mellitus-tipo-1.pdf'],
per:['MINSAL · Guía perinatal','2015','https://www.minsal.cl/wp-content/uploads/2015/09/GUIA-PERINATAL_2015.10.08_web.pdf-R.pdf'],
hcu:['Hospital Clínico U. de Chile · Guía clínica de preeclampsia','2018','https://www.redclinica.cl/Portals/0/Users/014/14/14/1474.pdf'],
hta:['MINSAL · Protocolo de tratamiento de la HTA','2021','https://redcronicas.minsal.cl/wp-content/uploads/2021/09/2021.07.05_ALGORITMO-HTA_LOSARTAN.pdf'],
dlp:['MINSAL · Cuadernillo de dislipidemia','2021','https://redcronicas.minsal.cl/wp-content/uploads/2021/09/2021.07.05_CUADERNILLO-DISLIPIDEMIA-1.pdf'],
ins:['MINSAL · Resumen del protocolo de insulinización en DM2','s/f','http://soched.cl/guias/RESUMEN-PROTOCOLO-INSULINIZACION.pdf'],
pie:['MINSAL · Orientación técnica pie diabético','2018','https://redcronicas.minsal.cl/wp-content/uploads/2018/12/OT-PIE-DIABETICo-17122018.pdf'],
acv:['MINSAL · Guía de práctica clínica ACV isquémico','2018','https://diprece.minsal.cl/wp-content/uploads/2019/09/08.-RE_GPC-ACV_2018v3.pdf'],
nac:['MINSAL · Recomendaciones NAC en 65 años y más','GRADE','https://diprece.minsal.cl/le-informamos/auge/acceso-guias-clinicas/guias-clinicas-desarrolladas-utilizando-manual-metodologico/neumonia-adquirida-en-la-comunidad-de-manejo-ambulatorio-en-mayores-de-65-anos-y-mas/recomendaciones/'],
ic:['MINSAL · Guía clínica insuficiencia cardíaca','2015','https://www.minsal.cl/wp-content/uploads/2015/11/GUIA-CLINICA-INSUFICIENCIA-CARDIACA_web.pdf'],
epoc:['MINSAL · Guía EPOC de tratamiento ambulatorio','GES 38','https://www.superdesalud.gob.cl/difusion/572/articles-655_recurso_1.pdf'],
hp:['MINSAL · Erradicación de H. pylori','GES 80','https://diprece.minsal.cl/wrdprss_minsal/wp-content/uploads/2014/09/Helicobacter-Pylori-en-paciente-con-%C3%BAlcera-p%C3%A9ptica.pdf'],
gq:['MINSAL · Guía clínica gran quemado','2016','https://nodomed.laboratoriochile.cl/guia_practica_ges/gran-quemado/gpc-gran-quemado-final-18-marzo-2016_diagramada/'],
ira:['MINSAL · Guía IRA de manejo ambulatorio en menores de 5 años','GRADE','https://diprece.minsal.cl/garantias-explicitas-en-salud-auge-o-ges/infeccion-respiratoria-aguda-ira-de-manejo-ambulatorio-en-personas-menores-de-5-anos/'],
g90:['Servicio de Salud Atacama · Instructivo GES 90, cesación del tabaco','2026','https://www.saludatacama.cl/wp-content/uploads/2026/01/Instructivo-GES-90-tabaquismo.pdf'],
aco:['Complejo Hospitalario San José · Tratamiento con acenocumarol','2023','https://complejohospitalariosanjose.cl/wp-content/uploads/2023/11/Tratamiento-con-Acenocumarol.pdf'],
ale:['ISP · Folleto profesional de alendronato 70 mg','2018','https://www.ispch.cl/sites/default/files/E-25-18.pdf'],
iam:['MINSAL · Guía clínica infarto agudo del miocardio con supradesnivel del ST','2010',''],
ges:['MINSAL · Decreto GES N°29','2026','https://www.diariooficial.interior.gob.cl/publicaciones/2026/01/16/44350/01/2748196.pdf']};
/* Respaldo chileno del USO del fármaco: solo documentos que lo nombran con su dosis. El resto queda sin norma, y la ficha lo dice */
window.RESP={losartan:'hta',amlodipino:'hta',hctz:'hta',atorvastatina:'dlp',nph:'ins','insulina-ev':'dm1',kcl:'dm1',magnesio:'per',labetalol:'per',alteplasa:'acv',furosemida:'ic',carvedilol:'ic',amoxicilina:'nac',salbutamol:'epoc',hpylori:'hp',aas:'iam',clopidogrel:'iam',bupropion:'g90',acenocumarol:'aco',alendronato:'ale',enoxaparina:'ispe'};
const F=window.FICHAS={},f=(id,o)=>{o.id=id;F[id]=o};
const SA=[1,1,0],TODO=[1,1,1];

/* ===== Antibióticos ===== */
f('ceftriaxona',{n:'Ceftriaxona',g:'atb',c:'Cefalosporina de 3.ª generación',al:'Nunca con calcio',pr:'Frasco ampolla de 1 g',m:['Ceftriaxona','Ceftriaxona + metronidazol'],
p:[['vial','Reconstituir','9,6 mL','por cada frasco de 1 g','queda a 100 mg/mL'],['bolsa','Diluir','100 mL','para 1 o 2 g','entre 10 y 40 mg/mL'],['reloj','Pasar','30 min','en infusión','o 3 a 5 min en EV directa']],co:SA,
er:['Pasarla con Ringer lactato o gluconato de calcio','Precipita con el calcio y forma cristales.','Usa SF y lava la vía antes y después'],
tb:{g:[['1 g',1000,'mg',100,30],['2 g',2000,'mg',100,30]]},
no:['Mezclar con soluciones que tengan calcio','Poner más de 1 g IM en un mismo sitio','Olvidar preguntar por alergia a penicilinas y cefalosporinas'],
vi:[['Ronchas, dificultad para respirar o hipotensión','Reacción alérgica: detén la infusión y avisa.'],['Dolor o enrojecimiento en la vena','Flebitis: baja la velocidad y revisa el sitio.']],
es:'Diluida dura 3 días a temperatura ambiente o 10 días refrigerada, según la guía.',lo:['Cuántas horas acepta tu farmacia: muchas exigen usarla antes.'],
ped:'Hospital de Iquique: 10 a 40 mg/mL en SF, EV directa en 3 a 5 min. Es incompatible con vancomicina en la misma vía.',fu:['pino','iq']});
f('vancomicina',{n:'Vancomicina',g:'atb',c:'Glicopéptido',al:'Nunca en bolo',pr:'Frasco ampolla de 500 mg',m:['Vancomicina'],
p:[['vial','Reconstituir','10 mL','por cada frasco de 500 mg','queda a 50 mg/mL'],['bolsa','Diluir','100 mL','por cada 500 mg','máximo 5 mg/mL por vía periférica'],['reloj','Pasar','60 min','por cada 500 mg, como mínimo','nunca más de 10 mg/min']],co:[1,1,null],
er:['Pasar 1 g en 60 minutos','Son casi 17 mg por minuto y el máximo es 10.','1 g en 100 minutos o más'],
tb:{g:[['500 mg',500,'mg',100,60],['1 g',1000,'mg',200,100],['1,5 g',1500,'mg',300,150],['2 g',2000,'mg',400,200]]},
no:['Ponerla en bolo ni IM','Juntarla con ceftriaxona o piperacilina-tazobactam en la misma vía'],
vi:[['Enrojecimiento de cara y cuello, picazón o hipotensión','Reacción por pasarla rápido: detén, avisa y reinicia más lento.'],['Baja la diuresis o sube la creatinina','Posible daño renal: avisa y revisa los niveles.'],['Ardor o hinchazón en el sitio','Posible extravasación: cambia la vía.']],
es:'24 h a temperatura ambiente o 14 días refrigerada, según la guía.',lo:['Hora de la toma de niveles y nomograma de ajuste.','En vía central la guía permite el doble de concentración: 1 g en 100 mL.'],
ped:'Hospital de Iquique: 2,5 a 5 mg/mL en SF o SG 5 %, en 1 h o más.',fu:['pino','ispv','iq']});
f('clindamicina',{n:'Clindamicina',g:'atb',c:'Lincosamida',al:'Nunca en bolo',pr:'Ampolla de 600 mg/4 mL',m:['Clindamicina'],
p:[['jeringa','Cargar','4 mL','son 600 mg','no se reconstituye'],['bolsa','Diluir','50 mL','para 600 mg','máximo 18 mg/mL'],['reloj','Pasar','30 min','de 300 a 900 mg','1.200 mg en 60 min']],co:SA,
er:['Empujarla en EV directa','Puede causar hipotensión y paro.','Infusión de 30 minutos o más'],
tb:{g:[['600 mg',600,'mg',50,30],['900 mg',900,'mg',100,30],['1.200 mg',1200,'mg',100,60]]},
no:['Más de 600 mg IM en un sitio','Mezclar con ampicilina, fenitoína, ceftriaxona, gluconato de calcio o sulfato de magnesio'],
vi:[['Diarrea, sobre todo con fiebre o sangre','Posible Clostridioides difficile: avisa y toma muestra según indicación.'],['Ronchas o ampollas en la piel','Suspende y avisa.']],
es:'24 h a temperatura ambiente.',lo:['Volumen estándar de tu unidad: 50 o 100 mL.'],ped:'Hospital de Iquique: 6 a 12 mg/mL (máximo 18), en 30 a 60 min y sin pasar de 30 mg/min.',fu:['pino','iq']});
f('piperacilina',{n:'Piperacilina-tazobactam',g:'atb',c:'Penicilina con inhibidor de betalactamasa',al:'Pregunta por alergia',pr:'Frasco ampolla de 4 g/0,5 g',m:['Piperacilina-tazobactam'],
p:[['vial','Reconstituir','20 mL','de agua para inyectables','por frasco de 4,5 g'],['bolsa','Diluir','100 mL','para 4,5 g','50 mL para 2,25 g'],['reloj','Pasar','30 min','infusión habitual','o hasta 4 h si es extendida']],co:SA,
er:['Pasarla junto con un aminoglucósido','Se inactivan entre sí en la misma vía.','Sepáralos y lava con SF entre uno y otro'],
tb:{g:[['2,25 g',2250,'mg',50,30],['4,5 g',4500,'mg',100,30],['4,5 g extendida',4500,'mg',100,240]]},
no:['Ponerla en bolo','Mezclar con bicarbonato, hemocomponentes o albúmina'],
vi:[['Ronchas, broncoespasmo o hipotensión','Reacción alérgica: detén y avisa.'],['Diarrea intensa','Posible Clostridioides difficile.']],
es:'Cambia mucho según el laboratorio: hay productos que duran solo 1 h diluidos. Prepárala justo antes.',lo:['Laboratorio disponible y con qué suero se diluye.','Ajuste por función renal.'],fu:['pino']});
f('metronidazol',{n:'Metronidazol',g:'atb',c:'Nitroimidazol',al:'Viene listo para pasar',pr:'Frasco de 500 mg/100 mL',m:['Metronidazol','Ceftriaxona + metronidazol'],
p:[['bolsa','Preparar','100 mL','ya viene diluido','5 mg/mL'],['escudo','Revisar','Sin cristales','no se refrigera','protégelo de la luz'],['reloj','Pasar','30-60 min','en infusión','nunca en bolo']],co:null,
er:['Guardarlo en el refrigerador','Con el frío se forman cristales.','A temperatura ambiente y lejos de la luz'],
tb:{g:[['500 mg en 30 min',500,'mg',100,30],['500 mg en 60 min',500,'mg',100,60]]},
no:['Ponerlo en bolo','Usar equipos que tengan aluminio','Beber alcohol durante el tratamiento'],
vi:[['Hormigueo, confusión o convulsión','Neurotoxicidad: suspende y avisa.'],['Náuseas y gusto metálico','Es esperable: explícaselo.']],
es:'Una vez abierto, úsalo de inmediato.',lo:['Daño hepático grave (Child-Pugh C): 500 mg cada 12 h.'],ped:'Hospital de Iquique: sin diluir, en 30 a 60 min.',fu:['pino','iq']});

/* ===== Vasoactivos y corazón ===== */
f('noradrenalina',{n:'Noradrenalina',g:'cv',c:'Vasopresor',al:'Nunca en bolo',pr:'Ampolla de 4 mg/mL',m:['Noradrenalina','Noradrenalina / dobutamina'],
p:[['jeringa','Cargar','4 mg','desde la ampolla','lee los mg, no solo los mL'],['bolsa','Diluir','250 mL','de SG 5 %','queda a 16 mcg/mL'],['bomba','Infundir','0,05-0,4','mcg/kg/min','en bomba, titulando por PAM']],co:[0,1,0],
er:['Diluirla en suero fisiológico','La guía indica solo glucosado al 5 %.','SG 5 %, protegida de la luz'],
tb:{w:{conc:16,u:'mcg/kg/min',f:60,d:[.05,.1,.2,.4],kg:[50,60,70,80]}},tn:'Para 4 mg en 250 mL (16 mcg/mL).',
no:['Ponerla en bolo ni lavar la vía por donde pasa','Cortarla de golpe','Dejarla más de 24 h por vía periférica'],
vi:[['Palidez, frío o dolor alrededor de la vía','Extravasación: riesgo de necrosis. Detén, no retires el catéter y avisa.'],['Dedos fríos o morados','Isquemia distal: avisa para ajustar.'],['PAM fuera de meta','Titula según indicación.']],
es:'20 h a temperatura ambiente, en SG 5 % y protegida de la luz.',lo:['Concentración estándar por vía central: la guía usa 4 a 16 mg en 100 mL. Rehaz el cálculo si cambia.'],ped:'La guía es de adultos: en pediatría usa la dilución de tu unidad.',fu:['pino']});
f('adrenalina',{n:'Adrenalina',g:'cv',c:'Vasopresor e inotrópico',al:'Bolo EV solo en paro',pr:'Ampolla de 1 mg/mL',m:['Adrenalina en infusión'],
p:[['jeringa','Cargar','4 mg','son 4 ampollas',''],['bolsa','Diluir','250 mL','de SF o SG 5 %','queda a 16 mcg/mL'],['bomba','Infundir','0,05-2','mcg/kg/min en shock','subiendo de a 0,05']],co:SA,
er:['Poner 1 mg EV a alguien con pulso','Esa dosis es para el paro.','En anafilaxia va IM; en shock, en infusión'],
tb:{w:{conc:16,u:'mcg/kg/min',f:60,d:[.05,.1,.3,.5],kg:[50,60,70,80]}},tn:'Para 4 mg en 250 mL (16 mcg/mL).',
no:['Pasarla con bicarbonato','Infundirla sin monitor','Confundir mg con mcg'],
vi:[['Taquicardia, arritmia o dolor de pecho','Avisa de inmediato para ajustar.'],['Palidez o dolor en el sitio','Posible extravasación.']],
es:'24 h a temperatura ambiente o refrigerada.',lo:['La guía también describe 1 mg en 250 mL (4 mcg/mL).','La vía central es la de elección.'],ped:'En pediatría la dosis de infusión que usa la app es 0,05 a 0,3 mcg/kg/min. La dilución la define tu unidad.',fu:['pino']});
f('dobutamina',{n:'Dobutamina',g:'cv',c:'Inotrópico',al:'Nunca en bolo',pr:'Ampolla de 250 mg',m:['Noradrenalina / dobutamina'],
p:[['jeringa','Cargar','500 mg','son 2 ampollas',''],['bolsa','Diluir','250 mL','de SF o SG 5 %','queda a 2 mg/mL (máximo 5)'],['bomba','Infundir','2-20','mcg/kg/min','idealmente por vía central']],co:SA,
er:['Botarla porque se puso rosada','El color rosado no significa que perdió efecto.','Úsala dentro de las 24 h'],
tb:{w:{conc:2000,u:'mcg/kg/min',f:60,d:[2.5,5,10,20],kg:[50,60,70,80]}},tn:'Para 500 mg en 250 mL (2 mg/mL).',
no:['Ponerla en bolo','Mezclar con Ringer lactato','Pasar de 40 mcg/kg/min'],
vi:[['Taquicardia o extrasístoles','Avisa: puede ser dosis alta.'],['Hipertensión o dolor de pecho','Avisa para ajustar.']],
es:'24 h una vez diluida.',lo:['Concentración estándar de tu unidad: la guía acepta de 500 a 1.000 mg en 250 mL.'],fu:['pino']});
f('nitroglicerina',{n:'Nitroglicerina EV',g:'cv',c:'Vasodilatador',al:'Nunca en bolo',pr:'Ampolla de 50 mg/10 mL',m:['Nitroglicerina','Nitroglicerina EV'],
p:[['jeringa','Cargar','50 mg','una ampolla de 10 mL',''],['bolsa','Diluir','500 mL','por vía periférica (100 mcg/mL)','250 mL si es central (200 mcg/mL)'],['bomba','Infundir','5-10','mcg/min para partir','sube 5 a 20 cada 3 a 5 min']],co:SA,
er:['Usar la velocidad de una dilución con la otra','A 200 mcg/mL entregas el doble con los mismos mL.','Mira la concentración del rótulo antes de programar'],
tb:{l:{h:['Dosis','50 mg en 500 mL','50 mg en 250 mL'],v:[5,10,20,50,100,200],conc:[100,200],u:'mcg/min'}},
no:['Darla con PAS bajo 90 mmHg','Darla si usó sildenafil o similares en las últimas 24 a 48 h','Mezclarla con otros fármacos'],
vi:[['Hipotensión o mareo','Baja o detén la infusión, acuéstalo y avisa.'],['Dolor de cabeza','Es frecuente: avisa si es intenso.'],['Pierde efecto a las 24 a 48 h','Tolerancia: avisa.']],
es:'24 h a temperatura ambiente, protegida de la luz.',lo:['Equipo sin PVC, según tu protocolo.','Máximo 200 mcg/min.'],fu:['pino']});
f('amiodarona',{n:'Amiodarona',g:'cv',c:'Antiarrítmico de clase III',al:'Solo en glucosado',pr:'Ampolla de 150 mg/3 mL',m:['Amiodarona'],
p:[['jeringa','Cargar','300 mg','son 2 ampollas',''],['bolsa','Diluir la carga','250 mL','de SG 5 %','a pasar en 1 hora'],['bomba','Mantener','900 mg','en 500 mL de SG 5 %','en las 23 horas que siguen']],co:[0,1,0],
er:['Diluirla en suero fisiológico','La guía la acepta solo en glucosado al 5 %.','SG 5 %, en frasco de vidrio o bolsa sin PVC'],
tb:{g:[['Carga 300 mg',300,'mg',250,60],['Mantención 900 mg',900,'mg',500,1380]]},
no:['Ponerla en menos de 3 min con pulso','Repetir el bolo antes de 15 min','Mezclarla con SF o Ringer'],
vi:[['Bradicardia, bloqueo o QT largo','Detén y avisa.'],['Hipotensión','Baja la velocidad y avisa.'],['Vena roja y dolorosa','Flebitis: pide vía central.']],
es:'24 h en vidrio o poliolefina; solo 2 h en bolsa de PVC.',lo:['En paro: 300 mg en 20 mL de SG 5 %.','Vía central si supera 2 mg/mL.'],fu:['pino']});
f('adenosina',{n:'Adenosina',g:'cv',c:'Antiarrítmico',al:'Bolo rapidísimo',pr:'Ampolla de 6 mg/2 mL',m:['Adenosina'],
p:[['jeringa','Cargar','6 mg','sin diluir','ten lista la de 12 mg'],['rayo','Empujar','1-2 s','por vena gruesa','lo más cerca del tronco'],['gota','Lavar','20 mL','de SF en bolo','de inmediato']],co:[1,0,0],
er:['Pasarla lento o por la mano','Se inactiva en segundos y no llega al corazón.','Vena del pliegue del codo, bolo y lavado seguidos'],
tb:{l:{h:['Dosis','Volumen','Tiempo'],r:[['6 mg','2 mL','1 a 2 s'],['12 mg','4 mL','1 a 2 s']]}},
no:['Refrigerarla','Pasar de 12 mg por dosis','Usarla en asma grave sin avisar al médico'],
vi:[['Pausa breve en el monitor','Es esperable: registra la tira de ECG.'],['Rubor, opresión y sensación de muerte','Avísale antes: dura segundos.'],['Broncoespasmo','Avisa de inmediato.']],
es:'No se prepara antes: se usa al momento.',lo:['Quién la administra y con qué monitor.'],fu:['pino']});
f('atropina',{n:'Atropina',g:'cv',c:'Anticolinérgico',al:'Nunca lenta',pr:'Ampolla de 1 mg/mL',m:['Atropina'],
p:[['jeringa','Cargar','1 mg','sin diluir','1 mL'],['rayo','Empujar','Directo','en bolo rápido',''],['gota','Lavar','20 mL','de SF','después del bolo']],co:SA,
er:['Ponerla lento','Puede causar bradicardia paradójica.','Bolo rápido y lavado'],
tb:{l:{h:['Dosis','Volumen','Acumulado'],r:[['1.ª · 1 mg','1 mL','1 mg'],['2.ª · 1 mg','1 mL','2 mg'],['3.ª · 1 mg','1 mL','3 mg (máximo)']]}},tn:'Se repite cada 3 a 5 min.',
no:['Pasar de 3 mg en total','Usarla sin monitor'],
vi:[['Taquicardia o arritmia','Avisa.'],['No responde','Prepara el marcapaso transcutáneo.'],['Retención de orina, boca seca o confusión','Efecto anticolinérgico: vigila en personas mayores.']],
es:'Se usa al momento.',lo:['Ubicación del marcapaso transcutáneo.'],fu:['pino']});
f('labetalol',{n:'Labetalol',g:'cv',c:'Bloqueador alfa y beta',al:'Mide PA y FC antes',pr:'Ampolla de 100 mg/20 mL',m:['Labetalol'],
p:[['jeringa','Bolo','10-20 mg','son 2 a 4 mL sin diluir','en 1 a 2 min'],['bolsa','Diluir','100 mL','para 100 mg','queda a 1 mg/mL (hasta 2)'],['bomba','Infundir','0,5-2','mg/min para partir','según la PA meta']],co:TODO,
er:['Darlo con asma o bradicardia','Bloquea los receptores beta.','Avisa y pregunta por una alternativa'],
tb:{l:{h:['Dosis','A 1 mg/mL'],v:[.5,1,2],conc:[1],u:'mg/min'}},
no:['Bajar la PA de golpe','Levantar a la persona justo después de la dosis'],
vi:[['FC bajo 60 o PA bajo la meta','Detén y avisa.'],['Sibilancias','Broncoespasmo: detén y avisa.']],
es:'72 h en SG 5 % o Ringer; 24 h en SF.',lo:['Dosis máxima: la guía pone 200 mg al día en el esquema de rescate.','En preeclampsia, la guía perinatal del MINSAL usa 0,5 a 4 mg/min o bolos de 20 mg.'],fu:['pino','per']});
f('furosemida',{n:'Furosemida EV',g:'cv',c:'Diurético de asa',al:'Lenta: cuida el oído',pr:'Ampolla de 20 mg/2 mL',m:['Furosemida','Furosemida EV'],
p:[['jeringa','Bolo','20-40 mg','sin diluir','en 1 a 2 min (hasta 80 mg)'],['bolsa','Diluir','200 mL','para 200 mg','queda a 1 mg/mL (hasta 2)'],['bomba','Infundir','≤4 mg/min','si es intermitente','20 a 40 mg/h si es continua']],co:TODO,
er:['Empujar una dosis alta rápido','Puede dañar el oído, a veces para siempre.','Sobre 80 mg, en infusión a 4 mg/min o menos'],
tb:{l:{h:['Dosis','A 1 mg/mL','A 2 mg/mL'],v:[20,30,40],conc:[1,2],u:'mg/h'}},
no:['Usarla si está amarilla','Refrigerarla','Mezclarla con soluciones ácidas'],
vi:[['Calambres, debilidad o arritmia','Potasio bajo: pide electrolitos.'],['Mareo o hipotensión','Volumen bajo: mide PA y balance.'],['Zumbido o baja de audición','Ototoxicidad: detén y avisa.']],
es:'24 h diluida, a temperatura ambiente y sin luz.',lo:['Protocolo de bomba en falla cardíaca.'],fu:['pino','ic']});

/* ===== Trombosis y sangrado ===== */
f('tenecteplasa',{n:'Tenecteplasa en infarto',g:'hem',c:'Fibrinolítico',al:'Dosis por peso',pr:'Frasco de 50 mg (10.000 U)',m:['Tenecteplasa'],
p:[['vial','Reconstituir','10 mL','con el diluyente del envase','gira, no agites · 5 mg/mL'],['jeringa','Cargar','6-10 mL','según el peso','mira la tabla'],['rayo','Empujar','5-10 s','bolo único','vía lavada con SF']],co:null,
er:['Usar esta tabla en un ACV','En ACV la dosis es la mitad: 0,25 mg/kg, máximo 25 mg.','Confirma el diagnóstico antes de cargar'],
tb:{l:{h:['Peso','Dosis','Volumen'],r:[['Menos de 60 kg','30 mg','6 mL'],['60 a 69 kg','35 mg','7 mL'],['70 a 79 kg','40 mg','8 mL'],['80 a 89 kg','45 mg','9 mL'],['90 kg o más','50 mg','10 mL']]}},tn:'En 75 años o más suele indicarse media dosis, según protocolo.',
no:['Pasarla por una vía con suero glucosado','Puncionar arterias o poner IM después','Darla sin revisar las contraindicaciones'],
vi:[['Dolor de cabeza, vómitos o baja de conciencia','Posible hemorragia cerebral: activa el código.'],['Sangrado en los sitios de punción','Comprime y avisa.'],['Arritmia al reperfundir','Monitor y desfibrilador al lado.']],
es:'Reconstituida: 8 h a menos de 30 °C o 24 h refrigerada.',lo:['La guía nombra compatibilidad con SG 5 %, pero el folleto del fabricante advierte que precipita: lava solo con SF.'],fu:['pino']});
f('alteplasa',{n:'Alteplasa en ACV',g:'hem',c:'Fibrinolítico',al:'Máximo 90 mg',pr:'Frasco de 50 mg',m:['Alteplasa (rt-PA)'],
p:[['vial','Reconstituir','50 mL','de agua para inyectables','1 mg/mL, sin agitar'],['rayo','Bolo','10 %','de la dosis total','en 1 min'],['bomba','Infundir','90 %','lo que queda','en 60 min']],co:[1,0,0],
er:['Preparar y dejar los 100 mg conectados','Si no retiras el sobrante, pasa de la dosis.','Descarta lo que sobra antes de conectar'],
tb:{alt:[50,60,70,80,90,100]},tn:'0,9 mg/kg a 1 mg/mL: los mg son iguales a los mL.',
no:['Diluir en glucosado o en agua','Pasar heparina u otro fármaco por la misma vía','Partir con PA sobre 185/110, plaquetas bajo 100.000 o glicemia bajo 50 o sobre 400'],
vi:[['Dolor de cabeza, vómitos, alza de PA o peor NIHSS','Detén la infusión y pide TAC.'],['Hinchazón de lengua o labios','Angioedema: detén y asegura la vía aérea.'],['PA en control','Cada 15 min por 2 h, cada 30 min por 6 h y luego cada hora hasta las 24 h.']],
es:'Se usa de inmediato.',lo:['Si se diluye, solo en SF y a no menos de 0,2 mg/mL.','Ventana: dentro de 4,5 h desde el inicio.'],fu:['cvb','acv']});
f('heparina',{n:'Heparina sódica en infusión',g:'hem',c:'Anticoagulante',al:'Doble chequeo',pr:'Frasco de 25.000 UI/5 mL',m:['Heparina sódica'],
p:[['jeringa','Bolo','80 UI/kg','en 3 a 5 min','1 mL del frasco son 5.000 UI'],['bolsa','Diluir','250 mL','25.000 UI en SF o SG 5 %','queda a 100 UI/mL'],['bomba','Infundir','18 UI/kg/h','para partir','ajusta con el TTPa']],co:SA,
er:['Leer 25.000 UI por mL','El frasco trae 25.000 UI en 5 mL.','Calcula con 5.000 UI/mL y pide doble chequeo'],
tb:{hep:[50,60,70,80,90]},tn:'Infusión a 100 UI/mL.',
no:['Ponerla IM','Partir sin TTPa basal','Pasarla con otros fármacos'],
vi:[['Sangrado, orina roja o deposiciones negras','Detén y avisa. Antídoto: protamina.'],['Plaquetas que caen a la mitad','Posible trombocitopenia por heparina.'],['TTPa','Antes de partir y cada 6 a 8 h. Meta: 1,5 a 2,5 veces el basal.']],
es:'24 h a temperatura ambiente.',lo:['Nomograma de ajuste de tu hospital.','Con IMC sobre 40 se usa peso ajustado.'],fu:['pino']});
f('enoxaparina',{n:'Enoxaparina',g:'hem',c:'Heparina de bajo peso molecular',al:'No botes la burbuja',pr:'Jeringa prellenada (40 mg/0,4 mL, 60 mg/0,6 mL)',m:['Enoxaparina'],
p:[['jeringa','Preparar','Jeringa lista','no se diluye','no expulses la burbuja de aire'],['piel','Inyectar','SC','en el abdomen, con pliegue','aguja completa, en 90°'],['escudo','Al terminar','No frotar','cambia de lado','registra el sitio']],co:null,
er:['Sacar la burbuja de aire','Se pierde medicamento.','Inyecta con la burbuja; solo ajusta si la dosis es menor que la jeringa'],
tb:{l:{h:['Peso','1 mg/kg','Volumen (100 mg/mL)'],r:[['50 kg','50 mg','0,5 mL'],['60 kg','60 mg','0,6 mL'],['70 kg','70 mg','0,7 mL'],['80 kg','80 mg','0,8 mL']]}},tn:'Dosis de tratamiento cada 12 h. La profilaxis habitual es 40 mg al día.',
no:['Ponerla IM','Frotar el sitio','Inyectar cerca del ombligo o de cicatrices'],
vi:[['Sangrado o hematoma que crece','Avisa.'],['Plaquetas bajas','Posible trombocitopenia por heparina.'],['Aclaramiento de creatinina bajo 30','Se acumula: pide ajustar la dosis.']],
es:'Lista para usar: no se guarda abierta.',lo:['Hora fija en profilaxis quirúrgica o con anestesia raquídea.'],fu:['ispe']});
f('tranexamico',{n:'Ácido tranexámico',g:'hem',c:'Antifibrinolítico',al:'Antes de las 3 horas',pr:'Ampolla de 1 g/10 mL',m:['Ácido tranexámico'],
p:[['jeringa','Cargar','1 g','una ampolla de 10 mL',''],['bolsa','Diluir','100 mL','de SF, SG 5 % o Ringer',''],['reloj','Pasar','10 min','como mínimo','luego 1 g en 8 h']],co:TODO,
er:['Empujarlo rápido','Baja la presión y puede convulsionar.','Máximo 100 mg por minuto'],
tb:{g:[['1.ª dosis · 1 g',1000,'mg',100,10],['2.ª dosis · 1 g en 8 h',1000,'mg',500,480]]},tn:'El volumen de la segunda dosis es un ejemplo: la guía no lo fija.',
no:['Partir después de 3 h del trauma','Pasarlo con hemocomponentes en la misma vía'],
vi:[['Hipotensión','Baja la velocidad.'],['Dolor de pierna, disnea o dolor de pecho','Posible trombosis: avisa.'],['Convulsión','Detén y avisa.']],
es:'Diluido, hasta 24 h refrigerado.',lo:['Quién lo inicia: SAMU o urgencia. Registra la hora del trauma.'],fu:['pino']});
f('vitk',{n:'Vitamina K (fitomenadiona)',g:'hem',c:'Antídoto del acenocumarol',al:'Nunca en bolo',pr:'Ampolla de 10 mg/mL',m:['Vitamina K (fitomenadiona)'],
p:[['jeringa','Cargar','10 mg','una ampolla','protégela de la luz'],['bolsa','Diluir','50 mL','o más, de SF o SG 5 %',''],['bomba','Pasar','20 min','por bomba','máximo 1 mg/min']],co:SA,
er:['Ponerla en bolo EV','Puede causar una reacción grave, parecida a la anafilaxia.','Diluida y a 1 mg/min o menos'],
tb:{g:[['10 mg en 50 mL',10,'mg',50,20],['10 mg en 100 mL',10,'mg',100,20]]},
no:['Pasarla sin monitor','Guardar lo que sobra'],
vi:[['Disnea, cianosis, rubor o hipotensión','Detén y trata como anafilaxia.'],['INR','Contrólalo a las 6 a 8 h.']],
es:'De inmediato: descarta el sobrante.',lo:['Revierte lento: en sangrado grave va con complejo protrombínico.','La guía acepta de 10 a 20 min: aquí se usa el tiempo más lento.'],fu:['pino']});
f('ccp',{n:'Complejo protrombínico',g:'hem',c:'Factores II, VII, IX y X',al:'Dosis según INR y peso',pr:'Frasco de 500 UI',m:['Complejo protrombínico (CCP)'],
p:[['vial','Reconstituir','20 mL','con el diluyente del envase','500 UI, 25 UI/mL · no agites'],['escudo','Revisar','Transparente','no uses si está turbio',''],['bomba','Infundir','3 UI/kg/min','máximo 210 UI/min','vía exclusiva']],co:[1,0,0],
er:['Pasarlo como bolo','Aumenta el riesgo de trombosis.','Máximo 210 UI/min, cerca de 8 mL/min'],
tb:{ccp:[50,60,70]},tn:'Desde 70 kg se usa el máximo: 210 UI/min.',
no:['Dejar que entre sangre a la jeringa: forma fibrina','Mezclarlo con glucosado o Ringer','Darlo sin vitamina K en quien usa acenocumarol'],
vi:[['Dolor de pecho, disnea o déficit neurológico','Trombosis: detén y avisa.'],['Ronchas o hipotensión','Reacción alérgica.'],['INR','Contrólalo después de la infusión.']],
es:'Úsalo de inmediato. La guía acepta hasta 24 h a 25 °C.',lo:['La dosis se calcula con un máximo de 100 kg de peso.'],fu:['pino']});
f('protamina',{n:'Protamina',ant:'Tenla ubicada mientras se use heparina.',g:'hem',c:'Antídoto de la heparina',al:'Muy lenta',pr:'Ampolla de 50 mg/5 mL',m:[],tp:['tvp','sca'],
p:[['jeringa','Cargar','50 mg','una ampolla de 5 mL',''],['bolsa','Diluir','45 mL','de SF o SG 5 %','queda a 1 mg/mL'],['reloj','Pasar','10 min','o más por ampolla','máximo 5 mg/min']],co:SA,
er:['Empujarla en 1 minuto','Causa hipotensión grave y bradicardia.','10 minutos o más por ampolla'],
tb:{g:[['50 mg',50,'mg',50,10]]},
no:['Ponerla en bolo','Dar más de lo indicado: en exceso también hace sangrar'],
vi:[['Hipotensión, bradicardia o disnea','Detén y avisa.'],['TTPa','Contrólalo después.']],
es:'Prepárala y úsala al momento.',lo:['Dosis según la heparina que recibió y hace cuánto.'],fu:['pino']});

/* ===== Electrolitos y metabólicos ===== */
f('kcl',{n:'Cloruro de potasio',g:'ele',c:'Electrolito · alto riesgo',al:'Mortal en bolo',pr:'Ampolla al 10 %: 1 g en 10 mL (13,4 mEq)',m:['Cloruro de potasio'],
p:[['jeringa','Cargar','1 g','13,4 mEq','rotula de inmediato'],['bolsa','Diluir','250 mL','de SF, por cada gramo','periférica: menos de 10 mEq en 100 mL'],['bomba','Infundir','≤10 mEq/h','por vía periférica','siempre en bomba']],co:SA,
er:['Ponerlo sin diluir','Detiene el corazón.','Siempre diluido, mezclado y en bomba'],
tb:{kcl:[[1,250,90],[2,500,180],[3,1000,300]]},tn:'Vía periférica, siempre a 10 mEq/h o menos.',
no:['Bolo, IM o SC','Agregarlo a una bolsa que ya está pasando','Darlo sin diuresis'],
vi:[['Onda T picuda, QRS ancho o bradicardia','Hiperkalemia: detén y avisa.'],['Ardor en la vena','Baja la velocidad o diluye más.'],['Diuresis bajo 0,5 mL/kg/h','No sigas sin avisar.']],
es:'8 h, protegido de la luz.',lo:['La guía también menciona 1 g en 100 mL en 1 h, pero eso supera su propio límite periférico: aquí se usa el límite más seguro.','Vía central con monitor: hasta 40 mEq/h.','Con aclaramiento bajo 30, la mitad de la dosis.'],fu:['pino','dm1']});
f('gluca',{n:'Gluconato de calcio',g:'ele',c:'Electrolito · antídoto del magnesio',al:'Daña si se extravasa',pr:'Ampolla al 10 %: 1 g en 10 mL',m:['Gluconato de calcio 10 %'],
p:[['jeringa','Cargar','1 g','una ampolla de 10 mL',''],['bolsa','Diluir','50 mL','en urgencia (20 mg/mL)','250 mL si es infusión periférica'],['reloj','Pasar','10 min','en urgencia','máximo 200 mg/min']],co:SA,
er:['Pasarlo por la vía de la ceftriaxona o del bicarbonato','Precipita.','Vía aparte, o lava con SF entre ambos'],
tb:{g:[['1 g · urgencia',1000,'mg',50,10],['3 g · hiperkalemia',3000,'mg',100,15],['1 g · periférica',1000,'mg',250,60],['1 g · central',1000,'mg',100,30]]},
no:['Ponerlo IM o SC','Usar una vena chica de la mano','Pasarlo sin monitor si toma digoxina'],
vi:[['Dolor o palidez en el sitio','Extravasación: detén al tiro.'],['Bradicardia','Vas muy rápido: baja o detén.']],
es:'24 h a temperatura ambiente.',lo:['En hiperkalemia protege el corazón, pero no baja el potasio.'],fu:['pino']});
f('magnesio',{n:'Sulfato de magnesio',g:'ele',c:'Electrolito y anticonvulsivante',al:'Revisa el reflejo rotuliano',pr:'Ampolla al 25 %: 1,25 g en 5 mL',m:['Sulfato de magnesio'],
p:[['jeringa','Cargar','5 g','son 4 ampollas (20 mL)','carga en preeclampsia'],['bolsa','Diluir','100 mL','de SF o SG 5 %',''],['bomba','Pasar','20 min','la carga','luego 1 a 2 g por hora']],co:SA,
er:['Seguir la infusión sin controlar reflejos','El primer signo de toxicidad es perder el reflejo.','Reflejo, FR y diuresis cada hora'],
tb:{l:{h:['Etapa','Preparación','Bomba'],r:[['Carga 5 g','4 ampollas en 100 mL','360 mL/h (20 min)'],['Mantención 1 g/h','10 g en 500 mL','50 mL/h'],['Mantención 2 g/h','10 g en 500 mL','100 mL/h']]}},tn:'Volúmenes de ejemplo. La carga suma 120 mL: 100 de suero y 20 de magnesio. Para los 10 g (8 ampollas, 40 mL) retira antes 40 mL del matraz de 500.',
no:['Darlo sin gluconato de calcio al lado','Mezclarlo con Ringer lactato','Seguir si no hay reflejo rotuliano'],
vi:[['Sin reflejo rotuliano o FR bajo 12','Toxicidad: detén y ten listo 1 g de gluconato de calcio.'],['Diuresis bajo 30 mL/h','Se acumula: avisa.'],['Somnolencia o debilidad','Avisa y pide magnesemia.']],
es:'Úsalo dentro de las 24 h.',lo:['Fuera del embarazo la guía de El Pino es más lenta: hasta 150 mg/min en bolo y 1 g/h en infusión.','En asma y pediatría la dosis es otra.'],fu:['per','hcu','pino']});
f('insulina-ev',{n:'Insulina cristalina en bomba',g:'ele',c:'Insulina rápida · alto riesgo',al:'Potasio antes que insulina',pr:'Frasco de 100 UI/mL',m:['Insulina cristalina EV','Insulina cristalina + glucosa'],
p:[['jeringa','Cargar','50 UI','0,5 mL en jeringa de insulina',''],['bolsa','Diluir','50 mL','de SF','queda a 1 UI/mL'],['bomba','Infundir','0,1 UI/kg/h','en cetoacidosis','HGT cada hora']],co:[1,null,null],
er:['Partir la insulina con potasio bajo','Lo mete a la célula y puede causar una arritmia mortal.','Repón el potasio primero'],
tb:{w:{conc:1,u:'UI/kg/h',f:1,d:[.05,.1],kg:[20,50,60,70,80]}},tn:'A 1 UI/mL: las UI son iguales a los mL.',
no:['Suspender la bomba solo porque bajó la glicemia: agrega glucosado','Usar una jeringa que no sea de insulina para cargar','Cortar la bomba apenas pones la subcutánea'],
vi:[['Sudor frío, temblor o confusión','HGT inmediato.'],['Cae más de 100 mg/dL por hora','Avisa: riesgo de edema cerebral, sobre todo en niños.'],['Potasio','Cada 2 a 4 h.']],
es:'Prepárala cada 24 h o según tu protocolo.',lo:['La guía MINSAL 2013 posterga la insulina con potasio bajo 3,3; el consenso internacional de 2024 usa 3,5.','La guía MINSAL pasa a glucosado cerca de 200 mg/dL; el consenso de 2024, en 250.','Purga el equipo según tu protocolo: la insulina se pega al plástico.','En hiperkalemia el uso es otro: 10 UI EV con glucosa, en dosis única.'],ped:'MINSAL 2013: parte 1 a 2 h después de iniciar la hidratación, a 0,1 UI/kg/h.',fu:['dm1']});
f('albumina',{n:'Albúmina 20 %',g:'ele',c:'Expansor de volumen',al:'Nunca con agua',pr:'Frasco de 10 g/50 mL',m:['Albúmina 20 %','Albúmina 20-25 %'],
p:[['vial','Revisar','Sin turbidez','a temperatura ambiente',''],['bolsa','Preparar','Sin diluir','viene lista',''],['bomba','Infundir','≤2 mL/min','máximo 120 mL/h','']],co:[1,1,null],
er:['Diluirla con agua para inyectables','Rompe los glóbulos rojos.','Sin diluir. Si hay que diluir, en SF o SG 5 %'],
tb:{g:[['10 g',10,'g',50,25],['20 g',20,'g',100,50],['40 g',40,'g',200,100]]},tn:'A la velocidad máxima: 2 mL/min.',
no:['Usarla más de 4 h después de abrirla','Guardar el resto del frasco'],
vi:[['Disnea, crepitaciones o alza de PA','Sobrecarga: detén y avisa.'],['Escalofríos o ronchas','Reacción alérgica.']],
es:'4 h desde que se abre.',lo:['Si exige registro de lote como hemoderivado.'],ped:'En síndrome nefrótico se pasa en 2 a 4 h.',fu:['cvb']});

/* ===== Neurológico, sedación y dolor ===== */
f('fenitoina',{n:'Fenitoína',g:'neu',c:'Anticonvulsivante',al:'Solo en fisiológico',pr:'Ampolla de 250 mg/5 mL',m:['Fenitoína'],
p:[['jeringa','Cargar','20 mg/kg','carga en estado epiléptico',''],['bolsa','Diluir','SF','solo suero fisiológico','máximo 10 mg/mL'],['bomba','Pasar','≤50 mg/min','con filtro y monitor','úsala antes de 1 h']],co:[1,0,0],
er:['Diluirla en suero glucosado','Precipita y tapa la vía.','Solo SF, y lava antes y después'],
tb:{g:[['1.000 mg (50 kg)',1000,'mg',250,20],['1.200 mg (60 kg)',1200,'mg',250,24],['1.400 mg (70 kg)',1400,'mg',250,28],['100 mg mantención',100,'mg',100,60]]},tn:'Las cargas están a la velocidad máxima. En personas mayores o con cardiopatía se usa la mitad de velocidad: el doble de tiempo.',
no:['Ponerla IM: necrosa el tejido','Refrigerarla','Usar una vena chica'],
vi:[['Bradicardia, bloqueo o hipotensión','Vas muy rápido: detén y avisa.'],['Dolor y color morado distal a la vía','Síndrome del guante morado: detén.'],['Cristales en la bajada','Cambia todo el sistema.']],
es:'1 h para empezar a pasarla; terminarla dentro de 2 a 4 h.',lo:['Filtro de 0,5 micrones.'],fu:['pino']});
f('levetiracetam',{n:'Levetiracetam EV',g:'neu',c:'Anticonvulsivante',al:'Máximo 15 mg/mL',pr:'Ampolla de 500 mg/5 mL',m:['Levetiracetam'],
p:[['jeringa','Cargar','60 mg/kg','en estado epiléptico','máximo 4.500 mg'],['bolsa','Diluir','100 mL','hasta 1.500 mg','200 mL para 2.000 a 3.000 mg'],['reloj','Pasar','15 min','en infusión','']],co:TODO,
er:['Poner 4.500 mg en 100 mL','Queda a 45 mg/mL, el triple del máximo.','Al menos 300 mL para 4.500 mg'],
tb:{g:[['500 mg',500,'mg',100,15],['1.500 mg',1500,'mg',100,15],['3.000 mg',3000,'mg',200,15],['4.500 mg',4500,'mg',300,15]]},tn:'El volumen de 4.500 mg se calculó con el máximo de 15 mg/mL. Si la bomba no da la velocidad, usa dos vías o avisa.',
no:['Olvidar el ajuste por función renal','Suspenderlo de golpe'],
vi:[['Somnolencia','Protege de caídas.'],['Irritabilidad, agresividad o ánimo muy bajo','Avisa: es un efecto conocido.'],['Ronchas con fiebre','Suspende y avisa.']],
es:'36 h diluido.',lo:['Bolo de 2 a 5 min: la guía lo acepta para menos de 2 g.'],fu:['pino']});
f('valproico',{n:'Ácido valproico EV',g:'neu',c:'Anticonvulsivante',al:'No en embarazo',pr:'Ampolla de 500 mg/5 mL',m:['Ácido valproico'],
p:[['jeringa','Cargar','500 mg','una ampolla de 5 mL',''],['bolsa','Diluir','50 mL','o más por cada 500 mg','SF o SG 5 %'],['reloj','Pasar','60 min','como mínimo','menos de 20 mg/min']],co:[1,1,null],
er:['Pasarlo rápido como mantención','Da mareo, mal gusto y dolor en el sitio.','60 minutos. En estado epiléptico: 1,5 a 3 mg/kg/min'],
tb:{g:[['500 mg',500,'mg',50,60],['1.000 mg',1000,'mg',100,60]]},
no:['Darlo en embarazo o sin anticoncepción segura','Darlo con daño hepático'],
vi:[['Vómitos, ictericia o decaimiento','Daño hepático: avisa.'],['Confusión sin otra causa','Pide amonio.'],['Moretones o sangrado','Plaquetas bajas.']],
es:'24 h diluido.',lo:['Hora de los niveles: justo antes de la dosis, 2 a 3 días después de la carga.'],fu:['cvb']});
f('diazepam',{n:'Diazepam EV',g:'neu',c:'Benzodiacepina',al:'No se diluye',pr:'Ampolla de 10 mg/2 mL',m:['Diazepam'],
p:[['jeringa','Cargar','Sin diluir','5 mg por mL',''],['reloj','Empujar','≤5 mg/min','EV directa y lenta',''],['escudo','Tener listo','Ambú','oxígeno y aspiración','']],co:[0,0,0],
er:['Diluirlo en suero','Precipita con cualquier suero.','Directo, por vena gruesa'],
tb:{l:{h:['Dosis','Volumen','Tiempo mínimo'],r:[['5 mg','1 mL','1 min'],['10 mg','2 mL','2 min']]}},
no:['Pasarlo en infusión','Juntarlo con opioides sin monitor'],
vi:[['FR bajo 10 o saturación que cae','Ventila con ambú y avisa.'],['Hipotensión','Avisa.'],['Sigue convulsionando a los 5 min','Pide la segunda dosis o la segunda línea.']],
es:'Se usa al momento.',lo:['Por vía IM la absorción es errática: en crisis sin vía se prefiere midazolam.'],fu:['pino']});
f('lorazepam',{n:'Lorazepam EV',g:'neu',c:'Benzodiacepina',al:'Va en refrigerador',pr:'Ampolla de 4 mg/2 mL',m:['Lorazepam / midazolam'],
p:[['jeringa','Cargar','4 mg','una ampolla de 2 mL',''],['bolsa','Diluir','Solo si hace falta','a 1 mg/mL',''],['reloj','Empujar','≤2 mg/min','4 mg en 2 min o más','']],co:null,
er:['Guardarlo a temperatura ambiente','Pierde efecto.','Entre 2 y 8 °C hasta que se use'],
tb:{l:{h:['Dosis','Volumen','Tiempo mínimo'],r:[['2 mg','1 mL','1 min'],['4 mg','2 mL','2 min']]}},
no:['Pasar de 10 mg acumulados','Dejarlo en infusión intermitente','Juntarlo con opioides sin monitor'],
vi:[['Depresión respiratoria','Ambú, oxígeno y aviso.'],['Confusión en personas mayores','Úsalo con cautela sobre 65 años.']],
es:'Diluido, 24 h refrigerado.',lo:['Si tu hospital no lo tiene, la alternativa es diazepam o midazolam.'],fu:['pino']});
f('midazolam',{n:'Midazolam',g:'neu',c:'Benzodiacepina',al:'Ten ambú y monitor',pr:'5 mg/1 mL, 15 mg/3 mL y 50 mg/10 mL',m:['Lorazepam / midazolam'],
p:[['jeringa','Diluir el bolo','1 mg/mL','5 mg completados a 5 mL',''],['reloj','Empujar','1-2 min','de a poco','espera 2 min y reevalúa'],['bomba','Infundir','0,05-0,1','mg/kg/h','en paciente monitorizado']],co:SA,
er:['Confundir las ampollas','Hay de 5, 15 y 50 mg y se parecen.','Lee los mg totales y pide doble chequeo'],
tb:{w:{conc:1,u:'mg/kg/h',f:1,d:[.05,.1],kg:[50,60,70,80]}},tn:'Para una infusión de 1 mg/mL.',
no:['Mezclarlo con soluciones alcalinas como bicarbonato','Dejar sola a la persona tras la dosis'],
vi:[['Apnea o FR bajo 10','Ventila y avisa. Antídoto: flumazenil.'],['Hipotensión','Avisa.']],
es:'24 h diluido.',lo:['En crisis sin vía venosa: 10 mg IM si pesa más de 40 kg.'],fu:['pino']});
f('morfina',{n:'Morfina EV',g:'neu',c:'Opioide',al:'Naloxona a mano',pr:'Ampollas de 10 y 20 mg/mL',m:['Morfina','Morfina / fentanilo','Fentanilo / morfina','Opioides (tramadol, morfina)'],
p:[['jeringa','Diluir','10 mL','10 mg de morfina más 9 mL de SF','queda a 1 mg/mL'],['reloj','Empujar','4-5 min','de a 2 a 4 mg',''],['escudo','Reevaluar','EVA y FR','antes de repetir','']],co:TODO,
er:['Cargar la ampolla de 20 mg creyendo que es de 10','Entregas el doble.','Lee los mg/mL y rotula la jeringa'],
tb:{l:{h:['Dosis','A 1 mg/mL','Tiempo'],r:[['1 mg','1 mL','4 a 5 min'],['2 mg','2 mL','4 a 5 min'],['4 mg','4 mL','4 a 5 min']]}},
no:['Empujarla rápido','Usarla con aclaramiento bajo 15','Juntarla con benzodiacepinas sin monitor'],
vi:[['FR bajo 10, pupilas chicas y sedación','Detén, ventila y prepara naloxona.'],['Hipotensión','Avisa.'],['Constipación o retención de orina','Pide laxante y vigila la diuresis.']],
es:'24 h a temperatura ambiente.',lo:['Con aclaramiento de 30 a 60 se reduce la dosis.','Registro de estupefacientes.'],fu:['pino']});
f('fentanilo',{n:'Fentanilo EV',g:'neu',c:'Opioide',al:'Se indica en mcg',pr:'0,1 mg/2 mL y 0,5 mg/10 mL (50 mcg/mL)',m:['Morfina / fentanilo','Fentanilo / morfina'],
p:[['jeringa','Cargar','50 mcg','es 1 mL',''],['reloj','Empujar','1-2 min','25 a 50 mcg por vez',''],['bomba','Infundir','Vía central','0,5 a 2,5 mg en 50 mL','según protocolo de sedoanalgesia']],co:null,
er:['Confundir mg con mcg','0,1 mg son 100 mcg: una ampolla completa.','Convierte todo a mcg antes de cargar'],
tb:{l:{h:['Dosis','Volumen','Tiempo'],r:[['25 mcg','0,5 mL','1 a 2 min'],['50 mcg','1 mL','1 a 2 min'],['100 mcg','2 mL','1 a 2 min']]}},
no:['Empujarlo rápido: da rigidez de tórax','Dejar sola a la persona'],
vi:[['Apnea, tórax rígido o FR bajo 10','Ventila y prepara naloxona.'],['Bradicardia o hipotensión','Avisa.']],
es:'48 h a temperatura ambiente.',lo:['Con aclaramiento bajo 10 se ajusta la dosis.'],fu:['pino']});
f('naloxona',{n:'Naloxona',ant:'Tenla ubicada mientras se usen opioides.',g:'neu',c:'Antídoto de los opioides',al:'Dura menos que el opioide',pr:'Ampolla de 0,4 mg/mL',m:[],tp:['sca','gastrico','pancreatitis','politrauma','cadera','quemados'],
p:[['jeringa','Cargar','0,4 mg','una ampolla de 1 mL',''],['reloj','Empujar','Más de 30 s','EV; también sirve IM',''],['bolsa','Infusión','100 mL','0,4 mg quedan a 4 mcg/mL','titula según respuesta']],co:SA,
er:['Retirar el monitor apenas despierta','El opioide puede durar más que la naloxona.','Vigila al menos las horas que dure el opioide'],
tb:{l:{h:['Preparación','Concentración'],r:[['0,4 mg en 100 mL','4 mcg/mL'],['1 mg en 250 mL','4 mcg/mL'],['2 mg en 500 mL','4 mcg/mL']]}},
no:['Poner toda la dosis de golpe en quien usa opioides crónicos','Dejar de ventilar mientras hace efecto'],
vi:[['Vuelve la somnolencia o baja la FR','Repite según indicación o parte la infusión.'],['Agitación, vómitos, sudor o dolor intenso','Síndrome de abstinencia: avisa.']],
es:'24 h diluida.',lo:['Que esté en el carro donde se usan opioides.'],fu:['pino']});
f('metamizol',{n:'Metamizol EV',g:'neu',c:'Analgésico y antiespasmódico',al:'Nunca en bolo',pr:'Ampolla de 1 g/2 mL',m:['Metamizol'],
p:[['jeringa','Cargar','1 g','una ampolla de 2 mL',''],['bolsa','Diluir','100 mL','o más, idealmente en SF',''],['reloj','Pasar','60 min','según la guía','']],co:TODO,
er:['Empujarlo por la vía','Causa hipotensión brusca.','Diluido y en 60 minutos'],
tb:{g:[['1 g en 100 mL',1000,'mg',100,60],['1 g en 250 mL',1000,'mg',250,60]]},
no:['Darlo si tuvo agranulocitosis o alergia a pirazolonas','Guardar lo que sobra'],
vi:[['Hipotensión o sudor frío','Detén y acuéstalo.'],['Fiebre, dolor de garganta o úlceras en la boca','Posible agranulocitosis: hemograma.']],
es:'Prepáralo y pásalo de inmediato.',lo:['Hay hospitales que lo pasan en 15 a 30 min: sigue tu protocolo.','En SG 5 % es menos estable.'],ped:'La guía es de adultos: en niños, dosis por peso.',fu:['pino']});
f('paracetamol',{n:'Paracetamol EV',g:'neu',c:'Analgésico y antipirético',al:'Suma todas las vías',pr:'Frasco de 1 g/100 mL (10 mg/mL)',m:['Paracetamol'],
p:[['bolsa','Preparar','Listo','no se diluye',''],['escudo','Sumar','4 g al día','máximo si pesa más de 50 kg','cuenta también lo oral'],['reloj','Pasar','15 min','en infusión','']],co:[1,1,null],
er:['Dar EV y además el oral indicado','Es la forma más fácil de pasarse de dosis.','Suma el total de 24 h antes de cada dosis'],
tb:{g:[['1 g',1000,'mg',100,15],['500 mg',500,'mg',50,15]]},
no:['Ponerlo en bolo','Refrigerarlo','Usarlo pasadas 6 h de abierto'],
vi:[['Ictericia, vómitos o decaimiento','Posible daño hepático: avisa.'],['Hipotensión','Revisa la velocidad.']],
es:'6 h desde que se abre.',lo:['Dosis menor en daño hepático, desnutrición o menos de 50 kg.'],ped:'En niños la dosis es por peso: carga en jeringa solo lo indicado, nunca cuelgues el frasco completo.',fu:['pino']});
f('ketorolaco',{n:'Ketorolaco',g:'neu',c:'AINE',al:'Máximo 5 días',pr:'Ampolla de 30 mg/mL',m:['Ketorolaco / diclofenaco'],
p:[['jeringa','Cargar','30 mg','15 mg en 65 años o más',''],['reloj','Empujar','Más de 15 s','EV directa',''],['escudo','Contar','5 días','como máximo, sumando vías','']],co:[1,1,null],
er:['Darlo con falla renal','Reduce el flujo al riñón.','Con aclaramiento bajo 30 no se usa'],
tb:{l:{h:['Persona','Dosis','Volumen'],r:[['Menos de 65 años y más de 50 kg','30 mg','1 mL'],['65 años o más, o menos de 50 kg','15 mg','0,5 mL']]}},
no:['Darlo con úlcera activa o sangrado','Juntarlo con otro AINE'],
vi:[['Deposiciones negras o dolor de estómago','Sangrado digestivo: suspende.'],['Baja la diuresis','Avisa y pide creatinina.'],['Broncoespasmo','Alergia a AINE.']],
es:'Se usa al momento.',lo:['Dosis máxima diaria: la guía permite 120 mg en menores de 65 y 60 mg en mayores; la app usa un tope de 90.'],fu:['pino']});
f('diclofenaco',{n:'Diclofenaco IM',g:'neu',c:'AINE',al:'Solo IM',pr:'Ampolla de 75 mg/3 mL',m:['Ketorolaco / diclofenaco'],
p:[['jeringa','Cargar','75 mg','una ampolla de 3 mL','sin diluir'],['piel','Inyectar','IM profunda','en el glúteo, zona ventral','cambia de lado cada vez'],['escudo','Límite','150 mg','al día','']],co:[0,0,0],
er:['Ponerlo por vía venosa','La guía no lo recomienda ni en bolo ni en infusión.','Solo intramuscular'],
tb:{l:{h:['Dosis','Volumen','Máximo al día'],r:[['75 mg','3 mL','150 mg (2 ampollas)']]}},
no:['Darlo con aclaramiento bajo 30','Darlo con anticoagulación: hace hematoma','Repetir en el mismo sitio'],
vi:[['Dolor intenso y mancha violácea en el sitio','Avisa de inmediato: riesgo de necrosis.'],['Deposiciones negras','Suspende y avisa.']],
es:'Se usa al momento.',lo:['Si tu hospital autoriza un producto para uso EV, sigue su folleto.'],fu:['pino']});

/* ===== Digestivo y corticoides ===== */
f('omeprazol',{n:'Omeprazol EV',g:'dig',c:'Inhibidor de la bomba de protones',al:'Reconstituye con SF o agua',pr:'Frasco de 40 mg',m:['Omeprazol'],
p:[['vial','Reconstituir','5 mL','o más, de SF o agua','para inyectables'],['bolsa','Diluir','100 mL','de SF o SG 5 %',''],['reloj','Pasar','20-30 min','en infusión','o 1 a 2 min en EV directa']],co:[1,1,null],
er:['Mezclarlo con vancomicina en la misma vía','Son incompatibles.','Lava con SF o usa otra vía'],
tb:{g:[['40 mg en 20 min',40,'mg',100,20],['40 mg en 30 min',40,'mg',100,30]]},
no:['Usarlo si cambió de color','Dejarlo más tiempo del necesario sin reevaluar'],
vi:[['Diarrea intensa','Avisa.'],['Dolor en el sitio','Flebitis: revisa la vía.']],
es:'Reconstituido: 24 h refrigerado o 12 h a temperatura ambiente.',lo:['En hemorragia digestiva puede indicarse infusión continua.'],fu:['pino','iq']});
f('ondansetron',{n:'Ondansetrón EV',g:'dig',c:'Antiemético',al:'Ojo con el QT',pr:'Ampolla de 4 mg/2 mL',m:['Ondansetrón','Ondansetrón / metoclopramida'],
p:[['jeringa','Cargar','4-8 mg','1 o 2 ampollas',''],['reloj','Empujar','2-5 min','EV directa',''],['bolsa','O diluir','50 mL','en 20 a 30 min','']],co:[1,1,null],
er:['Empujarlo en segundos','Alarga el QT y da cefalea.','2 minutos como mínimo'],
tb:{g:[['4 mg en 20 min',4,'mg',50,20],['8 mg en 30 min',8,'mg',50,30]]},
no:['Darlo con QT largo sin ECG','Pasar de 8 mg al día en daño hepático grave'],
vi:[['Palpitaciones o síncope','ECG y aviso.'],['Constipación o cefalea','Son frecuentes: explícalo.']],
es:'48 h diluido, protegido de la luz.',lo:['Hasta 16 mg por dosis en quimioterapia.'],ped:'La guía es de adultos: en diarrea infantil la dosis es por peso.',fu:['pino']});
f('metoclopramida',{n:'Metoclopramida EV',g:'dig',c:'Antiemético procinético',al:'Lenta: evita la agitación',pr:'Ampolla de 10 mg/2 mL',m:['Ondansetrón / metoclopramida'],
p:[['jeringa','Cargar','10 mg','una ampolla',''],['reloj','Empujar','1-2 min','EV directa',''],['bolsa','O diluir','50 mL','en 15 a 30 min','']],co:null,
er:['Empujarla rápido','Produce agitación y angustia intensas.','2 minutos, o mejor diluida'],
tb:{g:[['10 mg en 15 min',10,'mg',50,15],['10 mg en 30 min',10,'mg',50,30]]},
no:['Darla con obstrucción intestinal','Pasar de 40 mg al día','Dar la dosis completa a personas mayores: es la mitad'],
vi:[['Cuello torcido, ojos hacia arriba o mandíbula rígida','Distonía: suspende y avisa.'],['Inquietud que no lo deja estar sentado','Acatisia: avisa.']],
es:'24 h diluida, protegida de la luz.',lo:['Con aclaramiento de 10 a 60, la mitad de la dosis diaria.'],fu:['pino']});
f('hioscina',{n:'Hioscina (butilbromuro)',g:'dig',c:'Antiespasmódico',al:'Pregunta por glaucoma',pr:'Ampolla de 20 mg/mL',m:['Hioscina (butilbromuro)'],
p:[['jeringa','Cargar','20 mg','una ampolla de 1 mL',''],['reloj','Empujar','2-3 min','EV directa',''],['bolsa','O diluir','50-100 mL','en 30 a 60 min','']],co:null,
er:['Darla en retención de orina o glaucoma','Es anticolinérgica y los empeora.','Pregunta antes de cada dosis'],
tb:{g:[['20 mg en 30 min',20,'mg',50,30],['20 mg en 60 min',20,'mg',100,60]]},
no:['Pasar de 100 mg al día','Darla con íleo u obstrucción'],
vi:[['Taquicardia','Avisa si pasa de 120 o hay cardiopatía.'],['No puede orinar','Retención: avisa.'],['Dolor ocular con visión borrosa','Glaucoma agudo: urgencia.']],
es:'Prepárala al momento.',lo:['Con aclaramiento bajo 50 se evalúa bajar la dosis.'],fu:['pino']});
f('octreotida',{n:'Octreotida',g:'dig',c:'Análogo de la somatostatina',al:'Controla la glicemia',pr:'Ampolla de 0,1 mg/mL (100 mcg)',m:['Octreotide'],
p:[['jeringa','Bolo','50 mcg','es media ampolla','sin diluir'],['bolsa','Diluir','60 mL','de SF, por cada ampolla','queda a 1,67 mcg/mL'],['bomba','Infundir','50 mcg/h','son 30 mL/h','']],co:SA,
er:['Esperar la endoscopía para partirla','En várices que sangran no se retrasa.','Pártela apenas se sospeche'],
tb:{l:{h:['Preparación','Velocidad','Dura'],r:[['100 mcg en 60 mL','30 mL/h','2 h'],['200 mcg en 120 mL','30 mL/h','4 h']]}},
no:['Congelarla','Cortar la infusión sin indicación'],
vi:[['Glicemia alta o baja','HGT según indicación.'],['Bradicardia','Avisa.'],['Sigue el sangrado','La guía permite repetir el bolo en la primera hora.']],
es:'24 h entre 2 y 8 °C.',lo:['Volumen de la bomba: hay unidades que concentran más.'],fu:['pino']});
f('terlipresina',{n:'Terlipresina',g:'dig',c:'Vasoconstrictor esplácnico',al:'Vigila la isquemia',pr:'Frasco de 1 mg liofilizado o 1 mg/5 mL',m:['Terlipresina'],
p:[['vial','Reconstituir','5 mL','de SF','si es liofilizada'],['jeringa','Completar','20 mL','con SF',''],['reloj','Empujar','3-5 min','EV directa','cada 4 h según indicación']],co:SA,
er:['Darla sin mirar antecedentes coronarios','Cierra las arterias.','ECG y pulsos antes de cada dosis'],
tb:{l:{h:['Dosis','Volumen','Tiempo'],r:[['1 mg','20 mL','3 a 5 min'],['2 mg','20 mL','3 a 5 min']]}},
no:['Guardarla reconstituida','Mezclarla con Ringer lactato'],
vi:[['Dolor de pecho, dedos pálidos o dolor abdominal','Isquemia: detén y avisa.'],['Disnea','Sobrecarga: avisa.'],['Sodio bajo','Control de electrolitos.']],
es:'De inmediato.',lo:['La infusión continua se conversa con farmacia.'],fu:['pino']});
f('hidrocortisona',{n:'Hidrocortisona EV',g:'cor',c:'Corticoide',al:'Controla la glicemia',pr:'Frasco de 100 mg',m:['Prednisona / hidrocortisona','Hidrocortisona'],
p:[['vial','Reconstituir','2-4 mL','de agua para inyectables','por 100 mg'],['bolsa','Diluir','100 mL','para 100 mg','entre 0,4 y 1 mg/mL'],['reloj','Pasar','30 min','o más en infusión','bolo de 100 mg: 30 s']],co:SA,
er:['Empujar 500 mg en segundos','Las dosis altas rápidas dan arritmia e hipotensión.','500 mg en 10 min'],
tb:{g:[['100 mg',100,'mg',100,30],['200 mg',200,'mg',200,30]]},
no:['Suspenderla de golpe si lleva muchos días','Mezclarla con Ringer lactato'],
vi:[['HGT alto','Es esperable: controla y avisa.'],['Insomnio o agitación','Prefiere horarios de día.'],['Fiebre o herida que empeora','Puede tapar una infección.']],
es:'Reconstituida: 24 h a temperatura ambiente o 36 h refrigerada.',lo:['Equivalencia al pasar a prednisona.'],ped:'En asma infantil la app usa 4 a 5 mg/kg cada 6 h.',fu:['pino']});
f('dexametasona',{n:'Dexametasona',g:'cor',c:'Corticoide',al:'No la empujes rápido',pr:'Ampolla de 4 mg/mL',m:['Dexametasona'],
p:[['jeringa','Cargar','Dosis indicada','4 mg por mL',''],['reloj','Empujar','1 min','o más, EV directa','también IM'],['bolsa','O diluir','50 mL','en 5 a 30 min','']],co:SA,
er:['Empujarla en segundos','Da ardor y picazón genital intensos.','1 minuto o más, o diluida'],
tb:{g:[['8 mg en 15 min',8,'mg',50,15],['8 mg en 30 min',8,'mg',50,30]]},
no:['Mezclarla con Ringer lactato','Dejarla a la luz'],
vi:[['HGT alto','Controla y avisa.'],['PA alta o edema','Avisa.']],
es:'Abierta, 24 h entre 5 y 25 °C.',lo:['En meningitis se parte antes o junto con el antibiótico.'],ped:'En laringitis: 0,15 a 0,6 mg/kg en dosis única. La guía de preparación es de adultos.',fu:['pino']});
f('eritropoyetina',{n:'Eritropoyetina',g:'hem',c:'Estimulante de la eritropoyesis',al:'No agitar',pr:'Solución de 4.000 UI',m:['Eritropoyetina'],
p:[['escudo','Revisar','PA y Hb','antes de cada dosis',''],['jeringa','Cargar','Sin diluir','no agites ni congeles',''],['piel','Administrar','SC','o EV en bolo durante la diálisis','']],co:null,
er:['Ponerla con PA descontrolada','Sube más la presión y puede dar un ACV.','Controla la PA y avisa antes'],
tb:{l:{h:['Hemoglobina','Qué hacer'],r:[['Menos de 10 g/dL','Se puede iniciar'],['Cerca de 11 g/dL o más','Avisa: reducir o suspender']]}},
no:['Pasarla en infusión','Agitar el frasco'],
vi:[['PA alta o cefalea intensa','Avisa antes de la próxima dosis.'],['Fístula sin frémito','Trombosis del acceso: urgencia.']],
es:'Entre 2 y 8 °C hasta usarla.',lo:['La guía de El Pino nombra la vía IM; en enfermedad renal lo habitual es SC, o EV en hemodiálisis.'],fu:['pino']});

/* ===== Orales, inhalados y subcutáneos con norma chilena =====
   Dosis y horario se toman de DOSIS (dosis.js); aquí va solo la fuente, el error y lo que se vigila */
const o=(id,x)=>{x.oral=1;f(id,x)};
o('losartan',{n:'Losartán',g:'oral',c:'ARA II',al:'No en embarazo',pr:'Comprimido de 50 mg',m:['Losartán'],er:['Dar los 100 mg juntos','El protocolo MINSAL reparte la dosis.','50 mg cada 12 horas'],no:['Embarazo','Juntarlo con enalapril','Sales de potasio sin control'],vi:[['Mareo al pararse','Mide la PA de pie.'],['Potasio o creatinina altos','Avisa antes de seguir.'],['Hinchazón de cara o lengua','Urgencia.']],lo:['Control de potasio y creatinina al iniciar.'],fu:['hta']});
o('amlodipino',{n:'Amlodipino',g:'oral',c:'Bloqueador de canales de calcio',al:'Va en la noche',pr:'Comprimidos de 5 y 10 mg',m:['Amlodipino'],er:['Dar furosemida para el edema de tobillos','No es retención de agua: no responde a diuréticos.','Avisa para ajustar la dosis'],no:['Suspenderlo por la hinchazón sin consultar'],vi:[['Tobillos hinchados','Frecuente: avisa si molesta.'],['Desmayo o dolor de pecho','Urgencia.']],lo:['El protocolo MINSAL lo indica en la noche (PM).'],fu:['hta']});
o('hctz',{n:'Hidroclorotiazida',g:'oral',c:'Diurético tiazídico',al:'Va en la mañana',pr:'Comprimidos de 25 y 50 mg',m:['Hidroclorotiazida'],er:['Tomarla en la noche','Hace levantarse a orinar y aumenta las caídas.','En la mañana'],no:['Gota sin control','Alergia a sulfas sin avisar'],vi:[['Calambres, confusión o decaimiento','Sodio o potasio bajos.'],['Glicemia o ácido úrico altos','Avisa en el control.']],lo:['Electrolitos, sobre todo en personas mayores.'],fu:['hta']});
o('atorvastatina',{n:'Atorvastatina',g:'oral',c:'Estatina',al:'Cualquier hora',pr:'Comprimidos de 10, 20, 40 y 80 mg',m:['Atorvastatina'],er:['Creer que solo sirve en la noche','Eso vale para simvastatina y lovastatina.','A la hora que no la olvide, siempre la misma'],no:['Embarazo o lactancia','Juntarla con gemfibrozilo'],vi:[['Dolor muscular fuerte u orina oscura','Suspende y consulta: CK.'],['Ictericia','Avisa: pruebas hepáticas.']],lo:['Meta de LDL según el riesgo cardiovascular.'],fu:['dlp']});
o('nph',{n:'Insulina NPH',g:'oral',c:'Insulina de acción intermedia',al:'No agitar',pr:'Frasco de 100 UI/mL y lápiz',m:['Insulina NPH'],er:['Agitar el frasco','Hace burbujas y cambia la dosis.','Rueda entre las manos hasta que se vea blanca y pareja'],no:['Ponerla por vía venosa','Inyectar siempre en el mismo sitio','Saltarse la colación si hubo hipoglicemias'],vi:[['Sudor, temblor o hambre brusca','HGT y 15 g de azúcar si es menor a 70.'],['Bultos en la piel','Lipodistrofia: rota el sitio.'],['HGT alto en ayunas','Puede ser rebote: mide a las 3 a.m.']],lo:['La nocturna va entre las 22 y las 23 h.','En uso dura 28 días a temperatura ambiente.'],fu:['ins']});
o('amoxicilina',{n:'Amoxicilina',g:'oral',c:'Penicilina',al:'Pregunta por alergia',pr:'Comprimidos de 500 mg y 1 g; suspensión',m:['Amoxicilina'],er:['Tomarla «tres veces al día» con las comidas','Quedan muchas horas sin efecto en la noche.','Cada 8 horas de reloj'],no:['Alergia a penicilina','Suspenderla al sentirse mejor'],vi:[['Ronchas o dificultad para respirar','Suspende y ve a urgencia.'],['Diarrea intensa','Avisa.'],['Sigue la fiebre a las 48 a 72 h','Control médico.']],lo:['Neumonía ambulatoria: 1 g cada 8 h por 7 días.','El MINSAL lo indica para 65 años y más; en menores de 65 es la misma pauta del consenso chileno.'],fu:['nac']});
o('carvedilol',{n:'Carvedilol y bisoprolol',g:'oral',c:'Betabloqueadores',al:'No suspender de golpe',pr:'Carvedilol 6,25, 12,5 y 25 mg; bisoprolol 1,25 a 10 mg',m:['Carvedilol / bisoprolol'],er:['Empezarlo con el paciente descompensado','Baja la fuerza del corazón.','Con el paciente estable y en dosis mínima'],no:['FC bajo 50 o bloqueo AV','Asma sin control','Suspenderlo de golpe'],vi:[['Mareo o desmayo','Mide FC y PA.'],['Sube 2 kg en 3 días o más disnea','Posible descompensación: avisa.']],lo:['Carvedilol con comida: baja menos la presión al pararse.'],fu:['ic']});
o('aas',{n:'Ácido acetilsalicílico',g:'oral',c:'Antiagregante',al:'Mastica la carga',pr:'Comprimidos de 100 y 500 mg',m:['Ácido acetilsalicílico (AAS)'],er:['Tragarse la carga entera en un infarto','Se absorbe más lento.','500 mg masticados, de inmediato'],no:['Sangrado activo','Alergia a aspirina o asma por AINE'],vi:[['Deposiciones negras o vómito con sangre','Urgencia.'],['Broncoespasmo','Suspende y avisa.']],lo:['La carga de 500 mg viene de la guía MINSAL de 2010.'],fu:['iam']});
o('clopidogrel',{n:'Clopidogrel',g:'oral',c:'Antiagregante',al:'Nunca suspender solo',pr:'Comprimido de 75 mg',m:['Clopidogrel / ticagrelor'],er:['Suspenderlo por una extracción dental','El stent puede taparse.','Consulta primero con cardiología'],no:['Sangrado activo','Omeprazol sin revisar alternativas'],vi:[['Sangrado que no para','Urgencia.'],['Dolor de pecho','131 de inmediato.']],lo:['Carga de 300 mg; 600 mg si va a angioplastía.'],fu:['iam']});
o('acenocumarol',{n:'Acenocumarol',g:'oral',c:'Anticoagulante oral',al:'Misma hora, en la tarde',pr:'Comprimido de 4 mg',m:['Acenocumarol'],er:['Tomar doble al día siguiente de un olvido','Sube el INR y sangra.','Sáltate la dosis, anótala y avisa'],no:['Aspirina o AINE por cuenta propia','Inyecciones IM','Cambios bruscos de verduras de hoja verde'],vi:[['Sangrado, moretones u orina roja','Urgencia si es abundante.'],['Golpe en la cabeza','Urgencia aunque se sienta bien.'],['INR','Meta habitual: 2 a 3.']],lo:['El Hospital San José da como ejemplo las 17:00 h.'],fu:['aco']});
o('salbutamol',{n:'Salbutamol inhalado',g:'oral',c:'Broncodilatador de acción corta',al:'Siempre con aerocámara',pr:'Inhalador de 100 mcg por puff',m:['Salbutamol'],er:['Disparar 2 puff seguidos','Entra menos medicamento.','Agita, 1 puff, respira, espera y repite'],no:['Secar la aerocámara con un paño: genera estática y retiene el medicamento','Usarlo más seguido sin consultar'],vi:[['Temblor o palpitaciones','Son frecuentes: avisa si hay dolor de pecho.'],['No alivia o necesita más de 12 puff al día','Urgencia.']],lo:['En crisis: 2 a 4 puff cada 20 min, 3 veces.'],fu:['epoc']});
o('hpylori',{n:'Erradicación de H. pylori',g:'oral',c:'Triterapia · GES 80',al:'14 días completos',pr:'Omeprazol, amoxicilina y claritromicina',m:['Terapia de erradicación de H. pylori'],er:['Cortar el tratamiento al pasar el dolor','La bacteria queda viva y resistente.','Completar los 14 días'],no:['Alergia a penicilina sin avisar','Alcohol si lleva metronidazol'],vi:[['Diarrea intensa o ronchas','Avisa.'],['Deposiciones negras','Urgencia.'],['Gusto metálico','Es esperable.']],lo:['Confirma la erradicación después del tratamiento.'],fu:['hp']});
o('alendronato',{n:'Alendronato',g:'oral',c:'Bifosfonato',al:'En ayunas y sentado',pr:'Comprimido de 70 mg',m:['Calcio, vitamina D y bifosfonatos'],er:['Tomarlo con el desayuno o el calcio','No se absorbe.','En ayunas, con agua, 30 minutos antes de todo'],no:['Acostarse en los 30 min siguientes','Masticarlo','Dificultad para tragar'],vi:[['Dolor al tragar o ardor nuevo','Suspende y avisa: esofagitis.'],['Dolor de mandíbula','Control dental.']],lo:['Es semanal: marca el día en el calendario.'],fu:['ale']});
o('bupropion',{n:'Bupropión',g:'oral',c:'Cesación del tabaco · GES 90',al:'No si hubo convulsiones',pr:'Comprimido de 150 mg',m:['Vareniclina / bupropión'],er:['Tomar la segunda dosis al acostarse','Quita el sueño.','Mañana y tarde, con 8 horas entre ambas'],no:['Epilepsia o antecedente de convulsión','Alcohol en exceso'],vi:[['Convulsión','Suspende y llama al 131.'],['Ánimo muy bajo o agitación','Suspende y consulta el mismo día.']],lo:['Va junto con consejería.'],fu:['g90']});
window.FGR=[['atb','Antibióticos'],['cv','Corazón y vasoactivos'],['hem','Trombosis y sangrado'],['ele','Electrolitos e insulina'],['neu','Dolor, sedación y convulsiones'],['dig','Digestivo'],['cor','Corticoides'],['oral','Orales, inhalados y SC']];
})();
