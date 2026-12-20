# Sprint Review · Sprint 1

- **Fecha y hora:** 2026-12-20 · `[Completar: hora exacta de la sesión]`
- **Duración real** (timebox: 30 min): `[Completar: duración real]`
- **Asistentes (stakeholders):** David Guijo Muñoz (`PO`, `SM`, `Dev`) · `[Completar: convocatoria enviada a dseto@ubu.es y/o otros asistentes]`
- **Grabación:** `[Completar: enlace a la grabación de la demo en Teams/Meet o indicar si no se grabó]`
- **Incremento revisado:** versión `v0.1 · MVP` (release `2026-12-20`, commit `61e760b`) · URL https://sulfuracion.github.io/notacalc/

## Sprint Goal

**Objetivo:** Publicar una primera versión funcional de NotaCalc (`v0.1 · MVP`) en una URL pública donde un estudiante pueda añadir asignaturas y evaluaciones, ver su media ponderada al instante, recibir un aviso si los pesos no suman 100 % y saber qué nota necesita para aprobar.

**¿Se ha cumplido?** Sí. Las 5 historias `Must` comprometidas (`11/11 SP`) están cerradas, fusionadas en `main` mediante pull request, verificadas con 35 tests unitarios y publicadas en GitHub Pages bajo la etiqueta `v0.1`.

## Historias del sprint

| Historia | SP | ¿Cumple la Definition of Done? | Se enseñó en la demo |
| --- | --- | --- | --- |
| [#1](https://github.com/Sulfuracion/notacalc/issues/1) HU1: Añadir asignaturas y evaluaciones con su peso | 3 | Sí · PR [#10](https://github.com/Sulfuracion/notacalc/pull/10) fusionada (`2026-12-19`), 15 tests en local y check `test` en verde | `[Completar: Sí / No]` |
| [#2](https://github.com/Sulfuracion/notacalc/issues/2) HU2: Ver la media ponderada al instante | 2 | Sí · PR [#11](https://github.com/Sulfuracion/notacalc/pull/11) fusionada (`2026-12-19`), 21 tests y CI en verde | `[Completar: Sí / No]` |
| [#3](https://github.com/Sulfuracion/notacalc/issues/3) HU3: Aviso si los pesos no suman 100 % | 2 | Sí · PR [#12](https://github.com/Sulfuracion/notacalc/pull/12) fusionada (`2026-12-19`), 26 tests y CI en verde | `[Completar: Sí / No]` |
| [#4](https://github.com/Sulfuracion/notacalc/issues/4) HU4: Saber qué nota necesito para aprobar | 3 | Sí · PR [#13](https://github.com/Sulfuracion/notacalc/pull/13) fusionada (`2026-12-19`), 35 tests y CI en verde | `[Completar: Sí / No]` |
| [#5](https://github.com/Sulfuracion/notacalc/issues/5) HU5: Acceder a la app desde una URL pública | 1 | Sí · PR [#14](https://github.com/Sulfuracion/notacalc/pull/14) fusionada (`2026-12-20`), release [`v0.1`](https://github.com/Sulfuracion/notacalc/releases/tag/v0.1) y GitHub Pages desplegado | `[Completar: Sí / No]` |

> Nota de auditoría interna: las casillas de las PRs `#10`–`#14`, los criterios de aceptación de los issues `#1`–`#5` y el estado `Done` en el tablero (iteración `Sprint 1`: `2026-12-17` a `2026-12-20`) han sido verificados y actualizados en GitHub. Además, la aplicación publicada (`https://sulfuracion.github.io/notacalc/`) se comprobó en navegador sin errores de consola (captura en `docs/entregables/capturas/notacalc-v0.1.png`).

## Feedback recibido

Cada observación de stakeholders deberá registrarse como un issue independiente usando `.github/ISSUE_TEMPLATE/feedback.md` (etiqueta `feedback`).

| Quién | Comentario | Issue |
| --- | --- | --- |
| `[Completar tras la reunión / feedback recibido]` | `[Completar]` | `[Completar: #número si procede]` |

## Cambios en el Product Backlog · rol activo: PO

- `[Completar tras la reunión: indicar si el feedback genera nuevas historias, ajusta criterios de aceptación de HU6–HU8 o modifica prioridades]`
- De partida, el backlog abierto mantiene las 3 historias previstas para la evolución del MVP: [#6 HU6](https://github.com/Sulfuracion/notacalc/issues/6) (persistencia en `localStorage`, `2 SP`), [#7 HU7](https://github.com/Sulfuracion/notacalc/issues/7) (uso cómodo en móvil, `2 SP`) y [#8 HU8](https://github.com/Sulfuracion/notacalc/issues/8) (exportar/importar JSON, `3 SP`).
