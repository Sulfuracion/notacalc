# Planning del siguiente sprint · Sprint 2

- **Fecha y hora:** 2026-12-20 (sesión individual asíncrona)
- **Duración real** (timebox: 30 min): asíncrona (sin reunión síncrona)
- **Asistentes:** David Guijo Muñoz (`PO`, `SM`, `Dev`) — sin convocatoria enviada a `dseto@ubu.es` en el Sprint 1

## Punto de partida

- **Velocidad del sprint anterior:** 11 SP (14 h previstas frente a 21 h reales; ~1,9 h/SP).
- **Feedback de la Sprint Review que se incorpora:** sin feedback externo en el Sprint 1 (no se convocó a `dseto@ubu.es` ni hubo stakeholders externos).
- **Acciones de mejora de la retrospectiva que se aplican:**
  - Registrar las dailies durante el propio sprint usando `docs/plantillas/daily.md`.
  - Marcar todas las casillas de la Definition of Done y de «Después de fusionar» en cada PR.
  - Escalonar las entregas del sprint a lo largo de la semana.
  - Enviar convocatoria a `dseto@ubu.es` (Sprint Review y Planning) y cerrar cada acta al terminar su reunión.

## Product Backlog reordenado · rol activo: PO

| Orden | Historia | Prioridad | SP | Cambio respecto al orden anterior |
| --- | --- | --- | --- | --- |
| 1 | [#6](https://github.com/Sulfuracion/notacalc/issues/6) HU6: Guardar mis datos en el navegador | `Should` | 2 | Se mantiene primera porque evita perder los datos al recargar (limitación actual de `v0.1`). |
| 2 | [#7](https://github.com/Sulfuracion/notacalc/issues/7) HU7: Usarla cómodamente desde el móvil | `Should` | 2 | Se mantiene segunda por su impacto directo en la usabilidad en pantallas de 360 px y teclado numérico. |
| 3 | [#8](https://github.com/Sulfuracion/notacalc/issues/8) HU8: Exportar e importar mis datos en JSON | `Could` | 3 | Se mantiene tercera; complementa a HU6 permitiendo copias de seguridad y cambio de dispositivo. |

## Propuesta para el sprint · rol activo: PO y Dev

**Sprint Goal:** Hacer NotaCalc persistente, cómoda en móvil y portable mediante exportación/importación en JSON (`v0.2`).

| Historia | SP |
| --- | --- |
| [#6](https://github.com/Sulfuracion/notacalc/issues/6) HU6: Guardar mis datos en el navegador | 2 |
| [#7](https://github.com/Sulfuracion/notacalc/issues/7) HU7: Usarla cómodamente desde el móvil | 2 |
| [#8](https://github.com/Sulfuracion/notacalc/issues/8) HU8: Exportar e importar mis datos en JSON | 3 |

- **Story points previstos:** 7 SP (margen reservado de 4 SP respecto a la velocidad de 11 SP del Sprint 1; con la calibración real de ~1,9 h/SP del Sprint 1, suponen unas 13–14 h estimadas).
- **Iteración configurada en GitHub Projects:** `Sprint 2` (`2026-12-21` a `2026-12-24`), con `#6`, `#7` y `#8` en estado `Todo`.
- **Dependencias técnicas:** HU8 depende de la estructura serializada definida en HU6 (validación del JSON importado sin sobrescribir datos ante un archivo inválido).
- **Release objetivo:** `v0.2` en GitHub Pages.
