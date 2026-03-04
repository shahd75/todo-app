let tasksInput = document.querySelector("#tasksInput");
let taskBtn = document.querySelector("#taskBtn");
let tasksList = document.querySelector("#tasksList");
let doneTask = document.querySelector("#doneTask");
let taskCount = document.querySelector("#taskCount");
let doneCount = document.querySelector("#doneCount");

taskBtn.addEventListener("click", function (e) {
  if (tasksInput.value === "") {
    alert("You Must Write Something");
  } else {
    let li = document.createElement("li");
    li.className = "task";
    li.textContent = tasksInput.value;
    tasksList.appendChild(li);
    let iconDiv = document.createElement("div");
    let tskDone = document.createElement("i");
    tskDone.className = "fa-solid fa-check";
    iconDiv.appendChild(tskDone);
    let tskDel = document.createElement("i");
    tskDel.className = "fa-solid fa-trash";
    iconDiv.appendChild(tskDel);
    li.appendChild(iconDiv);
  }
  tasksInput.value = "";
  tasksCount();
  saveData();
});

tasksList.addEventListener("click", function (e) {
  if (e.target.classList.contains("fa-check")) {
    let li = e.target.closest("li");
    li.className = "task";
    e.target.remove();
    li.classList.add("checked");
    doneTask.appendChild(li);
    tasksCount();
    updateDoneCount();
    saveData();
  }
  if (e.target.closest(".fa-trash")) {
    let li = e.target.closest("li");
    li.remove();
    tasksCount();
    saveData();
  }
});

doneTask.addEventListener("click", function (e) {
  if (e.target.closest(".fa-trash")) {
    let li = e.target.closest("li");
    li.remove();
    updateDoneCount();
    saveData();
  }
});

function tasksCount() {
  taskCount.textContent = tasksList.children.length;
}

function updateDoneCount() {
  doneCount.textContent = doneTask.children.length;
}

function saveData() {
  localStorage.setItem("tasksData", tasksList.innerHTML);
  localStorage.setItem("doneData", doneTask.innerHTML);
}

function showTask() {
  tasksList.innerHTML = localStorage.getItem("tasksData");
  doneTask.innerHTML = localStorage.getItem("doneData");
  tasksCount();
  updateDoneCount();
}
showTask();
