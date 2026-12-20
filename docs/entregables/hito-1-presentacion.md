# Hito 1 · Guion de presentación (Portada + 10 diapositivas)

> Borrador estructurado para trasladar directamente a PowerPoint / Google Slides / Canva. Cumple el límite del enunciado: **máximo 10 diapositivas excluyendo la portada**. Cada diapositiva indica entre paréntesis el criterio de evaluación de la rúbrica que cubre.

---

## Portada *(no cuenta en el límite de 10 diapositivas)*

- **Título:** Gestión ágil de un proyecto software — **NotaCalc**
- **Subtítulo:** Propuesta de organización Scrum y plan de herramientas (Hito 1)
- **Asignatura:** Gestión de proyectos · Grado en Ingeniería Informática, 3.er curso (online) · Universidad de Burgos
- **Autor:** David Guijo Muñoz (`Sulfuracion`)
- **Repositorio:** https://github.com/Sulfuracion/notacalc
- **Tablero del proyecto:** https://github.com/users/Sulfuracion/projects/6
- **Fecha:** `[Completar: fecha de entrega del Hito 1]`

---

## Diapositiva 1 · Presentación del equipo Scrum *(10 %)*

- **Modalidad real y transparente:** equipo individual formado por **1 componente** (David Guijo Muñoz).
- **Constancia sobre el requisito del enunciado:** el enunciado plantea equipos de 5 a 9 personas con un único rol por miembro; al trabajar en solitario, se mantiene la separación conceptual de los **tres roles de Scrum** en vez de omitirlos:
  - **Product Owner (`PO`):** define el Product Goal, gestiona y prioriza el Product Backlog (MoSCoW) y valida criterios de aceptación.
  - **Scrum Master (`SM`):** vela por el proceso Scrum, facilita eventos, gestiona riesgos y mantiene el tablero y las actas.
  - **Developer (`Dev`):** estima técnicamente, diseña, implementa, prueba con Vitest y publica incrementos.

---

## Diapositiva 2 · Justificación de la elección y separación de roles *(10 %)*

- **Por qué no basta con "hacerlo todo a la vez":** en solitario es fácil mezclar decisiones de alcance (`PO`) con prisas técnicas (`Dev`) o saltarse la mejora del proceso (`SM`).
- **Protocolo de separación aplicado:**
  - Cada sesión de trabajo empieza declarando explícitamente el **rol activo**.
  - Cada issue, acta, comentario o pull request lleva la etiqueta **`PO`**, **`SM`** o **`Dev`** en GitHub.
  - Los cambios de alcance solo se deciden desde `PO` (issues `historia`), los impedimentos y retrospectivas desde `SM` (p. ej. issue `#9`), y la implementación y pruebas desde `Dev` (ramas `huN-...` y PRs).
- **Ventaja:** trazabilidad completa en GitHub de desde qué perspectiva se tomó cada decisión.

---

## Diapositiva 3 · Propuesta del proyecto software: NotaCalc *(10 %)*

- **Problema:** los estudiantes suelen calcular su media ponderada y qué nota necesitan para aprobar con hojas de cálculo manuales o calculadoras genéricas, propensas a errores de pesos.
- **Product Goal:** *«Que un estudiante sepa en segundos su media y qué nota necesita para aprobar.»*
- **Alcance MVP (Sprint 1, `v0.1`):**
  - Alta/edición/baja de asignaturas y evaluaciones con validación (`HU1`).
  - Media ponderada y nota acumulada al instante (`HU2`).
  - Aviso si los pesos no suman 100 % con tolerancia decimal (`HU3`).
  - Nota media necesaria en lo pendiente para aprobar (`HU4`).
  - Publicación en URL pública sin instalación (`HU5`).
- **Stack ligero y privado:** HTML5 + CSS3 + JavaScript modular (sin backend ni cuentas), Vitest para tests unitarios y despliegue estático en GitHub Pages con `Content-Security-Policy` restrictiva.
- **Evolución prevista (Sprint 2):** persistencia en `localStorage` (`HU6`), diseño móvil a 360 px (`HU7`) y exportar/importar JSON (`HU8`).

---

## Diapositiva 4 · Propuesta de organización del trabajo *(10 %)*

