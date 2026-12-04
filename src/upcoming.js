function makeUpcomingPage() {
    const content = document.querySelector('#content')

    //Upcoming PageContainer
    const wrapper = document.createElement('div')
    wrapper.classList.add('upcoming-page-container')

    //Upcoming Page Title
    const upcomingTitle = document.createElement('h2')
    upcomingTitle.textContent = 'Upcoming Tasks'
    wrapper.appendChild(upcomingTitle)

    //Upcoming Task List
    const upcomingTaskList = document.createElement('ul')
    wrapper.appendChild(upcomingTaskList)
    
    //Add Task Button
    const addTaskButton = document.createElement('button')
    addTaskButton.classList.add('add-task-button')
    addTaskButton.textContent = 'Add Task'
    wrapper.appendChild(addTaskButton)
    content.appendChild(wrapper)

}


export{makeUpcomingPage}