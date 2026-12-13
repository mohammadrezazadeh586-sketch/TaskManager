
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// دریافت کارهای ذخیره‌شده
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ذخیره کارها در مرورگر
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// نمایش کارها
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // تغییر وضعیت کار
        span.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // دکمه حذف
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";

        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

// افزودن کار جدید
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("لطفاً نام کار را وارد کنید");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// اتصال دکمه افزودن
addButton.addEventListener("click", addTask);

// نمایش اولیه کارها
renderTasks();
