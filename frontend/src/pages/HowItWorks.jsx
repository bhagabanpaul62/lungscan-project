import { Header } from "../component/home/Header";
import { Footer } from "../component/home/Footer";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaUpload, FaCog, FaBrain, FaCheckCircle } from "react-icons/fa";

export const HowItWorks = () => {
  return (
    <>
      <Header />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="text-primary fw-bold mb-3">How It Works</h1>
          <p className="text-muted lead">
            Simple, Fast, and Accurate AI-Powered Lung Cancer Detection
          </p>
        </div>

        <Row className="g-4 mb-5">
          <Col md={3}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <div
                    className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <FaUpload size={35} />
                  </div>
                </div>
                <h4 className="text-primary mb-3">1. Upload Image</h4>
                <p className="text-muted">
                  Upload a histopathological lung tissue image in JPEG, PNG, or
                  DICOM format. The image should be clear and properly focused.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <div
                    className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <FaCog size={35} />
                  </div>
                </div>
                <h4 className="text-primary mb-3">2. Preprocessing</h4>
                <p className="text-muted">
                  The image is automatically resized to 150x150 pixels and
                  normalized to ensure optimal model performance.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <div
                    className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <FaBrain size={35} />
                  </div>
                </div>
                <h4 className="text-primary mb-3">3. AI Analysis</h4>
                <p className="text-muted">
                  Our deep learning model analyzes the image using convolutional
                  neural networks to detect patterns and features.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="h-100 border-0 shadow-sm text-center p-4">
              <Card.Body>
                <div className="mb-3">
                  <div
                    className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <FaCheckCircle size={35} />
                  </div>
                </div>
                <h4 className="text-primary mb-3">4. Get Results</h4>
                <p className="text-muted">
                  Receive instant results with the predicted class and
                  confidence score to aid in diagnosis.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4">
              <Card.Body>
                <h2 className="text-primary mb-4">Technical Process</h2>
                <div className="mb-4">
                  <h5 className="text-primary">Image Upload & Transfer</h5>
                  <p className="text-muted">
                    When you upload an image through the frontend, it's sent to
                    our Node.js backend server via a secure HTTP request. The
                    backend validates the file and forwards it to the ML server
                    for processing.
                  </p>
                </div>

                <div className="mb-4">
                  <h5 className="text-primary">Image Preprocessing</h5>
                  <p className="text-muted">
                    The ML server receives the image and performs several
                    preprocessing steps:
                  </p>
                  <ul className="text-muted">
                    <li>Converts the image to RGB format (if not already)</li>
                    <li>
                      Resizes to 150x150 pixels to match model input
                      requirements
                    </li>
                    <li>Normalizes pixel values to the range [0, 1]</li>
                    <li>Adds batch dimension for model compatibility</li>
                  </ul>
                </div>

                <div className="mb-4">
                  <h5 className="text-primary">Deep Learning Model</h5>
                  <p className="text-muted">
                    Our TensorFlow/Keras model is a Convolutional Neural Network
                    (CNN) trained on thousands of labeled histopathological
                    images. The model architecture includes:
                  </p>
                  <ul className="text-muted">
                    <li>
                      Multiple convolutional layers for feature extraction
                    </li>
                    <li>Pooling layers for dimensionality reduction</li>
                    <li>Dense layers for classification</li>
                    <li>Softmax activation for probability distribution</li>
                  </ul>
                </div>

                <div className="mb-4">
                  <h5 className="text-primary">Prediction & Classification</h5>
                  <p className="text-muted">
                    The model outputs probabilities for each of the three
                    classes:
                  </p>
                  <ul className="text-muted">
                    <li>
                      <strong>Lung Adenocarcinoma (lung_aca)</strong>
                    </li>
                    <li>
                      <strong>Lung Squamous Cell Carcinoma (lung_scc)</strong>
                    </li>
                    <li>
                      <strong>Normal Lung Tissue (lung_n)</strong>
                    </li>
                  </ul>
                  <p className="text-muted">
                    The class with the highest probability is selected as the
                    prediction, and the confidence score is calculated and
                    displayed as a percentage.
                  </p>
                </div>

                <div>
                  <h5 className="text-primary">Result Display</h5>
                  <p className="text-muted">
                    The prediction and confidence score are sent back through
                    the backend to the frontend, where they are displayed
                    alongside the uploaded image. This entire process typically
                    takes just a few seconds.
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={12}>
            <Card className="border-0 shadow-sm p-4 bg-light">
              <Card.Body>
                <h3 className="text-primary mb-4">
                  Best Practices for Accurate Results
                </h3>
                <Row>
                  <Col md={6}>
                    <h5 className="text-primary">✓ Do:</h5>
                    <ul className="text-muted">
                      <li>Use high-quality histopathological images</li>
                      <li>Ensure images are properly focused and well-lit</li>
                      <li>
                        Upload images in standard formats (JPEG, PNG, DICOM)
                      </li>
                      <li>
                        Use images similar to those in the training dataset
                      </li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <h5 className="text-danger">✗ Avoid:</h5>
                    <ul className="text-muted">
                      <li>Blurry or out-of-focus images</li>
                      <li>
                        Images with excessive artifacts or staining issues
                      </li>
                      <li>
                        Non-histopathological images (X-rays, CT scans, etc.)
                      </li>
                      <li>Extremely low-resolution images</li>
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
