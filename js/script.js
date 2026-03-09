// Variables globales
let tareas = [];
let filtroActual = 'todas';
const CLAVE_LOCAL_STORAGE = 'tareas_gestor';

// Elementos del DOM
const inputTarea = document.getElementById('inputTarea');
const categoriaTarea = document.getElementById('categoriaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');
const btnLimpiar = document.getElementById('btnLimpiar');
const contadorPendientes = document.getElementById('contadorPendientes');
const contadorCompletadas = document.getElementById('contadorCompletadas');
const botonesFiltro = document.querySelectorAll('.btn-filtro');

// INICIALIZAR
document.addEventListener('DOMContentLoaded', () => {
    cargarTareasLocalStorage();
    renderizarTareas();
    configurarEventos();
});

// CONFIGURAR EVENTOS
function configurarEventos() {
    btnAgregar.addEventListener('click', agregarTarea);
    inputTarea.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            agregarTarea();
        }
    });
    btnLimpiar.addEventListener('click', limpiarCompletadas);
    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', (e) => {
            botonesFiltro.forEach(b => b.classList.remove('activo'));
            e.target.classList.add('activo');
            filtroActual = e.target.dataset.filtro;
            renderizarTareas();
        });
    });
}

// AGREGAR TAREA
function agregarTarea() {
    const texto = inputTarea.value.trim();
    const categoria = categoriaTarea.value;

    if (texto === '') {
        mostrarAlerta('Por favor, escribe una tarea');
        return;
    }

    if (texto.length < 3) {
        mostrarAlerta('La tarea debe tener al menos 3 caracteres');
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        completada: false,
        categoria: categoria,
        fechaCreacion: new Date().toLocaleDateString()
    };

    tareas.unshift(nuevaTarea);
    guardarTareasLocalStorage();
    renderizarTareas();
    inputTarea.value = '';
    categoriaTarea.value = 'trabajo';
    inputTarea.focus();
}

// ELIMINAR TAREA
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarTareasLocalStorage();
    renderizarTareas();
}

// COMPLETAR/DESCCOMPLETAR TAREA
function alternarCompletada(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = !tarea.completada;
        guardarTareasLocalStorage();
        renderizarTareas();
    }
}

// RENDERIZAR TAREAS
function renderizarTareas() {
    listaTareas.innerHTML = '';

    // Filtrar tareas según el filtro activo
    let tareasFiltradas = tareas;
    if (filtroActual === 'pendientes') {
        tareasFiltradas = tareas.filter(t => !t.completada);
    } else if (filtroActual === 'completadas') {
        tareasFiltradas = tareas.filter(t => t.completada);
    }

    // Actualizar contadores
    const pendientes = tareas.filter(t => !t.completada).length;
    const completadas = tareas.filter(t => t.completada).length;
    contadorPendientes.textContent = pendientes;
    contadorCompletadas.textContent = completadas;

    // Mostrar mensaje si no hay tareas
    if (tareasFiltradas.length === 0) {
        listaTareas.innerHTML = `
            <div class="lista-vacia">
                <span class="emoji">📭</span>
                <p>${filtroActual === 'pendientes' ? 'No hay tareas pendientes' : 
                    filtroActual === 'completadas' ? 'No hay tareas completadas' : 
                    'No hay tareas aún. ¡Crea una!'}</p>
            </div>
        `;
        return;
    }

    // Renderizar cada tarea
    tareasFiltradas.forEach(tarea => {
        const li = document.createElement('li');
        const iconocategoria = obtenerIconoCategoria(tarea.categoria);
        
        li.className = `item-tarea ${tarea.completada ? 'completada' : ''} ${tarea.categoria}`;
        li.innerHTML = `
            <input 
                type="checkbox" 
                class="checkbox-tarea"
                ${tarea.completada ? 'checked' : ''}
                onchange="alternarCompletada(${tarea.id})"
            >
            <div class="texto-tarea">
                <strong>${tarea.texto}</strong>
                <br>
                <small style="color: var(--color-texto-gris); font-size: 0.8rem;">
                    ${tarea.fechaCreacion}
                </small>
            </div>
            <span class="categoria-etiqueta">${iconocategoria} ${tarea.categoria}</span>
            <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
        `;
        listaTareas.appendChild(li);
    });
}

// OBTENER ÍCONO DE CATEGORÍA
function obtenerIconoCategoria(categoria) {
    const iconos = {
        'trabajo': '💼',
        'personal': '🏠',
        'salud': '💪',
        'compras': '🛒'
    };
    return iconos[categoria] || '📌';
}

// LIMPIAR COMPLETADAS
function limpiarCompletadas() {
    const completadas = tareas.filter(t => t.completada);
    if (completadas.length === 0) {
        mostrarAlerta('No hay tareas completadas para limpiar');
        return;
    }

    if (confirm(`¿Eliminar ${completadas.length} tarea(s) completada(s)?`)) {
        tareas = tareas.filter(t => !t.completada);
        guardarTareasLocalStorage();
        renderizarTareas();
    }
}

// GUARDAR EN LOCAL STORAGE
function guardarTareasLocalStorage() {
    localStorage.setItem(CLAVE_LOCAL_STORAGE, JSON.stringify(tareas));
}

// CARGAR DEL LOCAL STORAGE
function cargarTareasLocalStorage() {
    const tareasGuardadas = localStorage.getItem(CLAVE_LOCAL_STORAGE);
    if (tareasGuardadas) {
        try {
            tareas = JSON.parse(tareasGuardadas);
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            tareas = [];
        }
    }
}

// MOSTRAR ALERTA
function mostrarAlerta(mensaje) {
    const alerta = document.createElement('div');
    alerta.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc2626;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideDown 0.3s ease;
    `;
    alerta.textContent = mensaje;
    document.body.appendChild(alerta);

    setTimeout(() => {
        alerta.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => alerta.remove(), 300);
    }, 3000);
}

// AGREGAR ANIMACIÓN CSS PARA ALERTAS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    @keyframes slideUp {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(-20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
