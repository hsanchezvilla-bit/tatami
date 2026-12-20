/* ACV hemorrágico (hemorragia intracerebral y HSA): datos del mapa, la comisión y el formato ENF 903. */
addExtra('acvh',{flujo:['HTA crónica, angiopatía amiloide, anticoagulación o aneurisma','Rotura del vaso: hematoma intracerebral o sangre subaracnoidea','Efecto de masa, edema y aumento de la PIC (Monro-Kellie)','Crecimiento del hematoma, hidrocefalia o vasoespasmo','Déficit focal, herniación, discapacidad o muerte'],
com:[
['¿Qué diferencia la hemorragia intracerebral de la HSA?','En la HIC la sangre sale al tejido cerebral, sobre todo por HTA crónica, y da déficit focal. En la HSA la sangre llena el espacio subaracnoideo, casi siempre por un aneurisma roto, y da cefalea explosiva con rigidez de nuca.'],
['¿Por qué se baja la PA en la HIC y no en el ACV isquémico sin trombólisis?','Porque en la HIC la PA alta favorece que el hematoma siga creciendo en las primeras horas: se busca una PAS de ~140 mmHg sin bajar de 130. En el isquémico sin trombólisis se tolera hasta 220/120 para no reducir la perfusión de la penumbra.'],
['¿Cómo revierte la anticoagulación con acenocumarol?','Suspendo el acenocumarol y, según indicación, administro complejo protrombínico, que normaliza el INR en minutos, junto con vitamina K 10 mg EV en 20-30 min, que mantiene el efecto. Controlo el INR después.'],
['¿Qué signos le indican HTIC o herniación?','Caída del Glasgow, cefalea que aumenta, vómitos, anisocoria y la tríada de Cushing: HTA, bradicardia y respiración irregular. Aviso de inmediato.'],
['¿Cuáles son las complicaciones de la HSA y cuándo aparecen?','Resangrado, sobre todo en las primeras 24 horas; hidrocefalia; vasoespasmo con isquemia tardía entre los días 4 y 14; hiponatremia y arritmias.'],
['¿Qué garantiza el GES 42?','En la HSA por aneurisma roto, a cualquier edad: TC dentro de 24 horas desde la sospecha, angiografía dentro de 48 horas, tratamiento dentro de 24 horas desde la confirmación del aneurisma y control con especialista dentro de 30 días desde el alta. La HIC no tiene GES propio.']]});

addMapa('acvh',{def:'Sangrado dentro del cráneo por rotura de un vaso cerebral',r:[
['se produce por','Rotura de un vaso cerebral',[['en la HIC por','HTA crónica, angiopatía amiloide o anticoagulación'],['en la HSA por','Rotura de un aneurisma']]],
['se manifiesta por','Cefalea súbita, vómitos y déficit focal',[['se confirma con','TC de cerebro sin contraste'],['se gradúa con','Glasgow, puntaje ICH y Hunt y Hess']]],
['se trata con','Control de la PA y reversión de la anticoagulación',[['en la HSA con','Coil o clip y nimodipino'],['si hay HTIC con','Osmoterapia y drenaje ventricular']]],
['requiere','Cuidados de enfermería',[['diagnóstico real','Dolor agudo'],['diagnóstico de riesgo','Riesgo de perfusión tisular cerebral ineficaz'],['se valora con','Glasgow y pupilas seriados']]],
['se garantiza por','GES N°42 en la HSA',[['establece','TC en 24 h y tratamiento en 24 h'],['continúa con','Rehabilitación y ayudas técnicas']]],
['se previene con','Control de la HTA',[['incluye','Anticoagulación bien controlada'],['enseña','Llamar al 131 ante signos FAST']]]]});

addMapaX('acvh',{nec:'Evitar peligros',ex:[['INR 3,4','Anticoagulación sobre el rango (2-3)'],['TC: hematoma de 25 mL','Puntaje ICH 1']],epi:'Tipo de ACV más letal: mortalidad precoz de 30-40 %'});

