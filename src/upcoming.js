import { projectManager } from "./projectManager.js";
import { createTaskCard } from "./taskCard.js";

function makeUpcomingPage() {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('all-tasks-container')    

    const upcomingTasksTitle = document.createElement('h2')
    upcomingTasksTitle.textContent = 'Upcoming Tasks'
    wrapper.appendChild(upcomingTasksTitle);

    const grid = document.createElement('div');
    grid.classList.add('all-tasks-grid');

    wrapper.appendChild(grid);
    const tasks = projectManager.getUpcomingTasks()
    
    tasks.forEach(task => {
        const card = createTaskCard(task, () => {
            content.innerHTML = '';
            makeUpcomingPage();
        })
        grid.appendChild(card)
    })

    if (tasks.length === 0) {
        const noTasks = document.createElement('p')
        noTasks.textContent = 'Nothing due this Week!'
        wrapper.appendChild(noTasks)
    }


    content.appendChild(wrapper);
}


export{makeUpcomingPage}