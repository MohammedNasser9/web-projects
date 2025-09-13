// ====================
// Select DOM Elements
// ====================

const taskInp = document.querySelector('.input-container input');       // Input field for new task
const taskAddBtn = document.getElementById('add-task');                 // Button to add new task

const allTab = document.getElementById('all');                          // "All" filter tab
const activeTab = document.getElementById('active');                    // "Active" filter tab
const completedTab = document.getElementById('completed');              // "Completed" filter tab
const allFilters = document.querySelectorAll('.filters .filter');      // All filter tab elements

const emptyBox = document.getElementById('empty-state');               // Empty state message container
const tasksList = document.getElementById('tasks-list');               // List container for tasks

const itemsLeft = document.getElementById('items-left');               // Counter for active tasks
const clearCompletedBtn = document.getElementById('clear-btn');        // Button to clear completed tasks

// ========================
// Global State (Tasks List)
// ========================

let allTasks = localStorage.tasks ? JSON.parse(localStorage.tasks) : [];


// ===========================
// Initial Load: Show All Tasks
// ===========================

showTasks(allTasks);


// ==========================
// Event Listeners
// ==========================

// Add new task
taskAddBtn.addEventListener('click', addTask);

// Filter buttons (All / Active / Completed)
allFilters.forEach(filter => {
    filter.addEventListener('click', function (e) {
        // Highlight selected tab
        allFilters.forEach(f => f.classList.remove('active'));
        this.classList.add('active');

        // Filter based on tab id
        if (this.id === 'all') showTasks(allTasks);
        else if (this.id === 'active') {
            const activeTasks = allTasks.filter(task => task.value.tab === 'active');
            showTasks(activeTasks);
        } else {
            const completedTasks = allTasks.filter(task => task.value.tab === 'completed');
            showTasks(completedTasks);
        }
    });
});

// Clear all completed tasks
clearCompletedBtn.addEventListener('click', () => {
    allTasks = allTasks.filter(task => task.value.tab === 'active');
    storeTasks(allTasks);
    allTab.click(); // Refresh view to "All"
});


// ==========================
// Functions
// ==========================

// Add new task to list and UI
function addTask() {
    const text = taskInp.value.trim();
    if (!text) {
        alert('You should type a task');
        return;
    }

    const newTask = {
        id: Date.now(),
        value: {
            text,
            tab: 'active'
        }
    };

    allTasks.push(newTask);
    storeTasks(allTasks);
    tasksList.append(createLi(newTask));
    taskInp.value = '';
}

// Show tasks based on current filter
function showTasks(tasks) {
    tasksList.innerHTML = '';

    if (!tasks.length) {
        emptyBox.className = '';
        return;
    }

    emptyBox.className = 'hidden';

    tasks.forEach(task => {
        const li = createLi(task);
        tasksList.append(li);
    });

    // Auto-check completed tasks
    document.querySelectorAll('li[data-tab="completed"] .checkbox').forEach(cb => {
        cb.checked = true;
    });

    updateActiveCount();
}

// Create <li> element for task
function createLi(task) {
    const li = document.createElement('li');
    li.id = task.id;
    li.className = 'task-item';
    li.setAttribute('data-tab', task.value.tab);

    li.innerHTML = `
        <input type="checkbox" class="checkbox" onclick="changeTab(this)">
        <p class="task-text">${task.value.text}</p>
        <button class="delete-btn" onclick="deleteTask(this)">
            <i class="fas fa-times"></i>
        </button>
    `;

    return li;
}

// Delete task from list
function deleteTask(deleteBtn) {
    const taskId = +deleteBtn.parentElement.id;
    deleteBtn.parentElement.remove();
    allTasks = allTasks.filter(task => task.id !== taskId);
    storeTasks(allTasks);
    updateActiveCount();
}

// Update task tab when checkbox is toggled
function changeTab(checkBox) {
    const taskId = +checkBox.parentElement.id;

    allTasks.forEach(task => {
        if (task.id === taskId) {
            task.value.tab = checkBox.checked ? 'completed' : 'active';
        }
    });

    storeTasks(allTasks);
    updateActiveCount();
}

// Store all tasks in localStorage
function storeTasks(tasks) {
    localStorage.tasks = JSON.stringify(tasks);
}

// Update active tasks counter
function updateActiveCount() {
    const activeCount = allTasks.filter(task => task.value.tab === 'active').length;
    itemsLeft.textContent = activeCount;
}
