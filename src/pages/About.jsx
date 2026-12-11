import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <Container className="py-5">

      <h1 className="text-center mb-5">
        About Me
      </h1>

      <Row className="justify-content-center">
        <Col md={9}>
          <Card className="shadow border-0">
            <Card.Body className="p-5">

              <h3 className="text-primary">
                About Me
              </h3>

              <p className="lead">
                I am a software developer intern with an interest in software
                development and modern web technologies. At SITA, I am building
                websites using WordPress while continuing to grow my technical
                skills.
              </p>

            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
}

export default About;