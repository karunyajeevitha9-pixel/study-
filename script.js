let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    let subject = document.getElementById("subject").value;
    let task = document.getElementById("task").value;
    let date = document.getElementById("date").value;

    if(subject === "" || task === ""){
        alert("Please fill all fields");
        return;
    }

    let newTask = {
        subject,
        task,
        date,
        completed:false
    };

    tasks.push(newTask);

    saveTasks();

    document.getElementById("subject").value="";
    document.getElementById("task").value="";
    document.getElementById("date").value="";

    displayTasks();
}

function displayTasks(){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML="";

    let completedCount = 0;

    tasks.forEach((t,index)=>{

        if(t.completed){
            completedCount++;
        }

        let li = document.createElement("li");

        li.innerHTML = `
            <div class="${t.completed ? 'completed' : ''}">
                <strong>${t.subject}</strong><br>
                ${t.task}<br>
                📅 ${t.date}
            </div>

            <div class="actions">
                <button class="complete-btn"
                onclick="toggleTask(${index})">
                ✓
                </button>

                <button class="delete-btn"
                onclick="deleteTask(${index})">
                Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText = completedCount;
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}