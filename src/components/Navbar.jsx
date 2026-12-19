import ContactLink from "./ContactLink";

export default function Navbar() {
  return (
    <div className="navbar">
      <a href="#hero" className="logo">RAJLUXMI SINGH</a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <ContactLink>Contact</ContactLink>
      </div>
    </div>
  );
}