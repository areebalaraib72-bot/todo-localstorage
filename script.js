const todoInput = document.getElementById("input"); 
const addButton = document.getElementById("TaskBtn");
const todoList = document.getElementById("list");
let task = [];
addButton.addEventListener("click", ()=>{
    const taskText = todoInput.value.trim();
    if (taskText =="") return;
    const newTask ={     //let's create a new task object with an id, text, and completed status
        id: Date.now(),
        text: taskText,
        completed: false,
    };
    task.push(newTask);
    todoInput.value = ""; // Clear the input field
    console.log(task); //let's log the task array to the console to see if the new task was added
       
});