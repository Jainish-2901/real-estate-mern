import React, { useState, useEffect, useContext } from 'react'; // 1. Import useContext
import { useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col, Container, Alert, Card, Image } from 'react-bootstrap';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext'; // 2. Import the AuthContext

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // 3. Get the login function and existing userInfo from the context
  const { login, userInfo } = useContext(AuthContext);

  useEffect(() => {
    // If a user is already logged in AND they are an admin, redirect to dashboard
    if (userInfo && userInfo.isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [userInfo, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      const { data } = await axios.post('/api/users/login', { email, password }, config);
      
      if (!data.isAdmin) {
          setError('Access Denied. You are not an admin.');
          return;
      }

      // 4. Use the login function from the context
      login(data);

      // The Header will now automatically update.
      // We still navigate to the dashboard.
      navigate('/admin/dashboard');

    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="login-page-wrapper">
      <Container>
        <Row className='justify-content-center'>
          <Col lg={5} md={8}>
            <Card className="p-4 shadow-lg border-0 rounded-3">
              <Card.Body>
                <div className="text-center mb-4">
                  <Image src="/logo.png" alt="MERN Estate Logo" style={{ width: '80px', height: '80px' }} roundedCircle />
                  <h2 className="mt-3 fw-bold">Admin Sign In</h2>
                  <p className="text-muted">Enter your credentials to access the dashboard.</p>
                </div>
                
                {error && <Alert variant='danger'>{error}</Alert>}
                
                <Form onSubmit={submitHandler}>
                  <Form.Group className="mb-3" controlId='email'>
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control 
                      type='email' 
                      placeholder='Enter email' 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                      size="lg"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId='password'>
                    <Form.Label>Password</Form.Label>
                    <Form.Control 
                      type='password' 
                      placeholder='Enter password' 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      required 
                      size="lg"
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button type='submit' variant='primary' size='lg'>
                      Sign In
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminLoginPage;