    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Load tasks on page load
    // document.addEventListener("DOMContentLoaded", displayTasks);

    // document.getElementById("taskForm").addEventListener("submit", addTask);

    // Add Task

    
    function addTask(e) {
        e.preventDefault()
        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const dueDate = document.getElementById("dueDate").value;
        const priority = document.getElementById("priority").value;

        if (!title || !dueDate) {
            alert("Task title and due date are required.");
            return;
        }

        let task = {
            id: Date.now(), // Unique identifier
            title,
            description,
            dueDate,
            priority
        };
        console.log("hello");
        
        tasks.push(task);

        saveTasks();
        displayTasks();
        document.getElementById("taskForm").reset();
    }

    // Display Tasks
    function displayTasks() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        tasks.forEach(task => {
            const taskDiv = document.createElement("div");
            taskDiv.className = "task";

            taskDiv.innerHTML = `
                
                 
      <tbody class="table-success" >
            
          
        <tr>
          <td>-></td>
          <td>${task.title}</td>
          <td>${task.description}</td>
          <td> ${task.dueDate}</td>
          <td>${task.priority}</td>
          <td><button onclick="editTask(${task.id})">Edit</button>
          <button onclick="deleteTask(${task.id})">Delete</button></td>
        </tr>
</tbody>
     

  
            `;
   

            taskList.appendChild(taskDiv);
        });
    }

    // Save to Local Storage
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Edit Task
    function editTask(id) {
        const task = tasks.find(t => t.id === id);

        const newTitle = prompt("Edit Title:", task.title);
        const newDescription = prompt("Edit Description:", task.description);
        const newDueDate = prompt("Edit Due Date:", task.dueDate);
        const newPriority = prompt("Edit Priority (low, medium, high):", task.priority);

        if (newTitle && newDueDate) {
            task.title = newTitle;
            task.description = newDescription;
            task.dueDate = newDueDate;
            task.priority = newPriority;
            saveTasks();
            displayTasks();
        }
    }

    // Delete Task
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        displayTasks();
    }



    