const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

let tasks = [];

let currentFilter = "all";

/* Load tasks */

function loadTasks(){

const savedTasks =
localStorage.getItem("tasks");

if(savedTasks){

tasks =
JSON.parse(savedTasks);

}

renderTasks();
}

/* Save tasks */

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

/* Add task */

function addTask(){

const text =
taskInput.value.trim();

if(text==="") return;

tasks.push({

id: Date.now(),

text: text,

completed:false

});

taskInput.value = "";

saveTasks();

renderTasks();

}

/* Render tasks */

function renderTasks(){

taskList.innerHTML = "";

let filteredTasks = tasks;

if(currentFilter==="active"){

filteredTasks =
tasks.filter(
task => !task.completed
);

}

if(currentFilter==="completed"){

filteredTasks =
tasks.filter(
task => task.completed
);

}

filteredTasks.forEach(task => {

const li =
document.createElement("li");

li.dataset.id = task.id;

if(task.completed){

li.classList.add(
"completed"
);

}

li.innerHTML = `

<span>${task.text}</span>

<div>

<button class="toggle">
✓
</button>

<button class="edit">
Edit
</button>

<button class="delete">
Delete
</button>

</div>

`;

taskList.appendChild(li);

});

}

/* Edit task */

function editTask(id){

const task =
tasks.find(
t => t.id === id
);

const newText =
prompt(
"Edit Task",
task.text
);

if(newText){

task.text = newText;

saveTasks();

renderTasks();

}

}

/* Toggle task */

function toggleTask(id){

const task =
tasks.find(
t => t.id === id
);

task.completed =
!task.completed;

saveTasks();

renderTasks();

}

/* Delete task */

function deleteTask(id){

tasks =
tasks.filter(
task => task.id !== id
);

saveTasks();

renderTasks();

}

/* Add button event */

addBtn.addEventListener(
"click",
addTask
);

/* Event delegation */

taskList.addEventListener(
"click",
function(e){

const li =
e.target.closest("li");

if(!li) return;

const id =
Number(li.dataset.id);

if(
e.target.classList.contains(
"delete"
)
){

deleteTask(id);

}

if(
e.target.classList.contains(
"toggle"
)
){

toggleTask(id);

}

if(
e.target.classList.contains(
"edit"
)
){

editTask(id);

}

}
);

/* Filters */

document
.querySelectorAll(
"[data-filter]"
)
.forEach(button => {

button.addEventListener(
"click",
() => {

currentFilter =
button.dataset.filter;

renderTasks();

}
);

});

loadTasks();