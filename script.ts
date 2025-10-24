// Elemen DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const taskCount = document.getElementById('taskCount');

// State aplikasi
let tasks = [];
let currentFilter = 'all';

// Fungsi untuk memuat tugas dari localStorage
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    renderTasks();
}

// Fungsi untuk menyimpan tugas ke localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk menambahkan tugas baru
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

// Fungsi untuk menghapus tugas
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Fungsi untuk mengedit tugas
function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newText = prompt('Edit tugas:', task.text);
    
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

// Fungsi untuk menandai tugas selesai/belum selesai
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}

// Fungsi untuk merender daftar tugas
function renderTasks() {
    // Filter tugas berdasarkan status
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    
    // Kosongkan daftar
    taskList.innerHTML = '';
    
    // Tampilkan pesan jika tidak ada tugas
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
        // Tambahkan setiap tugas ke daftar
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
            
            // Event listener untuk checkbox
            const checkbox = taskItem.querySelector('.task-checkbox');
            checkbox.addEventListener('change', () => toggleTask(task.id));
            
            // Event listener untuk tombol edit
            const editBtn = taskItem.querySelector('.edit-btn');
            editBtn.addEventListener('click', () => editTask(task.id));
            
            // Event listener untuk tombol hapus
            const deleteBtn = taskItem.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(task.id));
            
            taskList.appendChild(taskItem);
        });
    }
    
    // Update statistik
    updateStats();
}

// Fungsi untuk memperbarui statistik
function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const activeTasks = totalTasks - completedTasks;
    
    taskCount.textContent = `Total: ${totalTasks} tugas | Aktif: ${activeTasks} | Selesai: ${completedTasks}`;
}

// Event listener untuk tombol tambah tugas
addTaskBtn.addEventListener('click', addTask);

// Event listener untuk menekan Enter di input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Event listener untuk filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Hapus kelas active dari semua tombol
        filterBtns.forEach(b => b.classList.remove('active'));
        // Tambahkan kelas active ke tombol yang diklik
        btn.classList.add('active');
        // Perbarui filter
        currentFilter = btn.getAttribute('data-filter');
        renderTasks();
    });
});

// Muat tugas saat halaman dimuat
document.addEventListener('DOMContentLoaded', loadTasks);