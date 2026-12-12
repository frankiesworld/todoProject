import { projectManager } from "./projectManager.js";
import { createTaskCard } from "./taskCard.js";



function renderProjectsList(showPage) {
    const list = document.querySelector('#project-list');
    list.innerHTML = '';
    const projects = projectManager.getProjects();
    projects.forEach(project => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.textContent = project.title;
        btn.classList.add('nav-btn');

        btn.addEventListener('click', () => {
            showPage(btn, () => makeProjectsPage(project));
        });

        li.appendChild(btn);
        list.appendChild(li);
    });

}


function setUpAddProjectButton(showPage) {
    const addProjectBtn = document.querySelector('#btn-add-project');
    const dialog = document.querySelector('#project-dialog');
    const cancelDialog = document.querySelector('#cancel-project');
    const projectForm = document.querySelector('#project-form');
    const projectName = document.querySelector('#project-name');

    const addProjectIcon = document.createElement('i');
    addProjectIcon.classList.add('fa-solid', 'fa-plus');
    addProjectBtn.appendChild(addProjectIcon);


        
    addProjectBtn.addEventListener('click', () => {
        dialog.showModal();
    });

    cancelDialog.addEventListener('click', () => {
        dialog.close();
    });

    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
       
        const title = projectName.value.trim();
        if (title === '')
            return;
        
        projectManager.addProject(title);
        renderProjectsList(showPage);
        
        projectForm.reset();
        dialog.close();
    });

}


function makeProjectsPage(project) {
    const content = document.querySelector('#content');

    const wrapper = document.createElement('div');
    wrapper.classList.add('all-tasks-container');    

    const projectsTitle = document.createElement('h2')
    projectsTitle.textContent = project.title
    wrapper.appendChild(projectsTitle)

    const grid = document.createElement('div');
    grid.classList.add('all-tasks-grid');

    const tasks = project.tasks;
    tasks.forEach(task => {
        const card = createTaskCard(task, () => {
            content.innerHTML = '';
            makeProjectsPage(project);
        });
        grid.appendChild(card);
    });

    if (tasks.length === 0) {
        const noTasksMessage = document.createElement('p')
        noTasksMessage.textContent = 'No tasks found for this project. Add some tasks to get started!'
        wrapper.appendChild(noTasksMessage)
    };
    
    wrapper.appendChild(grid);
    content.appendChild(wrapper);
}



export { makeProjectsPage, renderProjectsList, setUpAddProjectButton }
