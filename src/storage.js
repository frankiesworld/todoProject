import { Project } from './project.js';
import { Todo } from './todo.js';




export function saveProjects(projects) {
    const projectsJSON = JSON.stringify(projects);
    localStorage.setItem('TodoApp', projectsJSON);
}



export function loadProjects() {
    const projectsJSON = localStorage.getItem('TodoApp');   
    if (!projectsJSON) {
        return null;
    } else {
        const projectsData = JSON.parse(projectsJSON);
        const projects = projectsData.map(savedProject => {
            const project = new Project(savedProject.title);
            project.id = savedProject.id;

            savedProject.tasks.forEach(savedTask => {
                const task = new Todo(savedTask.title, savedTask.description, savedTask.dueDate, savedTask.priority, savedTask.notes);
                task.id = savedTask.id;
                task.completed = savedTask.completed;
                project.addTask(task);
            });
            return project;
        });
        return projects;
    }
}