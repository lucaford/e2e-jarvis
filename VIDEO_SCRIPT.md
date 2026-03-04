# 🎬 Guión de Video: E2E Testing Agent

> Script para actor presentando el proyecto E2E Testing Agent

---

## ESCENA 1: PRESENTACIÓN (0:00 - 0:20)

**[ACTOR mirando a cámara, ambiente de oficina casual]**

**JORGE:**  
Hola, soy Jorge, Ingeniero de Calidad. Y si hay algo que odio... es escribir tests manualmente.

**[Pausa, sonríe]**

Pasaba horas escribiendo el mismo código una y otra vez: selectores, page objects, assertions... Un verdadero dolor de cabeza.

Hasta que descubrí algo que cambió todo.

---

## ESCENA 2: EL PROBLEMA (0:20 - 0:45)

**[IMAGEN EN PANTALLA: Código de tests E2E tradicional, scrolling interminable]**

**JORGE:**  
El testing E2E es fundamental, ¿verdad? Pero es repetitivo, lento, y fácil de romper.

Cada vez que cambias un botón en la UI, tienes que actualizar tests. Cada nueva feature necesita decenas de test cases.

**[IMAGEN EN PANTALLA: Desarrollador frustrado mirando tests fallidos]**

Y lo peor: cuando fallan, no sabes si es un bug real o solo un selector que cambió.

---

## ESCENA 3: LA SOLUCIÓN (0:45 - 1:15)

**[JORGE se inclina hacia la cámara, entusiasmado]**

**JORGE:**  
¿Qué tal si un agente de IA pudiera hacer todo eso por ti?

Te presento: **E2E Testing Agent**.

**[IMAGEN EN PANTALLA: Logo o título del proyecto animado]**

Es un agente portátil que:
- Analiza tu código
- Entiende cómo funciona tu app
- Lee lo que quieres probar
- Y genera tests completos automáticamente

**[Cuenta con los dedos]**

No estamos hablando de templates básicos. Hablamos de un agente que **aprende** de tu proyecto.

---

## ESCENA 4: DEMO RÁPIDA (1:15 - 2:00)

**[JORGE muestra su pantalla o señala hacia un lado donde aparecerá la demo]**

**JORGE:**  
Déjame mostrarte. Imagina que tienes un componente Counter en React.

**[IMAGEN EN PANTALLA: Código de Counter.jsx simple]**

Simplemente escribes una spec en lenguaje natural:

**[IMAGEN EN PANTALLA: Archivo markdown con la spec]**

```
"Un contador que empieza en 0 y se incrementa al hacer click"
```

Luego le dices al agente: "Analiza y crea tests para counter"

**[Pausa dramática]**

Y mira lo que hace:

**[VIDEO EN PANTALLA: Animación rápida de archivos siendo creados]**

1. Analiza el componente
2. Propone 8 test cases diferentes
3. Crea el Page Object
4. Genera todos los tests
5. Los ejecuta
6. Te muestra los resultados

**[JORGE vuelve a cámara]**

Todo en menos de 30 segundos.

---

## ESCENA 5: ¿CÓMO FUNCIONA? (2:00 - 2:30)

**[JORGE adoptando tono más técnico pero accesible]**

**JORGE:**  
Ahora, seguro te preguntas: ¿cómo hace esto?

El secreto está en dos sistemas: **Knowledge** y **Context**.

**[IMAGEN EN PANTALLA: Diagrama simple mostrando Knowledge vs Context]**

**Knowledge** es el conocimiento universal: patterns, best practices, estrategias de selectores. Es como el libro de texto del agente.

**Context** es específico de **tu** proyecto: tu framework, tus componentes, qué tests ya creaste. Es la memoria del agente.

---

## ESCENA 6: DIAGRAMA DE SECUENCIA - BOOTSTRAP (2:30 - 3:15)

**[JORGE gesticula explicando el flujo]**

