const todosNode = document.querySelector('.js-todos');
const inputNode = document.querySelector('.js-input');
const btnNode = document.querySelector('.js-btn');
const formNode = document.querySelector('.js-form');
let todos = [];

const savedTodos = localStorage.getItem('todos');

if (savedTodos) {
    todos = JSON.parse(savedTodos)
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo(text) {
    const todo = {
        text,
        done: false,
        id: `${Math.random()}`
    };

    todos.push(todo);
}

function deleteTodo(id) {
    todos.forEach(todo => {
        if (todo.id === id) {
            todo.done = true;
        }
    })
}

function render() {
    console.log(todos);
    let html = '';

    todos.forEach(todo => {
        if (todo.done) {
            return;
        };

        html += `
            <div>
                ${todo.text}
                <button data-id='${todo.id}'>Сделано</button>
            </div>
        `;
    })

    todosNode.innerHTML = html;
}



formNode.addEventListener('submit', (event) => {
    event.preventDefault(); // чтобы страница не перезагружалась

    const text = inputNode.value.trim();
    if (!text) return;

    addTodo(text);
    saveTodos();
    render();
    inputNode.value = '';
});
// btnNode.addEventListener('click', () => {
//     const text = inputNode.value.trim();

//     if (!text) return;

//     addTodo(text);

//     render();

//     inputNode.value = '';
// });

todosNode.addEventListener('click', (event) => {
    if (event.target.tagName !== 'BUTTON') {
        return;
    }

    const id = event.target.dataset.id;

    deleteTodo(id);
    saveTodos();
    render();
});



render();