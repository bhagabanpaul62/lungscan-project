import { Header } from "../component/home/Header";
import { Footer } from "../component/home/Footer";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaLungs, FaMicroscope, FaUserMd } from "react-icons/fa";

export const About = () => {
  return (
    <>
      <Header />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="text-primary fw-bold mb-3">About Our System</h1>
          <p className="text-muted lead">
            Advanced AI-Powered Lung Cancer Detection Technology
          </p>
        </div>

        <Row className="mb-5">
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4">
              <Card.Body>
                <h2 className="text-primary mb-4">Our Mission</h2>
                <p
                  className="text-muted"
                  style={{ fontSize: "1.1rem", lineHeight: "1.8" }}
                >
                  Our Lung Cancer Detection System leverages cutting-edge
                  artificial intelligence and deep learning technology to assist
                  medical professionals in the early detection and
                  classification of lung cancer from histopathological images.
                  By combining state-of-the-art machine learning algorithms with
                  intuitive design, we aim to make advanced diagnostic tools
                  accessible and efficient.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 mb-5">
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaLungs size={50} className="text-primary" />
                </div>
                <h4 className="text-primary mb-3">Accurate Detection</h4>
                <p className="text-muted">
                  Our AI model is trained on thousands of histopathological
                  images to accurately classify lung tissue into three
                  categories: Adenocarcinoma, Squamous Cell Carcinoma, and
                  Normal tissue.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaMicroscope size={50} className="text-primary" />
                </div>
                <h4 className="text-primary mb-3">Advanced Technology</h4>
                <p className="text-muted">
                  Built using TensorFlow and Keras, our deep learning model
                  processes images with high precision, providing confidence
                  scores for each prediction to assist in clinical
                  decision-making.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <FaUserMd size={50} className="text-primary" />
                </div>
                <h4 className="text-primary mb-3">Supporting Healthcare</h4>
                <p className="text-muted">
                  Designed to support pathologists and oncologists by providing
                  rapid analysis and second opinions, helping to streamline the
                  diagnostic workflow and improve patient outcomes.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4 bg-light">
              <Card.Body>
                <h3 className="text-primary mb-4">Classification Categories</h3>
                <Row>
                  <Col md={4}>
                    <div className="mb-3">
                      <h5 className="text-primary">
                        Lung Adenocarcinoma (lung_aca)
                      </h5>
                      <p className="text-muted">
                        The most common type of lung cancer, typically found in
                        the outer regions of the lungs.
                      </p>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="mb-3">
                      <h5 className="text-primary">
                        Squamous Cell Carcinoma (lung_scc)
                      </h5>
                      <p className="text-muted">
                        Often linked to smoking, this cancer usually develops in
                        the central airways of the lungs.
                      </p>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="mb-3">
                      <h5 className="text-primary">Normal Tissue (lung_n)</h5>
                      <p className="text-muted">
                        Healthy lung tissue without any signs of cancerous
                        growth or abnormalities.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4">
              <Card.Body>
                <h3 className="text-primary mb-4">Technology Stack</h3>
                <Row>
                  <Col md={6}>
                    <h5 className="text-primary">Frontend</h5>
                    <ul className="text-muted">
                      <li>React 18 with Vite</li>
                      <li>Bootstrap 5</li>
                      <li>Axios for API communication</li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <h5 className="text-primary">Backend & ML</h5>
                    <ul className="text-muted">
                      <li>Node.js + Express (API Server)</li>
                      <li>Flask (ML Server)</li>
                      <li>TensorFlow/Keras (AI Model)</li>
                    </ul>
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
