import { Todo } from './todo.js';
import { projectManager } from './projectManager.js';
import { makeProjectsPage } from "./projects.js";

function setUpAddTaskButton () {
    const addTaskBtn = document.querySelector('#btn-add-task');
    const dialog = document.querySelector('#task-dialog');
    const taskForm = document.querySelector('#task-form');
    const cancelBtn = document.querySelector('#cancel-task');

    const addTaskIcon = document.createElement('i');
    addTaskIcon.classList.add('fa-solid', 'fa-plus');
    addTaskBtn.appendChild(addTaskIcon);



    addTaskBtn.addEventListener('click', () => {
        const projectSelect = document.querySelector('#task-project');
        projectSelect.innerHTML = ''; // Clear the project select options
        const projects = projectManager.getProjects();
        projects.forEach(project => {
            const option = document.createElement('option');
            option.value = project.id;
            option.textContent = project.title;
            projectSelect.appendChild(option);
        });

        dialog.showModal();
    });

    cancelBtn.addEventListener('click', () => {
        dialog.close();
    
    });

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = taskForm.querySelector('#task-name').value.trim();
        const description = taskForm.querySelector('#task-description').value;
        const dueDate = taskForm.querySelector('#task-due-date').value;
        const priority = taskForm.querySelector('#task-priority').value;
        const notes = taskForm.querySelector('#task-notes').value;
        const projectId = document.querySelector('#task-project').value;
 
        
        if (title === '')
            return;



        const todo = new Todo(title, description, dueDate, priority, notes);
        projectManager.addTask(projectId, todo);

        const content = document.querySelector('#content');
        content.innerHTML = ''; // Clear the content area

        makeProjectsPage(projectManager.getProject(projectId)); // Render the projects page with the new task

        taskForm.reset();
        dialog.close();

    });

}




export { setUpAddTaskButton } 