# Hito 2 · Informe del equipo (Sprint 1 · NotaCalc)

> Borrador estructurado para entregar en PDF/Word. Incluye enlaces reales al repositorio, historial verificable y marcadores `[Completar / Adjuntar captura: ...]` en los apartados que dependen de evidencias externas.

---

## 1. Resumen del proyecto y enlaces clave

- **Proyecto:** NotaCalc — Calculadora web de notas ponderadas (`v0.1 · MVP`).
- **Equipo:** 1 integrante — David Guijo Muñoz (`Sulfuracion`), asumiendo y separando explícitamente los roles de `PO`, `SM` y `Dev` mediante etiquetado y declaración de rol activo.
- **Product Goal:** *«Que un estudiante sepa en segundos su media y qué nota necesita para aprobar.»*
- **Enlaces obligatorios:**
  - **Repositorio de código:** https://github.com/Sulfuracion/notacalc
  - **Tablero ágil (GitHub Projects):** https://github.com/users/Sulfuracion/projects/6
  - **Aplicación publicada (GitHub Pages):** https://sulfuracion.github.io/notacalc/
  - **Release del incremento (`v0.1`):** https://github.com/Sulfuracion/notacalc/releases/tag/v0.1

---

## 2. Configuración de herramientas y entorno

Antes de iniciar el desarrollo del Sprint 1 se configuró el ecosistema definido en el Hito 1:

- **Repositorio y control de versiones:** Git + GitHub, con rama principal `main`, ramas por historia (`hu<N>-<desc>`) y `.gitignore` / `.nojekyll`.
- **Automatización y calidad:** GitHub Actions (`.github/workflows/ci.yml`) ejecutando `npm ci` y `npm test` (Vitest) en cada pull request y en cada push a `main`.
- **Plantillas de gobernanza ágil:**
  - Pull Request con checklist de Definition of Done (`.github/pull_request_template.md`).
  - Issues de historia de usuario (`.github/ISSUE_TEMPLATE/historia-de-usuario.md`) y de feedback (`.github/ISSUE_TEMPLATE/feedback.md`).
  - Plantillas fijas de los 5 eventos de Scrum en `docs/plantillas/`.
- **Seguimiento ágil:** GitHub Project con vista tabla (Product Backlog) y vista tablero (Sprint Backlog), e issues `#1`–`#9` creados el `2026-12-18`.
- **Comunicación y reuniones:** Microsoft Teams / Google Meet para los eventos síncronos (con convocatoria al profesor `dseto@ubu.es`) y comentarios en issues/PRs de GitHub para trazabilidad asíncrona.
- **Despliegue continuo:** GitHub Pages publicando automáticamente `main` bajo `/notacalc/`.

> `[Adjuntar captura: vista del repositorio y tablero del GitHub Project]`
>
> Captura de CI y despliegue automático: ![GitHub Actions CI y Pages](capturas/github-actions-ci.png)

---

## 3. Ejecución del Sprint 1 (resultados y evidencias)

### 3.1. Sprint Planning
- **Acta:** [`docs/sprint-1/planning.md`](../sprint-1/planning.md)
- **Resultado:** Sprint Goal definido y compromiso de **11 SP** (5 historias `Must`: HU1–HU5), dejando HU6–HU8 (`7 SP`) en el backlog para el Sprint 2. Orden de ejecución técnico acordado según dependencias (`Base` → `HU1` → `HU2` → `HU3` → `HU4` → `HU5`).
- **Evidencias:**
  - `[Adjuntar captura: convocatoria enviada a dseto@ubu.es para el Sprint Planning]`
  - `[Adjuntar captura / enlace: reunión o grabación del Sprint Planning]`

