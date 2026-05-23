import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Container, Row, Col, Alert, Card, Image } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    // If user is already logged in, redirect them to the homepage
    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [userInfo, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const { data } = await axios.post('/api/users/login', { email, password });
            if (data.isAdmin) {
                setError('Admin login is not permitted here. Please use the dedicated admin login page.');
                return;
            }
            login(data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        // Use the same wrapper class for a consistent background
        <div className="login-page-wrapper">
            <Container>
                <Row className="justify-content-center">
                    <Col lg={5} md={8}>
                        <Card className="p-4 shadow-lg border-0 rounded-3">
                            <Card.Body>
                                <div className="text-center mb-4">
                                    <Image src="/logo.png" alt="MERN Estate Logo" style={{ width: '80px', height: '80px' }} roundedCircle />
                                    <h2 className="mt-3 fw-bold">Customer Sign In</h2>
                                    <p className="text-muted">Welcome back! Sign in to continue.</p>
                                </div>
                                
                                {error && <Alert variant="danger">{error}</Alert>}
                                
                                <Form onSubmit={submitHandler}>
                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control 
                                            type="email" 
                                            placeholder="Enter your email" 
                                            value={email} 
                                            onChange={e => setEmail(e.target.value)} 
                                            required 
                                            size="lg"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4" controlId="password">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control 
                                            type="password" 
                                            placeholder="Enter your password" 
                                            value={password} 
                                            onChange={e => setPassword(e.target.value)} 
                                            required 
                                            size="lg"
                                        />
                                    </Form.Group>

                                    <div className="d-grid">
                                        <Button type="submit" variant="primary" size="lg">
                                            Sign In
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                            <Card.Footer className="py-3 text-center bg-light">
                                New Customer? <Link to="/register">Create an Account</Link>
                            </Card.Footer>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginPage;