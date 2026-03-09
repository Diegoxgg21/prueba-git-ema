# 📋 Gestor de Tareas - Documentación Completa

## 📖 Descripción General

Este proyecto es una **aplicación web de Gestor de Tareas (TODO List)** desarrollada con **HTML, CSS y JavaScript vanilla**. Es una aplicación de dificultad media que integra:

- ✅ Interfaz interactiva y responsiva
- ✅ Gestión dinámica de datos
- ✅ Almacenamiento persistente con localStorage
- ✅ Sistema de filtrado y categorización
- ✅ Diseño moderno con animaciones

---

## 🎯 Características Principales

### 1. **Gestión de Tareas**
- Agregar nuevas tareas con validación
- Eliminar tareas individuales
- Marcar tareas como completadas/pendientes
- Limpiar todas las tareas completadas de una sola vez

### 2. **Sistema de Categorías**
- 4 categorías disponibles:
  - 💼 Trabajo
  - 🏠 Personal
  - 💪 Salud
  - 🛒 Compras
- Cada categoría tiene su propio color e icono

### 3. **Filtrado Inteligente**
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas no completadas
- **Completadas**: Solo tareas marcadas como hechas

### 4. **Contadores en Tiempo Real**
- Número de tareas pendientes
- Número de tareas completadas
- Se actualizan automáticamente

### 5. **Almacenamiento Persistente**
- Los datos se guardan en `localStorage`
- Las tareas persisten al recargar la página
- Sin necesidad de servidor backend

---

## 📁 Estructura del Proyecto

```
proyecto-git-ema/
│
├── index.html           # Estructura HTML
├── css/
│   └── stylesheet.css   # Estilos CSS
├── js/
│   └── script.js        # Lógica JavaScript
└── README.md            # Este archivo
```

---

## 🛠️ Explicación Técnica

### HTML (`index.html`)

**Estructura base:**
```html
<!DOCTYPE html>
<html lang="es">
```
- Define el documento como HTML5 con idioma español

**Secciones principales:**

1. **Encabezado** (`<header>`)
   - Título principal y subtítulo
   - Estilos degradados llamativos

2. **Sección de entrada** (`.seccion-entrada`)
   ```html
   <input id="inputTarea" class="input-tarea">
   <select id="categoriaTarea" class="select-categoria">
   <button id="btnAgregar" class="btn btn-agregar">
   ```
   - Input para la tarea
   - Select para elegir categoría
   - Botón para agregar

3. **Filtros** (`.filtros`)
   ```html
   <button class="btn-filtro" data-filtro="todas">Todas</button>
   ```
   - Botones con atributo `data-filtro` para JavaScript

4. **Contador** (`.contador`)
   - Espacios dinámicos para mostrar números

5. **Lista de tareas** (`<ul id="listaTareas">`)
   - Se rellena dinámicamente con JavaScript

6. **Botón para limpiar**
   - Elimina todas las tareas completadas

**Atributos importantes:**
- `id`: Para identificar elementos en JavaScript
- `class`: Para aplicar estilos CSS
- `data-filtro`: Atributo personalizado para filtros

---

### CSS (`stylesheet.css`)

**Variables CSS personalizadas:**
```css
:root {
    --color-principal: #6366f1;
    --color-secundario: #ec4899;
    --color-fondo: #0f172a;
    --color-tarjeta: #1e293b;
    /* ... más colores ... */
}
```
Esto facilita cambiar el tema globalmente.

**Diseño General:**

1. **Reset CSS**
   ```css
   * {
       margin: 0;
       padding: 0;
       box-sizing: border-box;
   }
   ```
   - Elimina márgenes y rellenos por defecto
   - `box-sizing: border-box` incluye padding en el ancho total

2. **Fondo y Body**
   ```css
   background: linear-gradient(135deg, var(--color-fondo) 0%, #1a2845 100%);
   ```
   - Degradado diagonal moderno

3. **Encabezado (.encabezado)**
   ```css
   background: linear-gradient(135deg, var(--color-principal) 0%, var(--color-secundario) 100%);
   border-radius: 15px;
   box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
   ```
   - Gradiente de colores
   - Bordes redondeados
   - Sombra 3D

4. **Inputs y Selects**
   ```css
   .input-tarea:focus {
       outline: none;
       border-color: var(--color-principal);
       box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
   }
   ```
   - Focus personalizado sin outline por defecto
   - Sombra de enfoque

