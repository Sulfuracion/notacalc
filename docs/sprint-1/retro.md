# Retrospectiva · Sprint 1

- **Fecha y hora:** 2026-12-20 · `[Completar: hora exacta de la sesión]`
- **Duración real** (timebox: 30 min): `[Completar: duración real]`
- **Rol activo:** SM

## Start · empezar a hacer

- Registrar las dailies como comentarios en el issue de dailies de forma regular durante el propio sprint (en el Sprint 1 se publicó al cierre, el `2026-12-20`, en el issue [#9 · Sprint 1 · Dailies](https://github.com/Sulfuracion/notacalc/issues/9)).
- Actualizar todas las casillas de la checklist de cada PR (incluido el estado real del check `test` y la sección «Después de fusionar») en el momento de completarse cada paso.
- Redactar cada acta (`planning.md`, `review.md`, `retro.md`) al cierre de su evento correspondiente en lugar de consolidarlas todas al final del sprint.
- Enviar la convocatoria a `dseto@ubu.es` con antelación suficiente para cada reunión planificada del sprint.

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
| [#1](https://github.com/Sulfuracion/notacalc/issues/1) HU1: Añadir asignaturas y evaluaciones con su peso | 3 | `[Completar]` | `[Completar]` | Primera historia del sprint; incluye interfaz de tabla, edición en línea y 15 tests iniciales. |
| [#2](https://github.com/Sulfuracion/notacalc/issues/2) HU2: Ver la media ponderada al instante | 2 | `[Completar]` | `[Completar]` | Historia de referencia; reusa la estructura de HU1 y sube la batería a 21 tests. |
| [#3](https://github.com/Sulfuracion/notacalc/issues/3) HU3: Aviso si los pesos no suman 100 % | 2 | `[Completar]` | `[Completar]` | Ajuste de tolerancia para decimales (`33,33 + 33,33 + 33,34`); 26 tests. |
| [#4](https://github.com/Sulfuracion/notacalc/issues/4) HU4: Saber qué nota necesito para aprobar | 3 | `[Completar]` | `[Completar]` | Mayor lógica de estados y redondeo hacia arriba (`redondearArriba`); 35 tests. |
| [#5](https://github.com/Sulfuracion/notacalc/issues/5) HU5: Acceder a la app desde una URL pública | 1 | `[Completar]` | `[Completar]` | Sin código de lógica nuevo; verificación en GitHub Pages, `README.md` y release `v0.1`. |

- **Story points comprometidos:** 11 SP
- **Story points terminados (velocidad):** 11 SP

## Acciones de mejora para el siguiente sprint

| Acción | Cómo sabré que se ha cumplido |
| --- | --- |
| Publicar al menos una daily en el issue de dailies antes de cerrar el Sprint 2 | El issue `Sprint 2 · Dailies` contiene comentarios fechados con la plantilla `docs/plantillas/daily.md`. |
| Completar el 100 % de las casillas de la plantilla de PR al fusionar y verificar Pages | Todas las PRs del Sprint 2 tienen marcadas las casillas de DoD y «Después de fusionar» tras comprobar el despliegue. |
| Repartir el desarrollo del Sprint 2 en al menos 4–5 días distintos | Los commits y PRs del Sprint 2 muestran fechas escalonadas a lo largo de la semana del sprint. |
| Convocar a `dseto@ubu.es` y documentar el acta al cierre de cada evento | Existe captura de la convocatoria enviada y el acta correspondiente en `docs/sprint-2/` antes del siguiente evento. |
