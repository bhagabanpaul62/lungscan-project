import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-light py-3 border-top">
      <div className="container text-center">
        <p className="mb-1 text-muted">
          © 2025 LungScan AI. All rights reserved.
        </p>
        <div className="d-flex justify-content-center gap-3 mb-2">
          <Link to="/" className="text-decoration-none text-muted">
            Home
          </Link>
          <Link to="/about" className="text-decoration-none text-muted">
            About
          </Link>
          <Link to="/how-it-works" className="text-decoration-none text-muted">
            How It Works
          </Link>
          <Link to="/contact" className="text-decoration-none text-muted">
            Contact
          </Link>
        </div>
        <div className="d-flex justify-content-center gap-3">
          <a href="#" className="text-decoration-none text-muted small">
            Privacy Policy
          </a>
          <a href="#" className="text-decoration-none text-muted small">
            Terms of Service
          </a>
        </div>
        <p className="text-muted small mt-2">
          Medical Disclaimer: This tool assists in detection only. Consult a
          healthcare professional for diagnosis.
        </p>
      </div>
    </footer>
  );
};
