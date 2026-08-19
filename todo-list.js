const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});

function addTodo() {
  const value = input.value.trim();

  if (!value) {
    return;
  }

  const todo = {
    id: Date.now(),
    text: value,
    completed: false
  };

  todos.push(todo);

  input.value = "";

  renderTodos();
}

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span
        style="
          text-decoration: ${
            todo.completed ? "line-through" : "none"
          };
        "
      >
        ${todo.text}
      </span>

      <button onclick="toggleTodo(${todo.id})">
        Complete
      </button>

      <button onclick="deleteTodo(${todo.id})">
        Delete
      </button>
    `;

    todoList.appendChild(li);
  });
}

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return {
        ...todo,
        completed: !todo.completed
      };
    }

    return todo;
  });

  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);

  renderTodos();
}