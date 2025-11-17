import { Header } from "../component/home/Header";
import { Footer } from "../component/home/Footer";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { useState } from "react";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <>
      <Header />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="text-primary fw-bold mb-3">Contact Us</h1>
          <p className="text-muted lead">
            Have questions? We'd love to hear from you!
          </p>
        </div>

        <Row className="g-4 mb-5">
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaEnvelope size={40} className="text-primary" />
                </div>
                <h5 className="text-primary mb-3">Email</h5>
                <p className="text-muted">
                  <a
                    href="mailto:support@lungcancer-detection.com"
                    className="text-decoration-none text-muted"
                  >
                    support@lungcancer-detection.com
                  </a>
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaPhone size={40} className="text-primary" />
                </div>
                <h5 className="text-primary mb-3">Phone</h5>
                <p className="text-muted">
                  <a
                    href="tel:+1234567890"
                    className="text-decoration-none text-muted"
                  >
                    +1 (234) 567-890
                  </a>
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaMapMarkerAlt size={40} className="text-primary" />
                </div>
                <h5 className="text-primary mb-3">Location</h5>
                <p className="text-muted">
                  Medical AI Research Center
                  <br />
                  Your City, State
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={7}>
            <Card className="border-0 shadow-sm p-4">
              <Card.Body>
                <h3 className="text-primary mb-4">Send us a Message</h3>
                {submitted && (
                  <div className="alert alert-success" role="alert">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Your Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Your Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="Enter subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      placeholder="Enter your message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col md={5}>
            <Card className="border-0 shadow-sm p-4 mb-4">
              <Card.Body>
                <h3 className="text-primary mb-4">About the Developer</h3>
                <p className="text-muted mb-3">
                  This Lung Cancer Detection System was developed by{" "}
                  <strong>Bhagaban Paul</strong> as a final year project,
                  combining expertise in machine learning, web development, and
                  medical imaging analysis.
                </p>
                <div className="d-flex gap-3 mb-3">
                  <a
                    href="#"
                    className="text-primary"
                    style={{ fontSize: "1.5rem" }}
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="#"
                    className="text-primary"
                    style={{ fontSize: "1.5rem" }}
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm p-4 bg-light">
              <Card.Body>
                <h4 className="text-primary mb-3">Quick Links</h4>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <a href="/" className="text-decoration-none text-muted">
                      → Home
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="/about"
                      className="text-decoration-none text-muted"
                    >
                      → About
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="/how-it-works"
                      className="text-decoration-none text-muted"
                    >
                      → How It Works
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none text-muted">
                      → Privacy Policy
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none text-muted">
                      → Terms of Service
                    </a>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4">
              <Card.Body>
                <h3 className="text-primary mb-4">
                  Frequently Asked Questions
                </h3>
                <Row>
                  <Col md={6}>
                    <div className="mb-4">
                      <h5 className="text-primary">
                        Is the system FDA approved?
                      </h5>
                      <p className="text-muted">
                        This is a research project and educational tool. It is
                        not FDA approved and should not be used as the sole
                        basis for clinical decisions.
                      </p>
                    </div>
                    <div className="mb-4">
                      <h5 className="text-primary">
                        How accurate is the AI model?
                      </h5>
                      <p className="text-muted">
                        The model has been trained on a comprehensive dataset
                        and provides confidence scores. However, results should
                        always be verified by qualified medical professionals.
                      </p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-4">
                      <h5 className="text-primary">Is my data secure?</h5>
                      <p className="text-muted">
                        Uploaded images are processed in real-time and are
                        automatically deleted after analysis. We do not store
                        any patient data or medical images.
                      </p>
                    </div>
                    <div className="mb-4">
                      <h5 className="text-primary">
                        Can I use this commercially?
                      </h5>
                      <p className="text-muted">
                        This is an academic project. For commercial use or
                        integration into clinical workflows, please contact us
                        to discuss licensing and compliance.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </>
  );
};
