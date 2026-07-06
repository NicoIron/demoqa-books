# Automatización web - demoqa.com/books

Suite de automatización con **Playwright + TypeScript**, BDD en **Gherkin** (Cucumber vía
`playwright-bdd`) y **Page Object Model**, sobre `https://demoqa.com/books`.

## Estructura del proyecto

```
├── config/environment.ts        # Configuración por ambiente (TEST_ENV)
├── pages/                       # Page Object Model
│   ├── LoginPage.ts
│   ├── ProfilePage.ts
│   └── BooksPage.ts
├── features/
│   ├── login.feature            # Escenarios Gherkin de login
│   ├── bookSearch.feature        # Escenarios Gherkin de búsqueda
│   └── step_definitions/        # Implementación de los steps
├── test-data/users.json         # Datos de prueba (usuario válido/inválido, keywords)
├── docs/FEASIBILITY-NEW-USER.md # Estudio de factibilidad de "New User"
├── playwright.config.ts
└── reports/                     # Reportes generados tras cada ejecución
```

## Requisitos previos
- Node.js 18 o superior
- npm 9 o superior

## Instalación

```bash
npm install
npx playwright install --with-deps chromium
```

## Datos de prueba (precondición)

El escenario "Login exitoso" requiere un usuario **previamente creado** en
`https://demoqa.com/register`. El usuario de prueba ya utilizado en esta suite es:

- **Usuario:** `nicoNov`
- **Contraseña:** definida en `test-data/users.json` (`validUser.password`)

Si quieres usar tu propio usuario:
1. Ve a `https://demoqa.com/register` y crea una cuenta.
2. Actualiza `validUser.username` y `validUser.password` en `test-data/users.json`
   con esos datos.

> Nota: la creación de usuarios no está automatizada intencionalmente.
> Ver justificación en `docs/FEASIBILITY-NEW-USER.md`.

## Ejecución de pruebas

```bash
# Ejecutar toda la suite (ambiente por defecto: qa)
npm run test:bdd

# Ejecutar contra un ambiente específico
npm run test:qa
npm run test:staging

# Ver el reporte HTML de Playwright
npm run report
```

> **Nota sobre estabilidad:** `demoqa.com` es un sitio demo público y en ocasiones
> responde con lentitud o inconsistencia bajo pruebas automatizadas concurrentes.
> Si algún escenario falla de forma aislada, se recomienda reintentar con:
> `npx playwright test --workers=1 --grep @login`

## Reportes y evidencias
Tras cada ejecución se generan automáticamente en `reports/`:
- `html-report/` — reporte HTML interactivo de Playwright (incluye capturas y video
  en fallos, y trazas para depuración). Se abre con `npm run report`.
- `results.json` — resultado en formato JSON.
- `cucumber-report.html` — reporte en formato Cucumber/Gherkin.

## Buenas prácticas aplicadas
- **Page Object Model**: los steps no conocen selectores, solo interactúan con las
  páginas a través de métodos de negocio.
- **Sincronización basada en estado**, no en `sleep()` fijos: se usan `waitFor`,
  `waitForURL` y los timeouts propios de Playwright (`expect().toBeVisible()`, etc.).
- **Configuración por ambiente** desacoplada del código de pruebas (`TEST_ENV`).
- **Datos de prueba externalizados** en `test-data/users.json`.
- **Evidencias automáticas**: screenshot, video y trace solo en fallos, para no
  penalizar el tiempo de ejecución de las pruebas que pasan.

## Escenarios cubiertos

| # | Escenario | Feature |
|---|-----------|---------|
| 1 | Login exitoso con usuario válido previamente creado | `login.feature` |
| 2 | Login fallido con credenciales inválidas | `login.feature` |
| 3 | Búsqueda de libro con palabra clave existente ("Git Pocket Guide") | `bookSearch.feature` |
| 4 | Búsqueda de libro con palabra clave inexistente | `bookSearch.feature` |
| 5 | Estudio de factibilidad para "New User" | `docs/FEASIBILITY-NEW-USER.md` (no automatizado, ver justificación) |