import { Todo } from './todo.js';
import { Project } from './project.js';
import { parseISO, startOfToday, addDays, isWithinInterval } from "date-fns";
import { saveProjects, loadProjects } from "./storage.js";

class ProjectManager {
    constructor() {
        this.projects = [];

        const loaded = loadProjects();
        if (loaded) {
            this.projects = loaded;
        } else {
            const defaultProject = new Project('Default Project');
            defaultProject.addTask(new Todo('Laundry', 'seperate gym clothes with casual', '2026-12-10', 'High', 'Notes 1'));
            defaultProject.addTask(new Todo('Task 2', 'Description 2', '2026-12-12', 'Medium', 'Notes 2'));
            defaultProject.addTask(new Todo('Task 3', 'Description 3', '2026-12-20', 'Low', 'Notes 3'));
            this.projects.push(defaultProject);
            this.save();
        }

        this.currentProject = this.projects[0];
    }
    addProject(title) {
        const project = new Project(title);
        this.projects.push(project);
        this.currentProject = project;
        this.save();
        return project;
    }
    removeProject(id) {
        const index = this.projects.findIndex(project => project.id === id);
        if (index === -1 || index === 0) {
            return;
        }
        this.projects.splice(index, 1);

        if (this.currentProject.id === id) {
            this.currentProject = this.projects[0];
        }
        this.save();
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
    addTask(projectId, todo) {
        const project = this.getProject(projectId);
        if (project) {
            project.addTask(todo);
            this.save();
        }
    
    }
    save() {
        saveProjects(this.projects);
    }
    deleteTask(taskId) {
        const project = this.projects.find(project => project.getTask(taskId));
        if (project) {
            project.removeTask(taskId);
            this.save();
        }
    }
    toggleTask(taskId) {
        const project = this.projects.find(project => project.getTask(taskId));
        if (project) {
            const task = project.getTask(taskId);
            if (task) {
                task.toggleComplete();
                this.save();
            }
        }    
    }
    updateTask(taskId, newValues) {
        const project = this.projects.find(project => project.getTask(taskId));

        if (project) {
            const task = project.getTask(taskId);
            if (task) {
                task.update(newValues.title, newValues.description, newValues.dueDate, newValues.priority, newValues.notes);
                this.save();
            }
        }
    }
    moveTask(taskId, newProjectId) {
        const fromProject = this.projects.find(project => project.getTask(taskId));
        const toProject = this.projects.find(project => project.id === newProjectId);

        if (!fromProject || !toProject) {
            return;
        }
        if (fromProject === toProject) {
            return;
        }

        const task = fromProject.getTask(taskId);
        fromProject.removeTask(taskId);
        toProject.addTask(task);
        this.save();
    }

}



const projectManager = new ProjectManager();
export { projectManager }
