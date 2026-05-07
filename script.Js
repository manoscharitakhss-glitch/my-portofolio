function sayHello() {
  let name = document.getElementById("nameInput").value;

  if (name === "") {
    document.getElementById("result").innerText = "Please write your name";
  } else {
    document.getElementById("result").innerText = "Hello " + name + " 😄";
  }
}


function addTask() {
  let task = document.getElementById("taskInput").value;

  if (task === "") return;

  saveTask(task);
  displayTask(task);

  document.getElementById("taskInput").value = "";
}


function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function displayTask(task) {
  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = task;

  let btn = document.createElement("button");
  btn.innerText = "X";

  btn.onclick = function () {
    li.remove();
    removeTask(task);
  };

  li.appendChild(span);
  li.appendChild(btn);

  document.getElementById("taskList").appendChild(li);
}
function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(t => t !== task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(displayTask);
};

  