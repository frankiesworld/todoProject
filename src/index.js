import "./styles.css";
import { makeUpcomingPage } from "./upcoming.js";
import { makeAllTasksPage } from "./allTasks.js";
import { makeCompletedPage } from "./completed.js";
import { makeProjectsPage, renderProjectsList, setUpAddProjectButton } from "./projects.js";
import { projectManager } from "./projectManager.js";
import { addDays, format } from "date-fns";
import { createTaskCard } from "./taskCard.js";
import { Todo } from "./todo.js";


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
    document.querySelector('.dropdown-container').classList.toggle('open');
});

const upcomingBtn = document.querySelector('.btn-upcoming');
upcomingBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeUpcomingPage();
    
});


renderProjectsList();
setUpAddProjectButton();
makeAllTasksPage();
