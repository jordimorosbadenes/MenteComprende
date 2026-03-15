# MenteComprende 🧠

Web interactiva de actividades de logopedia. Diseñada para ser sencilla, accesible y fácil de usar por pacientes con dificultades de comprensión.

Funciona **100% en GitHub Pages** — no requiere backend ni servidores adicionales.

---

## 📁 Estructura del proyecto

```
MenteComprende/
├── index.html          # Página principal con grid de actividades
├── activity.html       # Página del reproductor de actividad (compartida)
├── css/
│   └── styles.css      # Estilos globales
├── js/
│   ├── data.js         # Datos de todas las actividades e ítems
│   ├── svgs.js         # Biblioteca de ilustraciones SVG
│   ├── main.js         # Lógica de la página principal
│   └── activity.js     # Lógica del drag & drop, pistas y recompensas
└── README.md           # Este archivo
```

---

## 🎮 Cómo funciona

### Página principal (`index.html`)
- Muestra una cuadrícula de tarjetas con todas las actividades
- Cada tarjeta indica títulO, descripción, icono y estado (disponible / próximamente)
- Muestra el progreso del paciente (guardado en `localStorage`)

### Página de actividad (`activity.html`)
- Carga la actividad según el parámetro URL `?id=nombre-de-actividad`
- Muestra la instrucción del ítem actual
- El paciente arrastra un objeto (draggable) al destino (target)
- **Sistema de pistas:**
  - A los 5 segundos sin interacción: el objeto arrastrable parpadea
  - A los 10 segundos: el destino también parpadea
- Al completar: pantalla de recompensa con confeti y retroalimentación
- Flecha para pasar al siguiente ítem
- Al terminar todos: pantalla de actividad completada

---

## ➕ Cómo añadir una nueva actividad

### 1. Añadir los datos en `js/data.js`

Añade un nuevo objeto al array `ACTIVITIES`:

```javascript
{
  id: "mi-actividad",             // ID único, usado en la URL
  title: "Mi Nueva Actividad",    // Título visible
  description: "Descripción corta de la actividad",
  icon: "🎯",                     // Emoji como icono
  color: "#FF5722",               // Color del borde de la tarjeta
  available: true,                // true = accesible, false = placeholder
  items: [
    {
      instruction: "Arrastra el gato y colócalo encima del sofá.",
      draggableId: "gato",         // ID del SVG arrastrable (debe existir en svgs.js)
      draggableLabel: "Gato",      // Texto debajo del objeto
      targetId: "sofa",            // ID del SVG destino (debe existir en svgs.js)
      targetLabel: "Sofá",         // Texto debajo del destino
      feedback: "¡Genial! El gato está cómodo en el sofá."
    }
    // ... más ítems
  ]
}
```

### 2. Añadir los SVGs en `js/svgs.js`

Añade los SVGs correspondientes al objeto `SVG_LIBRARY`:

```javascript
SVG_LIBRARY.gato = `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- SVG del gato aquí -->
  </svg>
`;

SVG_LIBRARY.sofa = `
  <svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <!-- SVG del sofá aquí -->
  </svg>
`;
```

**Recomendaciones para SVGs:**
- Usar `viewBox` para que sean escalables
- Colores brillantes y formas claras
- Tamaño recomendado del viewBox: ~100x100 para draggables, ~160x140 para targets
- Sin dependencias externas (todo inline)

### 3. ¡Listo!

No hay que tocar ningún otro archivo. La actividad aparecerá automáticamente en la página principal.

---

## ➕ Cómo añadir un nuevo ítem a una actividad existente

1. Abre `js/data.js`
2. Busca la actividad por su `id`
3. Añade un nuevo objeto al array `items` de esa actividad
4. Asegúrate de que los SVGs del `draggableId` y `targetId` existen en `js/svgs.js`

---

## 🎨 Tipos de actividad soportados

Actualmente el sistema soporta actividades de tipo **drag & drop** (arrastrar y soltar). La arquitectura permite añadir nuevos tipos de actividad en el futuro añadiendo:

1. Un nuevo tipo de renderizado en `activity.js`
2. Un campo `type` en los datos de la actividad/ítem

Posibles tipos futuros:
- **Selección** — Elegir la opción correcta entre varias
- **Secuencia** — Ordenar elementos en el orden correcto
- **Asociación** — Emparejar elementos relacionados
- **Identificación** — Tocar/clicar el elemento correcto

