# 🔬 Technical Deep Dive: Context & Knowledge System

> Arquitectura interna del E2E Testing Agent

Este documento explica **cómo funciona** el sistema de contexto y conocimiento del agente, con diagramas de secuencia que muestran la interacción entre OpenCode, el modelo de IA, y los diferentes componentes.

---

## 📚 Tabla de Contenidos

1. [Arquitectura General](#arquitectura-general)
2. [Sistema de Knowledge](#sistema-de-knowledge)
3. [Sistema de Context](#sistema-de-context)
4. [Diagramas de Secuencia](#diagramas-de-secuencia)
5. [Flujo de Datos](#flujo-de-datos)
6. [Detalles de Implementación](#detalles-de-implementación)

---

## Arquitectura General

### Componentes Principales

```
┌─────────────────────────────────────────────────────────────┐
│                        OPENCODE                              │
│                  (Interfaz de Usuario)                       │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │ User Prompt
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI MODEL (Claude)                         │
│         - Procesa contexto                                   │
│         - Lee knowledge y context                            │
│         - Genera código y tests                              │
└─────────────────────┬───────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼                           ▼
┌──────────────┐           ┌──────────────────┐
│  KNOWLEDGE/  │           │    .CONTEXT/     │
│  (Universal) │           │  (Específico)    │
│              │           │                  │
│  ✓ Patterns  │           │  ✓ app-structure │
│  ✓ Philosophy│           │  ✓ components    │
│  ✓ Selectors │           │  ✓ learned       │
│  ✓ Examples  │           │  ✓ test-history  │
└──────────────┘           └──────────────────┘
```

### Knowledge vs Context: La Diferencia Clave

| Aspecto | Knowledge (`knowledge/`) | Context (`.context/`) |
|---------|-------------------------|---------------------|
| **Scope** | Universal, portable | Proyecto específico |
| **Contenido** | Principios, patterns, best practices | Estado de TU proyecto |
| **Cambios** | Raramente (actualización manual) | Constantemente (aprende) |
| **Compartible** | Entre proyectos | Solo en este proyecto |
| **Fuente** | Conocimiento experto | Análisis automático |
| **Ejemplos** | "Usar data-testid" | "LoginForm.jsx tiene data-testid" |

---

## Sistema de Knowledge

### Qué Contiene

El directorio `knowledge/` es la **base de conocimiento universal** del agente:

```
knowledge/
├── README.md                    # Explica el sistema
├── testing-philosophy.md        # Principios fundamentales
├── patterns.md                  # Patrones de código
├── selector-strategy.md         # Estrategia de selectores
└── examples/
    ├── good-test-example.spec.ts      # Ejemplo de test perfecto
    └── page-object-template.ts        # Template de Page Object
```

### Cómo Funciona

1. **Carga Inicial**: Cuando el agente arranca, OpenCode carga estos archivos
2. **Contexto del Modelo**: Se inyectan en el contexto del modelo de IA
3. **Guía de Decisiones**: El modelo usa estos principios para tomar decisiones
4. **Consistencia**: Asegura que todos los tests sigan las mismas reglas

### Ejemplo: Decisión de Selector

Cuando el agente necesita elegir un selector:

```typescript
// El modelo lee selector-strategy.md:
// "Priority: 1. data-testid, 2. role, 3. label..."

// Entonces genera:
await page.getByTestId('submit-button').click(); // ✅ Primera opción

// En lugar de:
await page.locator('.btn-primary').click(); // ❌ Última opción
```

### Customización

Puedes editar estos archivos para cambiar el comportamiento del agente:

```markdown
<!-- En selector-strategy.md -->
## Priority Hierarchy

### 1. data-qa (not data-testid) 👈 TU cambio
When to use: Always, when you can modify the component.
```

Ahora el agente generará `data-qa` en lugar de `data-testid`.

---

## Sistema de Context

### Qué Contiene

El directorio `.context/` es la **memoria del proyecto**:

```
.context/
├── README.md              # Documentación
├── app-structure.json     # Framework, rutas, estructura
├── components-map.json    # Todos los componentes del proyecto
├── learned-patterns.md    # Qué funciona en tu proyecto
└── test-history.json      # Historial de tests ejecutados
```

### Ciclo de Vida del Context

```
1. BOOTSTRAP (Primera vez)
   ↓
   Escanea proyecto → Detecta framework → Mapea componentes
   ↓
   Guarda en .context/app-structure.json

2. TEST CREATION (Cada test nuevo)
   ↓
   Lee context → Genera test → Actualiza components-map.json
   ↓
   Marca componente como "tested"

3. TEST EXECUTION (Cada ejecución)
   ↓
   Corre test → Captura resultado → Actualiza test-history.json
   ↓
   Aprende qué patrones funcionan

4. LEARNING (Continuo)
   ↓
   Analiza resultados → Identifica patrones → Actualiza learned-patterns.md
   ↓
   Mejora futuros tests
```

### Ejemplo: app-structure.json

```json
{
  "framework": "React",
  "build_tool": "Vite",
  "detected_at": "2026-03-04T10:30:00Z",
  "structure": {
    "src/": {
      "components/": ["Counter.jsx", "LoginForm.jsx"],
      "pages/": ["Home.jsx", "Dashboard.jsx"],
      "utils/": ["api.js", "validators.js"]
    }
  },
  "routes": [
    { "path": "/", "component": "Home" },
    { "path": "/dashboard", "component": "Dashboard" }
  ],
  "patterns_detected": {
    "state_management": "useState",
    "styling": "CSS modules",
    "api_calls": "fetch"
  }
}
```

### Ejemplo: components-map.json

```json
{
  "components": [
    {
      "name": "Counter",
      "path": "src/components/Counter.jsx",
      "tested": true,
      "has_data_testid": true,
      "testids": ["counter-button", "counter-value"],
      "test_coverage": 95,
      "last_tested": "2026-03-04T11:00:00Z"
    },
    {
      "name": "LoginForm",
      "path": "src/components/LoginForm.jsx",
      "tested": false,
      "has_data_testid": false,
      "test_coverage": 0
    }
  ],
  "coverage_summary": {
    "total_components": 12,
    "tested_components": 8,
    "percentage": 66.7
  }
}
```

### Ejemplo: learned-patterns.md

```markdown
# Learned Patterns for This Project

## Working Selectors
- `data-testid` works consistently ✅
- CSS classes change frequently ❌
- Role-based selectors reliable for buttons ✅

## Component Quirks
- LoginForm: Submit button disabled until form valid
- Counter: Uses React.memo, clicks may batch
- Dashboard: Async data load takes ~500ms

## Performance
- Average test execution: 2.3s
- Slowest: API integration tests (5s)
- Fastest: Counter tests (0.8s)
```

---

## Diagramas de Secuencia

### 1. Bootstrap Inicial (Primera vez)

```
Usuario          OpenCode        AI Model       FileSystem      .context/
  │                │                │                │              │
  │  "Analiza      │                │                │              │
  │   proyecto"    │                │                │              │
  ├───────────────>│                │                │              │
  │                │                │                │              │
  │                │ Scan project   │                │              │
  │                ├───────────────>│                │              │
  │                │                │                │              │
  │                │                │ Read src/      │              │
  │                │                ├───────────────>│              │
  │                │                │                │              │
  │                │                │ List files     │              │
  │                │                │<───────────────┤              │
  │                │                │                │              │
  │                │ Detectar       │                │              │
  │                │ framework      │                │              │
  │                │<───────────────┤                │              │
  │                │                │                │              │
  │                │                │ Analyze code   │              │
  │                │                │ (detect React) │              │
  │                │                │                │              │
  │                │                │ Write          │              │
  │                │                │ app-structure  │              │
  │                │                ├───────────────────────────────>│
  │                │                │                │              │
  │                │                │ Write          │              │
  │                │                │ components-map │              │
  │                │                ├───────────────────────────────>│
  │                │                │                │              │
  │                │ ✅ Done        │                │              │
  │                │ "Detecté React │                │              │
  │<───────────────┤  con 12 comp." │                │              │
  │                │                │                │              │
```

**Explicación:**
1. Usuario pide analizar proyecto
2. OpenCode activa el modelo de IA
3. Modelo lee filesystem (carpeta `src/`)
4. Detecta framework analizando imports y estructura
5. Guarda resultado en `.context/app-structure.json`
6. Crea mapa de componentes en `.context/components-map.json`

---

### 2. Creación de Test (Con Context Cargado)

```
Usuario          OpenCode        AI Model       knowledge/    .context/    FileSystem
  │                │                │               │            │             │
  │ "Crea tests    │                │               │            │             │
  │  para counter" │                │               │            │             │
  ├───────────────>│                │               │            │             │
  │                │                │               │            │             │
  │                │ Load context   │               │            │             │
  │                ├────────────────────────────────────────────>│             │
  │                │                │               │            │             │
  │                │ Context data   │               │            │             │
  │                │<────────────────────────────────────────────┤             │
  │                │                │               │            │             │
  │                │ Load knowledge │               │            │             │
  │                ├───────────────────────────────>│            │             │
  │                │                │               │            │             │
  │                │ Patterns,      │               │            │             │
  │                │ philosophy     │               │            │             │
  │                │<───────────────────────────────┤            │             │
  │                │                │               │            │             │
  │                │ Generate test  │               │            │             │
  │                │ (usa knowledge │               │            │             │
  │                │  + context)    │               │            │             │
  │                ├───────────────>│               │            │             │
  │                │                │               │            │             │
  │                │                │ Read Counter  │            │             │
  │                │                │ component     │            │             │
  │                │                ├────────────────────────────────────────>│
  │                │                │               │            │             │
  │                │                │ Counter.jsx   │            │             │
  │                │                │ source code   │            │             │
  │                │                │<────────────────────────────────────────┤
  │                │                │               │            │             │
  │                │                │ Generate:     │            │             │
  │                │                │ - CounterPage │            │             │
  │                │                │ - counter.spec│            │             │
  │                │                │               │            │             │
  │                │ Files created  │               │            │             │
  │                │<───────────────┤               │            │             │
  │                │                │               │            │             │
  │                │                │ Write files   │            │             │
  │                │                ├────────────────────────────────────────>│
  │                │                │               │            │             │
  │                │                │ Update        │            │             │
  │                │                │ components-map│            │             │
  │                │                ├───────────────────────────>│             │
  │                │                │               │            │             │
  │                │ ✅ Test creado │               │            │             │
  │<───────────────┤                │               │            │             │
  │                │                │               │            │             │
```

**Explicación:**
1. Usuario pide crear test para counter
2. OpenCode carga el contexto del proyecto (`.context/`)
3. OpenCode carga el conocimiento universal (`knowledge/`)
4. Modelo genera test usando **ambos**:
   - `knowledge/patterns.md` → Estructura del test (Page Object)
   - `.context/components-map.json` → Sabe que Counter está en `src/components/`
5. Lee el código fuente del componente
6. Genera `CounterPage.ts` y `counter.spec.ts`
7. Actualiza `.context/components-map.json` marcando Counter como "tested"

---

### 3. Propuesta de Tests (Modo Autónomo v2.0)

```
Usuario          OpenCode        AI Model       test-specs/    .context/
  │                │                │               │              │
  │ "Analiza y     │                │               │              │
  │  crea tests    │                │               │              │
  │  para login"   │                │               │              │
  ├───────────────>│                │               │              │
  │                │                │               │              │
  │                │ Read spec      │               │              │
  │                ├───────────────────────────────>│              │
  │                │                │               │              │
  │                │ login-feature  │               │              │
  │                │ v2.0 format    │               │              │
  │                │<───────────────────────────────┤              │
  │                │                │               │              │
  │                │ Load context   │               │              │
  │                ├───────────────────────────────────────────────>│
  │                │                │               │              │
  │                │ Analyze spec   │               │              │
  │                │ + context      │               │              │
  │                ├───────────────>│               │              │
  │                │                │               │              │
  │                │                │ Generar       │              │
  │                │                │ propuesta de  │              │
  │                │                │ test cases    │              │
  │                │                │               │              │
  │                │ Propuesta:     │               │              │
  │                │ TC-001: Login  │               │              │
  │                │ TC-002: Error  │               │              │
  │                │ TC-003: Valid. │               │              │
  │<───────────────┤ ...            │               │              │
  │                │ ¿Proceder?     │               │              │
  │                │                │               │              │
  │ "Sí, procede"  │                │               │              │
  ├───────────────>│                │               │              │
  │                │                │               │              │
  │                │ Generate all   │               │              │
  │                │ test files     │               │              │
  │                ├───────────────>│               │              │
  │                │                │               │              │
  │                │ ✅ 15 tests    │               │              │
  │<───────────────┤    creados     │               │              │
  │                │                │               │              │
```

**Explicación:**
1. Usuario pide analizar y crear tests
2. OpenCode lee la spec (`test-specs/login-feature-v2.md`)
3. Detecta formato `v2.0-autonomous`
4. Modelo analiza contexto del proyecto + spec
5. **Propone** test cases (happy path, errores, edge cases)
6. Usuario aprueba o modifica
7. Modelo genera todos los tests de una vez

---

### 4. Ejecución y Learning

```
Usuario          OpenCode        AI Model       Playwright    .context/
  │                │                │               │              │
  │ "Corre los     │                │               │              │
  │  tests"        │                │               │              │
  ├───────────────>│                │               │              │
  │                │                │               │              │
  │                │ Run tests      │               │              │
  │                ├───────────────────────────────>│              │
  │                │                │               │              │
  │                │                │ Execute       │              │
  │                │                │ counter.spec  │              │
  │                │                │               │              │
  │                │ Results:       │               │              │
  │                │ 8/8 ✅         │               │              │
  │                │ 2.3s           │               │              │
  │                │<───────────────────────────────┤              │
  │                │                │               │              │
  │                │ Analyze results│               │              │
  │                ├───────────────>│               │              │
  │                │                │               │              │
  │                │                │ Update        │              │
  │                │                │ test-history  │              │
  │                │                ├───────────────────────────────>│
  │                │                │               │              │
  │                │                │ Update        │              │
  │                │                │ learned       │              │
  │                │                │ patterns      │              │
  │                │                ├───────────────────────────────>│
  │                │                │               │              │
  │                │ ✅ Todos pasan │               │              │
  │<───────────────┤                │               │              │
  │                │                │               │              │
```

**Explicación:**
1. Usuario pide ejecutar tests
2. OpenCode ejecuta Playwright
3. Captura resultados (pass/fail, tiempo, screenshots)
4. Modelo analiza los resultados
5. Actualiza `.context/test-history.json` con estadísticas
6. Actualiza `.context/learned-patterns.md` si encuentra algo nuevo
   - Ej: "Counter tests son rápidos (0.8s)"
   - Ej: "data-testid funciona perfectamente"

---

### 5. Fix de Test Fallido

```
Usuario          OpenCode        AI Model       .context/     FileSystem
  │                │                │               │              │
  │ "El test       │                │               │              │
  │  TC-003 falló" │                │               │              │
  ├───────────────>│                │               │              │
  │                │                │               │              │
  │                │ Read test      │               │              │
  │                │ history        │               │              │
  │                ├───────────────────────────────>│              │
  │                │                │               │              │
  │                │ TC-003 error:  │               │              │
  │                │ "Timeout"      │               │              │
  │                │<───────────────────────────────┤              │
  │                │                │               │              │
  │                │ Analyze error  │               │              │
  │                ├───────────────>│               │              │
  │                │                │               │              │
  │                │                │ Read          │              │
  │                │                │ counter.spec  │              │
  │                │                ├────────────────────────────────>│
  │                │                │               │              │
  │                │                │ Read          │              │
  │                │                │ Counter.jsx   │              │
  │                │                ├────────────────────────────────>│
  │                │                │               │              │
  │                │                │ Diagnóstico:  │              │
  │                │                │ "Selector     │              │
  │                │                │  cambió"      │              │
  │                │                │               │              │
  │                │ Sugiero:       │               │              │
  │                │ Actualizar     │               │              │
  │<───────────────┤ selector       │               │              │
  │                │                │               │              │
  │ "Sí, fixealo"  │                │               │              │
  ├───────────────>│                │               │              │
  │                │                │               │              │
  │                │ Fix test       │               │              │
  │                ├───────────────>│               │              │
  │                │                │               │              │
  │                │                │ Update        │              │
  │                │                │ counter.spec  │              │
  │                │                ├────────────────────────────────>│
  │                │                │               │              │
  │                │ Re-run test    │               │              │
  │                │                │               │              │
  │                │ ✅ Ahora pasa  │               │              │
  │<───────────────┤                │               │              │
  │                │                │               │              │
```

**Explicación:**
1. Usuario reporta test fallido
2. Modelo lee el error del historial
3. Lee el código del test y del componente
4. Diagnostica el problema (ej: selector cambió)
5. Propone solución
6. Usuario aprueba
7. Modelo actualiza el test
8. Re-ejecuta para verificar

---

## Flujo de Datos

### Cómo fluye la información

```
┌──────────────────────────────────────────────────────────────┐
│                    FASE 1: BOOTSTRAP                          │
└──────────────────────────────────────────────────────────────┘

    src/                    AI Model                .context/
     │                         │                        │
     │  Read files             │                        │
     ├────────────────────────>│                        │
     │                         │                        │
     │                         │ Analyze                │
     │                         │ - Framework            │
     │                         │ - Components           │
     │                         │ - Structure            │
     │                         │                        │
     │                         │ Write context          │
     │                         ├───────────────────────>│
     │                         │                        │

┌──────────────────────────────────────────────────────────────┐
│                 FASE 2: TEST CREATION                         │
└──────────────────────────────────────────────────────────────┘

  knowledge/    .context/       AI Model         tests/
     │             │                │                │
     │ Read        │                │                │
     ├────────────────────────────>│                │
     │             │                │                │
     │             │ Read           │                │
     │             ├───────────────>│                │
     │             │                │                │
     │             │                │ Combine        │
     │             │                │ knowledge +    │
     │             │                │ context        │
     │             │                │                │
     │             │                │ Generate tests │
     │             │                ├───────────────>│
     │             │                │                │
     │             │ Update         │                │
     │             │<───────────────┤                │
     │             │                │                │

┌──────────────────────────────────────────────────────────────┐
│                  FASE 3: EXECUTION                            │
└──────────────────────────────────────────────────────────────┘

    tests/        Playwright       AI Model       .context/
     │                │                │              │
     │ Run            │                │              │
     ├───────────────>│                │              │
     │                │                │              │
     │                │ Results        │              │
     │                ├───────────────>│              │
     │                │                │              │
     │                │                │ Learn        │
     │                │                │ patterns     │
     │                │                │              │
     │                │                │ Update       │
     │                │                ├─────────────>│
     │                │                │              │

┌──────────────────────────────────────────────────────────────┐
│                   FASE 4: LEARNING                            │
└──────────────────────────────────────────────────────────────┘

  .context/         AI Model       knowledge/
     │                 │               │
     │ Read history    │               │
     ├────────────────>│               │
     │                 │               │
     │                 │ Identify      │
     │                 │ patterns      │
     │                 │               │
     │ Update learned  │               │
     │<────────────────┤               │
     │                 │               │
     │                 │ (Opcional)    │
     │                 │ Suggest       │
     │                 │ knowledge     │
     │                 │ updates       │
     │                 ├──────────────>│
     │                 │               │
```

---

## Detalles de Implementación

### 1. Cómo OpenCode Carga el Contexto

Cuando el agente arranca, OpenCode:

```typescript
// Pseudo-código de cómo funciona internamente

async function loadAgentContext() {
  // 1. Lee agent-config.json
  const config = await readJSON('.opencode/agent-config.json');
  
  // 2. Verifica si context existe
  const contextExists = await exists(config.learning.context_dir);
  
  if (!contextExists && config.bootstrap.on_first_run) {
    // Primera vez → Bootstrap
    await triggerBootstrap();
  }
  
  // 3. Carga knowledge (universal)
  const knowledge = await loadKnowledge([
    'knowledge/testing-philosophy.md',
    'knowledge/patterns.md',
    'knowledge/selector-strategy.md'
  ]);
  
  // 4. Carga context (específico)
  const context = await loadContext([
    '.context/app-structure.json',
    '.context/components-map.json',
    '.context/learned-patterns.md'
  ]);
  
  // 5. Inyecta en el prompt del modelo
  return {
    systemPrompt: `
      You are an E2E testing agent.
      
      # Universal Knowledge
      ${knowledge}
      
      # Project Context
      ${context}
      
      Use this information to create tests.
    `
  };
}
```

### 2. Cómo el Modelo Usa Context y Knowledge

Cuando generas un test, el modelo recibe este prompt (simplificado):

```
SYSTEM:
You are an E2E testing agent.

# Universal Knowledge (from knowledge/)
- Use Page Object Model pattern
- Prefer data-testid selectors
- Follow AAA pattern (Arrange-Act-Assert)
- Tests should be independent
- [... más principios de patterns.md ...]

# Project Context (from .context/)
- Framework: React with Vite
- Components found:
  - Counter.jsx at src/components/Counter.jsx
  - LoginForm.jsx at src/components/LoginForm.jsx
- Learned patterns:
  - data-testid works well
  - CSS classes change frequently
  - [... más de learned-patterns.md ...]

USER:
Create a test for the Counter component.

ASSISTANT:
Based on the context, I know:
- Counter is at src/components/Counter.jsx (from components-map.json)
- I should use data-testid (from selector-strategy.md)
- Follow Page Object pattern (from patterns.md)

Let me create:
1. page-objects/CounterPage.ts
2. tests/counter.spec.ts

[... genera los archivos ...]
```

### 3. Actualización del Context

Después de crear un test:

```typescript
// Pseudo-código

async function afterTestCreation(testInfo: TestInfo) {
  // 1. Actualizar components-map.json
  const componentsMap = await readJSON('.context/components-map.json');
  
  const component = componentsMap.components.find(
    c => c.name === testInfo.componentName
  );
  
  component.tested = true;
  component.last_tested = new Date().toISOString();
  component.test_coverage = calculateCoverage(testInfo);
  
  await writeJSON('.context/components-map.json', componentsMap);
  
  // 2. Actualizar test-history.json
  const history = await readJSON('.context/test-history.json');
  
  history.tests.push({
    name: testInfo.testName,
    created_at: new Date().toISOString(),
    component: testInfo.componentName,
    status: 'created'
  });
  
  await writeJSON('.context/test-history.json', history);
}
```

### 4. Learning Loop

Después de ejecutar tests:

```typescript
// Pseudo-código

async function afterTestExecution(results: TestResults) {
  // 1. Analizar resultados
  const insights = analyzeResults(results);
  
  // Ejemplos de insights:
  // - "Tests con data-testid: 100% success rate"
  // - "Tests con CSS selectors: 60% success rate"
  // - "Counter tests: promedio 0.8s"
  
  // 2. Actualizar learned-patterns.md
  const learned = await readMarkdown('.context/learned-patterns.md');
  
  learned += `
## New Insight (${new Date().toISOString()})
${insights.summary}

- Pattern: ${insights.pattern}
- Success rate: ${insights.successRate}%
- Recommendation: ${insights.recommendation}
  `;
  
  await writeMarkdown('.context/learned-patterns.md', learned);
  
  // 3. (Opcional) Sugerir actualización de knowledge/
  if (insights.shouldUpdateKnowledge) {
    console.log(`
      💡 Sugerencia: Este patrón funciona muy bien.
      ¿Quieres agregarlo a knowledge/ para otros proyectos?
    `);
  }
}
```

### 5. Bootstrap Process

Primera vez que analizas el proyecto:

```typescript
// Pseudo-código

async function bootstrapProject(projectPath: string) {
  console.log('🔍 Analizando proyecto...');
  
  // 1. Detectar framework
  const framework = await detectFramework(projectPath);
  // - Lee package.json
  // - Busca "react" en dependencies → React
  // - Busca "vue" → Vue
  // - Busca "@angular/core" → Angular
  
  console.log(`✅ Framework detectado: ${framework}`);
  
  // 2. Mapear componentes
  const components = await scanComponents(projectPath);
  // - Busca archivos .jsx, .tsx, .vue, etc.
  // - Extrae nombre y path de cada componente
  // - Detecta si ya tienen data-testid
  
  console.log(`✅ Encontrados ${components.length} componentes`);
  
  // 3. Analizar rutas
  const routes = await analyzeRoutes(projectPath, framework);
  // - React: Busca <Route> en archivos
  // - Vue: Busca vue-router config
  // - Angular: Busca routing modules
  
  console.log(`✅ Encontradas ${routes.length} rutas`);
  
  // 4. Guardar context
  await writeJSON('.context/app-structure.json', {
    framework,
    build_tool: detectBuildTool(projectPath),
    detected_at: new Date().toISOString(),
    structure: scanStructure(projectPath),
    routes
  });
  
  await writeJSON('.context/components-map.json', {
    components,
    coverage_summary: calculateCoverage(components)
  });
  
  await writeMarkdown('.context/learned-patterns.md', `
# Learned Patterns for This Project

## Initial Analysis
- Project bootstrapped at ${new Date().toISOString()}
- Framework: ${framework}
- Components: ${components.length}

## To be learned
Patterns will be learned as tests are created and executed.
  `);
  
  console.log('✅ Contexto creado en .context/');
}
```

---

## Ejemplo Completo: De Usuario a Test Generado

Veamos un ejemplo completo paso a paso:

### Input del Usuario

```
"Analiza y crea tests para counter"
```

### Paso 1: OpenCode procesa el comando

```typescript
// OpenCode internamente
const userIntent = parseUserCommand("Analiza y crea tests para counter");
// → intent: "create_test", target: "counter"

const context = await loadContext('.context/');
const knowledge = await loadKnowledge('knowledge/');
```

### Paso 2: Modelo recibe contexto completo

```
SYSTEM PROMPT:
# Knowledge Base
[... contenido de patterns.md, selector-strategy.md, etc ...]

# Project Context  
Framework: React
Components:
  - Counter.jsx at src/components/Counter.jsx
    Status: not tested
    Has data-testid: false

USER:
Create tests for counter component.

ASSISTANT:
I'll create tests for the Counter component. Let me:
1. Read the component code
2. Add data-testid attributes
3. Create Page Object
4. Create test file
```

### Paso 3: Modelo lee el componente

```typescript
// El modelo usa la tool "read_file"
const counterCode = await readFile('src/components/Counter.jsx');

// counterCode contiene:
// ```jsx
// function Counter() {
//   const [count, setCount] = useState(0);
//   return <button onClick={() => setCount(count + 1)}>
//     count is {count}
//   </button>
// }
// ```
```

### Paso 4: Modelo genera archivos

```typescript
// El modelo usa la tool "write_file"

// 1. Actualizar Counter.jsx
await writeFile('src/components/Counter.jsx', `
function Counter() {
  const [count, setCount] = useState(0);
  return <button 
    data-testid="counter-button"
    onClick={() => setCount(count + 1)}
  >
    count is {count}
  </button>
}
`);

// 2. Crear Page Object
await writeFile('e2e-testing/page-objects/CounterPage.ts', `
import { Page, Locator } from '@playwright/test';

export class CounterPage {
  readonly page: Page;
  readonly counterButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.counterButton = page.getByTestId('counter-button');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickCounter() {
    await this.counterButton.click();
  }

  async getCounterValue(): Promise<string> {
    return await this.counterButton.textContent() || '';
  }
}
`);

// 3. Crear test
await writeFile('e2e-testing/tests/counter.spec.ts', `
import { test, expect } from '@playwright/test';
import { CounterPage } from '../page-objects/CounterPage';

test.describe('Counter Feature', () => {
  let counterPage: CounterPage;

  test.beforeEach(async ({ page }) => {
    counterPage = new CounterPage(page);
    await counterPage.goto();
  });

  test('should start at 0', async () => {
    await expect(counterPage.counterButton).toHaveText('count is 0');
  });

  test('should increment to 1 when clicked once', async () => {
    await counterPage.clickCounter();
    await expect(counterPage.counterButton).toHaveText('count is 1');
  });

  test('should increment multiple times', async () => {
    await counterPage.clickCounter();
    await counterPage.clickCounter();
    await counterPage.clickCounter();
    await expect(counterPage.counterButton).toHaveText('count is 3');
  });
});
`);
```

### Paso 5: Modelo actualiza context

```typescript
// El modelo actualiza .context/components-map.json

const componentsMap = await readJSON('.context/components-map.json');

componentsMap.components.find(c => c.name === 'Counter').tested = true;
componentsMap.components.find(c => c.name === 'Counter').has_data_testid = true;
componentsMap.components.find(c => c.name === 'Counter').testids = ['counter-button'];
componentsMap.components.find(c => c.name === 'Counter').last_tested = new Date().toISOString();

await writeJSON('.context/components-map.json', componentsMap);
```

### Paso 6: OpenCode reporta al usuario

```
✅ Tests creados para Counter

Archivos creados:
- page-objects/CounterPage.ts
- tests/counter.spec.ts

Archivos modificados:
- src/components/Counter.jsx (agregado data-testid)

Contexto actualizado:
- Counter marcado como "tested"
- 3 test cases creados

¿Quieres que corra los tests ahora?
```

---

## Ventajas de Esta Arquitectura

### 1. Separación de Concerns

- **Knowledge**: Principios universales → Portable entre proyectos
- **Context**: Estado del proyecto → Específico y cambiante
- Puedes copiar `knowledge/` a otro proyecto y funciona
- Cada proyecto tiene su propio `.context/` único

### 2. Mejora Continua

- Cada ejecución actualiza el contexto
- El agente aprende qué funciona en TU proyecto
- Los tests futuros son mejores que los anteriores

### 3. Transparencia

- Todo está en archivos legibles (JSON, Markdown)
- Puedes ver qué aprendió el agente
- Puedes editar manualmente si es necesario

### 4. Colaboración en Equipo

Si commiteas `.context/`:
- Todo el equipo comparte el conocimiento
- Nuevos desarrolladores tienen contexto inmediato
- El agente es consistente entre máquinas

### 5. Customización

- Edita `knowledge/` para cambiar comportamiento global
- Edita `.context/learned-patterns.md` para ajustes específicos
- El agente respeta tus preferencias

---

## Debugging y Troubleshooting

### Ver qué aprendió el agente

```bash
# Ver estructura del proyecto detectada
cat .context/app-structure.json | jq '.'

# Ver componentes y cobertura
cat .context/components-map.json | jq '.components[] | {name, tested, coverage}'

# Ver patrones aprendidos
cat .context/learned-patterns.md

# Ver historial de tests
cat .context/test-history.json | jq '.tests[-5:]'  # Últimos 5
```

### Resetear contexto

```bash
# Si el contexto está corrupto o desactualizado
rm -rf .context/

# Luego en OpenCode:
"Analiza el proyecto de nuevo"
```

### Ver qué está usando el agente

Cuando el modelo genera un test, puedes pedirle:

```
"¿Qué contexto usaste para generar este test?"
```

Responderá algo como:

```
Para generar este test usé:

Knowledge:
- patterns.md: Estructura Page Object Model
- selector-strategy.md: Prioridad de data-testid

Context:
- app-structure.json: Detecté que usas React con Vite
- components-map.json: Sé que Counter está en src/components/
- learned-patterns.md: Aprendí que data-testid funciona bien aquí

Component:
- Leí el código fuente de Counter.jsx
- Detecté que usa useState
- Vi que el botón muestra "count is {n}"
```

---

## Próximos Pasos

### Para Extender el Sistema

1. **Agregar más knowledge**:
   - Crea `knowledge/api-testing.md` para tests de API
   - Crea `knowledge/visual-testing.md` para visual regression

2. **Enriquecer el context**:
   - Agregar `.context/api-endpoints.json` con rutas de API
   - Agregar `.context/user-flows.json` con journeys comunes

3. **Mejorar el learning**:
   - Analizar métricas de performance
   - Detectar flaky tests automáticamente
   - Sugerir refactors basados en patrones

4. **Integración CI/CD**:
   - Exportar context para compartir entre entornos
   - Comparar context entre branches
   - Alertar si cobertura baja

---

## Conclusión

El sistema de **Context & Knowledge** es el cerebro del agente:

- **Knowledge** = Conocimiento universal (portable)
- **Context** = Memoria del proyecto (específico)
- **Learning** = Mejora continua (automático)

Este diseño permite que el agente sea:
- Inteligente desde el primer test (knowledge)
- Más inteligente con cada test (context)
- Customizable a tus necesidades (editable)
- Colaborativo en equipos (compartible)

La combinación de principios universales con aprendizaje específico del proyecto es lo que hace que este agente sea efectivo y mejore con el tiempo.

---

**¿Preguntas sobre la arquitectura interna?**

Revisa también:
- [README principal](./README.md) - Guía de uso
- `knowledge/` - Principios universales
- `.context/` - Estado de tu proyecto
