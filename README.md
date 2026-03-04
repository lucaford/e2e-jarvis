# 🤖 E2E Testing Agent

> Tu compañero de testing que escribe tests automáticamente

Un agente de IA que aprende tu proyecto, lee lo que quieres probar, y genera tests E2E completos usando Playwright. No más escribir tests manualmente.

---

## ¿Qué hace esto?

Imagina tener un QA Engineer experto que:
- 🧠 Analiza tu código y entiende cómo funciona
- 💬 Lee descripciones simples de lo que quieres probar
- 🤔 Propone tests comprensivos (happy path, errores, edge cases)
- ✍️ Escribe tests completos y mantenibles
- 🏃 Los ejecuta y te muestra los resultados
- 📚 Aprende de tu proyecto con cada test

**Eso es este agente.**

---

## Instalación Rápida

```bash
# 1. Clona esta carpeta a tu proyecto
git clone git@github.com:lucaford/e2e-jarvis.git

# 2. Instala dependencias
cd /tu-proyecto/e2e-testing
npm install
npx playwright install

# 3. ¡Listo! Ya puedes usar el agente
```

---

## Cómo Usarlo

### Primera Vez: Deja que el agente aprenda tu proyecto

Abre OpenCode en tu proyecto y dile:

```
"Analiza el proyecto para testing"
```

o más específico:

```
"Bootstrap e2e testing"
```

El agente va a:
- Detectar qué framework usas (React, Vue, etc.)
- Mapear todos tus componentes
- Entender la estructura de tu app
- Guardar todo en `.context/` para futuras veces

**Esto solo se hace una vez** (o cuando cambies mucho la estructura del proyecto).

---

### Flujo de Trabajo Diario

#### 1️⃣ Escribe una spec simple

Crea un archivo en `test-specs/`:

```bash
test-specs/
└── login-feature.md
```

**Opción A - Modo Autónomo (recomendado):**

Usa el template `_template-v2.md`. Solo escribes:
- Qué hace la feature
- El flujo del usuario
- Criterios de aceptación

```markdown
---
feature: Login
app-path: ../
format: v2.0-autonomous
---

## Contexto
Los usuarios pueden loguearse con email y password.

## User Journey
1. Usuario ingresa email
2. Usuario ingresa password
3. Usuario hace click en "Login"
4. Si es válido → Dashboard
5. Si es inválido → Error

## Criterios de Aceptación
- [ ] Mostrar error si email vacío
- [ ] Mostrar error si password vacío
- [ ] Mostrar error si credenciales inválidas
- [ ] Redirigir a /dashboard si login exitoso
```

**El agente propone qué tests hacer.** Tú solo apruebas.

---

**Opción B - Modo Manual:**

Usa el template `_template.md`. Escribes los test cases detallados:

```markdown
## Test Cases

### TC-001: Login exitoso
**Given:** Usuario con credenciales válidas
**When:** Completa el form y hace submit
**Then:** Es redirigido a /dashboard
```

**El agente implementa lo que escribiste.**

---

#### 2️⃣ Dile al agente que genere los tests

En OpenCode:

```
"Analiza y crea tests para login"
```

El agente va a:
1. Leer tu spec
2. **[Si es v2.0]** Analizar los componentes y proponerte tests
3. **[Si es v2.0]** Preguntarte si los apruebas o quieres cambios
4. Generar el Page Object (`LoginPage`)
5. Generar el archivo de tests (`login.spec.ts`)
6. Preguntarte si quiere agregar `data-testid` a los componentes
7. Correr los tests
8. Mostrarte los resultados

---

#### 3️⃣ (Opcional) Agregar data-testid

Si el agente te sugiere agregar `data-testid` a tus componentes:

```
"Sí, agrega data-testid al botón de login"
```

El agente va a:
- Modificar tu componente (ej: `LoginForm.jsx`)
- Agregar el atributo `data-testid="login-button"`
- Actualizar el Page Object para usarlo

---

#### 4️⃣ Iterar

Si un test falla:

```
"El test TC-003 falló, revísalo"
```

