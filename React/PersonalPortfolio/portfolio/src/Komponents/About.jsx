function About(){
    return(
        <section id="about" className="about">
            <section className="about-container">
                <h2>O Mnie<span>.</span> (About me)</h2>
                <section className="about-text">
                    <p>I'm interested in building practical software across different platforms—from web interfaces in React and mobile apps in Kotlin to desktop tools in C++ and Python (PyQt). I learn best hands-on by turning ideas into working code and exploring how different technologies handle the same problems.</p>
                    <p>I enjoy breaking down complex tasks into clean, logical solutions—whether it's automating repetitive workflows in Python, designing responsive user interfaces, or understanding how things work under the hood. Currently looking for an internship or my first junior role to keep growing in a real-world team.</p>
                </section>
                <section className="about-skills">
                    <h3>Technologie, z których korzystam:</h3>
                    <div className="skills-grid">
                        <span className="skill-tag">HTML5</span>
                        <span className="skill-tag">CSS3</span>
                        <span className="skill-tag">JavaScript</span>
                        <span className="skill-tag">React</span>
                        <span className="skill-tag">Python</span>
                        <span className="skill-tag">Git</span>
                        <span className="skill-tag">GitHub</span>
                        <span className="skill-tag">PyQt</span>
                        <span className="skill-tag">C++</span>
                        <span className="skill-tag">Kotlin</span>
                    </div>
                </section>
            </section>
        </section>
    )
}

export default About