Object.assign(window.ADM,{
'acvh|Labetalol':'EV 10-20 mg en 1-2 min, repetir según indicación hasta PAS ~140 mmHg',
'acvh|Nimodipino':'VO o por SNG 60 mg cada 4 h por 21 días; controlar PA antes de cada dosis',
'acvh|Complejo protrombínico (CCP)':'EV lento según el fabricante; dosis según INR y peso (25-50 UI/kg) según indicación, junto con vitamina K',
'acvh|Vitamina K (fitomenadiona)':'EV 10 mg en 50 mL SF o SG 5 % en 20-30 min, nunca en bolo',
'acvh|Manitol 20 %':'EV 0,25-1 g/kg en 15-20 min con filtro, solo con signos de HTIC'});

window.MAPX2.acvh={fis:'la presión intracraneana y la perfusión cerebral (Monro-Kellie)',ins:'Glasgow, pupilas, NIHSS y puntaje ICH',aut:'Barthel previo y Zarit del hijo',fr:'HTA mal controlada y anticoagulación',fp:'Hijo cercano que la encontró',red:'Código ACV, UPC y neurocirugía',seg:'Control en CESFAM a los 7 días del alta',fa:[['Labetalol','Bloqueo alfa-1 y beta'],['Complejo protrombínico (CCP)','Reposición de los factores II, VII, IX y X']]};

window.FMT.acvh={pac:'Sra. Gloria, 74 años',dg:'Hemorragia intracerebral talámica derecha asociada a HTA y anticoagulación',nec:'Evitar peligros alterada (riesgo de daño cerebral secundario)',
per:['Adulta mayor que vive sola; fue encontrada horas después','HTA mal controlada y anticoagulación con INR sobre el rango','Hijo cercano que la encontró y la trajo','Posible dependencia al alta y necesidad de cuidador'],
ant:['HTA y FA','No refiere','Acenocumarol y antihipertensivos','No refiere','No refiere'],
csv:'PA 210/112 mmHg: HTA severa que favorece el crecimiento del hematoma; FC 62 lpm: vigilar bradicardia (Cushing); Glasgow 12: compromiso moderado; INR 3,4: anticoagulación sobre el rango (meta 2-3); HGT 145 mg/dL: en meta; hematoma de 25 mL sin sangre ventricular: puntaje ICH 1',
nec3:['1. Evitar peligros: hematoma e HTIC','2. Evitar el dolor: cefalea intensa','3. Comer y beber: riesgo de aspiración'],
inm:['Activar código ACV, asegurar vía aérea y O₂ si SatO₂ <94 %','Bajar la PAS hacia 140 mmHg con labetalol según indicación','Suspender el acenocumarol y revertir con CCP y vitamina K según indicación'],
dxr:'Dolor agudo R/C aumento de la presión intracraneana por el hematoma M/P cefalea 9/10, vómitos y facies de dolor',
dxk:'Riesgo de perfusión tisular cerebral ineficaz R/C crecimiento del hematoma, PA 210/112 mmHg e INR 3,4',
obj:'Sra. Gloria referirá cefalea ≤3/10 dentro de 2 horas, sin deterioro del Glasgow',
cui:['Glasgow, pupilas, fuerza y PA cada 15 min mientras se titula y luego cada 1 h','Administrar labetalol 10-20 mg EV en 1-2 min según indicación hasta PAS ~140 mmHg (bloqueador α y β; bradicardia)','Administrar CCP según INR y vitamina K 10 mg EV en 20-30 min según indicación (hemoderivado y vitamina; trombosis)','Cabecera a 30° con cabeza en línea media, régimen cero hasta el tamizaje de deglución y antiemético según indicación','Analgesia con paracetamol sin AINE e informar al hijo con lenguaje claro'],
inf:'Que se informe caída del Glasgow, anisocoria, vómitos, PA fuera de meta o FC bajo 60',
rev:'El Glasgow y las pupilas: una caída de 2 puntos o una anisocoria sugieren crecimiento del hematoma o herniación',
con:'En la hemorragia intracerebral el hematoma crece en las primeras horas. Fundamento 1: bajar la PA a ~140 mmHg y revertir la anticoagulación limitan ese crecimiento. Fundamento 2: la vigilancia neurológica seriada detecta a tiempo la HTIC.',
ast:['Seguridad y protección','biológica','alterado','producción: hematoma talámico con Glasgow 12 e INR 3,4'],
n3:['Seguridad y protección (biológica): alterado por el hematoma y el riesgo de HTIC','Evitar el dolor (biológica): insatisfecho por cefalea 9/10','Alimentación (biológica): alterado por vómitos y riesgo de aspiración']};
