/* ===========================================
   projects.js
=========================================== */

const projects = [
    {
        title: "Student Portal",
        description: "A responsive student portal for managing student information.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "#",
        demo: "#",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
    },
    {
        title: "Coffee Shop Website",
        description: "A modern coffee shop landing page with responsive design.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "#",
        demo: "#",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
    },
    {
        title: "Weather App",
        description: "A weather application that uses an external API.",
        technologies: ["JavaScript", "REST API", "CSS"],
        github: "#",
        demo: "#",
        image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4?w=800"
    }
];

const projectContainer = document.getElementById("projects-container");

if (projectContainer) {

    // Traditional for loop
    for (let i = 0; i < projects.length; i++) {

        const project = projects[i];

        let technologiesHTML = "";

        // Nested for loop for technologies
        for (let j = 0; j < project.technologies.length; j++) {

            technologiesHTML += `
                <span class="tech">
                    ${project.technologies[j]}
                </span>
            `;

        }

        projectContainer.innerHTML += `
            <article class="project-card">

                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>

                <div class="project-content">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tech">
                        ${technologiesHTML}
                    </div>

                    <div class="project-buttons">

                        <a href="${project.github}" class="btn small" target="_blank">
                            GitHub
                        </a>

                        <a href="${project.demo}" class="btn small primary" target="_blank">
                            Live Demo
                        </a>

                    </div>

                </div>

            </article>
        `;
    }

}