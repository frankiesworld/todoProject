import "./styles.css";
import { makeUpcomingPage } from "./upcoming.js";
import { makeAllTasksPage } from "./allTasks.js";
import { makeCompletedPage } from "./completed.js";
import { makeProjectsPage } from "./projects.js";
import { Todo } from "./todo.js";
import { Project } from "./project.js";
import { projectManager } from "./projectManager.js";
import { addDays, format } from "date-fns";
import { saveProjects, loadProjects } from "./storage.js";


console.log("After reload:", projectManager.getProjects().map(p => p.title));
const gym = projectManager.getProjects()[1];
console.log("Gym tasks:", gym.tasks.map(t => `${t.title} (done: ${t.completed})`));

// Bonus: methods still work on loaded data
gym.tasks[0].toggleComplete();
console.log("Toggled again:", gym.tasks[0].completed);   




const allTasksBtn = document.querySelector('.btn-all-tasks');
allTasksBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeAllTasksPage();
});


const completedBtn = document.querySelector('.btn-completed');
completedBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeCompletedPage();
});

const projectsBtn = document.querySelector('.btn-dropdown');
projectsBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeProjectsPage();
});
 