let tasks = [
  { id: 1, task: "Rappel Js", taskState: "pending" },
  { id: 2, task: "Exercice Crud", taskState: "pending" },
  { id: 3, task: "Rappel des fonctions de tableaux", taskState: "pending" },
];

const showTasks = () => {
  let newHtml = "";
  for (let i = 0; i < tasks.length; i++) {
    newHtml += "<tr>";
    newHtml += `<td>${tasks[i].id}</td>`;
    newHtml += `<td>${tasks[i].task}</td>`;
    newHtml += `<td>${tasks[i].taskState}</td>`;
    newHtml += `<td><button class="btn btn-success" onclick="editTask(${tasks[i].id})">Editer</button></td>`;
    newHtml += `<td><button class="btn btn-danger" onclick="deleteTask(${tasks[i].id})">Supprimer</button></td>`;
    newHtml += "</tr>";
  }
  document.querySelector("tbody").innerHTML = newHtml;
};

const showAddTaskForm = () => {
  const addSection = document.querySelector(".taskAdd");
  addSection.classList.remove("hide");
};

const addTask = (event) => {
  event.preventDefault();

  const newTask = {
    id: tasks[tasks.length - 1].id + 1,
    task: document.getElementById("task").value,
    taskState: "pending",
  };

  tasks = [...tasks, newTask];

  showTasks();

  document.querySelector(".taskAdd").classList.add("hide");
};

let currentEditId = null;

const editTask = (id) => {
  currentEditId = id;
  const task = tasks.find((t) => t.id === id);

  document.getElementById("editTaskName").value = task.task;
  document.getElementById("editTaskState").value = task.taskState;

  document.querySelector(".editTaskForm").classList.remove("hide");
};

document.getElementById("formEditTask").addEventListener("submit", (e) => {
  e.preventDefault();

  const updatedName = document.getElementById("editTaskName").value;
  const updatedState = document.getElementById("editTaskState").value;

  tasks = tasks.map((task) =>
    task.id === currentEditId
      ? { ...task, task: updatedName, taskState: updatedState }
      : task
  );

  document.querySelector(".editTaskForm").classList.add("hide");

  showTasks();
});

document.getElementById("cancelEdit").addEventListener("click", () => {
  document.querySelector(".editTaskForm").classList.add("hide");
});

const deleteTask = (taskId) => {
  tasks = tasks.filter((task) => task.id !== taskId);
  showTasks();
};

const init = () => {
  //Activer le bouton d'ajout
  const btnAdd = document.getElementById("btnAdd");
  btnAdd.addEventListener("click", showAddTaskForm);

  //Afficher les tâches
  showTasks();
};

window.addEventListener("load", init);
