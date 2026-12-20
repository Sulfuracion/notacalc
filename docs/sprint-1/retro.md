# Retrospectiva · Sprint 1

- **Fecha y hora:** 2026-12-20 (sesión individual asíncrona)
- **Duración real** (timebox: 30 min): asíncrona (sin reunión síncrona)
- **Rol activo:** SM

## Start · empezar a hacer

- Registrar las dailies como comentarios en el issue de dailies de forma regular durante el propio sprint (en el Sprint 1 se publicó al cierre, el `2026-12-20`, en el issue [#9 · Sprint 1 · Dailies](https://github.com/Sulfuracion/notacalc/issues/9)).
- Actualizar todas las casillas de la checklist de cada PR (incluido el estado real del check `test` y la sección «Después de fusionar») en el momento de completarse cada paso.
- Redactar cada acta (`planning.md`, `review.md`, `retro.md`) al cierre de su evento correspondiente en lugar de consolidarlas todas al final del sprint.
- Enviar la convocatoria a `dseto@ubu.es` con antelación suficiente para cada reunión planificada del sprint (en el Sprint 1 no se invitó al profesor a ninguna reunión).

## Stop · dejar de hacer

- Concentrar toda la implementación del sprint en un bloque de ~48 h (del 18 al 20 de diciembre) en lugar de distribuir las historias a lo largo de la semana del sprint.
- Fusionar pull requests dejando sin actualizar en la descripción las casillas pendientes del check de CI y de la verificación posterior en GitHub Pages.

## Continue · seguir haciendo

- Mantener el flujo limpio de una rama y una pull request por historia (`hu1-evaluaciones` a `hu5-url-publica`, PRs `#10`–`#14`).
- Separar la lógica pura en `js/calc.js` con tests unitarios en Vitest (`tests/calc.test.js`, 35 tests en verde) y validación automática con GitHub Actions (`ci.yml`) antes de dar una historia por hecha.
- Aplicar prácticas de seguridad desde el inicio: validación de todas las entradas, uso exclusivo de `textContent` (sin `innerHTML`) y cabecera `Content-Security-Policy` restrictiva.
- Reutilizar plantillas consistentes para issues, PRs y actas de Scrum.

## Estimado frente a real

| Historia | SP estimados | Horas previstas | Horas reales | Qué explica la diferencia |
| --- | --- | --- | --- | --- |
| [#1](https://github.com/Sulfuracion/notacalc/issues/1) HU1: Añadir asignaturas y evaluaciones con su peso | 3 | 4,0 h | 6,0 h | Primera historia del sprint; incluye interfaz de tabla, edición en línea sin perder el foco y 15 tests iniciales. |
| [#2](https://github.com/Sulfuracion/notacalc/issues/2) HU2: Ver la media ponderada al instante | 2 | 2,5 h | 3,5 h | Historia de referencia; reusa la estructura de HU1, depuración de DOM y subida a 21 tests. |
| [#3](https://github.com/Sulfuracion/notacalc/issues/3) HU3: Aviso si los pesos no suman 100 % | 2 | 2,5 h | 3,5 h | Ajuste de tolerancia para decimales (`33,33 + 33,33 + 33,34`); 26 tests. |
| [#4](https://github.com/Sulfuracion/notacalc/issues/4) HU4: Saber qué nota necesito para aprobar | 3 | 4,0 h | 6,0 h | Mayor lógica de estados y redondeo hacia arriba (`redondearArriba`); 35 tests. |
| [#5](https://github.com/Sulfuracion/notacalc/issues/5) HU5: Acceder a la app desde una URL pública | 1 | 1,0 h | 2,0 h | Sin código de lógica nuevo; verificación en GitHub Pages, CSP, `README.md` y release `v0.1`. |

- **Totales:** 14,0 h previstas frente a 21,0 h reales (+7,0 h / +50 %; ~1,9 h/SP reales frente a ~1,27 h/SP estimados).
- **Story points comprometidos:** 11 SP
- **Story points terminados (velocidad):** 11 SP

> *Nota sobre los tiempos frente a los registros de Git:* las 14 h previstas y 21 h reales recogen el esfuerzo total del Sprint 1 (análisis, diseño y pruebas en local, batería de 35 tests, configuración de CI/Pages, actas y entregables). Varias historias (en especial HU2 y HU4) se diseñaron y probaron en local antes de subir y fusionar cada rama por separado, motivo por el cual las marcas de tiempo entre algunos commits/PRs en GitHub aparecen muy próximas entre sí.

## Acciones de mejora para el siguiente sprint

| Acción | Cómo sabré que se ha cumplido |
| --- | --- |
| Publicar al menos una daily en el issue de dailies antes de cerrar el Sprint 2 | El issue `Sprint 2 · Dailies` contiene comentarios fechados con la plantilla `docs/plantillas/daily.md`. |
| Completar el 100 % de las casillas de la plantilla de PR al fusionar y verificar Pages | Todas las PRs del Sprint 2 tienen marcadas las casillas de DoD y «Después de fusionar» tras comprobar el despliegue. |
| Repartir el desarrollo del Sprint 2 en al menos 4–5 días distintos | Los commits y PRs del Sprint 2 muestran fechas escalonadas a lo largo de la semana del sprint. |
| Invitar a `dseto@ubu.es` (Sprint Review y Planning) y documentar el acta al cierre de cada evento | En el Sprint 2 existe captura de la convocatoria enviada y el acta correspondiente en `docs/sprint-2/` antes del siguiente evento. |
