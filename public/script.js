const API_URL = "http://localhost:5000";

// Register User
async function registerUser() {

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();
    alert(data.message);
}

// Login User
async function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();
    alert(data.message);
}

// Add Task
async function addTask() {

    const title = document.getElementById("taskTitle").value;

    const response = await fetch(`${API_URL}/task`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title
        })
    });

    const data = await response.json();

    alert(data.message);

    loadTasks();
}

// Load Tasks
async function loadTasks() {

    const response = await fetch(`${API_URL}/tasks`);

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task.title}
            <button class="delete-btn"
            onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

// Delete Task
async function deleteTask(id) {

    await fetch(`${API_URL}/task/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

window.onload = loadTasks;