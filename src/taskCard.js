function createTaskCard(task) {
    const card = document.createElement('div')
    card.classList.add('task-card')

    const priority = document.createElement('div')
    card.classList.add(`priority-${task.priority.toLowerCase()}`);
    priority.textContent = task.priority;
    card.appendChild(priority)

    const taskTitle = document.createElement('h2')
    taskTitle.textContent = task.title
    card.appendChild(taskTitle)

    const taskDate = document.createElement('p')
    taskDate.textContent = task.dueDate
    card.appendChild(taskDate)

    return card;
}

export { createTaskCard }
