let task = document.querySelector("#content");
let add = document.querySelector("#add");
let completedBtn = document.querySelector("#completed");
let pendingBtn = document.querySelector("#pending");
let allBtn = document.querySelector("#all");
let listOfTasks = document.querySelector("#tasks");
let noTasks = document.querySelector("#noTasks");
let priority = document.querySelector("#priority");
let totalDet = document.querySelector("#total_det");
let pendingDet = document.querySelector("#pending_det");
let completedDet = document.querySelector("#completed_det");
let completionDet = document.querySelector("#completion_det");
let totalTasks = document.querySelector("#tasks");
let reTask = document.createElement("input");
reTask.type = 'text';
reTask.className='reTask';
let total = 0;
let completed = 0;
let idNum = 0;
let completion = 0;
let toEdit = true;
add.addEventListener("click", () => {
    if (task.value.trim() == "") {
        alert("No task assigned");
    }
    else {
        noTasks.textContent = '';
        const taskId = `newId${idNum}`;
        idNum++;
        const newTask = `
        <div class = newItem id = "Task${idNum}">
            <input type="checkbox" id="${taskId}" class = "checkBox">
            <div class = "newText">${task.value.trim()}</div>
            <div id="priority-${priority.value}">${priority.value}</div>
            <button id = "edit${taskId}">edit</button>
            <button id = "del${taskId}">delete</button>
        </div>
        `;
        // listOfTasks.innerHTML +=newTask;
        listOfTasks.insertAdjacentHTML("beforeend", newTask);
        task.value = "";
        total += 1;
        totalDet.innerText = total;
        pendingDet.innerText = total - completed;
        completionDet.innerText = `${completed * 100 / total}%`;
        completedDet.innerText = completed;
        let checkbox = document.getElementById(taskId);
        checkbox.addEventListener("change", (event) => {
            if (event.target.checked) {
                completed += 1;
            } else {
                completed -= 1;
            }
            completedDet.innerText = completed;
            pendingDet.innerText = total - completed;
            completionDet.innerText = `${completed * 100 / total}%`;
        })
        let delButton = document.getElementById(`del${taskId}`);
        delButton.addEventListener("click", () => {
            total--;
            if (checkbox.checked) {
                completed--;
            }
            completedDet.innerText = completed;
            pendingDet.innerText = total - completed;
            completion = total === 0 ? 0 : completed * 100 / total;
            completionDet.innerText = `${completion}%`;
            totalDet.innerText = total;
            (delButton.parentNode).remove();
        })
        let editButton = document.getElementById(`edit${taskId}`);
        editButton.addEventListener("click", () => {
            let divTask = editButton.parentNode.querySelector(".newText");
            if (toEdit && editButton.innerText==="edit") {
                divTask.insertAdjacentElement("afterend", reTask);
                reTask.value = divTask.innerText;
                reTask.style.display = "block";
                divTask.style.display = "none";
                editButton.innerText = "Submit";
                toEdit = false;
            }else if(reTask.value.trim()==="" && editButton.innerText==="Submit"){
                alert("Task is blank");
            }else if(editButton.innerText==="Submit" && !(toEdit)){
                divTask.innerText = reTask.value;
                divTask.style.display = "block";
                reTask.style.display = "none";
                editButton.innerText = "edit";
                toEdit = true;
            }
            else{
                alert("Submit the initial task first");
            }

        })



    }
})

completedBtn.addEventListener("click", () => {
    const tasks = document.querySelectorAll(".newItem");
    noTasks.innerText = '';
    let hasCompleted = false;
    tasks.forEach(task => {
        const checkbox = task.querySelector("input[type='checkbox']");
        if (checkbox.checked) {
            task.style.display = "grid";
            hasCompleted = true;
        } else {
            task.style.display = "none";
        }
    });
    if (!hasCompleted) {
        noTasks.innerText = "No tasks Completed";
    }
})
pendingBtn.addEventListener("click", () => {
    let hasPending = false;
    noTasks.innerText = '';
    const tasks = document.querySelectorAll(".newItem");
    tasks.forEach(task => {
        const checkbox = task.querySelector("input[type = 'checkbox']")
        if (checkbox.checked) {
            task.style.display = "none";
        } else {
            task.style.display = "grid";
            hasPending = true;
        }
    })
    if (!hasPending) {
        noTasks.innerText = "No tasks pending";
    }
})

allBtn.addEventListener("click", () => {
    noTasks.innerText = '';
    hasTasks = false;
    const tasks = document.querySelectorAll(".newItem");
    tasks.forEach(task => {
        task.style.display = "grid";
        hasTasks = true;
    })
    if (!hasTasks) {
        noTasks.innerText = "No tasks yet";
    }
})
