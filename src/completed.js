function makeCompletedPage() {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('completed-page-container')   

    const completedTitle = document.createElement('h2')
    completedTitle.textContent = 'Completed Tasks'
    wrapper.appendChild(completedTitle)

    const completedTaskList = document.createElement('ul')
    completedTaskList.classList.add('completed-task-list')
    wrapper.appendChild(completedTaskList)
    content.appendChild(wrapper)
}


export { makeCompletedPage }
