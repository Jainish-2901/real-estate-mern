import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
// Import Image component for the preview
import { Table, Button, Container, Row, Col, Alert, Image } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import Spinner from '../../components/Spinner';

const ManageCarouselPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const fetchItems = useCallback(async () => {
        try {
            setLoading(true);
            const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
            const { data } = await axios.get('/api/carousel/all', config);
            setItems(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch carousel items.');
            setLoading(false);
        }
    }, [userInfo?.token]);

    useEffect(() => {
        fetchItems();
    }, [fetchItems]);

    // Handler for re-ordering items
    const handleReorder = async (index, direction) => {
        if ((direction === 'up' && index === 0) || (direction === 'down' && index === items.length - 1)) {
            return;
        }
        const itemToMove = items[index];
        const itemToSwapWith = direction === 'up' ? items[index - 1] : items[index + 1];
        try {
            const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
            await axios.put('/api/carousel/reorder', {
                item1_id: itemToMove._id,
                item2_id: itemToSwapWith._id,
            }, config);
            fetchItems();
        } catch (err) {
            setError('Failed to re-order items.');
        }
    };

    // Handler for deleting an item
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this slide?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`/api/carousel/${id}`, config);
                fetchItems();
            } catch (err) {
                setError('Failed to delete item.');
            }
        }
    };

    return (
        <Container fluid>
            <Row className="align-items-center mb-4">
                <Col><h1>Manage Homepage Banner</h1></Col>
                <Col className="text-end">
                    <LinkContainer to="/admin/carousel/add">
                        <Button variant="primary"><i className="fas fa-plus"></i> Add New Image</Button>
                    </LinkContainer>
                </Col>
            </Row>

            {error && <Alert variant="danger">{error}</Alert>}
            {loading ? <Spinner /> : (
                <Table striped bordered hover responsive className="table-sm align-middle">
                    <thead>
                        <tr>
                            <th>ORDER</th>
                            <th>IMAGE PREVIEW</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={item._id}>
                                <td className="text-center">
                                    <Button variant="link" className="p-0 me-2" onClick={() => handleReorder(index, 'up')} disabled={index === 0}>
                                        <i className="fas fa-arrow-up"></i>
                                    </Button>
                                    <Button variant="link" className="p-0" onClick={() => handleReorder(index, 'down')} disabled={index === items.length - 1}>
                                        <i className="fas fa-arrow-down"></i>
                                    </Button>
                                </td>
                                <td>
                                    <Image src={item.mediaUrl} thumbnail style={{ width: '150px' }} />
                                </td>
                                <td className="text-center">
                                    {item.isActive ? 
                                        <span className="badge bg-success">Active</span> : 
                                        <span className="badge bg-danger">Inactive</span>
                                    }
                                </td>
                                <td className="text-center">
                                    <LinkContainer to={`/admin/carousel/${item._id}/edit`}>
                                        <Button variant="light" className="btn-sm me-2" title="Edit"><i className="fas fa-edit"></i></Button>
                                    </LinkContainer>
                                    <Button variant="danger" className="btn-sm" onClick={() => handleDelete(item._id)} title="Delete"><i className="fas fa-trash"></i></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default ManageCarouselPage;