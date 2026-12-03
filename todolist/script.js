// let arr = [];
// function handleSubmit(event){
//     event.preventDefault();

//     let data = document.getElementById("task").value;
//     arr.push(data);
//     // console.log(arr);

//     let ul = document.getElementById("list");
//     ul.innerHTML = "";
//     arr.map((val) => {
//         let li = document.createElement("li");
//         li.innerHTML = val;
//         ul.appendChild(li);
//         document.getElementById("task").value = "";
//         li.addEventListener("click", ()=> {
//             li.style.display = "none";
//         })
//     })
// }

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