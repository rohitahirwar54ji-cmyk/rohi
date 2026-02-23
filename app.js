// JavaScript Logic for To-Do List Application with Local Storage

// Function to load todos from localStorage
function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo;
        todoList.appendChild(li);
    });
}

// Function to add a new todo
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    if (todoInput.value) {
        const todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.push(todoInput.value);
        localStorage.setItem('todos', JSON.stringify(todos));
        todoInput.value = '';
        loadTodos();
    }
}

// Function to clear all todos
function clearTodos() {
    localStorage.removeItem('todos');
    loadTodos();
}

// Event listeners
document.getElementById('add-btn').addEventListener('click', addTodo);
document.getElementById('clear-btn').addEventListener('click', clearTodos);

// Load todos when the application starts
window.onload = loadTodos;