---

## 💾 Persistencia

El progreso se guarda en `localStorage` del navegador:
- Clave: `mc-progress`
- Formato: `{ "id-actividad": { completed: [0,1,2], current: 3 } }`
- Se mantiene entre sesiones del navegador
- Se puede borrar limpiando el localStorage

---

## ⏱ Sistema de pistas

Los tiempos de pista se configuran en `js/activity.js`:

```javascript
const HINT_DELAY_1 = 5000;  // ms - parpadeo del objeto arrastrable
const HINT_DELAY_2 = 10000; // ms - parpadeo del destino
```

---

## 🚀 Despliegue en GitHub Pages

### Opción 1: Desde la rama `main`

1. Crear un repositorio en GitHub
2. Subir todos los archivos a la rama `main`
3. Ir a **Settings → Pages**
4. En "Source" seleccionar **Deploy from a branch**
5. Seleccionar la rama `main` y carpeta `/ (root)`
6. Guardar
7. La web estará disponible en `https://tu-usuario.github.io/nombre-repo/`

### Opción 2: Usando GitHub Actions (automático)

GitHub Pages se puede configurar para desplegar automáticamente con cada push.

### Comandos rápidos:

```bash
git init
git add .
git commit -m "Versión inicial de MenteComprende"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/MenteComprende.git
git push -u origin main
```

---

## 🛠 Para IAs: Guía de contribución

Si una IA está leyendo este README para añadir contenido al proyecto:

### Convenciones
- **Idioma del código**: comentarios y variables en castellano cuando sea posible
- **ID de actividades**: lowercase con guiones (`ordenes-sencillas`)
- **ID de SVGs**: lowercase sin guiones (`camiseta`, `armario`)
- **SVGs**: inline, sin dependencias externas, con viewBox
- **Colores de tarjetas**: usar colores Material Design (#4CAF50, #FF9800, etc.)

### Checklist para añadir contenido
- [ ] Datos del ítem/actividad en `js/data.js`
- [ ] SVGs necesarios en `js/svgs.js`
- [ ] Probar que el arrastre funciona correctamente
- [ ] Verificar que las pistas se activan
- [ ] Verificar la retroalimentación
- [ ] Actualizar este README si se añade un nuevo tipo de actividad

### Estructura de un ítem
```javascript
{
  instruction: "Texto claro y sencillo de la orden",  // Frase simple e imperativa
  draggableId: "id-svg-arrastrable",                  // Existe en SVG_LIBRARY
  draggableLabel: "Nombre visible",                   // Se muestra debajo
  targetId: "id-svg-destino",                         // Existe en SVG_LIBRARY
  targetLabel: "Nombre visible",                      // Se muestra debajo
  feedback: "Mensaje positivo de retroalimentación"   // Educativo y alentador
}
```

### Estilo de las instrucciones
- Empezar con verbo imperativo: "Arrastra...", "Coloca...", "Pon..."
- Lenguaje sencillo y directo
- Indicar claramente el objeto y el destino
- Ejemplo: "Arrastra el [OBJETO] y colócalo [dentro/encima/debajo] del [DESTINO]."

### Estilo del feedback
- Empezar con exclamación positiva: "¡Muy bien!", "¡Genial!", "¡Fantástico!"
- Explicar brevemente por qué la acción es correcta o útil
- Ejemplo: "¡Muy bien! Has guardado la camiseta en el armario. Guardar la ropa ayuda a mantener todo ordenado."

---

## 📋 Actividades incluidas

| ID | Título | Estado | Ítems |
|----|--------|--------|-------|
| `ordenes-sencillas` | Órdenes Sencillas | ✅ Disponible | 5 |
| `colores` | Los Colores | ⏳ Placeholder | 0 |
| `animales` | Los Animales | ⏳ Placeholder | 0 |
| `cuerpo` | Partes del Cuerpo | ⏳ Placeholder | 0 |
| `alimentos` | Los Alimentos | ⏳ Placeholder | 0 |

---

## 🧰 Tecnologías

- HTML5 + CSS3 + JavaScript vanilla
- Google Fonts (Nunito)
- SVG inline para ilustraciones
- localStorage para persistencia
- Pointer Events API para drag & drop (compatible con ratón y táctil)
- Sin frameworks ni dependencias externas
