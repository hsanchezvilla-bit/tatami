(function(g){
g.modelos.unshift(['Inés Astorquiza · Necesidades humanas (modelo chileno)','Enfermería es una disciplina social que, mediante la relación de ayuda, satisface los <b>estados de necesidad</b> de la persona cuando ella no puede hacerlo por sí misma. Cada estado se valora por tres <b>mecanismos</b>: <b>producción</b> (estructura y función), <b>expresión</b> (indicadores particulares como la PA o generales como la coloración o el ánimo) y <b>satisfacción</b> (quién provee lo necesario). Se clasifica como <b>satisfecho</b>, <b>insatisfecho</b> (requerimientos insuficientes), <b>alterado</b> (daño del mecanismo de producción) o <b>modificado</b> (etapas especiales como el lactante o el embarazo: útil en pediatría). Dimensiones: biológica (oxigenación, alimentación, eliminación, equilibrio hidroelectrolítico, actividad y reposo, piel y mucosas), psicológica (afecto, autoestima, conocimiento) y social (comunicación, afiliación, recreación). Se prioriza el estado más alterado y desde ahí se formulan los diagnósticos NANDA. Es el modelo que se usa en el examen: todos los mapas del triple salto valoran con él. Ojo: hay pocas publicaciones indexadas y las escuelas lo describen con matices distintos; usa la versión que enseñó tu universidad.']);
g.modelos.push(['Comparación rápida','<b>Astorquiza</b>: estados de necesidad con 3 mecanismos; criterio satisfecho, insatisfecho, alterado o modificado; rol de relación de ayuda. <b>Henderson</b>: 14 necesidades; criterio independencia o dependencia; rol sustituto, ayudante o compañero. <b>Orem</b>: requisitos de autocuidado; criterio déficit de autocuidado; sistemas totalmente compensatorio, parcialmente compensatorio o de apoyo educativo. En pediatría, la familia comparte el rol de suplencia y la dependencia se valora según la etapa del desarrollo.']);
g.svPed=[['Recién nacido','100-180','30-60','60-80'],['1-12 meses','100-160','30-50','72-104'],['1-2 años','98-140','22-37','86-106'],['3-5 años','80-120','20-28','89-112'],['6-11 años','75-118','18-25','97-115'],['12 años o más','60-100','12-20','110-131']];
g.formPed=[
['Hipotensión','PAS menor de 70 + (2 × edad en años) entre 1 y 10 años; menor de 90 sobre 10 años; menor de 70 entre 1 y 12 meses; menor de 60 en el recién nacido.'],
['Peso estimado (1-10 años)','(edad × 2) + 8 kg. Úsalo solo si no puedes pesar al niño.'],
['Superficie corporal (Mosteller)','√(talla en cm × peso en kg ÷ 3.600) m².'],
['Holliday-Segar','100 mL/kg por los primeros 10 kg + 50 mL/kg del kilo 11 al 20 + 20 mL/kg por cada kilo sobre 20 (al día). Versión horaria «4-2-1»: 4 mL/kg/h + 2 mL/kg/h + 1 mL/kg/h.'],
['Volumen a administrar','Dosis indicada (mg) ÷ concentración (mg/mL). Ej.: paracetamol 150 mg en suspensión 160 mg/5 mL = 4,7 mL.'],
['Diuresis','Normal: 1-2 mL/kg/h en lactantes y 0,5-1 mL/kg/h en mayores. Oliguria pediátrica: menos de 1 mL/kg/h (lactante) o menos de 0,5 mL/kg/h.'],
['Bolo de fluidos','10-20 mL/kg de cristaloide en 5-20 minutos, reevaluando después de cada uno.'],
['Garcés pediátrico','2 a 20 años: 40 − edad + %A + 2 × %AB + 3 × %B. Menores de 2 años: 40 − edad + 2 × %A + 2 × %AB + 3 × %B + 20.'],
['Parkland pediátrico','4 mL × kg × % superficie AB+B en 24 h (mitad en las primeras 8 h desde la quemadura) + mantención de Holliday-Segar con glucosa en niños pequeños; meta de diuresis 1 mL/kg/h.']];
g.escalas.push(
['Glasgow pediátrico (lactantes)','Ocular igual al adulto · Verbal: 5 balbucea o sonríe, 4 llanto consolable, 3 llanto inconsolable al dolor, 2 quejido, 1 nada · Motor: 6 movimientos espontáneos, 5 retira al tacto, 4 retira al dolor, 3 flexión anormal, 2 extensión, 1 nada · TEC leve 13-15, moderado 9-12, grave ≤8'],
['Westley (laringitis)','Estridor, retracción, entrada de aire, cianosis y conciencia · ≤2 leve · 3-7 moderado · 8-11 grave · ≥12 falla respiratoria inminente'],
['Tal modificado (SBO)','FR, sibilancias, cianosis y retracción, 0-3 cada uno (la FR se puntúa distinto en menores y mayores de 6 meses) · 0-5 leve · 6-8 moderado · 9-12 grave'],
['Pulmonary Score (asma)','FR según edad, sibilancias y uso de esternocleidomastoídeo, 0-3 cada uno · 0-3 leve · 4-6 moderada · 7-9 grave'],
['Deshidratación OMS','A sin deshidratación · B algún grado (2 o más: irritable, ojos hundidos, bebe ávido, pliegue lento) · C grave (2 o más: letárgico, ojos hundidos, bebe mal o no puede, pliegue ≥2 s)'],
['Gorelick (deshidratación)','10 signos clínicos · menos de 3 signos: menos de 5 % · 3-6: 5-9 % · 7 o más: 10 % o más'],
['Phoenix 2024 (sepsis pediátrica)','Puntaje de disfunción respiratoria, cardiovascular, de coagulación y neurológica · Sepsis: infección + puntaje ≥2 · Shock séptico: sepsis + al menos 1 punto cardiovascular'],
['FLACC (dolor no verbal)','Cara, piernas, actividad, llanto y consolabilidad, 0-2 cada uno · 0 sin dolor · 1-3 leve · 4-6 moderado · 7-10 intenso. Wong-Baker desde los 3 años y EVA en escolares'],
['Braden Q (LPP pediátrica)','Movilidad, actividad, percepción sensorial, humedad, fricción, nutrición y perfusión · 16 o menos: riesgo de lesión por presión']);
g.farmacos.push(
['Adrenalina nebulizada (pediatría)','1:1000, 0,5 mL/kg (máx. 5 mL) con O₂ a 6-8 L/min','Laringitis grado II o más; observar 2-4 h por efecto rebote'],
['Insulina cristalina en CAD pediátrica','50 UI en 50 mL SF (1 UI/mL), 0,05-0,1 UI/kg/h en BIC','Sin bolo; agregar glucosa con glicemia de 250-300; K con diuresis'],
['Diazepam rectal','0,5 mg/kg (máx. 10 mg)','Crisis de 5 minutos o más; vigilar depresión respiratoria'],
['SRO plan B','75 mL/kg en 4 h','En sorbos o jeringa; si vomita esperar 10 min'],
['Bolo de cristaloide pediátrico','10-20 mL/kg en 5-20 min','Reevaluar FC, llene capilar, conciencia y sobrecarga tras cada bolo']);
g.avisos.push(['Pediatría','Los capítulos pediátricos siguen las guías vigentes (DS N°29/2025, ISPAD 2022, IPNA 2023, Phoenix 2024, OMS 2024 y 2025). Varias dosis, escalas (Tal, Westley, Pulmonary Score) y los rangos de signos vitales son datos estándar de textos de estudio: confírmalos con la guía de tu campo clínico. Las dosis pediátricas se calculan siempre por kilo y nunca superan la dosis máxima del adulto.']);
})(window.G);
/* Valoración pediátrica base que la comisión espera en todo caso de niño */
(window.TEMAS||[]).filter(t=>t.area==='Pediatría').forEach(t=>{t.val+='<p><b>Siempre en pediatría:</b> peso y talla con calificación nutricional en curvas OMS (P/E, T/E, P/T en menores de 6 años; IMC/E desde los 5 años), desarrollo psicomotor según edad (EEDP de 0 a 2 años, TEPSI de 2 a 5 años), vacunas del PNI al día, signos vitales interpretados según la edad, y quién es el cuidador principal y cómo está (apego, carga, red de apoyo).</p>'});
