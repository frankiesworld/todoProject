import "./styles.css";
import { makeUpcomingPage } from "./upcoming.js";
import { makeAllTasksPage } from "./allTasks.js";
import { makeCompletedPage } from "./completed.js";
import { makeProjectsPage } from "./projects.js";
import { Todo } from "./todo.js";
import { Project } from "./project.js";
import { projectManager } from "./projectManager.js";
import { addDays, format } from "date-fns";



const daysFromToday = (n) => format(addDays(new Date(), n), "yyyy-MM-dd");

const project = projectManager.getProjects()[0];   // the default project

const soon = new Todo("Due in 3 days", "", daysFromToday(3), "high", "");
const later = new Todo("Due in 3 weeks", "", daysFromToday(21), "low", "");
const late = new Todo("Due yesterday", "", daysFromToday(-1), "medium", "");
const today = new Todo("Due today", "", daysFromToday(0), "medium", "");

project.addTask(soon);
project.addTask(later);
project.addTask(late);
project.addTask(today);

// Test 1: only "soon" and "today" should be upcoming
console.log("Upcoming:", projectManager.getUpcomingTasks().map(t => t.title));

// Test 2: complete "soon", and it should disappear from upcoming
soon.toggleComplete();
console.log("Upcoming after completing:", projectManager.getUpcomingTasks().map(t => t.title));

// Test 3: and it should appear in completed
console.log("Completed:", projectManager.getCompletedTasks().map(t => t.title));

// Test 4: all tasks still include everything (3 defaults + 4 new = 7)
console.log("All:", projectManager.getAllTasks().map(t => t.title));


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
 