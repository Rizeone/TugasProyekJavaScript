const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const taskCount = document.getElementById('taskCount');
let tasks = [];
let currentFilter = 'all';
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    renderTasks();
}
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Silakan masukkan tugas!');
        return;
    }
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}
function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newText = prompt('Edit tugas:', task.text);
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}
function renderTasks() {
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    taskList.innerHTML = '';
    if (filteredTasks.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        if (currentFilter === 'all') {
            emptyState.textContent = 'Belum ada tugas. Tambahkan tugas baru!';
        } else if (currentFilter === 'active') {
            emptyState.textContent = 'Tidak ada tugas aktif.';
        } else if (currentFilter === 'completed') {
            emptyState.textContent = 'Tidak ada tugas yang selesai.';
        }
        taskList.appendChild(emptyState);
    } else {
        filteredTasks.forEach(task => {
            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Hapus</button>
                </div>
            `;
            
            const checkbox = taskItem.querySelector('.task-checkbox');
            checkbox.addEventListener('change', () => toggleTask(task.id));
            const editBtn = taskItem.querySelector('.edit-btn');
            editBtn.addEventListener('click', () => editTask(task.id));
            const deleteBtn = taskItem.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(task.id));
            taskList.appendChild(taskItem);
        });
    }
    updateStats();
}

function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const activeTasks = totalTasks - completedTasks;
    
    taskCount.textContent = `Total: ${totalTasks} tugas | Aktif: ${activeTasks} | Selesai: ${completedTasks}`;
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTasks();
    });
});

document.addEventListener('DOMContentLoaded', loadTasks);