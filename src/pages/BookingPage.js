import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import Spinner from '../components/Spinner';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State for property details
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  // State for form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [message, setMessage] = useState('');

  // State for submission status
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' or 'error'

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5000/api/properties/${id}`);
        setProperty(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching property details:', error);
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const submitHandler = async (e) => { // <-- Make it async
    e.preventDefault();
    setSubmissionStatus(null);
    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      await axios.post('http://localhost:5000/api/bookings', {
        property: property._id, name, email, phone, bookingDate, message
      }, config);
      setSubmissionStatus('success');
      setTimeout(() => navigate(`/property/${id}`), 3000);
    } catch (error) {
      setSubmissionStatus('error');
      console.error('Booking submission error:', error);
    }
  };

  if (loading) return <Spinner />;
  if (!property) return <h2>Property Not Found</h2>;

  return (
    <Container className="mt-5">
      <Link to={`/property/${id}`} className="btn btn-light mb-4">
        Back to Property
      </Link>
      <Row>
        <Col md={5}>
          <h2>Booking Request For:</h2>
          <Card className="mb-4">
            <Card.Img variant="top" src={property.image} />
            <Card.Body>
              <Card.Title>{property.title}</Card.Title>
              <Card.Text className="text-muted">{property.location}</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={7}>
          <h2>Your Information</h2>
          {submissionStatus === 'success' ? (
            <Alert variant="success">
              <h4>Thank you for your request!</h4>
              <p>Your booking request has been received. We will contact you shortly to confirm the details. You will be redirected back to the property page.</p>
            </Alert>
          ) : (
            <Form onSubmit={submitHandler}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="phone">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel" placeholder="Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="bookingDate">
                <Form.Label>Preferred Visit Date</Form.Label>
                <Form.Control type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Additional Message (optional)</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Any specific questions?" value={message} onChange={(e) => setMessage(e.target.value)} />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Submit Booking Request
              </Button>
            </Form>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default BookingPage;