import { motion } from "framer-motion";

export default function Projects() {
  // image: path to a gif/image in the /public folder, e.g. "/obscura.gif".
  // Leave it as null to show a placeholder box.
  const projects = [
    {
      title: "Obscura",
      subtitle: "Accessible Android Launcher",
      tags: ["React Native", "TensorFlow", "Node.js"],
      description:
        "Engineered an AI-powered Android launcher designed for visually impaired users, integrating a VGG16 model to achieve 95% accuracy in detecting currency and text. Reduced navigation time by 40% through custom hot-corner gesture recognition and voice-guided UI flows, supported by Node.js backend services.",
      image: "/obscura.gif",
      fit: "contain", // "contain" shows the whole graphic, "cover" fills and crops (use for screenshots)
    },
    {
      title: "SpendWise",
      subtitle: "Full-Stack Financial Dashboard",
      tags: ["MongoDB", "Express.js", "React", "Node.js"],
      description:
        "Developed a full-stack financial dashboard using the MERN stack, leveraging Python scripts to process transaction data and generate real-time budget visualizations. Built a secure, responsive REST API with Express.js for authentication and data retrieval, improving page load performance by 30%.",
      image: "/spendwise.gif",
      fit: "contain",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="projects-heading">Projects I have worked on</h2>

        <div className="projects-wrapper">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className="project-card has-media"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-media">
                {project.image ? (
                  <img
                    className={project.fit === "contain" ? "contain" : ""}
                    src={project.image}
                    alt={`${project.title} animation`}
                  />
                ) : (
                  <div className="project-media-placeholder">
                    Add your image or GIF here
                  </div>
                )}
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p>{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}