import "./styles.css";
import { makeUpcomingPage } from "./upcoming.js";
import { makeAllTasksPage } from "./allTasks.js";
import { makeCompletedPage } from "./completed.js";
import { renderProjectsList, setUpAddProjectButton } from "./projects.js";
import { setUpAddTaskButton } from "./taskForm.js";
import { setUpEditTaskDialog } from "./editTaskForm.js";
import { format } from "date-fns";


const allTasksBtn = document.querySelector('.btn-all-tasks');
const upcomingBtn = document.querySelector('.btn-upcoming');
const completedBtn = document.querySelector('.btn-completed');

function showPage(button, renderPage) {
    document.querySelector('.nav-btn.active')?.classList.remove('active');
    button.classList.add('active');

    if (!renderPage) return;

    document.querySelector('#content').innerHTML = '';
    renderPage();
}


allTasksBtn.addEventListener('click', () => showPage(allTasksBtn, makeAllTasksPage));
upcomingBtn.addEventListener('click', () => showPage(upcomingBtn, makeUpcomingPage));
completedBtn.addEventListener('click', () => showPage(completedBtn, makeCompletedPage));


const projectsBtn = document.querySelector('.btn-dropdown');
projectsBtn.addEventListener('click', () => {
    showPage(projectsBtn);
    document.querySelector('.dropdown-container').classList.toggle('open');
});

const todaysDate = document.querySelector('#todays-date');
todaysDate.textContent = format(new Date(), 'EEEE, MMM d');




renderProjectsList(showPage);
setUpAddProjectButton(showPage);
showPage(allTasksBtn, makeAllTasksPage);
setUpAddTaskButton();
setUpEditTaskDialog(); 
