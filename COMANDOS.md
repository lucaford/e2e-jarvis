# 📝 Comandos - E2E Testing Agent

Guía rápida de qué decirle a OpenCode para usar el agente de testing.

---

## 🚀 Primera Vez (Bootstrap)

Antes de crear tests, el agente necesita aprender tu proyecto:

```
"Analiza el proyecto para testing"
```

o más específico:

```
"Bootstrap e2e testing"
```

o también:

```
"Inicializa el agente de testing"
```

**Esto detecta:**
- Framework (React, Vue, Angular, etc.)
- Componentes
- Rutas
- Estructura del proyecto

**Se hace una sola vez** (o cuando cambies mucho la estructura).

---

## ✍️ Crear Tests

### Comando Principal

```
"Analiza y crea tests para [nombre-del-spec]"
```

**Ejemplos:**
```
"Analiza y crea tests para login"
"Analiza y crea tests para counter-feature-v2"
"Analiza y crea tests para checkout"
```

**El agente va a:**
1. Leer tu spec en `test-specs/[nombre].md`
2. Analizar los componentes involucrados
3. Proponerte tests comprensivos (happy path, errores, edge cases)
4. Esperar tu aprobación
5. Generar Page Object + tests
6. Preguntar si quieres agregar data-testid
7. Correr los tests
8. Mostrarte resultados

---

## 🏷️ Agregar Data Test IDs

```
"Agrega data-testid a [componente]"
```

**Ejemplos:**
```
"Agrega data-testid al botón de login"
"Agrega data-testid a LoginForm"
"Agrega data-testid a todos los botones de Counter"
```

---

## ▶️ Correr Tests

```
"Corre los tests de [feature]"
```

**Ejemplos:**
```
"Corre los tests de login"
"Corre todos los tests"
"Corre los tests e2e"
```

---

## 📊 Reportes y Análisis

### Ver cobertura

```
"Genera reporte de cobertura"
```

o

```
"Qué componentes tienen tests?"
```

### Ver qué falta

```
"Qué componentes no tienen tests?"
```

o

```
"Qué features faltan probar?"
```

---

## 🔧 Debugging

### Test falla

```
"El test [nombre] falló, ayúdame a fixearlo"
```

**Ejemplo:**
```
"El test TC-003 de login falló, qué pasó?"
```

### Actualizar test

```
"Actualiza el test de [feature] porque cambió el componente"
```

**Ejemplo:**
```
"Actualiza el test de login porque cambié el LoginForm"
```

---

## 🔄 Re-analizar Proyecto

Si cambiaste mucho la estructura del proyecto:

```
"Analiza el proyecto para testing de nuevo"
```

o

```
"Re-bootstrap el agente"
```

---

## 📚 Ver Contexto Aprendido

```
"Qué sabes de mi proyecto?"
```

o

```
"Muéstrame el contexto aprendido"
```

---

## ⚙️ Comandos Avanzados

### Generar múltiples tests

```
"Crea tests para login, signup y dashboard"
```

### Agregar test específico

```
"Agrega un test para el edge case de contraseña muy larga en login"
```

### Ver Page Objects generados

```
"Muéstrame los page objects generados"
```

---

## 🎯 Tabla de Referencia Rápida

| Acción | Comando |
|--------|---------|
| **Bootstrap (primera vez)** | `"Analiza el proyecto para testing"` |
| **Crear tests** | `"Analiza y crea tests para [feature]"` |
| **Agregar test IDs** | `"Agrega data-testid a [componente]"` |
| **Correr tests** | `"Corre los tests de [feature]"` |
| **Ver cobertura** | `"Genera reporte de cobertura"` |
| **Ver qué falta** | `"Qué componentes no tienen tests?"` |
| **Fix test** | `"El test X falló, ayúdame"` |
| **Actualizar test** | `"Actualiza el test de [feature]"` |
| **Re-analizar** | `"Analiza el proyecto para testing de nuevo"` |

---

## 💡 Tips

### ✅ Específico es mejor

```
❌ "Crea tests"
✅ "Analiza y crea tests para login"
```

### ✅ Menciona "testing" o "e2e"

Esto ayuda a OpenCode a entender que querés usar el agente de testing:

```
❌ "Analiza el proyecto"           (muy genérico)
✅ "Analiza el proyecto para testing"  (específico)
```

### ✅ Usa los nombres exactos de tus specs

El agente busca en `test-specs/[nombre].md`:

```
Si tu spec es: test-specs/checkout-flow.md
Di: "Analiza y crea tests para checkout-flow"
```

### ✅ Sé conversacional

No necesitas comandos exactos, el agente entiende:

```
"Ayudame a crear tests para el login"
"Necesito tests e2e para la página de checkout"
"El test de signup está fallando, qué hago?"
```

---

## 🚨 Si algo no funciona

### OpenCode no entiende el comando

Asegurate de mencionar "testing" o "e2e":

```
❌ "Analiza el proyecto"
✅ "Analiza el proyecto para testing e2e"
```

### El agente no encuentra tu spec

Verifica que el archivo exista:

```bash
ls test-specs/
# Debe aparecer: mi-feature.md
```

Luego usa el nombre exacto:
```
"Analiza y crea tests para mi-feature"
```

### El contexto está desactualizado

Re-analiza el proyecto:

```
"Analiza el proyecto para testing de nuevo"
```

---

**¿Dudas?** Preguntale directamente al agente:

```
"Cómo uso el agente de testing?"
"Qué comandos puedo usar para e2e tests?"
```
