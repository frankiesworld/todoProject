import { projectManager } from "./projectManager.js";
import { openEditDialog } from "./editTaskForm.js";


function createTaskCard(task, onChange = () => {}) {
    const card = document.createElement('div')
    card.classList.add('task-card')

    const priority = document.createElement('div')
    card.classList.add(`priority-${task.priority.toLowerCase()}`);
    priority.textContent = task.priority;
    card.appendChild(priority)

    const taskTitle = document.createElement('h2')
    taskTitle.textContent = task.title
    card.appendChild(taskTitle)

    const taskDate = document.createElement('p')
    taskDate.textContent = task.dueDate
    card.appendChild(taskDate)

    const checkBox = document.createElement('input')
    checkBox.type = 'checkbox'
    checkBox.checked = task.completed
    checkBox.addEventListener('change', () => {
        projectManager.toggleTask(task.id)
        onChange()
    });
    card.appendChild(checkBox)

    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'Delete'
    deleteBtn.classList.add('delete-btn')

    deleteBtn.addEventListener('click', () => {
        projectManager.deleteTask(task.id)
        onChange()
    });

    card.appendChild(deleteBtn)


    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit-btn');

    editBtn.addEventListener('click', () => {
        openEditDialog(task, onChange);
    });
    card.appendChild(editBtn);


    return card;
}

export { createTaskCard }
