const taskName = document.getElementById("taskName");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const name = taskName.value.trim();
  const time = taskTime.value;

  if (name === "" || time === "") {
    alert("Please enter both task name and time.");
    return;
  }

  const li = document.createElement("li");
  const formattedTime = new Date(time).toLocaleString();
  li.innerHTML = `
    <div>
      <strong>${name}</strong><br>
      <small>Complete by: ${formattedTime}</small>
    </div>
    <div class="actions">
      <button onclick="completeTask(this)">✔</button>
      <button onclick="deleteTask(this)">🗑</button>
    </div>
  `;

  pendingList.appendChild(li);
  taskName.value = "";
  taskTime.value = "";
}

function completeTask(button) {
  const li = button.closest("li");
  li.classList.add("completed");
  button.remove();
  completedList.appendChild(li);
}

function deleteTask(button) {
  const li = button.closest("li");
  li.remove();
}
