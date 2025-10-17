let tasks = [];
let editIndex = -1;

function addTask() {
  const taskInput = document.getElementById("newTask");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Vui lòng nhập công việc!");
    return;
  }

  if (editIndex === -1) {
    tasks.push(taskText);
  } else {
    tasks[editIndex] = taskText;
    editIndex = -1;
    document.getElementById("addBtn").textContent = "hãy chạm vào tôi!";
  }

  taskInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {
  document.getElementById("newTask").value = tasks[index];
  editIndex = index;
  document.getElementById("addBtn").textContent = "hãy chạm vào tôi";
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${task}</span>
            <div>
                <button class="edit-btn" onclick="editTask(${index})">Sửa</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Xóa</button>
            </div>
        `;
    taskList.appendChild(li);
  });
}

document.getElementById("newTask").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
