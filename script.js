const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Função para salvar no localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Atualiza barra de progresso
function updateProgress() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    const percent = total ? (done / total) * 100 : 0;
    progressText.textContent = `${done}/${total} tasks done ✅`;
    progressFill.style.width = `${percent}%`;
}

// Renderiza tarefas
function renderTasks(filter = "") {
    taskList.innerHTML = "";
    tasks
        .filter(t => t.text.toLowerCase().includes(filter.toLowerCase()))
        .forEach((task, i) => {
            const li = document.createElement("li");
            if (task.completed) li.classList.add("completed");

            const span = document.createElement("span");
            span.classList.add("editable");
            span.contentEditable = true;
            span.innerHTML = `${task.text} <small>${task.category}</small>`;

            // Atualiza texto ao terminar edição
            span.addEventListener("blur", () => {
                const newText = span.childNodes[0].textContent.trim();
                if (newText) {
                    tasks[i].text = newText;
                    saveTasks();
                    renderTasks(searchInput.value);
                } else {
                    span.textContent = task.text;
                }
            });

            const divButtons = document.createElement("div");
            divButtons.innerHTML = `
        <button onclick="toggleTask(${i})">✔️</button>
        <button class="delete" onclick="deleteTask(${i})">🗑️</button>
      `;

            li.appendChild(span);
            li.appendChild(divButtons);
            taskList.appendChild(li);
        });
    updateProgress();
}

// Adiciona tarefa
function addTask() {
    const text = taskInput.value.trim();
    const category = categorySelect.value;
    if (!text) return;
    tasks.push({ text, category, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

// Marcar concluída
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    saveTasks();
    renderTasks(searchInput.value);
}

// Deletar tarefa
function deleteTask(i) {
    tasks.splice(i, 1);
    saveTasks();
    renderTasks(searchInput.value);
}

addTaskBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", e => renderTasks(e.target.value));

// Tema claro/escuro
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Relógio digital
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    clock.textContent = `🕒 ${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();

// Inicializa
renderTasks();
