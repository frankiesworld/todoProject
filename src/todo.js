
class Todo {
    constructor(title, description, dueDate, priority, notes) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.id = crypto.randomUUID();
        this.completed = false;
    }
    toggleComplete() {
        this.completed = !this.completed;
    }
    update(title, description, dueDate, priority, notes) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
    }
}

export { Todo }




/*

function saveToLocalStorage() {
    const todosJSON = JSON.stringify(todoList);
    localStorage.setItem('todos', todosJSON);
}

function loadFromLocalStorage() {
    const todosJSON = localStorage.getItem('todos');
    if (todosJSON) {
        todoList = JSON.parse(todosJSON);
        }
}


//FACTORY FUNCTION
const createTodo = (title, description, dueDate, priority, notes) => {
    return {
        title,
        description,
        dueDate,
        priority,
        notes
    }
};

//ARRAY TO STORE TODO ITEMS
let todos = [];

//FUNCTION TO ADD TODO ITEM
const addTodo = (title, description, dueDate, priority, notes) => {
    const todo = createTodo(title, description, dueDate, priority, notes);
    todos.push(todo);
    console.log(todos);
    return todo;
};

*/
