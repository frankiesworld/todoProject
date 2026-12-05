function makeProjectsPage() {
    const content = document.querySelector('#content')

    const wrapper = document.createElement('div')
    wrapper.classList.add('projects-container')    

    const projectsTitle = document.createElement('h2')
    projectsTitle.textContent = 'Projects'
    wrapper.appendChild(projectsTitle)

    const projectsList = document.createElement('ul')
    projectsList.classList.add('projects-list')
    wrapper.appendChild(projectsList)
    content.appendChild(wrapper)
}


export { makeProjectsPage }