El agente va a:
- Analizar el error
- Sugerir una corrección
- Re-correr el test

---

### Comandos Útiles

| Lo que quieres hacer | Qué decirle al agente |
|---------------------|----------------------|
| Primera vez en el proyecto | `"Analiza el proyecto para testing"` o `"Bootstrap e2e testing"` |
| Crear tests nuevos | `"Analiza y crea tests para [feature]"` |
| Agregar data-testid | `"Agrega data-testid a [componente]"` |
| Ver cobertura | `"Genera reporte de cobertura"` |
| Correr tests existentes | `"Corre los tests de [feature]"` |
| Fix test que falla | `"El test X falló, ayúdame a fixearlo"` |
| Ver qué falta probar | `"Qué componentes no tienen tests?"` |

---

## Ejemplos de Uso

### Ejemplo 1: Feature Simple (Counter)

**Spec que escribes** (`counter-feature-v2.md`):
```markdown
---
format: v2.0-autonomous
---

## Contexto
Un contador simple que incrementa al hacer click.

## User Journey
1. Usuario ve botón con "count is 0"
2. Hace click
3. Se incrementa a "count is 1"

## Criterios
- [ ] Empieza en 0
- [ ] Incrementa de 1 en 1
- [ ] Funciona con clicks rápidos
```

**Lo que dices:**
```
"Analiza y crea tests para counter"
```

**Lo que hace el agente:**
```
📋 Te propongo 8 tests:
  ✓ TC-001: Display inicial es 0
  ✓ TC-002: Click incrementa a 1
  ✓ TC-003: Múltiples clicks funcionan
  ✓ TC-004: Clicks rápidos (race condition)
  ✓ TC-005: Números grandes (100+ clicks)
  ...

¿Procedo con estos tests?
```

**Tú:**
```
"Sí, procede"
```

**Resultado:**
- `page-objects/HomePage.ts` creado
- `tests/counter.spec.ts` creado con 8 tests
- Tests corridos: 8/8 ✅
- Tiempo: ~3 segundos

---

### Ejemplo 2: Feature Compleja (Login con API)

**Spec que escribes:**
```markdown
---
format: v2.0-autonomous
---

## Contexto
Login form que valida con API backend.

## User Journey
1. Usuario ingresa email y password
2. Submit form
3. Loading state mientras espera API
4. Si OK → dashboard
5. Si error → mensaje de error

## Criterios
- [ ] Validar formato de email
- [ ] Validar password no vacío
- [ ] Mostrar loading durante request
- [ ] Manejar error 401 (credenciales inválidas)
- [ ] Manejar error 500 (server error)
- [ ] Guardar token en localStorage si exitoso

## Dependencias
- API: POST /api/auth/login
- Mock data: { email: "test@example.com", password: "password123" }
```

**Lo que dices:**
```
"Analiza y crea tests para login"
```

**El agente propone ~15 tests:**
- Happy path (2 tests)
- Validaciones (4 tests)
- Errores de API (3 tests)
- Edge cases (3 tests)
- UX/Loading states (3 tests)

**Tú apruebas, el agente genera todo.**

**Resultado:**
- `page-objects/LoginPage.ts`
- `tests/login.spec.ts` con 15 tests
- Incluye mocking de API
- Incluye assertions de localStorage
- Incluye screenshots de errores

---

## Estructura del Proyecto

```
tu-proyecto/
├── src/                          # Tu código
│   └── components/
│       ├── Counter.jsx
│       └── LoginForm.jsx
│
└── e2e-testing/                 # El agente
    ├── .opencode/               # Configuración del agente
    │   ├── agent-config.json    
    │   └── skills/              # Lo que el agente sabe hacer
    │
    ├── knowledge/               # Conocimiento universal de testing
    │   ├── testing-philosophy.md
    │   ├── patterns.md
    │   └── examples/
    │
    ├── .context/                # Aprende de TU proyecto
    │   ├── app-structure.json   # Tu framework, routes, etc.
    │   ├── components-map.json  # Tus componentes
    │   └── learned-patterns.md  # Qué funciona en tu proyecto
    │
    ├── test-specs/              # Tus especificaciones
    │   ├── _template-v2.md      # Template modo autónomo
    │   ├── _template.md         # Template modo manual
    │   └── login-feature.md     # Tu spec
    │
    ├── tests/                   # Tests generados
    │   └── login.spec.ts
    │
    ├── page-objects/            # Page Objects generados
    │   └── LoginPage.ts
    │
    └── reports/                 # Reportes de ejecución
```