**JORGE:**  
Déjame mostrarte cómo funciona la primera vez que lo usas.

**[IMAGEN EN PANTALLA: Diagrama de secuencia del Bootstrap]**

```
Usuario → OpenCode → AI Model → FileSystem → .context/
```

**JORGE:**  
Tú le dices: "Analiza el proyecto"

**[Señala el diagrama mientras explica]**

1. **OpenCode** activa el modelo de IA
2. El **modelo** escanea tu carpeta `src/`
3. Lee todos tus archivos
4. Detecta que usas React con Vite
5. Mapea todos tus componentes
6. Y guarda todo en `.context/`

**[IMAGEN EN PANTALLA: Animación del diagrama de secuencia mostrando las flechas paso a paso]**

**JORGE:**  
Es como si el agente "aprendiera" tu proyecto. Solo se hace una vez, y ya está listo para crear tests.

---

## ESCENA 7: DIAGRAMA DE SECUENCIA - CREACIÓN DE TEST (3:15 - 4:15)

**[JORGE más animado]**

**JORGE:**  
Pero lo realmente interesante es cuando creas un test.

**[IMAGEN EN PANTALLA: Diagrama de secuencia de Test Creation]**

```
Usuario → OpenCode → AI Model → knowledge/ + .context/ → tests/
```

**JORGE:**  
Mira este flujo:

**[Señala mientras explica cada paso]**

Tú dices: "Crea tests para el login"

