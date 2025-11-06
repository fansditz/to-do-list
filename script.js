const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 讀取 localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
renderTodos();

addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (text !== '') {
        todos.push({ text: text, completed: false });
        saveTodos();
        renderTodos();
        input.value = '';
    }
});

// 渲染代辦事項
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';

        li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <div>
                <button class="complete-btn">✓</button>
                <button class="delete-btn">X</button>
            </div>
        `;

        // 標記完成
        li.querySelector('.complete-btn').addEventListener('click', () => {
            todos[index].completed = !todos[index].completed;
            saveTodos();
            renderTodos();
        });

        // 刪除
        li.querySelector('.delete-btn').addEventListener('click', () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        todoList.appendChild(li);
    });
}

// 儲存到 localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}
