const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const task = taskInput.value.trim();
  if (task !== "") {
    addTask(task);
    updateTaskList();
    taskInput.value = "";
  }
});

function addTask(task) {
  const taskList = document.getElementById("task-list");
  const listItem = document.createElement("li");
  const taskText = document.createElement("span");
  taskText.textContent = task;
  listItem.appendChild(taskText);
  taskList.appendChild(listItem);
  taskText.addEventListener("click", function () {
    completedTask(listItem);
  });
  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.classList.add("done-button");

  doneButton.addEventListener("click", function () {
    completedTask(listItem);
  });

  listItem.appendChild(doneButton);
}

function deleteTask(listItem) {
  listItem.remove();
  updateTaskList();
}

function completedTask(listItem) {
  listItem.classList.toggle("completed");
  updateTaskList();
}

function clearTasks() {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";
  updateTaskList();
}

function clearAllTasks() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    clearTasks();
  }
}

function updateTaskList() {
  const taskList = document.getElementById("task-list");
  const tasks = Array.from(taskList.children).map(
    (listItem) => {
      return {
        text: listItem.querySelector("span").textContent,
        completed: listItem.classList.contains("completed"),
      };
    }
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    addTask(task.text);
    if (task.completed) {
      const taskList = document.getElementById("task-list");
      const listItem = taskList.lastChild;
      listItem.classList.add("completed");
    }
  });
}

document.addEventListener("DOMContentLoaded", loadTasks);
