function addTask() {
    // 1. Get the input element and its value
    let inputBox = document.getElementById("taskInput");
    let task = inputBox.value;

    // Prevent adding empty tasks
    if (task.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // 2. Create a new <li> element
    let listItem = document.createElement("li");

    // 3. Set the text inside a <span> so buttons stay separate
    let taskText = document.createElement("span");
    taskText.innerText = task;
    listItem.appendChild(taskText);

    // createElement -> edit button
    let editButton = document.createElement("button");
    editButton.innerText = "Edit";
    editButton.onclick = function () {
        let updatedTask = prompt("Edit your task:", taskText.innerText);
        if (updatedTask !== null && updatedTask.trim() !== "") {
            taskText.innerText = updatedTask;
        }
    };
    listItem.appendChild(editButton);

    // createElement -> delete button
    let delButton = document.createElement("button");
    delButton.innerText = "Delete";
    delButton.onclick = function () {
        listItem.remove();
    };
    listItem.appendChild(delButton);

    // 4. Add the <li> inside the <ul>
    let taskList = document.getElementById("taskList");
    taskList.appendChild(listItem);

    // 5. Clear the input box for the next task
    inputBox.value = "";
}
