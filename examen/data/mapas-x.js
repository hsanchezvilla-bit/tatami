/* Datos para cumplir la pauta 1 en el mapa: necesidad de Henderson prioritaria, exámenes/SV con interpretación y epidemiología con fuente */
addMapaX('hta',{nec:'Evitar peligros (riesgo de daño de órgano blanco)',ex:[['PA 164/98 mmHg','HTA etapa 2'],['RAC 45 mg/g','Albuminuria moderada: daño renal inicial']],epi:'Prevalencia 27,6 % (ENS 2016-17, MINSAL)'});
addMapaX('dlp',{nec:'Comer y beber adecuadamente',ex:[['LDL 182 mg/dL','Sobre la meta para su riesgo'],['HDL 38 mg/dL','Bajo: menor protección']],epi:'HDL bajo en 45,8 % de los adultos (ENS 2016-17)'});
addMapaX('obesidad',{nec:'Comer y beber adecuadamente',ex:[['IMC 36 kg/m²','Obesidad tipo II'],['Cintura 108 cm','Riesgo cardiometabólico alto (≥80 cm en mujeres)']],epi:'Obesidad 31,2 % (ENS 2016-17)'});
addMapaX('dm',{nec:'Comer y beber adecuadamente',ex:[['HbA1c 9,4 %','Descompensada (meta <7 %)'],['HGT 54 mg/dL','Hipoglicemia: aplicar regla 15-15']],epi:'Sospecha de DM 12,3 % (ENS 2016-17)'});
addMapaX('pie',{nec:'Higiene y protección de la piel',ex:[['Monofilamento ausente','Pérdida de sensibilidad protectora'],['ITB 1,0','Sin isquemia significativa']],epi:'67,9 % de amputaciones de EEII del sector público en personas con DM (OT MINSAL)'});
addMapaX('cad',{nec:'Comer y beber (equilibrio hídrico y metabólico)',ex:[['pH 7,15 y HCO₃ 10','Acidosis metabólica moderada a grave'],['K 3,1 mEq/L','Hipokalemia: reponer antes de la insulina']],epi:'Complicación aguda de la DM, cubierta por GES N°6 y N°7'});
addMapaX('ic',{nec:'Respirar normalmente',ex:[['FEVI 30 %','IC con fracción de eyección reducida'],['Peso +4 kg en 1 semana','Retención hídrica: descompensación']],epi:'Causa frecuente de hospitalización en mayores de 65 años'});
addMapaX('sca',{nec:'Evitar peligros (amenaza vital)',ex:[['SDST en V1-V4','IAM de pared anterior'],['Troponina en alza','Necrosis miocárdica']],epi:'Las enfermedades circulatorias están entre las 2 primeras causas de muerte (DEIS)'});
addMapaX('arritmias',{nec:'Respirar normalmente (perfusión y oxigenación)',ex:[['FC 128 irregular sin ondas P','Fibrilación auricular'],['CHA₂DS₂-VASc 5','Alto riesgo embólico: anticoagular']],epi:'La FA es una causa importante de ACV isquémico'});
addMapaX('tvp',{nec:'Moverse y mantener una postura adecuada',ex:[['Pantorrilla +4 cm','Wells positivo para TVP'],['SatO₂ 98 %','Sin signos de TEP']],epi:'Complicación prevenible de la hospitalización y la cirugía'});
addMapaX('acv',{nec:'Evitar peligros',ex:[['NIHSS 12','Déficit moderado'],['PA 196/104 mmHg','Sobre el límite para trombolizar (<185/110)']],epi:'Primera causa de discapacidad en adultos'});
addMapaX('epilepsia',{nec:'Evitar peligros',ex:[['Crisis de 7 minutos','Estado epiléptico'],['HGT 98 mg/dL','Descarta hipoglicemia como causa']],epi:'Afecta a cerca del 1 % de la población'});
addMapaX('neumonia',{nec:'Respirar normalmente',ex:[['SatO₂ 87 % y FR 30','Insuficiencia respiratoria'],['CURB-65 de 5','Neumonía grave: evaluar UPC']],epi:'Enfermedades respiratorias: 3ª causa de muerte (DEIS)'});
addMapaX('epoc',{nec:'Respirar normalmente',ex:[['pH 7,31 y PaCO₂ 58','Acidosis respiratoria: indicación de VMNI'],['SatO₂ 84 %','Hipoxemia: meta 88-92 %']],epi:'Asociada al tabaco y al humo de leña'});
addMapaX('epa',{nec:'Respirar normalmente',ex:[['SatO₂ 82 % y FR 36','Insuficiencia respiratoria aguda'],['PA 210/110 mmHg','EPA hipertensivo: indica nitroglicerina']],epi:'Forma grave de descompensación de la IC'});
addMapaX('apendicitis',{nec:'Evitar peligros',ex:[['Leucocitos 15.800','Leucocitosis: inflamación aguda'],['T° 37,9 °C','Fiebre baja']],epi:'Urgencia quirúrgica abdominal más frecuente'});
addMapaX('biliar',{nec:'Comer y beber adecuadamente',ex:[['Ecografía: pared engrosada y cálculos','Colecistitis aguda litiásica'],['T° 38,4 °C','Respuesta inflamatoria sistémica']],epi:'Chile: una de las tasas más altas de cáncer de vesícula del mundo'});
addMapaX('cirrosis',{nec:'Eliminar (y equilibrio de líquidos)',ex:[['Albúmina 2,6 g/dL','Insuficiencia hepatocelular'],['INR 1,9','Coagulopatía: riesgo de sangrado']],epi:'Más de 3.200 muertes al año (MINSAL, 2025)'});
addMapaX('pancreatitis',{nec:'Comer y beber adecuadamente',ex:[['Lipasa 1.800 U/L','Más de 3 veces el límite: criterio de Atlanta'],['FC 112 lpm','Hipovolemia por tercer espacio']],epi:'~60 % de origen biliar en Chile (Rev Med Chile)'});
addMapaX('gastrico',{nec:'Comer y beber adecuadamente',ex:[['Hb 8,9 g/dL','Anemia por sangrado digestivo'],['Baja de 9 kg en 3 meses','Desnutrición']],epi:'1ª causa de muerte por cáncer en hombres en Chile'});
addMapaX('colon',{nec:'Eliminar',ex:[['Estoma rojo y húmedo','Estoma viable'],['Débito según tipo de ostomía','Vigilar deshidratación en ileostomías']],epi:'Incidencia y mortalidad en aumento en Chile'});
addMapaX('hbp',{nec:'Eliminar',ex:[['Globo vesical palpable','Retención urinaria aguda'],['IPSS 24','Síntomas severos']],epi:'Muy frecuente en hombres sobre 60 años'});
addMapaX('renal',{nec:'Eliminar',ex:[['K 6,4 mEq/L','Hiperkalemia: riesgo de arritmias'],['Peso +3 kg interdiálisis','Sobrecarga de volumen']],epi:'VFG <60 en 3,2 % de los adultos (ENS 2016-17)'});
addMapaX('politrauma',{nec:'Evitar peligros (amenaza vital)',ex:[['FC 128 y PA 86/54','Shock hemorrágico clase III'],['Glasgow 13','TEC leve a moderado']],epi:'Causa importante de muerte en jóvenes (DEIS)'});
addMapaX('cadera',{nec:'Moverse y mantener una postura adecuada',ex:[['EVA 8/10','Dolor severo'],['CAM positivo','Delirium']],epi:'Mortalidad cercana al 30 % al año'});
addMapaX('quemados',{nec:'Higiene y protección de la piel',ex:[['Diuresis 0,2 mL/kg/h','Hipovolemia: aumentar aporte (meta 0,5)'],['Garcés 133','Quemado crítico']],epi:'Lesión con alta carga de secuelas; el gran quemado tiene garantía GES'});

