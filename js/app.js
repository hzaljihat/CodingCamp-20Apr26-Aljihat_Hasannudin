// Local Storage Keys
const STORAGE_KEYS = {
    TODOS: 'productivityDashboard_todos',
    LINKS: 'productivityDashboard_links',
    USER_NAME: 'productivityDashboard_userName',
    POMODORO_TIME: 'productivityDashboard_pomodoroTime',
    DARK_MODE: 'productivityDashboard_darkMode'
};

// State
let todos = [];
let links = [];
let timerInterval = null;
let timeRemaining = 25 * 60;
let isTimerRunning = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initializeGreeting();
    initializeTimer();
    initializeTodos();
    initializeLinks();
    initializeSettings();
    updateClock();
    setInterval(updateClock, 1000);
});

// Settings
function initializeSettings() {
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsDropdown = document.getElementById('settingsDropdown');
    const userNameInput = document.getElementById('userName');
    const pomodoroTimeInput = document.getElementById('pomodoroTime');
    const darkModeToggle = document.getElementById('darkModeToggle');

    settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!settingsDropdown.contains(e.target) && e.target !== settingsBtn) {
            settingsDropdown.classList.add('hidden');
        }
    });

    userNameInput.value = localStorage.getItem(STORAGE_KEYS.USER_NAME) || '';
    pomodoroTimeInput.value = localStorage.getItem(STORAGE_KEYS.POMODORO_TIME) || 25;
    darkModeToggle.checked = localStorage.getItem(STORAGE_KEYS.DARK_MODE) === 'true';

    if (darkModeToggle.checked) {
        document.documentElement.classList.add('dark');
    }

    userNameInput.addEventListener('input', (e) => {
        localStorage.setItem(STORAGE_KEYS.USER_NAME, e.target.value);
        updateGreeting();
    });

    pomodoroTimeInput.addEventListener('change', (e) => {
        const newTime = parseInt(e.target.value) || 25;
        localStorage.setItem(STORAGE_KEYS.POMODORO_TIME, newTime);
        if (!isTimerRunning) {
            timeRemaining = newTime * 60;
            updateTimerDisplay();
        }
    });

    darkModeToggle.addEventListener('change', (e) => {
        localStorage.setItem(STORAGE_KEYS.DARK_MODE, e.target.checked);
        document.documentElement.classList.toggle('dark');
    });
}

// Greeting and Clock
function updateClock() {
    const now = new Date();
    const timeElement = document.getElementById('currentTime');
    const dateElement = document.getElementById('currentDate');

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeElement.textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}

function initializeGreeting() {
    updateGreeting();
}

function updateGreeting() {
    const hour = new Date().getHours();
    const userName = localStorage.getItem(STORAGE_KEYS.USER_NAME) || 'User';
    const greetingElement = document.getElementById('greeting');

    let greetingText = '';
    if (hour < 12) {
        greetingText = 'Good Morning';
    } else if (hour < 18) {
        greetingText = 'Good Afternoon';
    } else {
        greetingText = 'Good Evening';
    }

    greetingElement.textContent = `${greetingText}, ${userName}`;
}

// Timer
function initializeTimer() {
    const pomodoroTime = parseInt(localStorage.getItem(STORAGE_KEYS.POMODORO_TIME)) || 25;
    timeRemaining = pomodoroTime * 60;
    updateTimerDisplay();

    document.getElementById('startBtn').addEventListener('click', startTimer);
    document.getElementById('stopBtn').addEventListener('click', stopTimer);
    document.getElementById('resetBtn').addEventListener('click', resetTimer);
}

function startTimer() {
    if (isTimerRunning) return;
    
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            stopTimer();
            alert('Focus session complete! Time for a break.');
            resetTimer();
        }
    }, 1000);
}

