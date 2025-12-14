const api = '/api/tasks';

function loadTasks() {
    fetch(api)
        .then(res => res.json())
        .then(tasks => {
            const list = document.getElementById('tasks');
            list.innerHTML = '';

            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = 'task';
                if (task.completed) li.classList.add('completed');

                li.innerHTML = `
                    <h3>${task.title}</h3>
                    <p>${task.description || ''}</p>
                    <small>${new Date(task.created_at).toLocaleString()}</small>

                    <div class="actions">
                        <button class="complete" onclick="toggleTask('${task.id}')">
                            Completar
                        </button>
                        <button class="delete" onclick="deleteTask('${task.id}')">
                            Eliminar
                        </button>
                    </div>
                `;

                list.appendChild(li);
            });
        });
}

function addTask() {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    if (!title) return alert('El título es obligatorio');

    fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
    }).then(() => {
        document.getElementById('title').value = '';
        document.getElementById('description').value = '';
        loadTasks();
    });
}

function toggleTask(id) {
    fetch(`${api}/${id}`, { method: 'PUT' })
        .then(loadTasks);
}

function deleteTask(id) {
    fetch(`${api}/${id}`, { method: 'DELETE' })
        .then(loadTasks);
}

loadTasks();