1. El modelo carga **knowledge/** - los principios universales
2. Carga **.context/** - lo que aprendió de tu proyecto
3. Los **combina** para tomar decisiones inteligentes
4. Lee el código del componente LoginForm
5. Genera el Page Object
6. Genera los tests
7. Y actualiza el contexto

**[IMAGEN EN PANTALLA: Animación mostrando knowledge + context convergiendo hacia el AI Model]**

**JORGE:**  
¿Ves? No es un generador tonto. Es un agente que usa conocimiento universal **más** el contexto específico de tu proyecto.

Por ejemplo:

**[IMAGEN EN PANTALLA: Split screen]**
- **Izquierda**: `knowledge/selector-strategy.md` diciendo "Usa data-testid"
- **Derecha**: `.context/components-map.json` diciendo "LoginForm está en src/components/"

**JORGE:**  
El agente sabe **qué hacer** (del knowledge) y **dónde hacerlo** (del context).

---

## ESCENA 8: EL MODO AUTÓNOMO (4:15 - 4:50)

**[JORGE con entusiasmo]**

**JORGE:**  
Y hay más. Tiene un modo autónomo súper inteligente.

**[IMAGEN EN PANTALLA: Spec en formato v2.0]**

En lugar de escribir todos los test cases manualmente, solo escribes:
- Qué hace la feature
- El flujo del usuario
- Los criterios de aceptación

**[JORGE cuenta con los dedos]**

Y el agente **propone** los tests.

**[IMAGEN EN PANTALLA: Lista de test cases propuestos]**

```
TC-001: Login exitoso con credenciales válidas
TC-002: Error con email vacío
TC-003: Error con password vacío
TC-004: Error con credenciales inválidas
TC-005: Loading state durante request
...
```

**JORGE:**  
**¿Proceder con estos tests?**

**[Sonríe]**

Tú solo dices "Sí" y él genera todo. Happy paths, edge cases, errores... todo.

---

## ESCENA 9: LEARNING CONTINUO (4:50 - 5:30)

**[JORGE más serio, profesional]**

**JORGE:**  
Pero aquí está la magia real: **aprende** con cada test.

**[IMAGEN EN PANTALLA: Diagrama del Learning Loop]**

Cada vez que corres tests, el agente:

**[Enumera con los dedos]**

1. Captura los resultados
2. Analiza qué funcionó y qué no
3. Actualiza `.context/learned-patterns.md`
4. Usa ese aprendizaje para los próximos tests

**[IMAGEN EN PANTALLA: Archivo learned-patterns.md]**

Por ejemplo, aprende:
- "Tests con `data-testid`: 100% success rate"
- "Tests con CSS classes: 60% success rate"
- "Counter tests son rápidos: 0.8 segundos"

**JORGE:**  
Entonces cada test que creas es **mejor** que el anterior.

---

## ESCENA 10: VENTAJAS REALES (5:30 - 6:15)

**[JORGE mirando directo a cámara, convincente]**

**JORGE:**  
¿Por qué esto es un cambio de juego?

**[Cuenta con los dedos mientras explica]**

**Uno:** Velocidad.  
Lo que tomaba 2 horas ahora toma 5 minutos.

**Dos:** Consistencia.  
Todos los tests siguen las mismas best practices. Siempre.

**Tres:** Mantenibilidad.  
Page Object Model automático. Cambias un componente, actualizas un solo lugar.

**[IMAGEN EN PANTALLA: Comparación lado a lado]**
- **Manual**: 2 horas, código inconsistente, selectores frágiles
- **Con Agente**: 5 minutos, patterns consistentes, selectores estables

**JORGE:**  
**Cuatro:** Aprende de tu equipo.  
Si commiteas el `.context/`, todo tu equipo comparte el conocimiento del agente.

**Cinco:** Y lo mejor... te libera para hacer lo importante.  
Tú piensas **qué** probar. El agente se encarga del **cómo**.

---

## ESCENA 11: CASOS DE USO REAL (6:15 - 7:00)

**[JORGE más casual, contando experiencias]**

**JORGE:**  
Déjame contarte casos reales.

**Feature nueva:**  
Desarrollas un login form. Escribes la spec en 5 minutos. El agente genera 15 tests en otros 5. Total: 10 minutos.

**[IMAGEN EN PANTALLA: Timeline mostrando el proceso]**

**Test que falla:**  
Un test se rompe después de un refactor. Le dices: "El test TC-003 falló, ayúdame a fixearlo"

El agente:
1. Lee el error
2. Compara el test con el componente
3. Te dice: "El selector cambió, era `.btn-submit` ahora es `.btn-primary`"
4. Lo fixea
5. Re-corre el test

**[IMAGEN EN PANTALLA: Diagrama de secuencia del Fix]**

**JORGE:**  
2 minutos resuelto. Antes te llevaba 20 minutos debuggeando.

**Code review:**  
Tu reviewer pregunta por cobertura. "Genera reporte de cobertura" → El agente te muestra qué componentes faltan probar.

---

## ESCENA 12: ARQUITECTURA PORTABLE (7:00 - 7:30)

**[JORGE señalando la estructura de carpetas]**

**JORGE:**  
Y es **portable**. Lo copias a cualquier proyecto y funciona.

**[IMAGEN EN PANTALLA: Estructura de carpetas del proyecto]**

```
e2e-testing/
├── .opencode/       ← Configuración del agente
├── knowledge/       ← Conocimiento universal
├── .context/        ← Aprende tu proyecto
├── test-specs/      ← Tus especificaciones
├── tests/           ← Tests generados
└── page-objects/    ← Page Objects generados
```

**JORGE:**  
Lo instalas en React, Vue, Angular, Svelte... lo que sea.

Detecta el framework automáticamente y adapta los tests.

---

## ESCENA 13: TECNOLOGÍA (7:30 - 8:00)

**[JORGE tono técnico pero accesible]**

**JORGE:**  
Tecnológicamente, usa:

**[IMAGEN EN PANTALLA: Logos de tecnologías]**

- **OpenCode** como interfaz
- **Claude** (AI Model) como cerebro
- **Playwright** para ejecutar tests
- **Markdown** para specs legibles
- **JSON** para contexto estructurado

**JORGE:**  
Pero lo mejor: no necesitas configurar nada. Instalas, dices "Analiza el proyecto", y ya.

**[Chasquea los dedos]**

Así de simple.

---

## ESCENA 14: COMUNIDAD Y CUSTOMIZACIÓN (8:00 - 8:30)

**[JORGE más relajado]**

**JORGE:**  
Y es customizable al 100%.

¿Tu equipo prefiere `data-qa` en lugar de `data-testid`?  
Editas `knowledge/selector-strategy.md` y listo.

**[IMAGEN EN PANTALLA: Editando un archivo de knowledge]**

¿Tienes patrones específicos de tu empresa?  
Los agregas a `knowledge/patterns.md`.

**[IMAGEN EN PANTALLA: Archivo patterns.md abierto]**

El agente respeta tus reglas.

**JORGE:**  
Es como tener un QA Engineer experto que sigue **tus** estándares.

---

## ESCENA 15: CASOS EXTREMOS (8:30 - 9:00)

**[JORGE respondiendo preguntas imaginarias]**

**JORGE:**  
"¿Pero funciona con mi setup?"

Sí. React, Vue, Angular, Svelte. Vite, Webpack, lo que uses.

**[IMAGEN EN PANTALLA: Checklist de frameworks compatibles]**

"¿Modifica mi código de producción?"

Solo si le das permiso. Te pregunta antes de agregar `data-testid`.

"¿Necesito saber Playwright?"

No. Tú escribes "qué" quieres probar en español simple. El agente escribe el código.

**[IMAGEN EN PANTALLA: Spec en español → Tests en TypeScript]**

"¿Y si mi proyecto es gigante?"

Mejor todavía. El contexto es incremental. Aprende a medida que avanzas.

---

## ESCENA 16: DEMO COMPLETA (9:00 - 10:30)

**[JORGE muestra una demo en vivo o simulada]**

**JORGE:**  
Ok, déjame mostrarte el flujo completo en acción.

**[PANTALLA COMPLETA: Terminal/Editor]**

**Paso 1: Instalación**

```bash
cp -r e2e-testing /mi-proyecto/
cd e2e-testing
npm install
```

**JORGE (voz en off):**  
Copiamos el agente al proyecto e instalamos dependencias.

---

**Paso 2: Bootstrap**

**[PANTALLA: OpenCode interface]**

```
Usuario: "Analiza el proyecto"
```

**[ANIMACIÓN: Agente escaneando archivos]**

```
Agente: 
✅ Framework detectado: React + Vite
✅ Encontrados 12 componentes
✅ Detectadas 5 rutas
✅ Contexto guardado en .context/
```

**JORGE (voz en off):**  
En segundos, el agente entendió todo el proyecto.

---

**Paso 3: Crear spec**

**[PANTALLA: Editando test-specs/login-feature-v2.md]**

```markdown
---
format: v2.0-autonomous
---

## Contexto
Login con email y password que valida contra API.

## User Journey
1. Usuario ingresa email y password
2. Submit form
3. Si válido → dashboard
4. Si inválido → error

## Criterios
- [ ] Validar email
- [ ] Validar password
- [ ] Manejar error 401
- [ ] Mostrar loading
```

**JORGE (voz en off):**  
Una spec simple, directo al punto.

---

**Paso 4: Generar tests**

**[PANTALLA: OpenCode]**

```
Usuario: "Analiza y crea tests para login"
```

**[ANIMACIÓN: Agente pensando]**

```
Agente:
📋 Propongo 12 test cases:

Happy Path:
  ✓ TC-001: Login exitoso con credenciales válidas
  ✓ TC-002: Redirige a /dashboard al hacer login

Validaciones:
  ✓ TC-003: Error si email vacío
  ✓ TC-004: Error si email inválido
  ✓ TC-005: Error si password vacío
  
Errores de API:
  ✓ TC-006: Maneja error 401 (credenciales inválidas)
  ✓ TC-007: Maneja error 500 (server error)
  ✓ TC-008: Maneja timeout de red

UX:
  ✓ TC-009: Muestra loading durante request
  ✓ TC-010: Deshabilita botón durante submit
  ✓ TC-011: Guarda token en localStorage
  ✓ TC-012: Limpia form después de error

¿Proceder con estos tests?
```

**JORGE (voz en off):**  
Mira eso. Casos que tal vez no hubieras pensado.

---

**[PANTALLA: OpenCode]**

```
Usuario: "Sí, procede"
```

**[ANIMACIÓN: Archivos siendo creados rápidamente]**

```
Agente:
✅ Creado: page-objects/LoginPage.ts
✅ Creado: tests/login.spec.ts (12 tests)
✅ Actualizado: .context/components-map.json

¿Quieres que agregue data-testid a LoginForm?
```

```
Usuario: "Sí"
```

```
Agente:
✅ Modificado: src/components/LoginForm.jsx
   - Agregado data-testid="email-input"
   - Agregado data-testid="password-input"
   - Agregado data-testid="submit-button"

✅ Actualizado: LoginPage.ts para usar data-testid

Corriendo tests...
```

**[ANIMACIÓN: Tests ejecutándose]**

```
12 passed (4.2s)

✅ Todos los tests pasaron
```

**JORGE (vuelve a cámara):**  
De spec a 12 tests funcionando en menos de 2 minutos.

---

## ESCENA 17: IMPACTO EN EL WORKFLOW (10:30 - 11:00)

**[JORGE reflexivo]**

**JORGE:**  
Esto cambia completamente tu workflow.

**[IMAGEN EN PANTALLA: Comparación Antes vs Después]**

**Antes:**
```
Developer escribe feature → 2 horas
Developer escribe tests → 2 horas
Code review → 1 hora
Fix tests rotos → 1 hora
Total: 6 horas
```

**Después:**
```
Developer escribe feature → 2 horas
Developer escribe spec → 5 minutos
Agente genera tests → 5 minutos
Code review → 30 minutos
Fix tests (asistido) → 10 minutos
Total: 3 horas
```

**JORGE:**  
**50% menos tiempo.** Y con mejor calidad.

---

## ESCENA 18: PARA QUIÉN ES ESTO (11:00 - 11:30)

**[JORGE mirando a cámara, serio]**

**JORGE:**  
¿Para quién es esto?

**[Enumera señalando]**

**Developers** que odian escribir tests pero saben que son necesarios.

**QA Engineers** que quieren escalar su trabajo sin contratar más gente.

**Tech Leads** que quieren consistencia en los tests del equipo.

**Startups** que necesitan mover rápido sin sacrificar calidad.

**[IMAGEN EN PANTALLA: Diversos perfiles de usuarios]**

**JORGE:**  
Si escribes código frontend y necesitas tests E2E... esto es para ti.

---

## ESCENA 19: LIMITACIONES Y HONESTIDAD (11:30 - 12:00)

**[JORGE honesto]**

**JORGE:**  
Seamos claros. No es mágico.

**[Cuenta con los dedos]**

**Uno:** Necesitas escribir specs claras. Garbage in, garbage out.

**Dos:** Los tests generados son buenos, pero **revísalos**. El agente es inteligente, pero tú conoces tu app mejor.

**Tres:** Primera vez con un proyecto grande puede tomar tiempo. El bootstrap escanea todo.

**[Pausa]**

**JORGE:**  
Pero incluso con esas limitaciones, es **órdenes de magnitud** mejor que hacerlo manualmente.

---

## ESCENA 20: EL FUTURO (12:00 - 12:30)

**[JORGE entusiasmado]**

**JORGE:**  
¿Y el futuro?

Imagina esto:

**[IMAGEN EN PANTALLA: Visión futura]**

- Integración con CI/CD para correr tests automáticamente
- Visual regression testing automático
- Tests de performance generados
- Auto-healing: tests que se arreglan solos cuando la UI cambia
- Compartir knowledge entre proyectos de tu organización

**JORGE:**  
El agente se vuelve más inteligente con cada proyecto, con cada equipo, con cada empresa que lo usa.

---

## ESCENA 21: LLAMADO A LA ACCIÓN (12:30 - 13:00)

**[JORGE directo a cámara, concluyente]**

**JORGE:**  
Mira, sé que suena demasiado bueno para ser verdad.

Por eso te invito: pruébalo.

**[IMAGEN EN PANTALLA: Link del repositorio]**

```
github.com/tu-repo/e2e-testing-agent
```

Es open source. Cópialo a tu proyecto. Dale 10 minutos.

**[JORGE sonríe]**

Si en 10 minutos no te generó un test que te habría llevado una hora escribir manualmente...

**[Se encoge de hombros]**

Bueno, perdiste 10 minutos.

**[Se inclina hacia adelante]**

Pero si funciona... acabas de recuperar **horas** de tu vida.

---

## ESCENA 22: CIERRE (13:00 - 13:30)

**[JORGE relajado, casual]**

**JORGE:**  
Soy Jorge, Ingeniero de Calidad.

Y ahora, en lugar de escribir tests todo el día...

**[Sonríe ampliamente]**

Paso tiempo haciendo cosas que realmente importan. Pensando en casos edge, mejorando la arquitectura, ayudando al equipo.

**[Señala a la cámara]**

Los tests... se escriben solos.

**[IMAGEN EN PANTALLA: Título final + links]**

```
E2E TESTING AGENT
Porque tu tiempo vale más

📚 Docs: e2e-testing/README.md
🔬 Technical Deep Dive: TECHNICAL_DEEP_DIVE.md
💻 Repo: github.com/...
```

**JORGE:**  
Nos vemos en los tests.

**[Guiña el ojo]**

Bueno, **tus** tests. Yo ya no los escribo.

**[FADE OUT]**

---

## NOTAS PARA PRODUCCIÓN

### Imágenes a Generar:

1. **Código de tests E2E tradicional** (scrolling, muchas líneas)
2. **Desarrollador frustrado** mirando tests fallidos
3. **Logo/Título del proyecto** (animado)
4. **Código de Counter.jsx** simple y limpio
5. **Archivo markdown con spec** legible
6. **Animación de archivos siendo creados** (rápida)
7. **Diagrama Knowledge vs Context** (visual simple)
8. **Diagrama de secuencia Bootstrap** (paso a paso animado)
9. **Diagrama de secuencia Test Creation** (con knowledge + context convergiendo)
10. **Split screen**: knowledge/ y .context/ archivos
11. **Lista de test cases propuestos** (clara)
12. **Diagrama del Learning Loop** (circular)
13. **Archivo learned-patterns.md** con insights
14. **Comparación Manual vs Agente** (lado a lado)
15. **Timeline del proceso** (visual)
16. **Diagrama de secuencia del Fix** (rápido)
17. **Estructura de carpetas** del proyecto (árbol)
18. **Logos de tecnologías** (OpenCode, Claude, Playwright)
19. **Checklist de frameworks** compatibles
20. **Spec en español → Tests en TypeScript** (transformación)
21. **Demo: Terminal/Editor** con comandos
22. **Demo: OpenCode interface** con diálogo
23. **Demo: Archivos siendo creados** (animación)
24. **Comparación Antes vs Después** (tabla/visual)
25. **Diversos perfiles de usuarios** (iconos)
26. **Visión futura** (conceptual/futurista)
27. **Link del repositorio** (grande, claro)
28. **Título final + links** (pantalla de cierre)

### Timing Total: ~13:30 minutos

### Tono:
- Profesional pero accesible
- Entusiasta sin ser exagerado
- Honesto sobre limitaciones
- Técnico cuando es necesario pero explicando claramente

### Énfasis Visual:
- Diagramas de secuencia animados paso a paso
- Demos en tiempo real o simuladas realistas
- Transiciones suaves entre conceptos
- Texto en pantalla para reforzar puntos clave

---

**FIN DEL GUIÓN**
