const statusEl = document.getElementById('status');
const tasksEl = document.getElementById('tasks');

async function loadTasks() {
  statusEl.textContent = 'Loading tasks...';

  try {
    const tasks = await window.api.getTasks();

    if (!tasks || tasks.length === 0) {
      tasksEl.innerHTML = '';
      statusEl.textContent = 'No tasks found in the database.';
      return;
    }

    tasksEl.innerHTML = '';
    tasks.forEach(task => {
      const item = document.createElement('li');

      const pill = document.createElement('span');
      pill.className = 'pill';
      pill.textContent = task.id ?? '–';
      item.appendChild(pill);

      const text = document.createElement('span');
      text.className = 'task-text';
      text.textContent = task.task || 'Untitled task';
      item.appendChild(text);

      tasksEl.appendChild(item);
    });

    statusEl.textContent = `Loaded ${tasks.length} task${tasks.length === 1 ? '' : 's'}.`;
  } catch (err) {
    console.error('Unable to load tasks', err);
    statusEl.textContent = 'Unable to load tasks. Check the console for details.';
  }
}

document.addEventListener('DOMContentLoaded', loadTasks);
