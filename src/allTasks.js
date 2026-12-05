function makeAllTasksPage() {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('all-tasks-container')    

    const allTasksTitle = document.createElement('h2')
    allTasksTitle.textContent = 'All Tasks'
    wrapper.appendChild(allTasksTitle)

    const allTasksList = document.createElement('ul')
    allTasksList.classList.add('all-tasks-list')
    wrapper.appendChild(allTasksList)
    content.appendChild(wrapper)
}

export { makeAllTasksPage }