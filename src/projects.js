import { projectManager } from "./projectManager.js";
import { createTaskCard } from "./taskCard.js";



function renderProjectsList() {
    const list = document.querySelector('#project-list')
    list.innerHTML = '';
    const projects = projectManager.getProjects()
    projects.forEach(project => {
        const li = document.createElement('li')
        const btn = document.createElement('button')
        btn.textContent = project.title;
        btn.addEventListener('click', () => {
            document.querySelector('#content').innerHTML = '';
            makeProjectsPage(project)
        });
        li.appendChild(btn)
        list.appendChild(li)
    });

}


function setUpAddProjectButton() {
    const addProjectBtn = document.querySelector('#btn-add-project')
    addProjectBtn.addEventListener('click', () => {
        
    });

}


function makeProjectsPage(project) {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('projects-container')    

    const projectsTitle = document.createElement('h2')
    projectsTitle.textContent = project.title
    wrapper.appendChild(projectsTitle)

    const tasks = project.tasks;
    tasks.forEach(task => {
        const card = createTaskCard(task, () => {
            content.innerHTML = '';
            makeProjectsPage(project);
        });
        wrapper.appendChild(card)
    });

    if (tasks.length === 0) {
        const noTasksMessage = document.createElement('p')
        noTasksMessage.textContent = 'No tasks found for this project. Add some tasks to get started!'
        wrapper.appendChild(noTasksMessage)
    };
    

    content.appendChild(wrapper)
}



export { makeProjectsPage, renderProjectsList }
