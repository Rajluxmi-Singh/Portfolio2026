import AnimatedSection from "./AnimatedSection";
import ContactLink from "./ContactLink";

const facts = [
  {
    label: "Education",
    value: "B.Tech in Information Technology, Jaypee University of Information Technology (May 2026)",
  },
  {
    label: "Now",
    value: "Digital Specialist Engineer at Infosys, in Infosys Quality Engineering (IQE)",
  },
  {
    label: "Before",
    value: "UI/UX intern at SMC Global Securities, product management intern at FluxGen, QA testing consultant at Sirion Labs",
  },
  {
    label: "Built",
    value: "SpendWise, a MERN finance dashboard, and Obscura, an accessible Android launcher",
  },
];

export default function About() {
  return (
    <AnimatedSection>
      <section id="about" className="about-section">
        <div className="about-grid">
          <div className="about-image">
            <img src="/photo.jpg" alt="Rajluxmi Singh" />
          </div>

          <div className="about-text">
            <h2>About Me</h2>

            <p className="about-lead">
              Hi, I'm Rajluxmi Singh, a software engineer who likes building
              things that are useful, reliable and easy to use.
            </p>

            <p>
              I graduated in May 2026 with a B.Tech in Information Technology
              from Jaypee University of Information Technology. I joined
              Infosys as a trainee, trained in the AI stream, and now work full
              time as a Digital Specialist Engineer in Infosys Quality
              Engineering, where I help make software better before it reaches
              its users.
            </p>

            <p>
              My path into engineering has been a little unusual, and I think
              that's my strength. I've worked in UI/UX, product management and
              QA, so I look at a product from every side: how it should look
              and feel, what problem it solves, and whether it holds up when
              real people use it.
            </p>

            <p>
              I put those ideas into practice in my own projects. Building
              Obscura taught me that good design is about who you build for,
              not only how it looks. I'm always keen to learn new tools, take
              on harder problems and work with people who care about quality.
            </p>

            <dl className="about-facts">
              {facts.map((f) => (
                <div key={f.label} className="about-fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-actions">
              <ContactLink className="primary-btn">Get in touch</ContactLink>
            </div>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}