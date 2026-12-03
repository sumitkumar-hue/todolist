let arr = [];

function handleSubmit(event) {
  event.preventDefault();

  const taskInput = document.getElementById("task");
  const task = taskInput.value.trim();

  if (!task) return;

  arr.push(task);
  taskInput.value = "";
  renderTasks();
}

function renderTasks() {
  const ul = document.getElementById("list");
  ul.replaceChildren();

  arr.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.title = "Click to remove";

    li.addEventListener("click", () => {
      arr.splice(index, 1);
      renderTasks();
    });

    ul.appendChild(li);
  });
}
