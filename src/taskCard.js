import { projectManager } from "./projectManager.js";
import { openEditDialog } from "./editTaskForm.js";
import { format, parseISO, isToday, isTomorrow, isPast } from "date-fns";



function createTaskCard(task, onChange = () => {}) {
    //card container
    const card = document.createElement('div')
    card.classList.add('task-card')

    //card priority
    const priority = document.createElement('div')
    card.classList.add(`priority-${task.priority.toLowerCase()}`);
    priority.textContent = task.priority;
    card.appendChild(priority)

    //card title
    const taskTitle = document.createElement('h2')
    taskTitle.textContent = task.title
    card.appendChild(taskTitle)

    //card date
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

    //card checkbox
    const checkBox = document.createElement('input');
    checkBox.classList.add('task-checkbox');
    checkBox.type = 'checkbox'
    checkBox.checked = task.completed

    //checkbox change event listener
    checkBox.addEventListener('change', () => {
        projectManager.toggleTask(task.id)
        onChange()
    });
    //checkBox Label
    const checkBoxLabel = document.createElement('label');
    checkBoxLabel.append(checkBox, ' Completed ');
    card.appendChild(checkBoxLabel);


    //card details expanded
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


    //delete Btn
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn')
    const deleteIcon = document.createElement('i');
    deleteIcon.classList.add('fa-solid', 'fa-trash');

    deleteBtn.appendChild(deleteIcon);

    //delete btn click event
    deleteBtn.addEventListener('click', () => {
        projectManager.deleteTask(task.id)
        onChange()
    });

    card.appendChild(deleteBtn)

    //edit Btn
    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-btn');
    const editIcon = document.createElement('i');
    editIcon.classList.add('fa-solid', 'fa-pen-to-square');

    editBtn.appendChild(editIcon);

    //edit btn click event
    editBtn.addEventListener('click', () => {
        openEditDialog(task, onChange);
    });
    card.appendChild(editBtn);

    //details Btn
    const detailsBtn = document.createElement('button');
    detailsBtn.classList.add('details-btn');
    const detailsIcon = document.createElement('i');
    detailsIcon.classList.add('fa-solid', 'fa-chevron-down');

    detailsBtn.appendChild(detailsIcon)

    //details click event
    detailsBtn.addEventListener('click', () => {
        const isOpen = card.classList.toggle('expanded');
        detailsIcon.classList.toggle('fa-chevron-down', !isOpen);
        detailsIcon.classList.toggle('fa-chevron-up', isOpen);
        detailsBtn.setAttribute('aria-expanded', String(isOpen)); 
    });

    card.appendChild(detailsBtn);


    return card;
}

export { createTaskCard }
