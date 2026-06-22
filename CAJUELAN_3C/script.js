const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const searchInput = document.getElementById("searchInput");
const clearCompleted = document.getElementById("clearCompleted");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active")
            return !task.completed;

        if(currentFilter === "completed")
            return task.completed;

        return true;
    });

    let searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    if(filteredTasks.length === 0){
        emptyMessage.style.display = "block";
    }else{
        emptyMessage.style.display = "none";
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-buttons">

                <button class="complete"
                onclick="toggleTask(${task.id})">
                ✓
                </button>

                <button class="edit"
                onclick="editTask(${task.id})">
                Edit
                </button>

                <button class="delete"
                onclick="deleteTask(${task.id})">
                Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    taskCount.textContent =
        `${tasks.length} Tasks`;
}

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function editTask(id){

    const task = tasks.find(t => t.id === id);

    const newText = prompt(
        "Edit task:",
        task.text
    );

    if(newText){

        task.text = newText.trim();

        saveTasks();
        renderTasks();
    }
}

function deleteTask(id){

    if(confirm("Delete this task?")){

        tasks = tasks.filter(
            task => task.id !== id
        );

        saveTasks();
        renderTasks();
    }
}

document
.querySelectorAll(".filter-btn")
.forEach(btn => {

    btn.addEventListener("click", () => {

        document
        .querySelectorAll(".filter-btn")
        .forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        currentFilter =
            btn.dataset.filter;

        renderTasks();
    });
});

searchInput.addEventListener(
    "input",
    renderTasks
);

clearCompleted.addEventListener(
    "click",
    () => {

        tasks = tasks.filter(
            task => !task.completed
        );

        saveTasks();
        renderTasks();
    }
);

addBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    e => {

        if(e.key === "Enter"){
            addTask();
        }
    }
);

document.getElementById("date")
.textContent =
new Date().toDateString();

renderTasks();