import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Button, Alert, Tabs, Tab, Image, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Spinner from '../../components/Spinner';
import { AuthContext } from '../../context/AuthContext';

const AdminProfilePage = () => {
    const { userInfo, login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [profileData, setProfileData] = useState({ name: '', email: '', profileImage: '', phone: '', phone2: '', officeAddress: '', googleMapLink: '' });
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    // This effect fetches the profile data once the user info is available.
    useEffect(() => {
        const fetchProfile = async () => {
            if (userInfo && userInfo.token) {
                try {
                    setLoading(true);
                    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                    const { data } = await axios.get('/api/users/profile', config);
                    
                    setProfileData({
                        name: data.name || '',
                        email: data.email || '',
                        profileImage: data.profileImage || '',
                        phone: data.phone || '',
                        phone2: data.phone2 || '',
                        officeAddress: data.officeAddress || '',
                        googleMapLink: data.googleMapLink || ''
                    });
                    setLoading(false);
                } catch (err) {
                    setError('Failed to fetch profile data.');
                    setLoading(false);
                }
            } else if (userInfo === null) { // Only stop loading if we know the user status
                setLoading(false);
            }
        };

        fetchProfile();
    // --- THIS IS THE FIX ---
    // Use optional chaining on the dependency
    }, [userInfo?.token, navigate]); 

    const handleProfileChange = e => setProfileData({ ...profileData, [e.target.id]: e.target.value });
    const handlePasswordChange = e => setPasswordData({ ...passwordData, [e.target.id]: e.target.value });

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        if (!file || !userInfo) return;
        
        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);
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

    const submitProfileHandler = async (e) => {
        e.preventDefault();
        if (!userInfo) return;
        setError(''); setSuccess('');
        try {
            const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.put('/api/users/profile', profileData, config);
            console.log("Data received from backend after update:", data);  
            login(data); 
            setSuccess('Profile updated successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        }
    };
    
    const submitPasswordHandler = async (e) => {
        e.preventDefault();
        if (!userInfo) return;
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

    // Redirect if no user (should be caught by AdminRoute, but this is a fallback)
    if (!userInfo) {
        navigate('/admin/login');
        return null;
    }

    return (
        <Container fluid>
            <h1>Profile Settings</h1>
            
            <Tabs defaultActiveKey="profile" id="profile-tabs" className="mb-3">
                <Tab eventKey="profile" title="Update Profile">
                    {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
                    {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}
                    <Row>
                        <Col md={4} className="text-center">
                            <Image src={profileData.profileImage || '/uploads/default-avatar.png'} roundedCircle fluid className="mb-3" style={{width: '200px', height: '200px', objectFit: 'cover'}}/>
                            <Form.Group controlId="imageFile" className="mb-3">
                                <Form.Label>Change Profile Image</Form.Label>
                                <Form.Control type="file" accept="image/*" onChange={uploadFileHandler} />
                                {uploading && <ProgressBar now={uploadProgress} className="mt-2" />}
                            </Form.Group>
                        </Col>
                        <Col md={8}>
                            <Form onSubmit={submitProfileHandler}>
                                <Form.Group className="mb-3" controlId="name"><Form.Label>Full Name</Form.Label><Form.Control type="text" value={profileData.name || ''} onChange={handleProfileChange} /></Form.Group>
                                <Form.Group className="mb-3" controlId="email"><Form.Label>Email Address</Form.Label><Form.Control type="email" value={profileData.email || ''} onChange={handleProfileChange} /></Form.Group>
                                <Row>
                                    <Col md={6}><Form.Group className="mb-3" controlId="phone"><Form.Label>Phone Number</Form.Label><Form.Control type="tel" value={profileData.phone || ''} onChange={handleProfileChange} /></Form.Group></Col>
                                    <Col md={6}><Form.Group className="mb-3" controlId="phone2"><Form.Label>Extra Phone Number</Form.Label><Form.Control type="tel" value={profileData.phone2 || ''} onChange={handleProfileChange} /></Form.Group></Col>
                                </Row>
                                <Form.Group className="mb-3" controlId="officeAddress"><Form.Label>Office Address</Form.Label><Form.Control as="textarea" rows={2} value={profileData.officeAddress || ''} onChange={handleProfileChange} /></Form.Group>
                                <Form.Group className="mb-3" controlId="googleMapLink"><Form.Label>Google Map Embed Link</Form.Label><Form.Control as="textarea" rows={2} value={profileData.googleMapLink || ''} onChange={handleProfileChange} /></Form.Group>
                                <Button type="submit" variant="primary">Update Profile</Button>
                            </Form>
                        </Col>
                    </Row>
                </Tab>
                <Tab eventKey="password" title="Change Password">
                    <Row className="justify-content-center">
                        <Col md={6}>
                            {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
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

export default AdminProfilePage;