document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // 1. SELECT HTML ELEMENTS
    // =========================================

    const taskForm = document.querySelector("#task-form");
    const taskInput = document.querySelector("#task-input");
    const taskList = document.querySelector("#task-list");
    const formMessage = document.querySelector("#form-message");

    const remainingCount = document.querySelector("#remaining-count");
    const totalCount = document.querySelector("#total-count");
    const completedCount = document.querySelector("#completed-count");

    const clearCompletedButton =
        document.querySelector("#clear-completed");


    // =========================================
    // 2. VARIABLES AND ARRAY
    // =========================================

    // let is used because the task list will change.
    let tasks = [];

    // Each task receives a unique ID.
    let nextTaskId = 1;


    // =========================================
    // 3. CREATE A TASK
    // =========================================

    // This function accepts task text and returns a task object.
    function createTask(taskText) {
        return {
            id: nextTaskId++,
            text: taskText,
            completed: false
        };
    }


    // =========================================
    // 4. COUNT REMAINING TASKS
    // =========================================

    // This function accepts an array and returns a number.
    function getRemainingCount(taskArray) {
        let remaining = 0;

        for (const task of taskArray) {
            if (task.completed === false) {
                remaining++;
            }
        }

        return remaining;
    }


    // =========================================
    // 5. COUNT COMPLETED TASKS
    // =========================================

    function getCompletedCount(taskArray) {
        let completed = 0;

        for (const task of taskArray) {
            if (task.completed === true) {
                completed++;
            }
        }

        return completed;
    }


    // =========================================
    // 6. DISPLAY TASKS ON THE PAGE
    // =========================================

    function renderTasks(taskArray) {

        // Clear the old list before displaying updated tasks.
        taskList.replaceChildren();

        // Show an empty message when there are no tasks.
        if (taskArray.length === 0) {
            const emptyMessage = document.createElement("li");

            emptyMessage.textContent =
                "No tasks yet. Add your first task!";

            emptyMessage.classList.add("empty-state");

            taskList.appendChild(emptyMessage);

        } else {

            // Loop through the task array.
            for (const task of taskArray) {

                const listItem = document.createElement("li");
                const taskText = document.createElement("span");
                const actions = document.createElement("div");

                const doneButton = document.createElement("button");
                const deleteButton = document.createElement("button");

                // Add task information safely using textContent.
                taskText.textContent = task.text;
                taskText.classList.add("task-text");

                actions.classList.add("task-actions");

                listItem.classList.add("task-item");

                // Add the completed class when a task is finished.
                if (task.completed) {
                    listItem.classList.add("completed");
                    doneButton.textContent = "Undo";
                } else {
                    doneButton.textContent = "Done";
                }

                // Style the buttons.
                doneButton.type = "button";
                doneButton.classList.add("done-button");

                deleteButton.type = "button";
                deleteButton.textContent = "Delete";
                deleteButton.classList.add("delete-button");

                // Mark a task as completed or incomplete.
                doneButton.addEventListener("click", () => {
                    toggleTask(task.id);
                });

                // Delete a task.
                deleteButton.addEventListener("click", () => {
                    deleteTask(task.id);
                });

                // Build the task item.
                actions.append(doneButton, deleteButton);
                listItem.append(taskText, actions);

                taskList.appendChild(listItem);
            }
        }

        // Update the task statistics.
        remainingCount.textContent = getRemainingCount(taskArray);
        completedCount.textContent =
            `${getCompletedCount(taskArray)} completed`;

        totalCount.textContent =
            `${taskArray.length} ${taskArray.length === 1 ? "task" : "tasks"}`;
    }


    // =========================================
    // 7. ADD A NEW TASK
    // =========================================

    function addTask(taskText) {

        const newTask = createTask(taskText);

        tasks.push(newTask);

        renderTasks(tasks);
    }


    // =========================================
    // 8. MARK TASK AS COMPLETED
    // =========================================

    function toggleTask(taskId) {

        for (const task of tasks) {

            if (task.id === taskId) {
                task.completed = !task.completed;
                break;
            }
        }

        renderTasks(tasks);
    }


    // =========================================
    // 9. DELETE A TASK
    // =========================================

    function deleteTask(taskId) {

        tasks = tasks.filter((task) => {
            return task.id !== taskId;
        });

        renderTasks(tasks);
    }


    // =========================================
    // 10. HANDLE FORM SUBMISSION
    // =========================================

    taskForm.addEventListener("submit", (event) => {

        // Stop the browser from reloading the page.
        event.preventDefault();

        const taskText = taskInput.value.trim();

        // Check for empty input.
        if (taskText === "") {

            formMessage.textContent =
                "Please enter a task before adding.";

            formMessage.className = "form-message error";

            taskInput.focus();

        } else {

            addTask(taskText);

            formMessage.textContent = "Task added successfully!";

            formMessage.className = "form-message success";

            // Clear the input after adding a task.
            taskForm.reset();

            taskInput.focus();
        }
    });


    // =========================================
    // 11. CLEAR COMPLETED TASKS
    // =========================================

    clearCompletedButton.addEventListener("click", () => {

        tasks = tasks.filter((task) => {
            return task.completed === false;
        });

        renderTasks(tasks);

        formMessage.textContent = "Completed tasks cleared.";

        formMessage.className = "form-message success";
    });


    // =========================================
    // 12. CLEAR ERROR MESSAGE WHILE TYPING
    // =========================================

    taskInput.addEventListener("input", () => {

        if (taskInput.value.trim() !== "") {
            formMessage.textContent = "";
            formMessage.className = "form-message";
        }
    });


    // =========================================
    // 13. INITIAL PAGE DISPLAY
    // =========================================

    renderTasks(tasks);

});