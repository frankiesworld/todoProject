import { projectManager } from "./projectManager.js";
import { createTaskCard } from "./taskCard.js";

function makeAllTasksPage() {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('all-tasks-container')    

    const allTasksTitle = document.createElement('h2')
    allTasksTitle.textContent = 'All Tasks'
    wrapper.appendChild(allTasksTitle)

    const tasks = projectManager.getAllTasks()
    tasks.forEach(task => {
        const card = createTaskCard(task, () => {
            content.innerHTML = '';
            makeAllTasksPage();

        });
        wrapper.appendChild(card)
    })

    content.appendChild(wrapper)
}

export { makeAllTasksPage }