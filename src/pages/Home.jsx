import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Container className="py-5">
      <Row className="align-items-center min-vh-75 g-5">

        <Col md={10} lg={8}>
          <h5 className="text-info">
            Welcome to My Portfolio
          </h5>

          <h1 className="display-4 fw-bold">
            Hello, I'm Andile Zameko
          </h1>

          <h3 className="text-secondary">
            Aspiring Software Developer
          </h3>

          <p className="lead mt-4">
            I'm passionate about software development,
            web applications and learning modern
            technologies.
          </p>

          <Button
            as={Link}
            to="/projects"
            variant="primary"
            size="lg"
            className="me-3"
          >
            View Projects
          </Button>

          <Button
            as={Link}
            to="/contact"
            variant="outline-primary"
            size="lg"
          >
            Contact Me
          </Button>
        </Col>

      </Row>
    </Container>
  );
}

export default Home;