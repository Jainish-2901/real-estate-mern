import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Container, Row, Col, Alert, Card, Image } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const { login, userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    // If user is already logged in, redirect them away from the register page
    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [userInfo, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        setError('');
        try {
            const { data } = await axios.post('/api/users/register', { name, email, password });
            login(data); // Log user in immediately
            navigate('/'); // Redirect to homepage
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        // Use the same wrapper class for the consistent background
        <div className="login-page-wrapper">
            <Container>
                <Row className="justify-content-center">
                    <Col lg={5} md={8}>
                        <Card className="p-1 shadow-lg border-0 rounded-3">
                            <Card.Body>
                                <div className="text-center mb-4">
                                    <Image src="/logo.png" alt="MERN Estate Logo" style={{ width: '80px', height: '80px' }} roundedCircle />
                                    <h2 className="mt-3 fw-bold">Create an Account</h2>
                                    <p className="text-muted">Join us and find your perfect property.</p>
                                </div>

                                {error && <Alert variant="danger">{error}</Alert>}

                                <Form onSubmit={submitHandler}>
                                    <Form.Group className="mb-3" controlId="name">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} required size="lg"/>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required size="lg"/>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="password">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control type="password" placeholder="Create a password" value={password} onChange={e => setPassword(e.target.value)} required size="lg"/>
                                    </Form.Group>

                                    <Form.Group className="mb-4" controlId="confirmPassword">
                                        <Form.Label>Confirm Password</Form.Label>
                                        <Form.Control type="password" placeholder="Confirm your password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required size="lg"/>
                                    </Form.Group>

                                    <div className="d-grid">
                                        <Button type="submit" variant="primary" size="lg">
                                            Sign Up
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                            <Card.Footer className="py-3 text-center bg-light">
                                Already have an account? <Link to="/login">Sign In here</Link>
                            </Card.Footer>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default RegisterPage;