- **Cadencia iterativa:** sprints de **1 semana** orientados a publicar un incremento funcional verificable al final de cada iteración.
- **Eventos planificados y timeboxes:**
  1. **Sprint Planning** (`1 h`): *Por qué* (Sprint Goal), *Qué* (selección del backlog) y *Cómo* (desglose técnico y riesgos).
  2. **Daily Scrum** (`10 min`): seguimiento estructurado con la plantilla `docs/plantillas/daily.md` en el issue de dailies.
  3. **Sprint Review** (`30 min`): demo del incremento publicado y recogida de feedback (invitación a `dseto@ubu.es`).
  4. **Retrospectiva** (`30 min`): formato *Start / Stop / Continue* + contraste estimado frente a real + acciones medibles.
  5. **Planning del siguiente sprint** (`30 min`): reordenación del backlog con velocidad real y feedback.
- **Flujo de una historia (`hu<N>-<desc>`):** rama desde `main` → desarrollo + tests → Pull Request con `Closes #<N>` y checklist DoD → CI en verde → fusión → despliegue automático en GitHub Pages.

---

## Diapositiva 5 · Relación con el modelo Scrum y adaptaciones *(10 %)*

| Elemento Scrum | Aplicación en NotaCalc | Justificación de la adaptación |
| --- | --- | --- |
| Roles (`PO`, `SM`, `Dev`) | Rol activo declarado y etiquetado por sesión/artefacto | Mantiene la disciplina de Scrum cuando solo hay 1 integrante |
| Product Backlog | Issues `historia` ordenados + priorización MoSCoW | Da criterios objetivos (`Must` para MVP, `Should`/`Could` para evolución) |
| Estimación | Story Points relativos (referencia: **`HU2 = 2 SP`**) | Evita estimaciones absolutas rígidas sin histórico previo |
| Daily Scrum | Comentarios escritos en el issue `Sprint N · Dailies` | Sustituye la reunión oral diaria en un equipo individual sin perder inspección |
| Definition of Done | Checklist de PR + 35 tests Vitest + check `test` en CI + verificación en Pages | Compensa la ausencia de revisión por pares con controles automáticos |
| Product Goal / Incremento | `README.md` + releases (`v0.1`) y GitHub Pages | Garantiza un incremento potencialmente entregable y accesible en cada sprint |

---

## Diapositiva 6 · Identificación de obstáculos/riesgos y mitigaciones *(10 %)*

| Riesgo / obstáculo | Impacto | Medida de mitigación |
| --- | --- | --- |
| Mezcla de roles (`PO`/`SM`/`Dev`) | Cambios de alcance improvisados o sesgo | Declarar rol activo al inicio y etiquetar todo issue, PR y acta |
| Falta de revisión por pares | Bugs lógicos o regresiones no detectadas | Tests unitarios en `js/calc.js`, CI obligatorio en PR y checklist DoD |
| Ausencia de feedback externo real | Desviarse de lo que necesita el estudiante | Invitar a `dseto@ubu.es` a la Review y recoger feedback con `.github/ISSUE_TEMPLATE/feedback.md` |
| Estimación sin consenso / compresión de plazos | Acumular trabajo al final del sprint | Historia de referencia (`HU2 = 2 SP`), margen del 20 % y revisión estimado vs. real en retro |
| Errores de coma flotante en pesos/notas | Avisos falsos (p. ej. `33,33+33,33+33,34`) o redondeo insuficiente | Tolerancias explícitas (`TOLERANCIA_PESOS`, `TOLERANCIA_NOTA`) y `redondearArriba` con tests |
| Fallos de despliegue o seguridad en navegador | App rota en `/notacalc/` o inyección HTML | Rutas relativas, `.nojekyll`, `textContent` (sin `innerHTML`) y `Content-Security-Policy` |

---

## Diapositiva 7 · Selección de herramientas *(10 %)*

Las tres categorías mínimas exigidas por el enunciado quedan cubiertas con herramientas gratuitas e integradas:

1. **Colaboración y comunicación:**
   - *Microsoft Teams / Google Meet:* reuniones síncronas (Sprint Planning, Review, Retrospectiva, Planning Sprint 2) y convocatoria al profesor (`dseto@ubu.es`).
   - *Comentarios en GitHub Issues y PRs:* comunicación asíncrona, dailies y trazabilidad de decisiones.
