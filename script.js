
// دریافت کارهای ذخیره‌شده از مرورگر
let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch (error) {
    console.error("خطا در خواندن کارهای ذخیره‌شده:", error);
}

// ذخیره کارها در مرورگر
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// نمایش کارها
function renderTasks() {
    const taskList = document.getElementById("taskList");
    const searchInput = document.getElementById("searchInput");

    const searchText = searchInput.value.trim().toLowerCase();

    taskList.innerHTML = "";

    // فیلتر کردن کارها بر اساس متن جست‌وجو
    const filteredTasks = tasks
        .map((task, index) => ({ task, index }))
        .filter(item =>
            item.task.text.toLowerCase().includes(searchText)
        );

    // بررسی خالی بودن فهرست
    if (filteredTasks.length === 0) {
        const message = document.createElement("li");

        message.textContent = searchText
            ? "موردی پیدا نشد!"
            : "هنوز کاری اضافه نشده است.";

        taskList.appendChild(message);
        return;
    }

    // ساخت و نمایش هر کار
    filteredTasks.forEach(({ task, index }) => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // متن کار
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // دکمه انجام کار
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed
            ? "بازگردانی"
            : "انجام شد";

        completeButton.type = "button";

        completeButton.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // دکمه حذف کار
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

// افزودن کار جدید
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("لطفاً عنوان کار را وارد کنید.");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    renderTasks();
}

// جست‌وجوی کارها
function searchTasks() {
    renderTasks();
}

// افزودن کار با کلید Enter
document.getElementById("taskInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// نمایش اولیه کارها هنگام باز شدن صفحه
renderTasks();
