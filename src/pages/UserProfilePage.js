import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Alert, Tabs, Tab, Image, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000';

const UserProfilePage = () => {
    const { userInfo, login } = useContext(AuthContext);
    const navigate = useNavigate();

    // State for forms and UI feedback
    const [profileData, setProfileData] = useState({ name: '', email: '', profileImage: '' });
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    // Fetch the user's profile data when the component mounts
    useEffect(() => {
        if (userInfo) {
            // We can use the data from the context directly to populate the form initially
            setProfileData({
                name: userInfo.name || '',
                email: userInfo.email || '',
                profileImage: userInfo.profileImage || '',
            });
            setLoading(false);
        } else {
            // If no user is logged in, redirect them
            navigate('/login');
        }
    }, [userInfo, navigate]);

    const handleProfileChange = (e) => setProfileData({ ...profileData, [e.target.id]: e.target.value });
    const handlePasswordChange = (e) => setPasswordData({ ...passwordData, [e.target.id]: e.target.value });

    // This upload handler is the same as the admin version
    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('image', file);
        setUploading(true); setUploadProgress(0);
        try {
            const config = {
                headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${userInfo.token}` },
                onUploadProgress: p => setUploadProgress(Math.round((p.loaded * 100) / p.total)),
            };
            const { data } = await axios.post('/api/upload/image', formData, config);
            setProfileData({ ...profileData, profileImage: data.path });
            setUploading(false);
        } catch (err) {
            setError('Image upload failed.');
            setUploading(false);
        }
    };

    // Submits profile updates to the same backend endpoint as the admin
    const submitProfileHandler = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        try {
            const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
            // We only send the fields a regular user is allowed to change
            const payload = { name: profileData.name, email: profileData.email, profileImage: profileData.profileImage };
            const { data } = await axios.put('/api/users/profile', payload, config);
            login(data); // Update global context
            setSuccess('Profile updated successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        }
    };

    // Submits password changes to the same backend endpoint
    const submitPasswordHandler = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            setError('New passwords do not match.'); return;
        }
        setError(''); setSuccess('');
        try {
            const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
            await axios.put('/api/users/profile/password', { currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword }, config);
            setSuccess('Password changed successfully!');
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to change password.');
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container className="my-5">
            <h1 className="mb-4">My Profile</h1>
            {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
            
            <Tabs defaultActiveKey="profile" id="profile-tabs" className="mb-3">
                <Tab eventKey="profile" title="Update Profile">
                    <Row>
                        <Col md={4} className="text-center">
                            <Image src={profileData.profileImage && profileData.profileImage.startsWith('/uploads') ? `${API_URL}${profileData.profileImage}` : (profileData.profileImage || `${API_URL}/uploads/default-avatar.png`)} roundedCircle fluid className="mb-3" style={{width: '200px', height: '200px', objectFit: 'cover'}}/>
                            <Form.Group controlId="imageFile" className="mb-3">
                                <Form.Label>Change Profile Image</Form.Label>
                                <Form.Control type="file" accept="image/*" onChange={uploadFileHandler} />
                                {uploading && <ProgressBar now={uploadProgress} className="mt-2" />}
                            </Form.Group>
                        </Col>
                        <Col md={8}>
                            {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}
                            <Form onSubmit={submitProfileHandler}>
                                <Form.Group className="mb-3" controlId="name"><Form.Label>Full Name</Form.Label><Form.Control type="text" value={profileData.name || ''} onChange={handleProfileChange} /></Form.Group>
                                <Form.Group className="mb-3" controlId="email"><Form.Label>Email Address</Form.Label><Form.Control type="email" value={profileData.email || ''} onChange={handleProfileChange} /></Form.Group>
                                <Button type="submit" variant="primary">Update Profile</Button>
                            </Form>
                        </Col>
                    </Row>
                </Tab>
                <Tab eventKey="password" title="Change Password">
                    <Row className="justify-content-center">
                        <Col md={6}>
                             {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}
                            <Form onSubmit={submitPasswordHandler}>
                                <Form.Group className="mb-3" controlId="currentPassword"><Form.Label>Current Password</Form.Label><Form.Control type="password" value={passwordData.currentPassword} onChange={handlePasswordChange} required /></Form.Group>
                                <Form.Group className="mb-3" controlId="newPassword"><Form.Label>New Password</Form.Label><Form.Control type="password" value={passwordData.newPassword} onChange={handlePasswordChange} required /></Form.Group>
                                <Form.Group className="mb-3" controlId="confirmNewPassword"><Form.Label>Confirm New Password</Form.Label><Form.Control type="password" value={passwordData.confirmNewPassword} onChange={handlePasswordChange} required /></Form.Group>
                                <Button type="submit" variant="primary">Change Password</Button>
                            </Form>
                        </Col>
                    </Row>
                </Tab>
            </Tabs>
        </Container>
    );
};

export default UserProfilePage;