2. **Seguimiento ágil (backlog, sprints, tablero):**
   - *GitHub Projects (tabla y tablero):* ordenación del Product Backlog, iteración del Sprint Backlog y flujo de estados.
   - *GitHub Issues + plantillas:* historias de usuario (`historia-de-usuario.md`), feedback (`feedback.md`) y seguimiento de dailies.
3. **Repositorio colaborativo, automatización y despliegue:**
   - *Git + GitHub:* control de versiones, ramas por historia y Pull Requests.
   - *GitHub Actions (CI) + Vitest:* ejecución automática de tests unitarios en cada PR y push a `main`.
   - *GitHub Pages:* publicación continua de cada incremento en https://sulfuracion.github.io/notacalc/.

---

## Diapositiva 8 · Relación de herramientas con los elementos de Scrum (1/2) *(20 %)*

*Matriz completa de mapeo entre el marco Scrum y el ecosistema elegido:*

| Elemento Scrum | Herramienta principal | Cómo se materializa |
| --- | --- | --- |
| **Product Backlog** | GitHub Issues + Project (vista tabla) | Issues con etiqueta `historia`, criterios de aceptación, SP y MoSCoW ordenados |
| **Sprint Backlog** | GitHub Project (vista tablero / iteración) | Historias del sprint actual moviéndose por columnas hasta «Hecho» |
| **Product Goal / Sprint Goal** | `README.md` + iteración del Project | Objetivos visibles y compartidos junto al estado real de la versión |
| **Roles (`PO`, `SM`, `Dev`)** | Etiquetas de GitHub | Etiquetas `PO`, `SM` y `Dev` en issues, actas y PRs |
| **Sprint Planning** | Teams/Meet + Markdown en repo | Sesión convocada + acta en `docs/sprint-N/planning.md` |
| **Daily Scrum** | GitHub Issues | Comentarios fechados en «Sprint N · Dailies» con `docs/plantillas/daily.md` |

---

## Diapositiva 9 · Relación de herramientas con los elementos de Scrum (2/2) *(20 %)*

| Elemento Scrum | Herramienta principal | Cómo se materializa |
| --- | --- | --- |
| **Sprint Review** | Teams/Meet + GitHub Pages + Issues | Demo de la URL pública + acta `review.md` + issues con etiqueta `feedback` |
| **Retrospectiva** | Teams/Meet + Markdown en repo | Acta `docs/sprint-N/retro.md` (*Start/Stop/Continue* y velocidad) |
| **Planning siguiente sprint** | Teams/Meet + Project + Markdown | Acta `planning-siguiente-sprint.md` y reordenación del backlog |
| **Incremento** | GitHub Releases + GitHub Pages | Tag/release (p. ej. `v0.1`) y versión pública desplegada automáticamente |
| **Definition of Done** | PR template + GitHub Actions + Vitest | Checklist `.github/pull_request_template.md` y check `test` obligatorio |

- **Ventaja de centralizar en GitHub:** trazabilidad automática de principio a fin (`Issue #N` → `rama huN-...` → `PR #M` → `CI verde` → `merge main` → `Pages` → `Release`).

---

## Diapositiva 10 · Plan del Sprint 1 y criterios de éxito *(Síntesis y cierre)*

- **Sprint Goal del Sprint 1 (`v0.1 · MVP`):** publicar NotaCalc con alta de evaluaciones, media ponderada instantánea, aviso de pesos ≠ 100 % y nota necesaria para aprobar.
- **Compromiso inicial (11 SP, 5 historias `Must`):**
  - `#1` HU1 Evaluaciones con peso y nota (`3 SP`) → `#2` HU2 Media ponderada (`2 SP`) → `#3` HU3 Aviso pesos (`2 SP`) → `#4` HU4 Nota necesaria (`3 SP`) → `#5` HU5 URL pública (`1 SP`).
- **Backlog reservado para Sprint 2 (7 SP):** HU6 `localStorage` (`2 SP`), HU7 móvil (`2 SP`), HU8 JSON (`3 SP`).
- **Criterios de éxito del proyecto:** incremento `v0.1` funcional en GitHub Pages, 100 % de tests en verde en CI, actas y dailies documentadas, y convocatoria enviada a `dseto@ubu.es` para los eventos planificados.
