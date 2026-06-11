let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

let subject =
document.getElementById("subject").value;

let task =
document.getElementById("task").value;

let priority =
document.getElementById("priority").value;

if(subject==="" || task===""){
alert("Fill all fields");
return;
}

tasks.push({
subject,
task,
priority,
completed:false
});

saveTasks();
displayTasks();

document.getElementById("subject").value="";
document.getElementById("task").value="";
}

function displayTasks(){

let taskList =
document.getElementById("taskList");

taskList.innerHTML="";

tasks.forEach((item,index)=>{

let li=document.createElement("li");

li.className="task-card";

li.innerHTML=`

<div>
<h3>${item.subject}</h3>
<p>${item.task}</p>

<span class="priority
${item.priority.toLowerCase()}">

${item.priority}

</span>

</div>

<div>

<button
class="complete-btn"
onclick="toggleTask(${index})">

${item.completed ?
'Undo' : 'Done'}

</button>

<button
class="delete-btn"
onclick="deleteTask(${index})">

Delete

</button>

</div>

`;

if(item.completed){
li.style.opacity="0.5";
}

taskList.appendChild(li);

});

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