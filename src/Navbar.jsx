

export default function Navbar() {
    return <nav className="nav text-white p-4">
        <a href="#resume/about" className="site-title"><code>Devin Seay</code></a>
        <ul className="nav-links">
            <li className="active"><a href="#resume/about"><code>About</code></a></li>
            <li className="active"><a href="#resume/skills"><code>Skills</code></a></li>
            <li className="active"><a href="#resume/experience"><code>Experience</code></a></li>
            <li className="active"><a href="#resume/education"><code>Education</code></a></li>
            <li className="active"><a href="#resume/projects"><code>Projects</code></a></li>
            <li className="active"><a href="#resume/contact"><code>Contact</code></a></li>
        </ul>
    </nav>
    
}