# BJJ Fit: cómo se arma y se prueba

La app publicada (`index.html`, `sw.js`, `bajocero/`) se genera. No se edita a mano: se cambia `tools/src` y se vuelve a armar.

1. Clonar el repositorio en `/home/claude/tatami` y correr `bash tools/preparar.sh`.
2. Editar en `/home/claude/uni/src`. Los arreglos nuevos van en `mk_app3.py` (reemplazos con conteo exacto sobre la app ya armada), `dia.js`, `comer.js`, `nexo_tail.js` o sus `.css`.
3. Subir el número en `b.sh` (`tatami-vNN`) y armar con `bash /home/claude/uni/b.sh`.
4. Servidor de pruebas: `cd /home/claude && python3 -m http.server 8772`. Pruebas con Playwright y Chrome en `/usr/bin/google-chrome`.
5. `bash tools/guardar.sh`, commit y push a `main`. GitHub Pages tarda cerca de 90 s; confirmar con `sw.js?v=NN`.

## Pruebas

- `audit.py`: recorre toda la app a 375 px con márgenes de iPhone y junta textos cortados, botones chicos, contraste, valores raros, ids repetidos y errores. "contraste" junto a botones con color-mix puede ser falso positivo.
- `edge.py`: cambio de día, domingo libre, semanas de descanso, después del plan, datos dañados, respaldo, entradas inválidas.
- `full.py`, `flow.py`, `sa.py`: capturas para mirar (pantallas completas, entreno, roleo, cocina, márgenes de iPhone).
- `t2`, `t3`, `t6`, `t7 [semilla]`, `t8`, `t9`, `dif.py`: flujos completos, toques al azar, pantalla de 320 px, dificultad.
- `t4.py`: actualización desde la versión publicada y uso sin internet. "Failed to update a ServiceWorker" sin internet es normal.
- `t_nx.js`, `t_ag.js`, `mac.js` (node): menús contra la meta y macros de las recetas.

## Reglas de la app

- El menú del día llega a la meta sin pasarla en calorías, proteína ni carbohidratos.
- La comida del plan se congela y se calienta en el trabajo; el yogur puede ir en la mochila.
- Nivel e intensidad mandan sobre toda la sesión. La intensidad vuelve a Normal al día siguiente.
- El déficit dura 17 semanas desde el 4 de enero de 2027, por etapas, con semanas de descanso.
- Español de Chile, frases cortas, decimales con coma, sin emojis ni mayúsculas sostenidas.
- Nunca cambiar claves de localStorage sin migrar los datos: ahí vive todo el progreso.
