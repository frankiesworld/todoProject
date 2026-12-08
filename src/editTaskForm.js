import { projectManager } from "./projectManager.js";

let taskBeingEdited = null;
let afterSave = null; 


function openEditDialog(task, onChange) {
    taskBeingEdited = task;
    afterSave = onChange;

    document.querySelector('#edit-task-name').value = task.title;
    document.querySelector('#edit-task-description').value = task.description;
    document.querySelector('#edit-task-due-date').value = task.dueDate;
    document.querySelector('#edit-task-priority').value = task.priority.toLowerCase();
    document.querySelector('#edit-task-notes').value = task.notes;
   
    const projectSelect = document.querySelector('#edit-task-project');
    projectSelect.innerHTML = '';
    projectManager.getProjects().forEach(project => {
        const option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.title;
        projectSelect.appendChild(option);
    });

    const currentProject = projectManager.getProjects().find(p => p.getTask(task.id));
    projectSelect.value = currentProject.id;

    document.querySelector('#edit-task-dialog').showModal();

}

function setUpEditTaskDialog() {
    const cancel = document.querySelector('#cancel-edit-task');
    const form = document.querySelector('#edit-task-form');
    const dialog = document.querySelector('#edit-task-dialog');

    cancel.addEventListener('click', () => {
        dialog.close();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.querySelector('#edit-task-name').value.trim();
        const description = document.querySelector('#edit-task-description').value;
        const dueDate = document.querySelector('#edit-task-due-date').value;
        const priority = document.querySelector('#edit-task-priority').value;
        const notes = document.querySelector('#edit-task-notes').value;



        if (title === '') 
            return;


        const newProjectId = document.querySelector('#edit-task-project').value;

        projectManager.updateTask(taskBeingEdited.id, { title, description, dueDate, priority, notes })
        projectManager.moveTask(taskBeingEdited.id, newProjectId);


        dialog.close();
        afterSave();
    });
}

export { openEditDialog, setUpEditTaskDialog };