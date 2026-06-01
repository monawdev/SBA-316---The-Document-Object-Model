const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const themeBtn = document.querySelector("#themeBtn");
const clearBtn = document.querySelector("#clearBtn");
const error = document.querySelector("#error");

window.addEventListener("load", loadTasks);

taskForm.addEventListener("submit", addTask);

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

clearBtn.addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
    updateCount();
  }
});

function addTask(event) {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text.length < 3) {
    error.textContent = "Task must be at least 3 characters.";
    return;
  }

  error.textContent = "";

  createTask(text, false);

  taskInput.value = "";

  saveTasks();
  updateCount();
}

function createTask(text, completed) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.type = "button";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.type = "button";

  const buttonContainer = document.createElement("div");
  buttonContainer.appendChild(completeBtn);
  buttonContainer.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttonContainer);

  if (completed) {
    li.classList.add("completed");
  }

  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  deleteBtn.addEventListener("click", () => {
    if (confirm("Delete this task?")) {
      li.remove();
      saveTasks();
      updateCount();
    }
  });

  taskList.appendChild(li);
}

function updateCount() {
  const tasks = document.querySelectorAll("#taskList li");
  taskCount.textContent = tasks.length;
}

function saveTasks() {
  const tasks = [];

  document.querySelectorAll("#taskList li").forEach(task => {
    tasks.push({
      text: task.querySelector("span").textContent,
      completed: task.classList.contains("completed")
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const fragment = document.createDocumentFragment();

  savedTasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.type = "button";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";

    const buttonContainer = document.createElement("div");
    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonContainer);

    if (task.completed) {
      li.classList.add("completed");
    }

    completeBtn.addEventListener("click", () => {
      li.classList.toggle("completed");
      saveTasks();
    });

    deleteBtn.addEventListener("click", () => {
      if (confirm("Delete this task?")) {
        li.remove();
        saveTasks();
        updateCount();
      }
    });

    fragment.appendChild(li);
  });

  taskList.appendChild(fragment);
  updateCount();
}