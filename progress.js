let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let total = tasks.length;

let completed =
tasks.filter(task =>
task.completed).length;

let percent = 0;

if(total > 0){

percent =
Math.round(
(completed / total) * 100
);

}

document.getElementById(
"totalTasks"
).innerText = total;

document.getElementById(
"completedTasks"
).innerText = completed;

document.getElementById(
"percentage"
).innerText = percent + "%";

document.getElementById(
"bar"
).style.width =
percent + "%";