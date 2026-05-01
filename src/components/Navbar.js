import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="navbar">
      <h2 className="brand" onClick={() => goToSection("home")}>Anshika Mishra</h2>

      <div className="nav-links">
        <button type="button" onClick={() => goToSection("about")}>About</button>
        <button type="button" onClick={() => goToSection("education")}>Education</button>
        <button type="button" onClick={() => goToSection("skills")}>Skills</button>
        <button type="button" onClick={() => goToSection("experience")}>Experience</button>
        <button type="button" onClick={() => goToSection("contact")}>Get In Touch</button>
        <NavLink to="/projects">Projects</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