---

## Tips y Mejores Prácticas

### ✅ Hacer

1. **Usa el modo v2.0 (autónomo)** - Escribe menos, el agente propone más
   
2. **Escribe criterios de aceptación claros** - El agente los usa para generar tests
   ```markdown
   ✅ - [ ] Mostrar error si email inválido
   ❌ - [ ] Validaciones
   ```

3. **Deja que el agente agregue data-testid** - Hace los tests más confiables
   
4. **Revisa las propuestas del agente** - Puede proponer tests que no pensaste
   
5. **Corre tests después de cambios** - El agente puede correrlos por ti
   ```
   "Corre los tests de login otra vez"
   ```

6. **Usa el contexto aprendido** - El agente mejora con el tiempo
   
7. **Commitea `.context/`** - Tu equipo comparte el conocimiento del agente

### ❌ Evitar

1. **No escribas tests manualmente** - Deja que el agente lo haga
   
2. **No ignores las propuestas del agente** - Suele encontrar edge cases importantes
   
3. **No uses selectores frágiles** - El agente sugiere data-testid por algo
   
4. **No escribas specs demasiado vagas** - El agente necesita contexto
   ```markdown
   ❌ "Probar login"
   ✅ "Login con email/password que valida contra API"
   ```

5. **No olvides re-analizar el proyecto** - Si cambias mucho la estructura:
   ```
   "Analiza el proyecto de nuevo"
   ```

---

## Flujo de Trabajo Recomendado con OpenCode

### Desarrollo de Nueva Feature

```
1. Developer escribe la feature en src/
   └── src/components/NewFeature.jsx

2. Developer escribe spec en test-specs/
   └── test-specs/new-feature.md
   
3. En OpenCode:
   "Analiza y crea tests para new-feature"
   
4. Agente propone tests
   → Developer revisa y aprueba
   
5. Agente genera tests
   └── tests/new-feature.spec.ts
   
6. Agente pregunta sobre data-testid
   → Developer aprueba
   
7. Agente modifica componente
   └── src/components/NewFeature.jsx (con data-testid)
   
8. Agente corre tests
   → Todos pasan ✅
   
9. Developer commitea:
   - src/components/NewFeature.jsx (con data-testid)
   - e2e-testing/test-specs/new-feature.md
   - e2e-testing/tests/new-feature.spec.ts
   - e2e-testing/page-objects/NewFeaturePage.ts
   - e2e-testing/.context/ (conocimiento actualizado)
```

**Tiempo total:** ~5-10 minutos (vs 1-2 horas manualmente)

---

### Debugging Test que Falla

```
1. En OpenCode:
   "Corre los tests de login"
   
2. Agente corre tests
   → Test TC-003 falla ❌
   
3. Developer:
   "Por qué falló TC-003?"
   
4. Agente analiza:
   → "El selector no encuentra el botón porque cambió de clase"
   → "El componente LoginForm.jsx línea 45 cambió"
   
5. Developer:
   "Actualiza el test"
   
6. Agente:
   → Actualiza LoginPage.ts
   → Re-corre test
   → Ahora pasa ✅
```

**Tiempo:** ~2 minutos

---

### Code Review con Tests

```
1. Developer hace PR con nueva feature

2. Reviewer en OpenCode:
   "Genera reporte de cobertura"
   
3. Agente muestra:
   📊 Coverage Report:
   - LoginForm.jsx: 95% covered ✅
   - Dashboard.jsx: 45% covered ⚠️
   - ProfilePage.jsx: 0% covered ❌
   
4. Reviewer:
   "El Dashboard necesita más tests"
   
5. Developer:
   "Analiza y crea tests para dashboard"
   
6. Agente propone tests
   → Developer aprueba y genera
   
7. PR ahora tiene mejor cobertura ✅
```

