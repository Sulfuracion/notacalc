# Hito 2 · Informe individual (NotaCalc)

- **Estudiante:** David Guijo Muñoz (`Sulfuracion`)
- **Asignatura:** Gestión de proyectos · Grado en Ingeniería Informática, 3.er curso (online) · Universidad de Burgos
- **Proyecto / Repositorio:** NotaCalc — https://github.com/Sulfuracion/notacalc
- **Aplicación publicada:** https://sulfuracion.github.io/notacalc/
- **Fecha:** 20 de diciembre de 2026

---

## 1. Aportación al proyecto (evidencias por rol)

Al desarrollarse la actividad de forma individual, mi aportación cubre los tres roles de Scrum, intentando mantenerlos diferenciados mediante etiquetas (`PO`, `SM`, `Dev`) y artefactos trazables en GitHub:

### Como Product Owner (`PO`)
- Definí el Product Goal y el alcance MVP del Sprint 1 (`v0.1`), evitando sobrecargar la primera iteración.
- Redacté las **8 historias de usuario** del Product Backlog ([`#1`](https://github.com/Sulfuracion/notacalc/issues/1)–[`#8`](https://github.com/Sulfuracion/notacalc/issues/8)) con formato «Como… quiero… para…», criterios de aceptación comprobables, estimación relativa en story points (referencia `HU2 = 2 SP`) y prioridad MoSCoW.
- Prioricé las 5 historias `Must` (`11 SP`) para el Sprint 1 y reservé las `Should`/`Could` (`HU6`–`HU8`, `7 SP`) para el Sprint 2.

### Como Scrum Master (`SM`)
- Configuré el marco de trabajo en el repositorio: plantillas de historias, feedback, pull requests (con *Definition of Done*) y las 5 plantillas de eventos en `docs/plantillas/`.
- Creé y enlacé el tablero de [GitHub Projects](https://github.com/users/Sulfuracion/projects/6) y el issue [`#9 · Sprint 1 · Dailies`](https://github.com/Sulfuracion/notacalc/issues/9).
- Documenté las actas del Sprint 1 (`planning.md`, `review.md`, `retro.md` y `planning-siguiente-sprint.md`), identifiqué riesgos propios de trabajar en solitario (mezcla de roles, falta de revisión por pares, concentración temporal) y definí acciones de mejora medibles para el Sprint 2.
- En el Sprint 1 no se enviaron convocatorias a `dseto@ubu.es`; el seguimiento se realizó de forma asíncrona en el repositorio (actas e issue `#9`).

### Como Developer (`Dev`)
- Construí una base sencilla y mantenible en HTML/CSS/JS sin backend ni dependencias innecesarias, cuidando la seguridad (validación estricta, uso exclusivo de `textContent` sin `innerHTML` y `Content-Security-Policy`).
- Desarrollé las 5 historias del Sprint 1 en ramas independientes (`hu1-evaluaciones` a `hu5-url-publica`) integradas mediante las PRs [`#10`](https://github.com/Sulfuracion/notacalc/pull/10)–[`#14`](https://github.com/Sulfuracion/notacalc/pull/14).
- Separé la lógica de negocio como funciones puras en `js/calc.js` y creé **35 tests unitarios** con Vitest (`tests/calc.test.js`), todos en verde en local y en CI de GitHub Actions (`ci.yml`), resolviendo casos límite reales como la tolerancia decimal en pesos (`33,33 + 33,33 + 33,34`) y el redondeo hacia arriba (`redondearArriba`).
- Verifiqué el despliegue continuo en GitHub Pages y publiqué la release [`v0.1 · MVP`](https://github.com/Sulfuracion/notacalc/releases/tag/v0.1).

---

## 2. Reflexiones personales sobre el proceso

### Lo que más me ha aportado
- **Descomponer en historias pequeñas con criterios claros cambia cómo se programa:** antes de escribir código en `HU1`–`HU4` ya sabía qué casos límite tenía que cubrir (`0` como nota válida, pesos que no suman 100 %, aprobado asegurado vs. imposible). Eso hizo que cada PR fuera pequeña, enfocada y fácil de validar.
- **Automatizar la Definition of Done da tranquilidad real:** tener GitHub Actions ejecutando los 35 tests en cada PR y desplegando en Pages convierte la calidad en un criterio objetivo y repetible, no en una sensación subjetiva.
- **Separar `calc.js` de `app.js` fue un acierto:** poder probar toda la matemática y la validación sin depender del DOM facilitó iterar rápido sin miedo a romper historias anteriores.

### Lo que me ha costado y mis autocríticas honestas
- **Simular Scrum en solitario tiene un límite evidente:** cuando no hay otras personas, la *Daily Scrum* y la negociación entre `PO` y `Dev` pierden fricción real. Si yo mismo defino el criterio de aceptación y yo mismo lo pruebo, existe el riesgo de no cuestionar mis propias suposiciones.
- **No distribuí bien el tiempo ni la documentación en vivo:** toda la implementación del Sprint 1 se concentró entre el 18 y el 20 de diciembre (~2 días) en vez de repartirse a lo largo de la semana, dejé sin usar en su momento el issue `#9` de dailies y fusioné varias PRs sin actualizar todas sus casillas posteriores al merge. Es exactamente el tipo de fallo de disciplina que una retrospectiva honesta debería sacar a la luz.
- **No convoqué al profesor (`dseto@ubu.es`) a ninguna reunión del Sprint 1:** aunque el enunciado lo pide expresamente, llevé todo el sprint de forma asíncrona en GitHub. Es una carencia clara que me impidió recibir feedback externo durante la Review y que corregiría en el Sprint 2 enviando convocatoria previa para la Sprint Review y el Planning.
- **Desvío de estimación (`14 h` estimadas frente a `21 h` reales, `+50 %`):** recogen el esfuerzo total del Sprint 1 (incluido trabajo previo de diseño y pruebas en local antes de subir cada rama). Sin consenso de equipo subestimé los casos límite, las pruebas unitarias y el tiempo de despliegue y documentación; al recalibrar a ~`1,9 h/SP`, los `7 SP` del Sprint 2 se planifican de forma más realista (`13–14 h`).
- **Experiencia previa y alcance técnico:** contar con base previa en JavaScript, DOM, Git y Vitest (proyecto de fin de ciclo de DAM) facilitó elegir un stack ligero sin frameworks y centrarme en la metodología Scrum, aunque incluso con esa base la estimación inicial (14 h) se quedó corta al sumar casos límite, 35 tests y documentación.

### Qué me llevo para un equipo real de 5–9 personas
- En un equipo real, la base montada aquí (issues con plantilla, tablero compartido, ramas por historia, PRs revisables, CI automático y actas ligeras en Markdown) escalaría muy bien y evitaría discusiones innecesarias sobre «cuándo está terminada una tarea».
- Las **dudas y bloqueos** que en solitario resolví en silencio serían en grupo el corazón de la *Daily Scrum* y de las revisiones de código (`code review`), donde una segunda mirada detecta errores y mejora la calidad del producto.
- La experiencia también me deja claro que **la herramienta no sustituye al hábito**: tener plantillas excelentes y un tablero configurado no sirve si no se actualiza en el día a día.

---

## 3. Autoevaluación rápida frente al Hito 2

- **Participación y proactividad:** iniciativa completa en diseño, desarrollo, pruebas, CI/CD, despliegue y trazabilidad en GitHub; como punto de mejora queda no haber convocado a `dseto@ubu.es` a las reuniones síncronas del Sprint 1.
- **Actitud de mejora:** identificación transparente de las carencias reales del Sprint 1 (duración real, dailies sin comentar, checklist de PRs y ausencia de equipo) con acciones concretas para el Sprint 2.
