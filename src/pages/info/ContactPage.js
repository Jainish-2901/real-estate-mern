import React, { useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleInputChange = e => {
        setFormData({...formData, [e.target.id]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);
        try {
            const config = { headers: { 'Content-Type': 'application/json' } };
            await axios.post('/api/contacts', formData, config);
            setStatus({ type: 'success', text: 'Thank you for your message! We will get back to you shortly.' });
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch(error) {
            console.error('Contact form error:', error);
            const message = error.response?.data?.message || 'Sorry, there was an error sending your message. Please try again.';
            setStatus({ type: 'danger', text: message });
        }
    };

    return (
        <div className="contact-page-wrapper py-5">
            <Container>
                <div className="text-center mb-5">
                    <h5 className="text-primary text-uppercase">Contact Us</h5>
                    <h1>Get In Touch</h1>
                    <p className="lead text-muted">Have a question or want to start your real estate journey? We're here to help.</p>
                </div>

                <Row>
                    {/* --- Left Column: Contact Info & Map --- */}
                    <Col lg={5} className="mb-4 mb-lg-0">
                        <div className="contact-info-box p-4 rounded h-100">
                            <h3 className="mb-4">Contact Information</h3>
                            <div className="d-flex align-items-start mb-3">
                                <i className="fas fa-map-marker-alt fa-2x text-primary me-3 mt-1"></i>
                                <div>
                                    <strong>Address:</strong>
                                    <p className="mb-0">123 Real Estate Ave, Suite 100<br />New York, NY 10001</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-start mb-3">
                                <i className="fas fa-phone fa-2x text-primary me-3 mt-1"></i>
                                <div>
                                    <strong>Phone:</strong>
                                    <p className="mb-0"><a href="tel:+1234567890" className="text-dark">(123) 456-7890</a></p>
                                </div>
                            </div>
                            <div className="d-flex align-items-start mb-4">
                                <i className="fas fa-envelope fa-2x text-primary me-3 mt-1"></i>
                                <div>
                                    <strong>Email:</strong>
                                    <p className="mb-0"><a href="mailto:contact@mernestate.com" className="text-dark">contact@mernestate.com</a></p>
                                </div>
                            </div>

                            {/* --- Google Map Embed --- */}
                            <div className="map-container shadow-sm" style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden' }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697931382459!2d72.58536487500366!3d23.03478957916467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84479233970f%3A0xe849a19a79c6bbbe!2sChhatriwala%20Jitendra%20Kumar%20Manharlal!5e0!3m2!1sen!2sin!4v1701844583295!5m2!1sen!2sin"
                                    width="100%"
                                    height="300"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Office Location Map"
                                ></iframe>
                            </div>
                        </div>
                    </Col>

                    {/* --- Right Column: Contact Form --- */}
                    <Col lg={7}>
                        <Card className="p-4 shadow-lg border-0 h-100">
                            <Card.Body>
                                <h3 className="mb-4">Send Us a Message</h3>
                                {status && <Alert variant={status.type} onClose={() => setStatus(null)} dismissible>{status.text}</Alert>}
                                <Form onSubmit={handleSubmit}>
                                    <Row>
                                        <Col md={6}><Form.Group className="mb-3" controlId="name"><Form.Label>Your Name</Form.Label><Form.Control type="text" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required /></Form.Group></Col>
                                        <Col md={6}><Form.Group className="mb-3" controlId="email"><Form.Label>Email</Form.Label><Form.Control type="email" placeholder="example@email.com" value={formData.email} onChange={handleInputChange} required /></Form.Group></Col>
                                    </Row>
                                    <Form.Group className="mb-3" controlId="phone"><Form.Label>Phone (Optional)</Form.Label><Form.Control type="tel" placeholder="+91 00000 00000" value={formData.phone} onChange={handleInputChange} /></Form.Group>
                                    <Form.Group className="mb-3" controlId="subject"><Form.Label>Subject</Form.Label><Form.Control type="text" placeholder="Regarding..." value={formData.subject} onChange={handleInputChange} required /></Form.Group>
                                    <Form.Group className="mb-3" controlId="message"><Form.Label>Message</Form.Label><Form.Control as="textarea" rows={5} placeholder="Your message here..." value={formData.message} onChange={handleInputChange} required /></Form.Group>
                                    <Button type="submit" variant="primary" size="lg">Send Message</Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ContactPage;