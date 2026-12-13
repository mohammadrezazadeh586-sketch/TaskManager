
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("لطفاً یک کار وارد کنید");
        return;
    }

    const li = document.createElement("li");

    const task = document.createElement("span");
    task.textContent = text;

    task.onclick = function () {
        task.classList.toggle("done");
    };

    const remove = document.createElement("button");
    remove.textContent = "حذف";

    remove.onclick = function () {
        li.remove();
    };

    li.append(task, remove);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
