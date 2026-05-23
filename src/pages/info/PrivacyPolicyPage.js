import React from 'react';
import { Container } from 'react-bootstrap';

const PrivacyPolicyPage = () => {
  return (
    // Use the new wrapper and container classes
    <div className="legal-page-wrapper py-5">
      <Container className="legal-content-container">
        <h1>Privacy Policy for MERN Estate</h1>
        <p className="text-muted">Last updated: {new Date().toLocaleDateString()}</p>
        <hr/>

        <p>
          At MERN Estate, accessible from {window.location.origin}, one of our main
          priorities is the privacy of our visitors. This Privacy Policy document
          contains types of information that is collected and recorded by MERN Estate
          and how we use it.
        </p>

        <h2 className="mt-4">Consent</h2>
        <p>
          By using our website, you hereby consent to our Privacy Policy and agree to
          its terms.
        </p>

        <h2 className="mt-4">Information We Collect</h2>
        <p>
          The personal information that you are asked to provide, and the reasons
          why you are asked to provide it, will be made clear to you at the point
          we ask you to provide your personal information. If you contact us directly, we may receive additional information about you such as your name, email address, phone number, and the contents of the message.
        </p>

        <h2 className="mt-4">How We Use Your Information</h2>
        <p>We use the information we collect in various ways, including to:</p>
        <ul>
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website</li>
          <li>Understand and analyze how you use our website</li>
          <li>Develop new products, services, features, and functionality</li>
          <li>Communicate with you for customer service, updates, and marketing</li>
        </ul>

        <h2 className="mt-4">Log Files</h2>
        <p>
          MERN Estate follows a standard procedure of using log files. These files
          log visitors when they visit websites. The information collected by log
          files include IP addresses, browser type, ISP, date and time stamp, and referring/exit pages.
        </p>
      </Container>
    </div>
  );
};

export default PrivacyPolicyPage;