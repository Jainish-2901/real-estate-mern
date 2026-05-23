import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Table, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import Spinner from '../../components/Spinner';

// Helper function to calculate and format the price range from the units array
const getPriceRange = (units) => {
    if (!units || units.length === 0) {
        return 'N/A';
    }
    const prices = units.map(unit => unit.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    const format = (num) => {
        if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
        if (num >= 100000) return `${(num / 100000).toFixed(1)} L`;
        return new Intl.NumberFormat('en-IN').format(num);
    };

    if (minPrice === maxPrice) {
        return `₹ ${format(minPrice)}`;
    }
    return `₹ ${format(minPrice)} - ${format(maxPrice)}`;
};

const ManagePropertiesPage = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    // Using useCallback to prevent re-creation of the function on every render
    const fetchProperties = useCallback(async () => {
        try {
            setLoading(true);
            const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
            // Fetch all properties, sorted by newest first (handled by the backend)
            const { data } = await axios.get('/api/properties?all=true', config);
            setProperties(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch properties.');
            setLoading(false);
        }
    }, [userInfo?.token]);

    // Fetch properties when the component mounts
    useEffect(() => {
        fetchProperties();
    }, [fetchProperties]);
    
    // --- FULLY IMPLEMENTED HANDLERS ---

    const toggleFeaturedHandler = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            await axios.put(`/api/properties/${id}/toggle-featured`, {}, config);
            fetchProperties(); // Refetch the list to show the updated status
        } catch (error) {
            alert('Could not update "Featured" status.');
        }
    };
    
    const handleToggleNewListing = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            await axios.put(`/api/properties/${id}/toggle-new`, {}, config);
            fetchProperties(); // Refetch the list to show the updated status
        } catch (error) {
            alert('Could not update "New Listing" status.');
        }
    };

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`/api/properties/${id}`, config);
                fetchProperties(); // Refetch to ensure the list is up-to-date
            } catch (error) {
                alert('Could not delete property.');
            } 
        }
    };

    return (
        <Container fluid>
            <Row className="align-items-center mb-4">
                <Col><h1>Manage Properties</h1></Col>
                <Col className="text-end">
                    <LinkContainer to="/admin/add-property">
                        <Button variant="primary"><i className="fas fa-plus"></i> Add Property</Button>
                    </LinkContainer>
                </Col>
            </Row>

            {error && <Alert variant="danger">{error}</Alert>}
            {loading ? <Spinner /> : (
                <Table striped bordered hover responsive className="table-sm mt-4 table-to-card">
                    <thead>
                        <tr>
                            <th>PROJECT TITLE</th>
                            <th>LOCATION</th>
                            <th>PRICE RANGE</th>
                            <th>UNITS</th>
                            <th>FEATURED</th>
                            <th>NEW</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {properties.map((property) => (
                            <tr key={property._id}>
                                <td data-label="Title">{property.title}</td>
                                <td data-label="Location">{`${property.locationDetails?.city || 'N/A'}, ${property.locationDetails?.state || ''}`}</td>
                                <td data-label="Price Range">{getPriceRange(property.units)}</td>
                                <td data-label="Units" className="text-center">{property.units?.length || 0}</td>
                                <td data-label="Featured" className="text-center">
                                    <Button variant="link" className="p-0" onClick={() => toggleFeaturedHandler(property._id)}>
                                        <i className="fas fa-star" style={{ color: property.isFeatured ? 'gold' : '#ccc' }}></i>
                                    </Button>
                                </td>
                                <td data-label="New" className="text-center">
                                    <Button variant="link" className="p-0" onClick={() => handleToggleNewListing(property._id)}>
                                        <i className="fas fa-certificate" style={{ color: property.isNewListing ? '#dc3545' : '#ccc', fontSize: '1.2rem' }}></i>
                                    </Button>
                                </td>
                                <td data-label="Actions" className="text-center">
                                    <LinkContainer to={`/admin/property/${property._id}/edit`}>
                                        <Button variant="light" className="btn-sm me-2" title="Edit"><i className="fas fa-edit"></i></Button>
                                    </LinkContainer>
                                    <Button variant="danger" className="btn-sm" onClick={() => deleteHandler(property._id)} title="Delete"><i className="fas fa-trash"></i></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default ManagePropertiesPage;