let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (taskText === "") return;

  let priority = taskText.toLowerCase().includes("exam") ? "High" : "Normal";

  tasks.push({ text: taskText, completed: false, priority: priority });

  input.value = "";
  input.focus();

  saveTasks();
  displayTasks();
}

function handleKey(event) {
  if (event.key === "Enter") addTask();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  let count = document.getElementById("taskCount");

  list.innerHTML = "";
  let completed = 0;

  tasks.forEach((task, index) => {
    if (task.completed) completed++;

    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>

      <td class="${task.completed ? "completed" : ""}">
        ${task.text}
      </td>

      <td class="${task.priority === "High" ? "high" : "normal"}">
        ${task.priority}
      </td>

      <td>
        <input type="checkbox"
          ${task.completed ? "checked" : ""}
          onchange="toggleTask(${index})">
      </td>

      <td>
        <div class="task-actions">
  <button onclick="deleteTask(${index})" class="delete-btn"></button>
</div>
      </td>
    `;

    list.appendChild(row);
  });

  count.innerText = `Total: ${tasks.length} | Completed: ${completed}`;
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function toggleDark() {
  document.body.classList.toggle("dark");

  let btn = document.getElementById("themeBtn");
  btn.innerText = document.body.classList.contains("dark")
    ? "☀ Light Mode"
    : "🌙 Dark Mode";
}

/* CLOCK */
setInterval(() => {
  document.getElementById("liveClock").innerText =
    new Date().toLocaleTimeString();
}, 1000);

/* STOPWATCH (UNCHANGED) */
let swInterval;
let swSeconds = 0;
let isRunning = false;

function startStopwatch() {
  const startBtn = document.getElementById("swStartBtn");

  if (isRunning) {
    clearInterval(swInterval);
    startBtn.innerText = "Start";
    isRunning = false;
  } else {
    isRunning = true;
    startBtn.innerText = "Stop";
    swInterval = setInterval(() => {
      swSeconds++;
      updateSwUI();
    }, 1000);
  }
}

function resetStopwatch() {
  clearInterval(swInterval);
  swSeconds = 0;
  isRunning = false;
  document.getElementById("swStartBtn").innerText = "Start";
  updateSwUI();
}

function updateSwUI() {
  let m = Math.floor(swSeconds / 60).toString().padStart(2, '0');
  let s = (swSeconds % 60).toString().padStart(2, '0');
  let timeStr = `${m}:${s}`;

  document.getElementById("swDisplay").innerText = timeStr;
  document.getElementById("minimizedDisplay").innerText = `⏱ ${timeStr}`;
}

const toolsWrapper = document.querySelector('.tools-wrapper');
const minimizedDisplay = document.getElementById('minimizedDisplay');

toolsWrapper.addEventListener('mouseenter', () => {
  minimizedDisplay.style.display = 'none';
});

toolsWrapper.addEventListener('mouseleave', () => {
  if (isRunning && swSeconds > 0) {
    minimizedDisplay.style.display = 'block';
  } else {
    minimizedDisplay.style.display = 'none';
  }
});

displayTasks();
/* DATE DISPLAY */
function updateDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const today = new Date().toLocaleDateString(undefined, options);
  document.getElementById("dateDisplay").innerText = today;
}

// Run the function when the page loads
updateDate();