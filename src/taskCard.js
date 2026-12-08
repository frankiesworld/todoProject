import { projectManager } from "./projectManager.js";
import { openEditDialog } from "./editTaskForm.js";
import { format, parseISO, isToday, isTomorrow, isPast } from "date-fns";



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
    const dueDate = parseISO(task.dueDate);
    let dateText;
    if (isToday(dueDate)) {
        dateText = 'Today';
    } else if (isTomorrow(dueDate)) {
        dateText = 'Tomorrow';
    } else if (isPast(dueDate) && !task.completed) {
        dateText = `Overdue · ${format(dueDate, 'MMM d')}`;
        taskDate.classList.add('overdue');
    } else {
        dateText = format(dueDate, 'MMM d');
    }
    taskDate.textContent = dateText;
    card.appendChild(taskDate);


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



    const details = document.createElement('div');
    details.classList.add('task-details');

    const description = document.createElement('p');
    description.textContent = `Description: ${task.description}`;
    details.appendChild(description);

    const notes = document.createElement('p');
    notes.textContent = `Notes: ${task.notes}`;
    details.appendChild(notes);

    const taskProject = projectManager.getProjects().find(p => p.getTask(task.id));

    const project = document.createElement('p');
    project.textContent = `Project: ${taskProject.title}`;
    details.appendChild(project);


    card.appendChild(details);

    const detailsBtn = document.createElement('button');
    detailsBtn.textContent = 'Details';

    detailsBtn.addEventListener('click', () => {
        const isOpen = card.classList.toggle('expanded');
        detailsBtn.textContent = isOpen ? 'Hide' : 'Show'; 
    });


    card.appendChild(detailsBtn);


    return card;
}

export { createTaskCard }
