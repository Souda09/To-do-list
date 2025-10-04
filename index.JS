// Select elements
let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let columns = document.querySelectorAll(".column");

let draggedTask = null;

// Function to create a new task
function createTask(text) {
  let task = document.createElement("div");
  task.classList.add("task");
  task.setAttribute("draggable", "true");

  // Text span
  let span = document.createElement("span");
  span.textContent = text;

  // Edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  editBtn.addEventListener("click", function () {
    let newText = prompt("Edit task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText;
    }
  });

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function () {
    task.remove();
  });

  task.appendChild(span);
  task.appendChild(editBtn);
  task.appendChild(deleteBtn);

  // Drag events
  task.addEventListener("dragstart", function () {
    draggedTask = task;
    setTimeout(() => (task.style.display = "none"), 0);
  });

  task.addEventListener("dragend", function () {
    setTimeout(() => {
      draggedTask.style.display = "flex";
      draggedTask = null;
    }, 0);
  });

  return task;
}

// Add new task
addBtn.addEventListener("click", function () {
  let text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }
  let newTask = createTask(text);
  document.getElementById("todo").appendChild(newTask);
  taskInput.value = "";
});

// Column drag events
columns.forEach(column => {
  column.addEventListener("dragover", function (e) {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", function () {
    column.classList.remove("drag-over");
  });

  column.addEventListener("drop", function () {
    column.appendChild(draggedTask);
    column.classList.remove("drag-over");
  });
});
