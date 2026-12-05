class Project {
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.tasks = [];
    }
    update(title) {
        this.title = title;
    }
    addTask(task) {
        this.tasks.push(task);
    }
    removeTask(id) {
        const index = this.tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            this.tasks.splice(index, 1);
        }
    }
    getTask(id) {
        const task = this.tasks.find(task => task.id === id);
        return task;
    }
}


export { Project }