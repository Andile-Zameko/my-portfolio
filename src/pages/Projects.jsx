import {
  Container,
  Row,
  Col,
  Card,
  Badge,
} from "react-bootstrap";

function Projects() {
  const projects = [
    {
      title: "Personal Portfolio",
      description:
        "A responsive portfolio website developed using React and Bootstrap.",
      status: "In Progress",
      image: "/profile.png",
      imageFit: "cover",
      url: "https://github.com/Andile-Zameko/my-portfolio",
    },
    {
      title: "Fridge Management System",
      description: "A fridge management project hosted on GitHub.",
      status: "GitHub Repository",
      image: "/ehealth-management.jpg",
      url: "https://github.com/s225065541/FridgeManagementSystem_2.git",
    },
    {
      title: "Employee Management System",
      description:
        "A planned system for managing employee records.",
      status: "Planned",
      image: "/employee-management-icon.png",
      url: "https://github.com/Andile-Zameko/EmployeManagement.git",
    },
  ];

  return (
    <Container className="py-5">

      <h1 className="text-center mb-5">
        My Projects
      </h1>

      <Row className="g-4">
        {projects.map((project) => (
          <Col md={6} lg={4} key={project.title}>

            <Card className="h-100 shadow border-0">
              {project.image && (
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={`${project.title} project`}
                  className={`project-card-image ${
                    project.imageFit === "cover" ? "project-card-cover" : ""
                  }`}
                />
              )}

              <Card.Body className="p-4">

                <Badge bg="info" text="dark">
                  {project.status}
                </Badge>

                <Card.Title className="mt-3">
                  {project.title}
                </Card.Title>

                <Card.Text>
                  {project.description}
                </Card.Text>

                {project.url && (
                  <Card.Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </Card.Link>
                )}

              </Card.Body>
            </Card>

          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default Projects;