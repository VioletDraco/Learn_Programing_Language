function NavBar(){
    return(
        <nav className="navbar">
            <a href="#" className="navbar-logo"><img src="logo.jpg" alt="logo" />VioletDraco</a>
            <ul className="navbar-links">
                <li><a href="#about">O mnie (About)</a></li>
                <li><a href="#projects">Projekty (Projects)</a></li>
                <li><a href="#contact">Kontakt (Contact)</a></li>
            </ul>
        </nav>
    )
}

export default NavBar