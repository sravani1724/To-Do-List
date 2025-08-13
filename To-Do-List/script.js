const addTask = document.getElementById("add-task");
const input = document.getElementById("input");
const taskList = document.querySelector("#task-list");
const buttons = document.querySelectorAll(".filterBtn");
const clearBtn = document.getElementById('clear');
let currentFilter = 'all';
let tasks = [];
let filterArr = [];
let counter = document.getElementById('count');

//counting the tasks
function updateCount() {
  const activeTasks = tasks.filter(task => !task.completed);
  let counts = 0;
  counts = activeTasks.length;
  counter.textContent = counts;
}

addTask.addEventListener("click", function () {
  const taskText = input.value;
  if (taskText !== "") {
    addInput(taskText);
    applyFilter();
  }
});
function addInput(userInput) {
  const newTask = {
    id: generateTaskId(),
    text: userInput,
    completed: false
  }
  tasks.push(newTask);
  updateCount();
}
//random function 
function generateTaskId() {
  return Math.floor(1000 + Math.random() * 9000);
}

function showTasks() {
  taskList.innerHTML = "";
  if (filterArr.length === 0) {
    taskList.innerHTML = '<li class="empty">Your to-do list is empty!</li>';
  }
  filterArr.forEach((task) => {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    const checkbox = document.createElement("input");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");
    //adding attributes and values
    deleteBtn.className = "delBtn";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    span.innerText = task.text;
    if (checkbox.checked === true) {
      span.classList.add('completed');
    }
    checkbox.addEventListener("change", () => {
      handleToggle(task.id);
    });
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    //append inside li
    li.append(checkbox);
    li.append(span);
    li.append(deleteBtn);
    taskList.append(li);
    input.value = "";
    //delete button
    deleteBtn.addEventListener("click", function(){
     tasks=tasks.filter(t => t.id !== task.id);
     applyFilter();
     updateCount();
    });
  });
}
function handleToggle(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed }
    } else {
      return task;
    }
  })
  applyFilter();
  updateCount();
}
document.addEventListener("DOMContentLoaded", () => {
  applyFilter();
});

//press enter key to add task
input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    const taskText = input.value;
     if(taskText!==""){
    addInput(taskText);
   // taskList.innerHTML = "";
    applyFilter();
     }
  }
})
//flter buttons
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach(filterBtn => filterBtn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.getAttribute("data-filter");
    applyFilter();
  })
})
function applyFilter() {
  if (currentFilter === 'all') {
    filterArr = tasks;
  } else if (currentFilter === 'active') {
    filterArr = tasks.filter(task => task.completed === false);
  } else{
    filterArr = tasks.filter(task => task.completed === true);
  }
  showTasks();
}
clearBtn.addEventListener('click',()=>{
  tasks=tasks.filter(task=> !task.completed);
  applyFilter();
  updateCount();
});