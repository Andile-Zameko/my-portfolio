import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";

const contactEmail = "zamekoandy@gmail.com";
const formspreeId = (import.meta.env.VITE_FORMSPREE_FORM_ID || "").trim();

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submission, setSubmission] = useState({
    status: "idle",
    message: "",
  });

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formspreeId) {
      setSubmission({
        status: "error",
        message:
          "The contact form is not configured yet. Please email me directly.",
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    formData.set("_replyto", form.email);
    formData.set("_subject", `Portfolio enquiry from ${form.name}`);

    setSubmission({ status: "sending", message: "Sending your message..." });

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Formspree could not accept your message.");
      }

      setForm({ name: "", email: "", message: "" });
      setSubmission({
        status: "success",
        message: "Thanks! Your message has been sent.",
      });
    } catch (error) {
      setSubmission({
        status: "error",
        message: `We couldn't send your message. ${
          error instanceof Error ? error.message : "Please try again."
        }`,
      });
    }
  }

  return (
    <Container className="py-5">

      <h1 className="text-center mb-4">
        Contact Me
      </h1>

      <p className="text-center mb-5">
        Have a question or want to collaborate?
        Send me a message!
      </p>

      <p className="text-center mb-4">
        Or email me directly at{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </p>

      <Row className="justify-content-center">
        <Col md={8} lg={6}>

          <Card className="shadow border-0">
            <Card.Body className="p-4">

              <Form onSubmit={handleSubmit}>
                {!formspreeId && (
                  <Alert variant="warning">
                    The contact form needs a Formspree form ID before it can
                    send messages. You can email me directly at{" "}
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                  </Alert>
                )}

                {submission.message && (
                  <Alert
                    variant={
                      submission.status === "success"
                        ? "success"
                        : submission.status === "error"
                          ? "danger"
                          : "info"
                    }
                    role="status"
                  >
                    {submission.message}
                  </Alert>
                )}

                <Form.Group className="mb-3">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Your Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Your Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100"
                  disabled={!formspreeId || submission.status === "sending"}
                >
                  {submission.status === "sending"
                    ? "Sending..."
                    : "Send Message"}
                </Button>

              </Form>

            </Card.Body>
          </Card>

        </Col>
      </Row>

    </Container>
  );
}

export default Contact;