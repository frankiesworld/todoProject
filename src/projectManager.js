import { Todo } from './todo.js';
import { Project } from './project.js';
import { parseISO, startOfToday, addDays, isWithinInterval } from "date-fns";

class ProjectManager {
    constructor() {
        this.projects = [];
        this.currentProject = null;

        if (this.projects.length === 0) {
            this.currentProject = new Project('Place Project');
            this.currentProject.addTask(new Todo('Task 1', 'Description 1', '2023-04-01', 'High', 'Notes 1'));
            this.currentProject.addTask(new Todo('Task 2', 'Description 2', '2023-04-02', 'Medium', 'Notes 2'));
            this.currentProject.addTask(new Todo('Task 3', 'Description 3', '2023-04-03', 'Low', 'Notes 3'));
            this.projects.push(this.currentProject);
        }
    }
    addProject(title) {
        const project = new Project(title);
        this.projects.push(project);
        this.currentProject = project;
        return project;
    }
    removeProject(id) {
        const index = this.projects.findIndex(project => project.id === id);
        if (index === -1 || index === 0) {
            return;
        }
        this.projects.splice(index, 1);
    }
    getProjects() {
        return this.projects;
    }
    getProject(id) {
        const project = this.projects.find(project => project.id === id);
        return project;
    }
    getAllTasks() {
       return this.projects.flatMap(project => project.tasks);
    }
    getCompletedTasks() {
        return this.getAllTasks().filter(task => task.completed);
    }
    getUpcomingTasks() {
        const start = startOfToday();
        const end = addDays(start, 7);
        return this.getAllTasks().filter(task => {
            const dueDate = parseISO(task.dueDate);
            if (!task.completed) {
                return isWithinInterval(dueDate, { start, end });
            }
        });
    }
}


const projectManager = new ProjectManager();
export { projectManager }
