import { Button, Container } from "react-bootstrap";

const skills = [
  "C#",
  "SQL",
  "ASP.NET Core",
  "GitHub",
  "WordPress",
  "JavaScript",
  "CSS",
  "HTML",
  "React",
];

function CV() {
  return (
    <Container className="py-5 cv-container">
      <article className="resume-sheet">
        <header className="resume-header">
          <div>
            <p className="resume-kicker">Curriculum Vitae</p>
            <h1>Andile Zameko</h1>
            <p className="resume-role">Software Developer Intern</p>
          </div>

          <address className="resume-contact">
            <a href="tel:0655859505">065 585 9505</a>
            <a href="mailto:zamekoandy@gmail.com">zamekoandy@gmail.com</a>
          </address>
        </header>

        <section className="resume-section">
          <h2 className="resume-section-title">About Me</h2>
          <p>
            I am a software developer intern with an interest in software
            development and modern web technologies. At SITA, I am building
            websites using WordPress while continuing to grow my technical
            skills.
          </p>
        </section>

        <section className="resume-section">
          <h2 className="resume-section-title">Work Experience</h2>
          <div className="resume-entry">
            <p className="resume-entry-label">SITA</p>
            <div>
              <h3>Software Developer Intern</h3>
              <ul>
                <li>Building websites using WordPress.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <h2 className="resume-section-title">Technical Skills</h2>
          <ul className="resume-skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="resume-section">
          <h2 className="resume-section-title">Projects</h2>
          <div className="resume-projects">
            <h3>Employee Management System</h3>
            <h3>Fridge Management System</h3>
          </div>
        </section>

        <section className="resume-section">
          <h2 className="resume-section-title">Education</h2>
          <div className="resume-entry">
            <p className="resume-entry-label">2025</p>
            <div>
              <h3>Diploma in Information Technology</h3>
              <p>Nelson Mandela University</p>
            </div>
          </div>
        </section>
      </article>

      <div className="cv-actions">
        <Button
          href="/cv"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline-light"
          size="lg"
        >
          Preview CV
        </Button>
        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={() => window.print()}
        >
          Print / Save as PDF
        </Button>
      </div>
    </Container>
  );
}

export default CV;
