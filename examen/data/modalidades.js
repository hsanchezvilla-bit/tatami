/* Modalidades de examen, protocolo UDLA y temario de pediatría (desde los documentos entregados) */
(function(){
const g=window.G;
g.modos={trad:'Tradicional',ts:'Triple salto'};

/* Pauta 1 · Exposición oral (triple salto / examen diferido). [ítem, peso, filas, criterio, detalle] */
g.ts1=[
['General (9 %)',0.02,1,'Presentación personal','Uniforme institucional completo y credencial.'],
['General (9 %)',0.05,1,'Lenguaje técnico profesional','Lenguaje técnico profesional correcto durante toda la exposición.'],
['General (9 %)',0.02,1,'Actitud','Respeto y responsabilidad ante la situación que enfrenta.'],
['Componentes biológicos y médicos (25 %)',0.02,1,'Epidemiología y GES','Antecedentes epidemiológicos reales y de importancia. Incluye GES. Señala fuente bibliográfica.'],
['Componentes biológicos y médicos (25 %)',0.08,3,'Fisiopatología, exámenes y signos vitales','Definición, fisiología y fisiopatología de la enfermedad clave del caso con fuente bibliográfica. Informa valores de exámenes y de signos vitales con su interpretación.'],
['Componentes biológicos y médicos (25 %)',0.10,4,'Fármacos','Define cada fármaco del caso (con fuente), lo clasifica por familia, entrega reconstitución, dilución y administración, y sus reacciones adversas de importancia.'],
['Componentes biológicos y médicos (25 %)',0.05,1,'Integración del ítem','Análisis e integración esperada de los componentes biológicos y médicos.'],
['Proceso de enfermería (36 %)',0.10,5,'Valoración','Análisis de la situación clínica con instrumentos de valoración, signos y síntomas. Priorización de necesidades según Henderson, Orem o Inés Astorquiza. Necesidades reales y de riesgo. Integración.'],
['Proceso de enfermería (36 %)',0.08,4,'Diagnóstico','Principal diagnóstico REAL (problema + etiología + manifestaciones) y principal diagnóstico de RIESGO (problema + etiología), según la priorización.'],
['Proceso de enfermería (36 %)',0.10,11,'Planificación','Objetivo del diagnóstico prioritario dirigido al usuario, con tiempo verbal correcto, evidenciados y plazo adecuado. Intervenciones según la etiología, atingentes, suficientes, con ejecutores claros y horarios. Integración.'],
['Proceso de enfermería (36 %)',0.03,4,'Ejecución y evaluación','Intervenciones con horarios y tiempos adecuados. Evaluación según los objetivos y los evidenciados planteados.'],
['Proceso de enfermería (36 %)',0.05,1,'Integración de la evaluación','Análisis e integración esperada del componente de evaluación del proceso enfermero.'],
['Atención integral, en red y derivaciones (20 %)',0.15,7,'Autovalencia, comunicación, educación y red','Autovalencia y autonomía (persona, familia, comunidad) con instrumentos y fuente; factores de riesgo y protectores; comunicación y educación priorizadas intra y extrahospitalarias; actores institucionales y comunitarios; coordinación intersectorial; seguimiento.'],
['Atención integral, en red y derivaciones (20 %)',0.05,1,'Integración del ítem','Análisis e integración esperada de la atención integral y en red.'],
['Respuestas a la comisión (10 %)',0.10,3,'Respuestas a la comisión','Responde con consistencia, comprende e integra las preguntas y demuestra conocimiento ante la guía de la comisión.']];
g.ts1max=12.78; /* puntaje máximo de la escala oficial de la planilla (exigencia 60 %) */

/* Pauta 2 · Mapa conceptual */
g.ts2=[
['Conceptos (40 %)',0.20,1,'Concepto principal','El o los conceptos principales se destacan con claridad y congruencia.'],
['Conceptos (40 %)',0.10,1,'Conceptos completos','Incluye todos los conceptos importantes del tema.'],
['Conceptos (40 %)',0.10,1,'Conceptos correctos','Los conceptos son correctos y no se repiten.'],
['Enlaces (25 %)',0.10,1,'Palabras de enlace válidas','Las palabras de enlace son válidas para el tema y representan la información principal.'],
['Enlaces (25 %)',0.10,1,'Redacción de los enlaces','Redacción adecuada, pertinente y relevante.'],
['Enlaces (25 %)',0.05,1,'Enlaces correctos','Los enlaces son correctos y no se repiten.'],
['Jerarquía (20 %)',0.10,1,'Orden jerárquico','Todos los conceptos están ordenados jerárquica o metodológicamente.'],
['Jerarquía (20 %)',0.10,1,'Ramificaciones','Presenta distintos ítems y sus ramificaciones.'],
['Estructura (10 %)',0.10,2,'Estructura','Jerarquía completa y equilibrada; organización clara, ordenada y sencilla.'],
['Ortografía y redacción (5 %)',0.05,2,'Ortografía y redacción','Ortografía correcta; redacción clara y con hilación.']];
g.ts2max=3.45;

/* Pauta 3 · Bibliografía */
g.ts3=[
['Calidad (60 %)',0.40,1,'Nivel de evidencia','Las 3 referencias tienen alto nivel de evidencia científica.'],
['Calidad (60 %)',0.20,1,'Actualidad','Las referencias no superan los 5 años de antigüedad.'],
['Norma APA (25 %)',0.25,1,'Formato APA','Las referencias cumplen el formato APA, última edición (7ª).'],
['Relación (15 %)',0.15,1,'Relación con el tema','La relación de las referencias con el tema expuesto es directa.']];
g.ts3max=3.0;

g.escalaPuntos=['3 · Muy bien: integralidad del requisito, incluye todos los elementos (80-100 %).','2 · Medianamente logrado: comprensión, faltan algunos elementos (60-79 %).','1 · Debilidades importantes: poca comprensión, menos del 60 % de los elementos.','0 · Errores significativos o ausencias.'];

/* Etapas de la exposición oral en triple salto (tiempo proporcional a los pesos de la pauta 1) */
g.etapasTS=[
[9,'Presentación y encuadre','General · 9 %','Uniforme completo y credencial. Saludo, presentación del caso y de lo que vas a exponer, con lenguaje técnico.','«Buenos días, comisión. Presentaré el caso de don/doña X…; mis fuentes principales son…»'],
[25,'Componentes biológicos y médicos','25 %','Epidemiología con GES y fuente; definición, fisiología y fisiopatología con fuente; exámenes y signos vitales con valores e interpretación; cada fármaco con familia, reconstitución, dilución, administración y RAM.','«Según [fuente, año], en Chile… La creatinina de 2,4 mg/dL indica…»'],
[36,'Proceso de enfermería','36 %','Valoración con instrumentos y priorización de necesidades según Henderson, Orem o Astorquiza; diagnóstico REAL y de RIESGO principales; objetivo con tiempo verbal correcto, evidenciados y plazo; intervenciones según la etiología con ejecutor y horario; ejecución y evaluación.','«Según el modelo de Inés Astorquiza, el estado de necesidad prioritario es la oxigenación, de la dimensión biológica, en estado alterado por daño del mecanismo de producción: lo evidencian la SatO₂ de 87 % y la FR de 30…»'],
[20,'Atención integral y en red','20 %','Autovalencia con instrumentos y fuente; factores protectores y de riesgo; comunicación y educación priorizadas; actores institucionales y comunitarios; coordinación intersectorial; seguimiento.','«Al alta coordino con el CESFAM… y hago seguimiento telefónico a las 48 h.»'],
[10,'Preguntas de la comisión','10 %','Responder con consistencia e integrar lo preguntado. Si no sabes, razona desde la fisiopatología.','«Lo relaciono con lo que expuse en la fisiopatología…»']];

g.checkTS=['Uniforme institucional completo y credencial','Fuente bibliográfica al dar la epidemiología y la fisiopatología','Número del problema GES (o que no es GES)','Valores de exámenes y signos vitales con interpretación','Cada fármaco: familia, reconstitución, dilución, administración y RAM','Modelo de valoración nombrado (Henderson, Orem o Astorquiza) y necesidades priorizadas','Diagnóstico REAL principal (P + E + S)','Diagnóstico de RIESGO principal (P + E)','Objetivo con tiempo verbal correcto, evidenciados y plazo','Intervenciones según la etiología, con ejecutor y horario','Evaluación según los evidenciados','Autovalencia con instrumento y fuente','Factores protectores y de riesgo','Comunicación y educación priorizadas','Actores, coordinación intersectorial y seguimiento','Mapa conceptual con concepto central, enlaces y jerarquía','3 referencias APA 7, de alta evidencia y de los últimos 5 años'];

g.protocolo=[
['Para entrar al proceso','Estar egresado (todas las asignaturas aprobadas) y matriculado al rendir. Entregar en el campus: fotocopia legalizada de la cédula vigente, licencia de enseñanza media, certificado de biblioteca sin deudas, certificado de evaluación indirecta del perfil de egreso (E-campus) y boleta de pago de 5 UF (se paga por cada ciclo).'],
['Área del examen','Se sortea o se elige, según indique la Dirección de Escuela en el período, entre Adulto y Pediatría.'],
['Oportunidades','2 ciclos de examen; cada ciclo tiene 3 oportunidades separadas por 15 días (puede extenderse en verano). El segundo ciclo es en el semestre siguiente. Si no se aprueba, se eleva una solicitud especial a la Dirección de Escuela.'],
['Inasistencia y atraso','Si te citan, debes rendir. Solo se excusa por enfermedad con certificado médico presentado en el campus (correo o presencial). Si no te presentas o llegas atrasada/o, no rindes, la nota es 1,0 y la oportunidad se cuenta como rendida.'],
['El día del examen','Presentarse en el campus 30 minutos antes, con uniforme institucional completo y credencial.']];

g.modelos=[
['Virginia Henderson · 14 necesidades','1 Respirar normalmente · 2 Comer y beber · 3 Eliminar · 4 Moverse y mantener la postura · 5 Dormir y descansar · 6 Vestirse y desvestirse · 7 Mantener la temperatura · 8 Higiene y protección de la piel · 9 Evitar peligros · 10 Comunicarse · 11 Vivir según creencias y valores · 12 Trabajar y realizarse · 13 Recrearse · 14 Aprender. Cada necesidad puede estar satisfecha, con dependencia o con riesgo; el rol de enfermería es suplir, ayudar o acompañar según el nivel de independencia.'],
['Dorothea Orem · Autocuidado','Requisitos de autocuidado universales (aire, agua, alimento, eliminación, actividad y reposo, soledad e interacción, prevención de peligros, normalidad), del desarrollo y de desviación de la salud. Déficit de autocuidado cuando la demanda supera la capacidad. Sistemas de enfermería: totalmente compensatorio, parcialmente compensatorio y de apoyo educativo.'],
['Cómo priorizar','Primero lo que amenaza la vida (respirar, circulación, evitar peligros), luego seguridad, dolor y confort, autocuidado y aprendizaje, y por último afrontamiento y realización. Nombra el modelo al inicio de la valoración y úsalo en toda la exposición.']];

g.mapaTips=['Pon en el centro o arriba el concepto principal (la patología del caso) y destácalo.','Ramas mínimas: definición y fisiopatología, manifestaciones y exámenes, tratamiento y fármacos, proceso de enfermería, red y políticas (GES).','Cada flecha con una palabra de enlace que forme una frase: «produce», «se manifiesta por», «se trata con», «requiere».','No repitas conceptos ni enlaces; ordénalos del más general al más específico.','Revisa ortografía y que se lea como frases claras.'];
g.biblioTips=['3 referencias de alto nivel de evidencia: guías de práctica clínica, revisiones sistemáticas, metaanálisis o normativa oficial (MINSAL).','Publicadas en los últimos 5 años.','Formato APA 7: Autor, A. A. (año). Título. Revista, volumen(número), páginas. https://doi.org/…','Deben tratar directamente la patología o el cuidado expuesto.'];

g.temarioPed=[
['Respiratorio',['Laringitis obstructiva aguda','Síndrome bronquial obstructivo','Asma bronquial','Neumonía']],
['Cardiovascular',['Shock en pediatría']],
['Gastrointestinal',['Diarrea y deshidratación','Apendicitis']],
['Renal',['Síndrome nefrótico','Síndrome hemolítico urémico']],
['Neurológico',['Convulsión febril','Meningitis','TEC']],
['Tegumentario',['Quemaduras']],
['Endocrino',['Diabetes mellitus tipo 1']]];
})();
