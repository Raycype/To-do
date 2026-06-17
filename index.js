const input = document.getElementById("textInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

 function addTask() {
  const task = input.value;

  const li = document.createElement("li");

  li.textContent = task;

  list.appendChild(li);

    input.value = "";
    console.log(task);
}

button.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
  if (e.key === "enter") {
    addTask();
  }
});