5. **Botones**
   - `.btn-agregar`: Degradado principal
   - `.btn-filtro`: Cambio de estado con clase `.activo`
   - `.btn-limpiar`: Rojo con efecto hover

6. **Items de Tareas (.item-tarea)**
   ```css
   animation: slideIn 0.3s ease;
   border-left: 4px solid #334155;
   ```
   - Animación de entrada
   - Borde izquierdo de color según categoría

7. **Animaciones**
   ```css
   @keyframes slideIn {
       from { opacity: 0; transform: translateX(-20px); }
       to { opacity: 1; transform: translateX(0); }
   }
   @keyframes bounce {
       0%, 100% { transform: translateY(0); }
       50% { transform: translateY(-10px); }
   }
   ```

8. **Responsive Design**
   ```css
   @media (max-width: 600px) {
       .seccion-entrada {
           flex-direction: column;
       }
   }
   ```
   - Adapta el layout para dispositivos móviles

---

### JavaScript (`script.js`)

**Estructura modular con funciones especializadas:**

#### 1. **Variables Globales**
```javascript
let tareas = [];
let filtroActual = 'todas';
const CLAVE_LOCAL_STORAGE = 'tareas_gestor';
```
- Array para almacenar tareas
- Variable de filtro activo
- Clave para localStorage

#### 2. **Inicialización (DOMContentLoaded)**
```javascript
document.addEventListener('DOMContentLoaded', () => {
    cargarTareasLocalStorage();
    renderizarTareas();
    configurarEventos();
});
```
- Se ejecuta cuando el DOM está listo
- Carga datos, renderiza, configura eventos

#### 3. **Configurar Eventos (configurarEventos)**
```javascript
btnAgregar.addEventListener('click', agregarTarea);
inputTarea.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') agregarTarea();
});
```
- Event listeners para botones
- Soporte para tecla Enter

#### 4. **Agregar Tarea (agregarTarea)**
```javascript
function agregarTarea() {
    const texto = inputTarea.value.trim();
    
    // Validaciones
    if (texto === '') {
        mostrarAlerta('Por favor, escribe una tarea');
        return;
    }
    if (texto.length < 3) {
        mostrarAlerta('La tarea debe tener al menos 3 caracteres');
        return;
    }
    
    // Crear objeto tarea
    const nuevaTarea = {
        id: Date.now(),              // ID único basado en timestamp
        texto: texto,
        completada: false,
        categoria: categoriaTarea.value,
        fechaCreacion: new Date().toLocaleDateString()
    };
    
    tareas.unshift(nuevaTarea);      // Agregar al inicio
    guardarTareasLocalStorage();
    renderizarTareas();
    inputTarea.value = '';           // Limpiar input
}
```

#### 5. **Eliminar Tarea (eliminarTarea)**
```javascript
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarTareasLocalStorage();
    renderizarTareas();
}
```
- Usa `filter()` para crear nuevo array sin la tarea
- `filter()` retorna solo elementos donde la condición es verdadera

#### 6. **Alternar Completada (alternarCompletada)**
```javascript
function alternarCompletada(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = !tarea.completada;
        guardarTareasLocalStorage();
        renderizarTareas();
    }
}
```
- Usa `find()` para buscar la tarea
- Toggle con operador `!`

#### 7. **Renderizar Tareas (renderizarTareas)**
Función clave que:
- Filtra tareas según filtroActual
- Actualiza contadores
- Crea elementos HTML dinámicamente

```javascript
let tareasFiltradas = tareas;
if (filtroActual === 'pendientes') {
    tareasFiltradas = tareas.filter(t => !t.completada);
}

// Renderizar cada tarea
tareasFiltradas.forEach(tarea => {
    const li = document.createElement('li');
    li.className = `item-tarea ${tarea.completada ? 'completada' : ''} ${tarea.categoria}`;
    li.innerHTML = `...`;
    listaTareas.appendChild(li);
});
```

#### 8. **localStorage (guardar y cargar)**
```javascript
function guardarTareasLocalStorage() {
    localStorage.setItem(CLAVE_LOCAL_STORAGE, JSON.stringify(tareas));
}

function cargarTareasLocalStorage() {
    const tareasGuardadas = localStorage.getItem(CLAVE_LOCAL_STORAGE);
    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
    }
}
```
- `JSON.stringify()`: Convierte array a texto
- `JSON.parse()`: Convierte texto a objeto

