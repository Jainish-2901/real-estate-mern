import React from 'react';
import { Container } from 'react-bootstrap';

const TermsPage = () => {
  return (
    // Use the new wrapper and container classes for consistent styling
    <div className="legal-page-wrapper py-5">
      <Container className="legal-content-container">
        <h1>Terms and Conditions</h1>
        <p className="text-muted">Last updated: {new Date().toLocaleDateString()}</p>
        <hr />

        <h2 className="mt-4">1. Introduction</h2>
        <p>
          Welcome to MERN Estate ("Company", "we", "our", "us")! These Terms of Service ("Terms", "Terms of Service") govern your use of our website located at {window.location.origin} (together or individually "Service") operated by MERN Estate.
        </p>

        <h2 className="mt-4">2. Communications</h2>
        <p>
          By using our Service, you agree to subscribe to newsletters, marketing or promotional materials and other information we may send. However, you may opt out of receiving any, or all, of these communications from us by following the unsubscribe link or by emailing at contact@mernestate.com.
        </p>
        
        <h2 className="mt-4">3. Prohibited Uses</h2>
        <p>You may use Service only for lawful purposes and in accordance with Terms. You agree not to use Service:</p>
        <ul>
            <li>In any way that violates any applicable national or international law or regulation.</li>
            <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content or otherwise.</li>
            <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.</li>
        </ul>

        <h2 className="mt-4">4. Intellectual Property</h2>
        <p>
          Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of MERN Estate and its licensors. Service is protected by copyright, trademark, and other laws of both the and foreign countries.
        </p>
        
        <h2 className="mt-4">5. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the laws of India, which governing law applies to agreement without regard to its conflict of law provisions.
        </p>

        <h2 className="mt-4">Contact Us</h2>
        <p>Please send your feedback, comments, requests for technical support by email: <strong>contact@mernestate.com</strong>.</p>
      </Container>
    </div>
  );
};

export default TermsPage;