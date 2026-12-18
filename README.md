# NotaCalc

Calculadora web de notas ponderadas. Práctica de gestión ágil con Scrum de la asignatura Gestión de proyectos (Grado en Ingeniería Informática, 3er curso online).

- **Aplicación publicada:** pendiente (HU5)
- **Tablero del proyecto (Product Backlog y sprints):** https://github.com/users/Sulfuracion/projects/NUMERO

## Product Goal

Que un estudiante sepa en segundos su media y qué nota necesita para aprobar.

## Sprint actual

_El Sprint Goal se escribe aquí durante el Sprint Planning._

## Punto de partida del Sprint 1

Antes del Sprint 1 se preparó una base del proyecto: la página y sus estilos, el alta y la baja de asignaturas, y las utilidades de entrada y redondeo con sus tests. Las evaluaciones y todos los cálculos se desarrollan durante el sprint, historia a historia.

## Cómo ejecutarla en local

Hace falta Node.js 22.12 o superior.

```bash
npm install
npm run dev    # abre la aplicación en http://localhost:5173
npm test       # ejecuta los tests con Vitest
```

## Estructura del repositorio

```text
index.html                 Página única de la aplicación
css/styles.css             Estilos
js/calc.js                 Fórmulas y validaciones (funciones puras, con tests)
js/app.js                  Interfaz: formularios, tabla y resumen
tests/calc.test.js         Tests unitarios de cada fórmula
docs/plantillas/           Plantillas fijas de las actas de Scrum
docs/sprint-N/             Actas rellenadas de cada sprint
.github/workflows/ci.yml   Tests automáticos en cada pull request
.github/                   Plantillas de pull request y de issues
```

## Cómo se trabaja: Scrum con una sola persona

El equipo es una sola persona que asume las tres responsabilidades de Scrum. Para no mezclarlas, cada sesión de trabajo empieza declarando el rol activo, y cada issue, comentario, acta o pull request lleva la etiqueta **PO**, **SM** o **Dev**.

| Elemento de Scrum | Dónde está |
| --- | --- |
| Product Backlog | Issues con la etiqueta `historia`, ordenadas en la vista de tabla del Project |
| Sprint Backlog | Iteración del sprint en la vista de tablero del Project |
| Product Goal y Sprint Goal | Este README y la iteración del Project |
| Sprint Planning | Acta en `docs/sprint-N/planning.md` |
| Daily Scrum | Un comentario por día en el issue «Sprint N · Dailies» |
| Sprint Review | Acta en `docs/sprint-N/review.md` y feedback en issues con la etiqueta `feedback` |
| Retrospectiva | `docs/sprint-N/retro.md` |
| Incremento | Releases del repositorio y versión publicada en GitHub Pages |
| Definition of Done | Checklist de la plantilla de pull request y check `test` de GitHub Actions |

### Flujo de una historia

1. Se crea una rama desde `main` con el nombre `hu<número>-<descripción>`.
2. Se abre una pull request con «Closes #número» y la checklist de la Definition of Done.
3. GitHub Actions ejecuta los tests. Sin el check `test` en verde no se fusiona.
4. Al fusionar en `main`, GitHub Pages publica la nueva versión.

### Definition of Done

- Cumple los criterios de aceptación de la historia.
- Cada fórmula o validación tiene tests, y los tests pasan en CI.
- Pull request con la checklist completa.
- Versión publicada en GitHub Pages y comprobada.

## Seguridad y privacidad

- No hay servidor, cuentas ni base de datos: los datos no salen del navegador.
- Todas las entradas se validan antes de usarse (rangos, longitud y formato numérico).
- El texto del usuario se muestra con `textContent`, nunca con `innerHTML`.
- La página define una Content Security Policy que solo permite recursos del propio sitio.
