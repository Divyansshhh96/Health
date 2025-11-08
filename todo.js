//------------------------------------------------------------To Do List App -------------------------------------------------------

// DOM elements get karna
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasklist = document.getElementById("tasklist");

// local storage me task save karne ka function
function saveTasks() {
    localStorage.setItem("tasks", tasklist.innerHTML); // ul ka pura html string save karna
}

// page load hote hi task load karna
window.addEventListener("load", () => {
    tasklist.innerHTML = localStorage.getItem("tasks") || "";

    // reload ke baad delete button bhi kaam kare eske liye har button pe listener add karna 
    const allDelBtns = document.querySelectorAll("#tasklist button");
    allDelBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.parentElement.remove(); // parent <li> delete
            saveTasks(); // local storage update ke liye
        });
    });
});

// Add button par click event listener
addBtn.addEventListener("click", () => {
    const tasktext = taskInput.value.trim(); // input ka text lena
    if (tasktext === "") return; // agar empty ho to kuch mat karna

    // li element create karna
    const li = document.createElement("li");
    li.textContent = tasktext + " ";

    // delete button banana
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    // delete functionality
    delBtn.addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    // li ke andar delete button dalna
    li.appendChild(delBtn);

    // ul ke andar li dalna
    tasklist.appendChild(li);

    // local storage update karna
    saveTasks();

    // input clear karna
    taskInput.value = "";
});