### 3.2. Daily Scrum
- **Canal:** Issue [#9 · Sprint 1 · Dailies](https://github.com/Sulfuracion/notacalc/issues/9) (etiqueta `SM`), siguiendo `docs/plantillas/daily.md`.
- **Estado actual en GitHub:** daily del `2026-12-20` publicada ([comentario](https://github.com/Sulfuracion/notacalc/issues/9#issuecomment-7887101199)).
- **Evidencias:**
  - Captura del issue con la daily publicada: ![Issue #9 Sprint 1 Dailies](capturas/github-issue-9-daily.png)
  - `[Adjuntar captura: convocatoria enviada a dseto@ubu.es si se planificó síncrona]`

### 3.3. Desarrollo del incremento (`v0.1`)
Todas las historias siguieron el ciclo `rama → commit → PR → CI en verde → merge → cierre de issue`:

| Historia | SP | Rama | PR | Merge (UTC) | Tests | Estado CI / Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| [#1](https://github.com/Sulfuracion/notacalc/issues/1) HU1 | 3 | `hu1-evaluaciones` | [#10](https://github.com/Sulfuracion/notacalc/pull/10) | `2026-12-19 11:21` | 15 | PR fusionada; check `test` marcado en verde |
| [#2](https://github.com/Sulfuracion/notacalc/issues/2) HU2 | 2 | `hu2-media-ponderada` | [#11](https://github.com/Sulfuracion/notacalc/pull/11) | `2026-12-19 11:28` | 21 | CI `success` |
| [#3](https://github.com/Sulfuracion/notacalc/issues/3) HU3 | 2 | `hu3-aviso-pesos` | [#12](https://github.com/Sulfuracion/notacalc/pull/12) | `2026-12-19 15:39` | 26 | CI `success` + Pages `success` |
| [#4](https://github.com/Sulfuracion/notacalc/issues/4) HU4 | 3 | `hu4-nota-necesaria` | [#13](https://github.com/Sulfuracion/notacalc/pull/13) | `2026-12-19 16:18` | 35 | CI `success` + Pages `success` |
| [#5](https://github.com/Sulfuracion/notacalc/issues/5) HU5 | 1 | `hu5-url-publica` | [#14](https://github.com/Sulfuracion/notacalc/pull/14) | `2026-12-20 12:04` | 35 | CI `success` + Pages `success` |

- **Resultado técnico:** aplicación estática publicada en https://sulfuracion.github.io/notacalc/, sin errores de consola, con 35 tests unitarios pasando en Vitest (`tests/calc.test.js`), uso exclusivo de `textContent` (sin `innerHTML`) y cabecera `Content-Security-Policy`.
- **Evidencias:**
  - Captura de GitHub Actions en verde (CI y `pages-build-deployment`): ![GitHub Actions CI](capturas/github-actions-ci.png)
  - Captura de NotaCalc `v0.1` en GitHub Pages verificada sin errores de consola (media `7,50`, acumulada `3,00`, nota necesaria `3,34`): ![NotaCalc v0.1 en GitHub Pages](capturas/notacalc-v0.1.png)
  - `[Adjuntar captura: gráfico de commits/ramas en GitHub o git log --graph]`

### 3.4. Sprint Review
- **Acta:** [`docs/sprint-1/review.md`](../sprint-1/review.md)
- **Resultado:** Sprint Goal cumplido al 100 % (`11/11 SP`). Release [`v0.1 · MVP`](https://github.com/Sulfuracion/notacalc/releases/tag/v0.1) etiquetada el `2026-12-20`.
- **Feedback recibido:** `[Completar tras la reunión; enlazar issues con etiqueta feedback si procede]`
- **Evidencias:**
  - `[Adjuntar captura: convocatoria enviada a dseto@ubu.es para la Sprint Review]`
  - `[Adjuntar captura / enlace: demo de v0.1 en la reunión]`

### 3.5. Retrospectiva
- **Acta:** [`docs/sprint-1/retro.md`](../sprint-1/retro.md)
- **Principales hallazgos:**
  - *Funcionó bien:* rama/PR por historia, lógica pura en `js/calc.js` con tests en CI y plantillas reutilizables.
  - *A mejorar:* repartir la ejecución a lo largo de la semana (en lugar de concentrarla entre el 18 y el 20 de diciembre), registrar las dailies durante el sprint en el issue `#9` y marcar todas las casillas de las PRs al completar la verificación post-fusión.
- **Velocidad medida:** `11 SP` terminados de `11 SP` comprometidos.

### 3.6. Planning del siguiente sprint (Sprint 2)
- **Acta:** [`docs/sprint-1/planning-siguiente-sprint.md`](../sprint-1/planning-siguiente-sprint.md)
- **Propuesta:** Sprint Goal `v0.2` («Hacer NotaCalc persistente, cómoda en móvil y portable mediante exportación/importación en JSON») con `#6` HU6 (`2 SP`), `#7` HU7 (`2 SP`) y `#8` HU8 (`3 SP`) → **7 SP previstos** (margen de 4 SP respecto a la velocidad de 11 SP).
- **Evidencias:**
  - `[Adjuntar captura: convocatoria enviada a dseto@ubu.es para el Planning del Sprint 2]`
  - `[Adjuntar captura: tablero de GitHub Projects con las historias del Sprint 2]`

---

## 4. Conclusiones sobre la aplicación práctica de Scrum

1. **Qué aporta un valor real incluso en solitario:**
   - Dividir el proyecto en **historias de usuario pequeñas y priorizadas** (MoSCoW) permitió centrar el Sprint 1 en un MVP real (`v0.1`) y dejar fuera con criterio funcionalidades deseables (`HU6`–`HU8`).
   - La **Definition of Done automatizada** (PR template + Vitest + GitHub Actions + Pages) evita dar una tarea por terminada «de palabra» y aporta disciplina verificable.
   - La **retrospectiva basada en hechos** detectó de inmediato desviaciones reales del proceso (concentración temporal, issue `#9` vacío y casillas sin actualizar en PRs `#10`–`#14`).
2. **Limitaciones claras de no contar con un equipo de 5–9 personas:**
   - La **Daily Scrum** pierde su función principal de sincronización y desbloqueo entre personas, quedando reducida a un registro de progreso e inspección personal.
   - No existe **negociación real entre `PO` y `Dev`** ni **revisión por pares**, por lo que la calibración de story points y el control de sesgos dependen de la autodisciplina.
   - Sin compañeros ni usuarios finales integrados desde el principio, el feedback real tarda más en llegar y cobra mayor importancia publicar pronto (`HU5`) e invitar a stakeholders externos a la Review.
3. **Valoración global:** aunque la actividad está pensada para equipos de 5 a 9 miembros, aplicar Scrum de forma rigurosa con trazabilidad en GitHub ha servido para interiorizar el ciclo completo (planificar → construir incrementalmente → verificar → desplegar → inspeccionar y adaptar).

---

## Anexo · Relación de tareas concretas llevadas a cabo

> Al ser un equipo de 1 componente, todas las tareas corresponden a **David Guijo Muñoz (`Sulfuracion`)**, diferenciadas por **rol activo** y con su artefacto verificable.

| Fecha | Rol activo | Tarea concreta realizada | Artefacto / evidencia |
| --- | --- | --- | --- |
| 2026-12-18 | `SM` / `Dev` | Configuración inicial del repo, CI (`ci.yml`), plantillas de issues/PR y plantillas de actas | Commit `bfa3c96` |
| 2026-12-18 | `Dev` | Creación de la base de la aplicación (`index.html`, `css/styles.css`, utilidades y tests iniciales) | Commit `e952969` |
| 2026-12-18 | `SM` | Creación del tablero en GitHub Projects y enlace en `README.md` | Commit `cb5d7ee` · [Project #6](https://github.com/users/Sulfuracion/projects/6) |
| 2026-12-18 | `PO` | Redacción, criterios de aceptación, estimación y priorización MoSCoW de HU1–HU8 | Issues [`#1`](https://github.com/Sulfuracion/notacalc/issues/1)–[`#8`](https://github.com/Sulfuracion/notacalc/issues/8) |
| 2026-12-18 | `SM` | Apertura del issue de seguimiento de dailies del Sprint 1 | Issue [`#9`](https://github.com/Sulfuracion/notacalc/issues/9) |
| 2026-12-18 → 12-19 | `Dev` | Implementación de HU1 (evaluaciones, validaciones y 15 tests unitarios) | Rama `hu1-evaluaciones` · Commit `0d9f1e4` · PR [`#10`](https://github.com/Sulfuracion/notacalc/pull/10) |
| 2026-12-19 | `Dev` | Implementación de HU2 (media ponderada y nota acumulada al instante, 21 tests) | Rama `hu2-media-ponderada` · Commit `87a1774` · PR [`#11`](https://github.com/Sulfuracion/notacalc/pull/11) |
| 2026-12-19 | `Dev` | Implementación de HU3 (suma de pesos, tolerancia decimal y aviso, 26 tests) | Rama `hu3-aviso-pesos` · Commit `a477a43` · PR [`#12`](https://github.com/Sulfuracion/notacalc/pull/12) |
| 2026-12-19 | `Dev` | Implementación de HU4 (nota necesaria para aprobar, `redondearArriba` y estados, 35 tests) | Rama `hu4-nota-necesaria` · Commit `107ca72` · PR [`#13`](https://github.com/Sulfuracion/notacalc/pull/13) |
| 2026-12-20 | `Dev` | Verificación en GitHub Pages, actualización de `README.md` y release `v0.1` | Rama `hu5-url-publica` · Commit `4b94caa` · PR [`#14`](https://github.com/Sulfuracion/notacalc/pull/14) · Release [`v0.1`](https://github.com/Sulfuracion/notacalc/releases/tag/v0.1) |
| 2026-12-20 | `SM` / `PO` | Documentación de riesgos y comunicación en `README.md` y redacción de actas del Sprint 1 | `docs/sprint-1/planning.md`, `review.md`, `retro.md`, `planning-siguiente-sprint.md` |
| 2026-12-20 | `SM` / `Dev` | Publicación de la daily en `#9`, actualización de checklists en issues `#1`–`#5` y PRs `#10`–`#14`, verificación visual en GitHub Pages y capturas de evidencia | [Comentario en `#9`](https://github.com/Sulfuracion/notacalc/issues/9#issuecomment-7887101199) · `docs/entregables/capturas/` |
| `[Completar]` | `SM` | Envío de convocatorias a `dseto@ubu.es` y recopilación de feedback/grabaciones | `[Adjuntar capturas]` |
