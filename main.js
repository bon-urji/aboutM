let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function renderTasks() {
        const list = document.getElementById('taskList');
        list.innerHTML = '';

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = task.done ? 'done' : '';
            li.innerHTML = `
                <input type="checkbox" ${task.done ? 'checked' : ''} 
                       onchange="toggleDone(${index})" style="margin-right:15px; transform:scale(1.3);">
                ${task.text}
                <button class="delete-btn" onclick="deleteTask(${index})">×</button>
            `;
            list.appendChild(li);
        });
    }

    function addTask() {
        const input = document.getElementById('taskInput');
        if (input.value.trim() === '') return;

        tasks.push({ text: input.value.trim(), done: false });
        input.value = '';
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function toggleDone(index) {
        tasks[index].done = !tasks[index].done;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    renderTasks();