function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskList = document.getElementById("taskList");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <strong>${taskInput.value}</strong><br>
        <small>${taskDate.value || "No Date Set"}</small>

        <div class="actions">
            <button onclick="completeTask(this)">Complete</button>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}

function completeTask(button){
    button.parentElement.parentElement.classList.toggle("completed");
}

function deleteTask(button){
    button.parentElement.parentElement.remove();
}

function editTask(button){

    let task =
    button.parentElement.parentElement.querySelector("strong");

    let updatedTask =
    prompt("Edit Task", task.innerText);

    if(updatedTask){
        task.innerText = updatedTask;
    }
}