import { projectManager } from "./projectManager.js";
import { createTaskCard } from "./taskCard.js";

function makeCompletedPage() {
    const content = document.querySelector('#content');

    const wrapper = document.createElement('div');
    wrapper.classList.add('all-tasks-container');    

    const completedTasksTitle = document.createElement('h2');
    completedTasksTitle.textContent = 'Completed Tasks';
    wrapper.appendChild(completedTasksTitle);

    const grid = document.createElement('div');
    grid.classList.add('all-tasks-grid');

    const tasks = projectManager.getCompletedTasks()
    
    tasks.forEach(task => {
        const card = createTaskCard(task, () => {
            content.innerHTML = '';
            makeCompletedPage();
        });

        grid.appendChild(card)
    });

    if (tasks.length === 0) {
        const noTasks = document.createElement('p')
        noTasks.textContent = 'No tasks completed yet!'
        wrapper.appendChild(noTasks)
    }

    wrapper.appendChild(grid);
    content.appendChild(wrapper);
}


export { makeCompletedPage }