#### 9. **Alertas Visuales (mostrarAlerta)**
```javascript
function mostrarAlerta(mensaje) {
    const alerta = document.createElement('div');
    alerta.style.cssText = `...`;
    alerta.textContent = mensaje;
    document.body.appendChild(alerta);
    
    setTimeout(() => {
        alerta.remove();
    }, 3000);
}
```
- Crea elemento dinámicamente
- Desaparece después de 3 segundos

---

## 🎓 Conceptos Programación Utilizados

### HTML
- Semántica: `<header>`, `<ul>`, `<li>`
- Atributos: `id`, `class`, `data-*`
- Input types: `text`, `checkbox`, `select`
- Event attributes: `onchange`, `onclick`

### CSS
- Selectores: class, id, pseudo-clases (`:focus`, `:hover`)
- Flexbox: `display: flex`, `gap`, `flex: 1`
- Gradientes: `linear-gradient()`
- Animaciones: `@keyframes`, `animation`
- Media queries: `@media (max-width: 600px)`
- Transiciones: `transition: all 0.3s ease`
- Variables CSS: `:root`, `--variable`

### JavaScript
- **Arrays**: `push()`, `filter()`, `find()`, `forEach()`
- **Strings**: `trim()`, `length`, `value`
- **Objetos**: Crear y acceder propiedades
- **Funciones**: Declaración, parámetros, return
- **DOM**: `getElementById()`, `querySelector()`, `createElement()`, `appendChild()`
- **Eventos**: `addEventListener()`, `click`, `keypress`, `change`
- **Condicionales**: `if`, `else`, operador ternario `? :`
- **Métodos**: `JSON.stringify()`, `JSON.parse()`
- **Web API**: `localStorage`, `Date`

---

## 💡 Cómo Funciona el Flujo

1. **Usuario escribe tarea** → Se valida
2. **Click en Agregar** → Se crea objeto tarea con ID único
3. **Se agrega al array** → Se guarda en localStorage
4. **Se llama renderizarTareas()** → Se limpia la lista HTML y se llenan nuevos elementos
5. **Se aplica filtro activo** → Se muestra solo tareas según el filtro
6. **Si marca completada** → Se actualiza la propiedad y se re-renderiza
7. **Si elimina** → Se filtra del array y se re-renderiza

---

## 🚀 Cómo Usar la Aplicación

1. **Abre** `index.html` en tu navegador
2. **Escribe una tarea** en el campo de texto
3. **Elige una categoría** del selector
4. **Presiona Enter o click** en "Agregar"
5. **Marca como completada** con el checkbox
6. **Filtra tareas** con los botones
7. **Elimina tareas** individualmente o todas las completadas

---

## 📱 Características de Responsividad

- ✅ Funciona en desktop
- ✅ Funciona en tablets
- ✅ Funciona en móviles
- Flex-direction cambia en pantallas pequeñas
- Font-sizes se adaptan

---

## 🔧 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- Soporte para localStorage

---

## 📝 Validaciones Implementadas

- ✅ Campo vacío → Muestra alerta
- ✅ Menos de 3 caracteres → Muestra alerta
- ✅ Confirmación al limpiar completadas
- ✅ Try-catch al cargar del localStorage

---

## 🎨 Paleta de Colores

| Elemento | Color | Código |
|----------|-------|--------|
| Principal | Índigo | #6366f1 |
| Secundario | Rosa | #ec4899 |
| Fondo | Azul oscuro | #0f172a |
| Texto | Gris claro | #f1f5f9 |
| Completado | Verde | #10b981 |
| Error | Rojo | #dc2626 |

---

## ✨ Extras Implementados

- Emojis en categorías y estados
- Animación bounce en mensaje vacío
- Fecha de creación de cada tarea
- Transiciones suaves en todos los elementos
- Sistema de alertas personalizado
- Efecto hover en items

---

## 📚 Recursos Utilizados

- HTML5 Semántico
- CSS3 (Flexbox, Gradientes, Animaciones)
- Vanilla JavaScript (ES6+)
- Web Storage API (localStorage)
- Date API

**Sin librerías externas** ✨

---

## 🎯 Dificultad: MEDIA ⭐⭐⭐

Esta aplicación tiene dificultad media porque:
- Combina los 3 lenguajes (HTML, CSS, JS)
- Maneja estado dinámico con JavaScript
- Implementa CRUD (Create, Read, Update, Delete)
- Usa array methods (`filter`, `find`, `forEach`)
- Gestiona eventos complejos
- Almacenamiento persistente con localStorage
- Diseño responsive
- Animaciones y transiciones

---

**¡Esperamos que disfrutes utilizando el Gestor de Tareas!** 🚀
