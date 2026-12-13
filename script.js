
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// افزودن کار جدید
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("لطفاً نام کار را وارد کنید");
        return;
    }

    const li = document.createElement("li");

    // متن کار
    const span = document.createElement("span");
    span.textContent = taskText;

    // دکمه حذف
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "حذف";

    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";
}

// اتصال دکمه افزودن
addButton.addEventListener("click", addTask);
