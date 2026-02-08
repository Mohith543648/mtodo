// Load tasks when page opens
window.onload = function () {
    loadTasks();
};

function addTask(taskText = null, completed = false) {
    let input = document.getElementById("taskInput");

    // If task is added manually
    if (taskText === null) {
        taskText = input.value.trim();
        if (taskText === "") {
            alert("Enter a task");
            return;
        }
    }

    let li = document.createElement("li");

    // Task text
    let span = document.createElement("span");
    span.textContent = taskText;

    // Toggle button (Complete / Incomplete)
    let toggleBtn = document.createElement("button");
    toggleBtn.textContent = completed ? "Incomplete" : "Complete";

    toggleBtn.onclick = function () {
        if (toggleBtn.textContent === "Complete") {
            document.getElementById("completedList").appendChild(li);
            span.style.textDecoration = "line-through";
            toggleBtn.textContent = "Incomplete";
        } else {
            document.getElementById("incompleteList").appendChild(li);
            span.style.textDecoration = "none";
            toggleBtn.textContent = "Complete";
        }
        saveTasks();
    };

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function () {
        let newTask = prompt("Edit your task:", span.textContent);
        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask;
            saveTasks();
        }
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(toggleBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    // Add to correct list
    if (completed) {
        span.style.textDecoration = "line-through";
        document.getElementById("completedList").appendChild(li);
    } else {
        document.getElementById("incompleteList").appendChild(li);
    }

    input.value = "";
    saveTasks();
}

// Save tasks to local storage
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#incompleteList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: false
        });
    });

    document.querySelectorAll("#completedList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: true
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTask(task.text, task.completed));
}