/* Vía, dosis o preparación para la rama de fármacos del mapa (referencia de estudio) */
window.ADM={
'Losartán':'VO 50 mg cada 24 h (hasta 100 mg/día según HEARTS)','Amlodipino':'VO 5-10 mg cada 24 h',
'Atorvastatina':'VO 10-80 mg cada 24 h, a cualquier hora','Ezetimiba':'VO 10 mg cada 24 h',
'Liraglutida / semaglutida':'SC con lápiz, dosis progresiva según indicación','Metformina (si hay prediabetes o DM2)':'VO con las comidas',
'Metformina':'VO con las comidas, partiendo con dosis baja','Empagliflozina / dapagliflozina':'VO 10 mg cada 24 h en la mañana',
'Amoxicilina/ácido clavulánico':'VO cada 12 h según indicación, con alimentos','Clindamicina':'VO cada 6-8 h o EV 600 mg en 50-100 mL SF en 20-30 min',
'Insulina cristalina EV':'BIC: 100 UI en 100 mL SF (1 UI/mL), 0,1 UI/kg/h','Cloruro de potasio':'Diluido en la solución, nunca en bolo',
'Furosemida':'EV en bolo lento o VO en la mañana','Carvedilol / bisoprolol':'VO, dosis baja y titulación lenta',
'Ácido acetilsalicílico (AAS)':'VO masticable en dosis de carga','Clopidogrel / ticagrelor':'VO dosis de carga y luego mantención',
'Amiodarona':'EV carga 150 mg en 100 mL SG 5 % en 10 min (TV estable) o 300 mg (5 mg/kg) en 250 mL SG 5 % en 1 hora (FA)','Acenocumarol':'VO a la misma hora, dosis según INR',
'Enoxaparina':'SC en abdomen sin purgar ni frotar (tratamiento 1 mg/kg c/12 h; profilaxis 40 mg/día)','Rivaroxabán / apixabán':'VO según indicación y función renal',
'Alteplasa (rt-PA)':'EV 0,9 mg/kg: 10 % en bolo y 90 % en 60 min','Labetalol':'EV 10-20 mg en 1-2 min, repetir según indicación',
'Diazepam':'EV directo y lento 0,15-0,2 mg/kg, sin diluir (máx. 10 mg)','Levetiracetam':'EV 60 mg/kg (máx. 4.500 mg) diluido en SF a no más de 15 mg/mL, en 15 min',
'Amoxicilina':'VO cada 8 h por 7 días','Ceftriaxona':'EV 1-2 g en 100 mL SF en 30 min, cada 24 h',
'Salbutamol':'Inhalador con aerocámara 2-4 puff','Bromuro de ipratropio / tiotropio':'Inhalado con aerocámara o nebulizado',
'Furosemida EV':'EV en bolo lento','Nitroglicerina EV':'BIC 50 mg en 500 mL SG 5 % por vía periférica, equipo sin PVC',
'Metronidazol':'EV 500 mg en 30-60 min cada 8 h','Ketorolaco / diclofenaco':'Ketorolaco EV lento; diclofenaco solo IM',
'Hioscina (butilbromuro)':'EV lento','Espironolactona':'VO en la mañana, proporción 100:40 con furosemida',
'Lactulosa':'VO, ajustar a 2-3 deposiciones blandas al día','Ringer lactato':'EV según metas de diuresis y hemodinamia',
'Morfina / fentanilo':'EV titulado en dosis pequeñas','Omeprazol':'EV 40 mg en 100 mL SF en 20-30 min',
'Terapia de erradicación de H. pylori':'VO por 14 días, adherencia completa','5-fluorouracilo / capecitabina':'Según protocolo oncológico, con manejo de citostáticos',
'Oxaliplatino':'EV diluido solo en SG 5 %','Tamsulosina':'VO 0,4 mg en la noche','Finasteride / dutasteride':'VO cada 24 h',
'Gluconato de calcio 10 %':'EV 10-30 mL (1-3 g) con monitor ECG, sin pasar de 200 mg/min: 1 g en 10 min; 3 g en 15 min (la UKKA 2023 recomienda 30 mL); repetir si persisten los cambios del ECG','Insulina cristalina + glucosa':'EV 10 UI con 25 g de glucosa',
'Ácido tranexámico':'EV 1 g en 100 mL SF en 10 min y 1 g en 8 h','Ringer lactato / SF tibios':'EV tibios, volumen limitado',
'Paracetamol':'VO o EV 1 g cada 8 h'};
