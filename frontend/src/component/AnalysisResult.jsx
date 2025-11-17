import { useState, useEffect } from "react";
import {
  Container,
  Card,
  Alert,
  Spinner,
  Button,
  Badge,
} from "react-bootstrap";
import {
  FaHospital,
  FaUserMd,
  FaClipboardList,
  FaExclamationTriangle,
  FaInfoCircle,
  FaHeartbeat,
} from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

export const AnalysisResult = ({ predictionResult, imagePreview }) => {
  const [analysis, setAnalysis] = useState(null);
  const [streamingText, setStreamingText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [metadata, setMetadata] = useState(null);

  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);
    setStreamingText("");
    setAnalysis(null);

    try {
      const response = await fetch(`${API_BASE_URL}/analysis`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prediction: predictionResult.prediction,
          confidence: predictionResult.confidence,
          className: predictionResult.prediction,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data.trim()) {
              try {
                const parsed = JSON.parse(data);

                if (parsed.type === "metadata") {
                  setMetadata(parsed.metadata);
                } else if (parsed.type === "content") {
                  setStreamingText((prev) => prev + parsed.text);
                } else if (parsed.type === "done") {
                  setLoading(false);
                } else if (parsed.type === "error") {
                  throw new Error(parsed.error);
                }
              } catch (e) {
                console.error("Parse error:", e);
              }
            }
          }
        }
      }
    } catch (err) {
      setError(err.message || "Failed to fetch analysis");
      console.error("Error fetching analysis:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (predictionResult && predictionResult.prediction) {
      fetchAnalysis();
    }
  }, [predictionResult]);

  const getUrgencyBadge = () => {
    const prediction = predictionResult?.prediction?.toLowerCase() || "";

    if (prediction.includes("aca") || prediction.includes("scc")) {
      return (
        <Badge bg="danger" className="ms-2">
          High Priority
        </Badge>
      );
    } else if (prediction.includes("benign")) {
      return (
        <Badge bg="warning" className="ms-2">
          Monitor
        </Badge>
      );
    } else {
      return (
        <Badge bg="success" className="ms-2">
          Routine Check
        </Badge>
      );
    }
  };

  if (!predictionResult || !predictionResult.prediction) {
    return null;
  }

  return (
    <Container className="my-5">
      {/* Image Preview Card */}
      {imagePreview && (
        <Card className="shadow-sm border-0 mb-4">
          <Card.Body className="p-4">
            <h4 className="text-primary mb-3">Uploaded Image</h4>
            <div className="text-center">
              <img
                src={imagePreview}
                alt="Uploaded lung scan"
                className="img-fluid rounded shadow-sm"
                style={{ maxHeight: "400px", objectFit: "contain" }}
              />
            </div>
          </Card.Body>
        </Card>
      )}

      <Card className="shadow-lg border-0">
        <Card.Header className="bg-primary text-white py-3">
          <h3 className="mb-0 d-flex align-items-center">
            <FaHeartbeat className="me-3" size={28} />
            Medical Analysis & Recommendations
            {getUrgencyBadge()}
          </h3>
        </Card.Header>
        <Card.Body className="p-4">
          {/* Prediction Summary */}
          <Alert variant="info" className="mb-4">
            <Alert.Heading className="d-flex align-items-center">
              <FaInfoCircle className="me-2" />
              Detection Summary
            </Alert.Heading>
            <hr />
            <div className="row">
              <div className="col-md-6 mb-2">
                <strong>Classification:</strong>
                <span className="ms-2 text-primary">
                  {predictionResult.prediction}
                </span>
              </div>
              <div className="col-md-6 mb-2">
                <strong>Confidence Level:</strong>
                <span className="ms-2 text-success fw-bold">
                  {predictionResult.confidence}
                </span>
              </div>
            </div>
          </Alert>

          {/* Loading State */}
          {loading && (
            <div className="text-center my-5 py-5">
              <Spinner
                animation="border"
                variant="primary"
                style={{ width: "3rem", height: "3rem" }}
              />
              <p className="mt-3 text-muted">
                Generating comprehensive medical analysis with AI...
                <br />
                <small>This may take a few seconds</small>
              </p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <Alert variant="danger">
              <Alert.Heading className="d-flex align-items-center">
                <FaExclamationTriangle className="me-2" />
                Error Loading Analysis
              </Alert.Heading>
              <p>{error}</p>
              <hr />
              <div className="d-flex gap-2">
                <Button variant="outline-danger" onClick={fetchAnalysis}>
                  <FaClipboardList className="me-2" />
                  Retry
                </Button>
              </div>
            </Alert>
          )}

          {/* Analysis Content - Show streaming text or final analysis */}
          {(streamingText || analysis) && (
            <div className="analysis-content">
              <Alert
                variant="warning"
                className="mb-4 d-flex align-items-start"
              >
                <FaExclamationTriangle className="me-2 mt-1" size={20} />
                <div>
                  <strong>Medical Disclaimer:</strong> This analysis is
                  AI-generated and for informational purposes only. Always
                  consult with qualified healthcare professionals for medical
                  advice, diagnosis, and treatment decisions.
                </div>
              </Alert>

              <Card className="border-0 bg-light mb-4">
                <Card.Body className="p-4">
                  {loading && (
                    <div className="mb-3">
                      <Spinner
                        animation="grow"
                        size="sm"
                        variant="primary"
                        className="me-2"
                      />
                      <small className="text-muted">AI is analyzing...</small>
                    </div>
                  )}
                  <div className="markdown-content">
                    <ReactMarkdown
                      components={{
                        h1: ({ node, ...props }) => (
                          <h4
                            className="text-primary mt-4 mb-3 fw-bold"
                            {...props}
                          />
                        ),
                        h2: ({ node, ...props }) => (
                          <h5
                            className="text-secondary mt-3 mb-2 fw-semibold"
                            {...props}
                          />
                        ),
                        h3: ({ node, ...props }) => (
                          <h6 className="text-dark mt-2 mb-2" {...props} />
                        ),
                        ul: ({ node, ...props }) => (
                          <ul className="ms-3 mb-3" {...props} />
                        ),
                        ol: ({ node, ...props }) => (
                          <ol className="ms-3 mb-3" {...props} />
                        ),
                        li: ({ node, ...props }) => (
                          <li className="mb-2" {...props} />
                        ),
                        p: ({ node, ...props }) => (
                          <p
                            className="mb-3 text-muted"
                            style={{ lineHeight: "1.8" }}
                            {...props}
                          />
                        ),
                        strong: ({ node, ...props }) => (
                          <strong
                            className="text-dark fw-semibold"
                            {...props}
                          />
                        ),
                        blockquote: ({ node, ...props }) => (
                          <blockquote
                            className="border-start border-4 border-primary ps-3 my-3 text-muted fst-italic"
                            {...props}
                          />
                        ),
                      }}
                    >
                      {streamingText || analysis?.analysis || ""}
                    </ReactMarkdown>
                  </div>
                </Card.Body>
              </Card>

              {/* Metadata */}
              {(metadata || analysis?.metadata) && (
                <Card className="bg-light border-0">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="text-muted small">
                        <FaInfoCircle className="me-2" />
                        <strong>Analysis Generated:</strong>{" "}
                        {new Date(
                          (metadata || analysis?.metadata)?.timestamp
                        ).toLocaleString()}
                      </div>
                      <div className="text-muted small">
                        <strong>Powered by:</strong> Google Gemini AI
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              )}
            </div>
          )}

          {/* Action Buttons */}
          {!loading && (
            <div className="mt-4 d-flex gap-2 flex-wrap">
              <Button
                variant="primary"
                onClick={fetchAnalysis}
                disabled={loading}
              >
                <FaClipboardList className="me-2" />
                Refresh Analysis
              </Button>
              <Button variant="outline-primary" onClick={() => window.print()}>
                <FaHospital className="me-2" />
                Print Report
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => {
                  const element = document.createElement("a");
                  const file = new Blob([analysis?.analysis || ""], {
                    type: "text/plain",
                  });
                  element.href = URL.createObjectURL(file);
                  element.download = `lung-cancer-analysis-${
                    new Date().toISOString().split("T")[0]
                  }.txt`;
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                disabled={!analysis}
              >
                Download Report
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Print Styles */}
      <style>{`
        .markdown-content {
          line-height: 1.8;
          font-size: 1rem;
        }
        .markdown-content h4 {
          border-bottom: 3px solid #0d6efd;
          padding-bottom: 10px;
          margin-top: 2rem;
        }
        .markdown-content h5 {
          border-left: 4px solid #6c757d;
          padding-left: 15px;
          background-color: #f8f9fa;
          padding-top: 8px;
          padding-bottom: 8px;
        }
        .markdown-content h6 {
          color: #495057;
        }
        .markdown-content ul, .markdown-content ol {
          padding-left: 2rem;
        }
        .markdown-content li {
          line-height: 1.8;
        }
        @media print {
          .btn, .alert-warning, .bg-primary { display: none !important; }
          .card { border: 1px solid #dee2e6 !important; }
          .markdown-content { color: #000 !important; }
        }
      `}</style>
    </Container>
  );
};
