import { projects } from "../data/projekty"

function Projects(){
    return(
        <section id="projects" className="projects">
            <h2 className="section-title">Projekty (Projects)</h2>
            <div className="projects-grid">
                {projects.map(project => 
                    <div key={project.id} className="project-card">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <section className="project-tech">
                            {project.tech.map((item,index)=>
                                <span key={index} className="tech-tag">{item}</span>
                            )}
                        </section>
                        <section className="project-links">
                            <a href={project.github} target="_blank" rel="noreferrer">Kod na GitHubie</a>
                            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>}
                        </section>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Projects