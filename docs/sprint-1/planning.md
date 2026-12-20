# Sprint Planning · Sprint 1

- **Fecha y hora:** 2026-12-18 · `[Completar: hora exacta de la sesión]`
- **Duración real** (timebox: 1 h): `[Completar: duración real]`
- **Asistentes:** David Guijo Muñoz (`PO`, `SM`, `Dev`) · `[Completar: convocatoria enviada a dseto@ubu.es]`
- **Grabación:** `[Completar: enlace a la grabación en Teams/Meet o indicar si no se grabó]`

> Nota sobre la modalidad: el equipo está compuesto por una sola persona, por lo que cada bloque del planning declara explícitamente el rol activo para evitar mezclar prioridades de producto, facilitación y ejecución técnica.

## 1. Por qué · rol activo: PO

**Sprint Goal:** Publicar una primera versión funcional de NotaCalc (`v0.1 · MVP`) en una URL pública donde un estudiante pueda añadir asignaturas y evaluaciones, ver su media ponderada al instante, recibir un aviso si los pesos no suman 100 % y saber qué nota necesita para aprobar.

## 2. Qué · rol activo: PO y Dev

| Historia | SP | Por qué entra en este sprint |
| --- | --- | --- |
| [#1](https://github.com/Sulfuracion/notacalc/issues/1) HU1: Añadir asignaturas y evaluaciones con su peso | 3 | `Must`. Sin alta, edición y validación de evaluaciones no hay datos sobre los que calcular. |
| [#2](https://github.com/Sulfuracion/notacalc/issues/2) HU2: Ver la media ponderada al instante | 2 | `Must` (historia de referencia = 2 SP). Es la funcionalidad principal del Product Goal. |
| [#3](https://github.com/Sulfuracion/notacalc/issues/3) HU3: Aviso si los pesos no suman 100 % | 2 | `Must`. Evita errores de cálculo por pesos mal copiados desde la guía docente. |
| [#4](https://github.com/Sulfuracion/notacalc/issues/4) HU4: Saber qué nota necesito para aprobar | 3 | `Must`. Aporta el valor diferenciador del MVP para priorizar el esfuerzo de estudio. |
| [#5](https://github.com/Sulfuracion/notacalc/issues/5) HU5: Acceder a la app desde una URL pública | 1 | `Must`. Cierra el incremento con despliegue real en GitHub Pages y release `v0.1`. |

- **Horas disponibles en el sprint:** `[Completar: horas previstas para la semana del sprint]`
- **Margen reservado (20 %):** `[Completar: 20 % de las horas disponibles]`
- **Story points comprometidos:** 11 SP (5 historias `Must`; HU6–HU8 quedan en el Product Backlog para el Sprint 2)

## 3. Cómo · rol activo: Dev

Partiendo de la base preparada antes del Sprint 1 (`index.html`, `css/styles.css`, alta/baja de asignaturas, `parseNumero`, `validarNombre`, `redondear` y `formatear` con sus tests), las historias se ejecutan de forma secuencial para respetar sus dependencias funcionales:

1. **Base** (commits `bfa3c96` y `e952969`): estructura inicial, estilos, CI en `.github/workflows/ci.yml` y utilidades comunes.
2. **HU1 (`#1`, rama `hu1-evaluaciones`):** validaciones `validarPeso` y `validarNota` en `js/calc.js`, formulario de evaluaciones, tabla con nota editable en línea y eliminación, sanitizando toda salida con `textContent`, y tests unitarios.
3. **HU2 (`#2`, rama `hu2-media-ponderada`):** depende de HU1. Funciones puras `mediaPonderada` y `notaAcumulada`, actualización instantánea sin perder el foco del campo editado y tests unitarios.
4. **HU3 (`#3`, rama `hu3-aviso-pesos`):** depende de HU1 y HU2. Funciones `sumaPesos`, `pesosSuman100` (con tolerancia decimal) y `diferenciaPesos`, ocultando la nota acumulada mientras la suma no sea 100 %, y tests unitarios.
5. **HU4 (`#4`, rama `hu4-nota-necesaria`):** depende de HU2 y HU3. Funciones `pesoPendiente`, `redondearArriba` y `notaNecesaria` cubriendo los estados `pesos-invalidos`, `aprobada`, `suspensa`, `asegurada`, `imposible` y `posible`, y tests unitarios.
6. **HU5 (`#5`, rama `hu5-url-publica`):** depende de HU1–HU4. Verificar rutas relativas y `Content-Security-Policy` bajo `/notacalc/` en GitHub Pages, actualizar `README.md` con la URL pública y crear la etiqueta/release `v0.1`.

## Riesgos de este sprint · rol activo: SM

| Riesgo | Qué haré si ocurre |
| --- | --- |
| Mezcla de roles (`PO`, `SM`, `Dev`) al trabajar una sola persona | Declarar el rol activo al iniciar cada sesión y etiquetar issues, actas y PRs con `PO`, `SM` o `Dev`. |
| Compresión del calendario respecto a un sprint de 1 semana | Priorizar exclusivamente historias `Must`, mantener la base simple sin dependencias pesadas y dejar constancia en la retrospectiva. |
| Errores de coma flotante al sumar pesos decimales (p. ej. `33,33 + 33,33 + 33,34`) o al redondear notas | Usar tolerancias explícitas (`TOLERANCIA_PESOS`, `TOLERANCIA_NOTA`), `redondearArriba` y cubrir casos límite con tests unitarios en `tests/calc.test.js`. |
| Fallos de rutas o bloqueos de `Content-Security-Policy` al publicar bajo `/notacalc/` | Usar rutas relativas, verificar la app publicada en GitHub Pages sin errores de consola y mantener `.nojekyll` en la raíz. |

## Acuerdos

- Una rama por historia desde `main` con el formato `hu<número>-<descripción>`.
- Toda historia entra en `main` mediante pull request usando `.github/pull_request_template.md`, con `Closes #<número>` y el check `test` de GitHub Actions en verde.
- Ninguna entrada del usuario se renderiza con `innerHTML`; se valida en `js/calc.js` y se muestra con `textContent`.
- Las dailies del sprint se registran como comentarios en el issue [#9 · Sprint 1 · Dailies](https://github.com/Sulfuracion/notacalc/issues/9) usando `docs/plantillas/daily.md`.
- El tablero de referencia es el [GitHub Project del proyecto](https://github.com/users/Sulfuracion/projects/6).
