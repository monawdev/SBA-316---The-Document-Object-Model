const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const themeBtn = document.getElementById("themeBtn");
const clearBtn = document.getElementById("clearBtn");
const error = document.getElementById("error");
const quote = document.getElementById("quote");

const quotes = [
  "Success is the sum of small efforts repeated daily.",
  "Discipline beats motivation.",
  "Small progress is still progress.",
  "Dream big. Start small.",
  "The secret of getting ahead is getting started.",
  "Your future is created by what you do today."
];

quote.textContent =
  quotes[Math.floor(Math.random() * quotes.length)];

window.addEventListener("load", () => {
  loadTasks();
});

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
    error.textContent =
      "Task must contain at least 3 characters.";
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

  const taskText = document.createElement("span");
  taskText.textContent = text;

  const buttonContainer =
    document.createElement("div");

  buttonContainer.classList.add("task-buttons");

  const completeBtn =
    document.createElement("button");

  completeBtn.textContent = "✅ Complete";

  const deleteBtn =
    document.createElement("button");

  deleteBtn.textContent = "❌ Delete";

  buttonContainer.appendChild(completeBtn);
  buttonContainer.appendChild(deleteBtn);

  li.appendChild(taskText);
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
  const tasks =
    document.querySelectorAll("#taskList li");

  taskCount.textContent = tasks.length;
}

function saveTasks() {
  const tasks = [];

  document
    .querySelectorAll("#taskList li")
    .forEach(task => {
      tasks.push({
        text:
          task.querySelector("span").textContent,
        completed:
          task.classList.contains("completed")
      });
    });

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function loadTasks() {
  const savedTasks =
    JSON.parse(localStorage.getItem("tasks"))
    || [];

  const fragment =
    document.createDocumentFragment();

  savedTasks.forEach(task => {
    const li = document.createElement("li");

    const taskText =
      document.createElement("span");

    taskText.textContent = task.text;

    const buttonContainer =
      document.createElement("div");

    buttonContainer.classList.add(
      "task-buttons"
    );

    const completeBtn =
      document.createElement("button");

    completeBtn.textContent =
      "✅ Complete";

    const deleteBtn =
      document.createElement("button");

    deleteBtn.textContent =
      "❌ Delete";

    buttonContainer.appendChild(
      completeBtn
    );

    buttonContainer.appendChild(
      deleteBtn
    );

    li.appendChild(taskText);
    li.appendChild(buttonContainer);

    if (task.completed) {
      li.classList.add("completed");
    }

    completeBtn.addEventListener(
      "click",
      () => {
        li.classList.toggle(
          "completed"
        );

        saveTasks();
      }
    );

    deleteBtn.addEventListener(
      "click",
      () => {
        if (
          confirm(
            "Delete this task?"
          )
        ) {
          li.remove();
          saveTasks();
          updateCount();
        }
      }
    );

    fragment.appendChild(li);
  });

  taskList.appendChild(fragment);

  updateCount();
}