---

## Preguntas Frecuentes

### ¿Puedo usar esto con cualquier framework?

Sí. El agente detecta:
- ✅ React
- ✅ Vue
- ✅ Angular
- ✅ Svelte
- ✅ Plain JS/HTML

### ¿Necesito saber Playwright?

No. El agente escribe el código de Playwright por ti. Tú solo escribes "qué quieres probar", no "cómo probarlo".

### ¿El agente modifica mi código de producción?

Solo si le das permiso. El agente pregunta antes de:
- Agregar `data-testid` a componentes
- Modificar cualquier archivo fuera de `e2e-testing/`

### ¿Qué pasa si cambio la estructura del proyecto?

Dile al agente:
```
"Analiza el proyecto de nuevo"
```

Actualiza el contexto en `.context/`.

### ¿Puedo customizar cómo genera tests?

Sí. Edita los archivos en `knowledge/`:
- `knowledge/patterns.md` - Patrones de código
- `knowledge/testing-philosophy.md` - Principios de testing
- `knowledge/selector-strategy.md` - Estrategia de selectores

El agente usa estos como guía.

### ¿Los tests generados son buenos?

El agente sigue best practices:
- ✅ Page Object Model
- ✅ Selectores confiables (data-testid)
- ✅ Assertions claras
- ✅ Sin sleeps/waits hardcodeados
- ✅ Independientes entre sí
- ✅ Tests hermetic (no comparten estado)

**Pero siempre revisa las propuestas.** El agente es bueno, pero tú conoces tu app mejor.

### ¿Puedo usar esto en CI/CD?

Sí. Los tests generados son Playwright tests normales:

```bash
# En tu CI
cd e2e-testing
npm ci
npx playwright test
```

### ¿Funciona con TypeScript?

Sí. El agente genera tests en TypeScript por defecto.

### ¿Puedo tener múltiples specs?

Sí. Crea todos los `.md` que quieras en `test-specs/`:
```
test-specs/
├── login-feature.md
├── signup-feature.md
├── dashboard-feature.md
└── profile-feature.md
```

Luego:
```
"Analiza y crea tests para todos los specs"
```

O uno por uno:
```
"Analiza y crea tests para login"
"Analiza y crea tests para signup"
```

---

## Siguientes Pasos

### Para empezar ahora:

1. **Copia el agente a tu proyecto**
   ```bash
   cp -r e2e-testing /tu-proyecto/
   cd /tu-proyecto/e2e-testing
   npm install
   ```

2. **Abre OpenCode y di:**
   ```
   "Analiza el proyecto para testing"
   ```

3. **Escribe tu primera spec:**
   - Copia `test-specs/_template-v2.md`
   - Renómbralo a `tu-feature.md`
   - Completa contexto y criterios

4. **Genera tests:**
   ```
   "Analiza y crea tests para tu-feature"
   ```

5. **¡Listo!** Tienes tests E2E funcionando.

---

### Para aprender más:

- **Ver ejemplos:** Revisa `test-specs/counter-feature-v2.md`
- **Entender el agente:** Lee `.opencode/skills/` para ver qué puede hacer
- **Customizar conocimiento:** Edita `knowledge/patterns.md` con tus reglas
- **Ver historial:** Revisa `.context/test-history.json`
- **📖 Deep Dive Técnico:** Lee [TECHNICAL_DEEP_DIVE.md](./TECHNICAL_DEEP_DIVE.md) para entender cómo funciona internamente el sistema de Context y Knowledge

---

## Soporte y Contribuciones

¿Encontraste un bug? ¿Tienes una idea?

- Abre un issue en el repo
- O mejor, dile al agente que lo fixee 😉

---

## Licencia

MIT - Usa esto como quieras

---

**¿Listo para dejar de escribir tests manualmente?**

```
"Analiza el proyecto para testing"
```

🤖 El agente está listo para ayudarte.
