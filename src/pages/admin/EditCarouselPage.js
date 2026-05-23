import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Form, Button, Alert, ProgressBar, Image, Card } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Spinner from '../../components/Spinner';

const EditCarouselPage = () => {
    const { id: carouselId } = useParams();
    const navigate = useNavigate();
    const isEditing = !!carouselId;

    // --- STATE IS NOW MUCH SIMPLER ---
    const [currentItem, setCurrentItem] = useState({ mediaUrl: '', isActive: true });
    
    const [loading, setLoading] = useState(isEditing); // Only load if editing
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        if (isEditing) {
            const fetchItem = async () => {
                try {
                    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                    const { data } = await axios.get(`/api/carousel/${carouselId}`, config);
                    setCurrentItem(data);
                    setLoading(false);
                } catch (err) {
                    setError('Failed to fetch slide data.');
                    setLoading(false);
                }
            };
            fetchItem();
        } else {
            setLoading(false);
        }
    }, [carouselId, isEditing, userInfo.token]);


    const handleSave = async (e) => {
        e.preventDefault();
        if (!currentItem.mediaUrl) {
            setError('An uploaded image is required.');
            return;
        }
        setError(''); setSuccess('');
        try {
            const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
            const payload = { mediaUrl: currentItem.mediaUrl, isActive: currentItem.isActive, mediaType: 'image' };
            
            if (isEditing) {
                await axios.put(`/api/carousel/${carouselId}`, payload, config);
                setSuccess('Slide updated successfully! Redirecting...');
            } else {
                await axios.post('/api/carousel', payload, config);
                setSuccess('Slide added successfully! Redirecting...');
            }
            setTimeout(() => navigate('/admin/manage-carousel'), 2000);
        } catch (err) {
            setError('Failed to save slide.');
        }
    };

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file); 
        
        setUploading(true);
        setUploadProgress(0);
        try {
            const uploadConfig = {
                headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${userInfo.token}` },
                onUploadProgress: p => setUploadProgress(Math.round((p.loaded * 100) / p.total)),
            };
            const { data } = await axios.post('/api/upload/image', formData, uploadConfig);
            setCurrentItem({ ...currentItem, mediaUrl: data.path });
            setUploading(false);
        } catch (err) {
            setError(`Image upload failed: ${err.response?.data?.message || ''}`);
            setUploading(false);
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container fluid>
            <Link to="/admin/manage-carousel" className="btn btn-light my-3">
                <i className="fas fa-arrow-left me-2"></i>Go Back
            </Link>
            <h1>{isEditing ? 'Edit Banner Image' : 'Add New Banner Image'}</h1>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            
            <Card className="mt-3">
                <Card.Body>
                    <Form onSubmit={handleSave}>
                        <Form.Group controlId="imageFile" className="mb-3">
                            <Form.Label><h5>1. Upload Banner Image</h5></Form.Label>
                            <Form.Control type="file" accept="image/*" onChange={uploadFileHandler} required={!currentItem.mediaUrl} />
                            {uploading && <ProgressBar animated now={uploadProgress} className="mt-2" label={`${uploadProgress}%`} />}
                        </Form.Group>

                        {currentItem.mediaUrl && (
                            <div className="mb-3">
                                <p className="mb-2">Image Preview:</p>
                                <Image src={currentItem.mediaUrl} fluid rounded thumbnail style={{maxHeight: '200px'}} />
                            </div>
                        )}

                        <Form.Group className="mb-4" controlId="isActive">
                            <Form.Label><h5>2. Set Status</h5></Form.Label>
                            <Form.Check 
                                type="switch"
                                id="is-active-switch"
                                label="Make this slide active on the homepage banner" 
                                checked={currentItem.isActive}
                                onChange={e => setCurrentItem({ ...currentItem, isActive: e.target.checked })}
                            />
                        </Form.Group>
                        
                        <hr />

                        <Button type="submit" variant="primary" size="lg">
                            {isEditing ? 'Update Slide' : 'Add Slide'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default EditCarouselPage;