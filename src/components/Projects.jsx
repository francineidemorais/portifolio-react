import React from 'react';

// Array de objetos contendo os projetos
const projectsData = [
  {
    id: 1,
    title: "Projeto 01",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  },
  {
    id: 2,
    title: "Projeto 02",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  },
  {
    id: 3,
    title: "Projeto 03",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  },
  {
    id: 4,
    title: "Projeto 04",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  },
  {
    id: 5,
    title: "Projeto 05",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  },
  {
    id: 6,
    title: "Projeto 06",
    description: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e digitação.",
    technologies: ["React", "Node.js"],
    image: "./img/images.png",
    link: "#",
    year: "2026"
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Meus Projetos</h2>
        <div className="projects-grid">
          {projectsData.map(project => (
            <div key={project.id} className="project-card">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <div className="project-footer">
                  <span className="project-year">{project.year}</span>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    Ver Projeto →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;