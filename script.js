const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");
const emptyMessage = document.getElementById("empty-message");

// Función para agregar una tarea
function addTask() {
    const taskText = inputBox.value.trim();

    // Validación de entradas vacías o solo espacios
    if (taskText === "") {
        alert("Debes escribir algo antes de agregar una tarea.");
        inputBox.value = "";
        return;
    }

    // Crear elemento <li> con la estructura de tarjeta
    const li = document.createElement("li");
    li.innerHTML = `
        <span class="task-text">${escapeHTML(taskText)}</span>
        <div class="btn-group">
            <button class="btn-action toggle-btn">Check</button>
            <button class="btn-action delete-btn">Delete</button>
        </div>
    `;

    listContainer.appendChild(li);
    inputBox.value = ""; // Limpiar input

    saveData();
    showMessage();
}

// Delegación de eventos en list-container (Completar / Deshacer y Eliminar)
listContainer.addEventListener("click", function (e) {
    const li = e.target.closest("li");
    if (!li) return;

    // Si se hace clic en el botón Check/Undo o directamente sobre el texto de la tarea
    if (e.target.classList.contains("toggle-btn") || e.target.classList.contains("task-text")) {
        li.classList.toggle("checked");
        const toggleBtn = li.querySelector(".toggle-btn");
        
        // Cambiar el texto del botón entre Check y Undo según el estado
        if (li.classList.contains("checked")) {
            toggleBtn.textContent = "Undo";
        } else {
            toggleBtn.textContent = "Check";
        }

        saveData();
    } 
    // Si se hace clic en el botón Delete
    else if (e.target.classList.contains("delete-btn")) {
        li.remove();
        saveData();
        showMessage();
    }
});

// Función showMessage: muestra u oculta "no tienes tareas pendientes"
function showMessage() {
    if (listContainer.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

// Guardar estado en localStorage
function saveData() {
    localStorage.setItem("todoData_P13", listContainer.innerHTML);
}

// Recuperar tareas al cargar o refrescar la página
function showTasks() {
    const savedData = localStorage.getItem("todoData_P13");
    if (savedData) {
        listContainer.innerHTML = savedData;
    }
    showMessage();
}

// Evitar inyección de código HTML si el usuario escribe etiquetas
function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

// Evento clic en el botón Agregar tarea
addBtn.addEventListener("click", addTask);

// Funcionalidad extra con tecla Enter
inputBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Inicializar la aplicación al cargar
showTasks();