function stopTimer() {
    isTimerRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    const pomodoroTime = parseInt(localStorage.getItem(STORAGE_KEYS.POMODORO_TIME)) || 25;
    timeRemaining = pomodoroTime * 60;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timerDisplay').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// To-Do List
function initializeTodos() {
    const addBtn = document.getElementById('addTodoBtn');
    const input = document.getElementById('todoInput');

    addBtn.addEventListener('click', addTodo);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    renderTodos();
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();

    if (!text) return;

    // Prevent duplicate tasks
    if (todos.some(todo => todo.text.toLowerCase() === text.toLowerCase())) {
        alert('This task already exists!');
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    input.value = '';
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const newText = prompt('Edit task:', todo.text);
    if (newText && newText.trim()) {
        const trimmedText = newText.trim();
        
        // Prevent duplicate tasks
        if (todos.some(t => t.id !== id && t.text.toLowerCase() === trimmedText.toLowerCase())) {
            alert('This task already exists!');
            return;
        }

        todo.text = trimmedText;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item-neon flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 sm:p-4 md:p-5 bg-white dark:bg-gray-800 rounded-lg transition-all hover:translate-x-2 border-4 border-black retro-shadow ${todo.completed ? 'opacity-50' : ''}`;

        const checkboxContainer = document.createElement('div');
        checkboxContainer.className = 'flex items-center flex-1 min-w-0';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 mr-3 sm:mr-4 cursor-pointer accent-retro-orange flex-shrink-0';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => toggleTodo(todo.id));

        const text = document.createElement('span');
        text.className = `flex-1 text-lg sm:text-xl md:text-2xl font-arcade font-bold text-black dark:text-retro-cream break-words ${todo.completed ? 'line-through text-gray-500 dark:text-gray-500' : ''}`;
        text.textContent = todo.text;

        checkboxContainer.appendChild(checkbox);
        checkboxContainer.appendChild(text);

        const actions = document.createElement('div');
        actions.className = 'flex gap-2 sm:gap-3 w-full sm:w-auto';

        const editBtn = document.createElement('button');
        editBtn.className = 'retro-btn flex-1 sm:flex-none px-3 sm:px-4 py-1 sm:py-2 bg-retro-teal dark:bg-retro-pink border-4 border-black text-black dark:text-white text-sm sm:text-base md:text-lg font-arcade font-bold rounded-lg retro-shadow';
        editBtn.textContent = 'EDIT';
        editBtn.addEventListener('click', () => editTodo(todo.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'retro-btn flex-1 sm:flex-none px-3 sm:px-4 py-1 sm:py-2 bg-retro-orange dark:bg-retro-purple border-4 border-black text-black dark:text-white text-sm sm:text-base md:text-lg font-arcade font-bold rounded-lg retro-shadow';
        deleteBtn.textContent = 'DEL';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkboxContainer);
        li.appendChild(actions);

        todoList.appendChild(li);
    });
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
}

// Quick Links
function initializeLinks() {
    const addBtn = document.getElementById('addLinkBtn');
    addBtn.addEventListener('click', addLink);

    renderLinks();
}

function addLink() {
    const nameInput = document.getElementById('linkName');
    const urlInput = document.getElementById('linkUrl');

    const name = nameInput.value.trim();
    const url = urlInput.value.trim();

    if (!name || !url) {
        alert('Please enter both name and URL');
        return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        alert('URL must start with http:// or https://');
        return;
    }

    const link = {
        id: Date.now(),
        name: name,
        url: url
    };

    links.push(link);
    saveLinks();
    renderLinks();

    nameInput.value = '';
    urlInput.value = '';
}

function deleteLink(id) {
    links = links.filter(l => l.id !== id);
    saveLinks();
    renderLinks();
}

function renderLinks() {
    const container = document.getElementById('linksContainer');
    container.innerHTML = '';

    links.forEach(link => {
        const div = document.createElement('div');
        div.className = 'link-item-neon relative bg-white dark:bg-gray-800 border-4 border-black rounded-lg p-3 sm:p-4 md:p-5 text-center transition-all hover:-translate-y-2 retro-shadow cursor-pointer group overflow-hidden';

        const anchor = document.createElement('a');
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.className = 'text-black dark:text-retro-cream font-arcade font-bold text-sm sm:text-base md:text-lg lg:text-xl no-underline uppercase break-words';
        anchor.textContent = link.name;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'absolute -top-2 sm:-top-3 -right-2 sm:-right-3 bg-retro-orange dark:bg-retro-pink border-4 border-black text-white rounded-full w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-lg sm:text-xl md:text-2xl font-bold opacity-0 group-hover:opacity-100 hover:scale-110 transition-all retro-shadow';
        deleteBtn.textContent = '×';
        deleteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            deleteLink(link.id);
        });

        div.appendChild(anchor);
        div.appendChild(deleteBtn);
        container.appendChild(div);
    });
}

function saveLinks() {
    localStorage.setItem(STORAGE_KEYS.LINKS, JSON.stringify(links));
}

// Load from Local Storage
function loadFromLocalStorage() {
    const savedTodos = localStorage.getItem(STORAGE_KEYS.TODOS);
    const savedLinks = localStorage.getItem(STORAGE_KEYS.LINKS);

    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }

    if (savedLinks) {
        links = JSON.parse(savedLinks);
    }
}
