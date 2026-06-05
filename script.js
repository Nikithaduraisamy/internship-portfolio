async function loadProjects() {
    const response = await fetch("http://localhost:5000/projects");
    const projects = await response.json();

    const container = document.getElementById("project-container");

    container.innerHTML = "";

    projects.forEach(project => {
        container.innerHTML += `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;
    });
}

loadProjects();