import { Todo } from './todo.js';
import { Project } from './project.js';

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
        this.projects.push(new Project(title));
        this.currentProject = this.projects[this.projects.length - 1];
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
}


const projectManager = new ProjectManager();
export { projectManager }
