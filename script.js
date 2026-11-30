const submit = document.getElementById("submit");

const taskName = document.getElementById("taskName");
const taskDetails = document.getElementById("taskDetails");

const taskContainer = document.getElementById("taskContainer");
const modalContainer = document.getElementById("modalContainer");
const statusContainer = document.querySelector(".statusContainer");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let taskId = tasks.reduce((max, task) => Math.max(max, task.id), 0);

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderStatus() {
  const statusSpans = statusContainer.querySelectorAll("span");

  const completedTasks = tasks.filter((item) => item.completed).length;

  const remainingTasks = tasks.length - completedTasks;

  statusSpans[0].textContent = completedTasks;
  statusSpans[1].textContent = remainingTasks;
}

function renderTasks() {
  taskContainer.innerHTML = "";

  tasks.forEach((task) => {
    const newTask = document.createElement("div");

    newTask.className = "taskItem";
    newTask.dataset.taskId = task.id;

    newTask.innerHTML = `
            <div class="manageDetails">
                <input
                    type="checkbox"
                    class="customCheck"
                />
                <button
                    type="button"
                    class="details"
                    data-action="details">
                    Details
                </button>
            </div>
            <div class="manageTask">
                <button
                    type="button"
                    class="deleteBtn"
                    data-action="delete"
                    title="Delete">
                    &times;
                </button>
                <label></label>
            </div>
        `;

    const checkbox = newTask.querySelector(".customCheck");
    const label = newTask.querySelector("label");

    checkbox.id = `task${task.id}`;
    checkbox.checked = task.completed;

    label.htmlFor = checkbox.id;
    label.textContent = task.name;

    label.classList.toggle("completed", task.completed);

    taskContainer.appendChild(newTask);
  });

  renderStatus();
}

submit.addEventListener("click", (e) => {
  e.preventDefault();

  const name = taskName.value.trim();
  const details = taskDetails.value.trim();

  if (!name) return;

  taskId++;

  const newTask = {
    id: taskId,
    name: name,
    details: details,
    completed: false,
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskName.value = "";
  taskDetails.value = "";
});

taskContainer.addEventListener("click", (e) => {
  const button = e.target.closest("[data-action]");

  if (!button) return;

  const currentTask = button.closest(".taskItem");

  if (!currentTask) return;

  const id = Number(currentTask.dataset.taskId);

  if (button.dataset.action === "delete") {
    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();
    renderTasks();

    return;
  }

  if (button.dataset.action === "details") {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    modalContainer.innerHTML = `
            <div class="modal fade" id="detailsModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">
                                Task Details
                            </h5>
                            <button
                                type="button"
                                class="btn-close"
                                data-bs-dismiss="modal">
                            </button>
                        </div>
                        <div
                            class="modal-body"
                            id="modalBody">
                        </div>
                        <div class="modal-footer">
                            <button
                                type="button"
                                class="btn btn-secondary"
                                data-bs-dismiss="modal">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

    document.getElementById("modalBody").textContent =
      task.details || "No details available.";

    const modalElement = document.getElementById("detailsModal");

    const modal = new bootstrap.Modal(modalElement);

    modal.show();
  }
});

taskContainer.addEventListener("change", (e) => {
  if (!e.target.matches(".customCheck")) return;

  const currentTask = e.target.closest(".taskItem");

  if (!currentTask) return;

  const id = Number(currentTask.dataset.taskId);

  const task = tasks.find((item) => item.id === id);

  if (!task) return;

  task.completed = e.target.checked;

  currentTask
    .querySelector("label")
    .classList.toggle("completed", task.completed);

  saveTasks();

  renderStatus();
});

renderTasks();
