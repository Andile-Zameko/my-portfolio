import { Container, Row, Col, Card, Badge } from "react-bootstrap";

function Skills() {
  const skills = [
    {
      name: "HTML",
      icon: "/html5-logo.png",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    },
    {
      name: "CSS",
      icon: "/css3-logo.png",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    },
    {
      name: "JavaScript",
      icon: "/javascript-logo.png",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    {
      name: "React",
      icon: "/react-logo.png",
      url: "https://react.dev/learn",
    },
    {
      name: "Python",
      icon: "/python-logo.png",
      url: "https://www.python.org/",
    },
    {
      name: "C#",
      icon: "/csharp-logo.png",
      url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    },
    {
      name: "SQL",
      icon: "/sql-logo.png",
      url: "https://www.w3schools.com/sql/",
    },
    {
      name: "Git & GitHub",
      icon: "/git-github-logo.png",
      url: "https://docs.github.com/",
    },
  ];

  return (
    <Container className="py-5">

      <h1 className="text-center mb-3">
        My Skills
      </h1>

      <p className="text-center mb-5">
        Technologies I'm learning and developing.
      </p>

      <Row className="g-4">
        {skills.map((skill) => (
          <Col xs={12} sm={6} md={4} lg={3} key={skill.name}>

            <Card className="h-100 shadow-sm text-center border-0">
              <Card.Body className="p-4">

                {skill.icon && (
                  <img
                    src={skill.icon}
                    alt={`${skill.name} logo`}
                    className="skill-icon"
                  />
                )}

                <h4>{skill.name}</h4>

                <Badge bg="primary">
                  Learning & Development
                </Badge>

                <a
                  className="skill-link"
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${skill.name} website (opens in a new tab)`}
                >
                  Visit website ↗
                </a>

              </Card.Body>
            </Card>

          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default Skills;