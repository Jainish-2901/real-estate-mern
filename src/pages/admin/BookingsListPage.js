import React, { useState, useEffect } from 'react';
import axios from 'axios';
// 1. Import Button from react-bootstrap
import { Table, Container, Button } from 'react-bootstrap';
import Spinner from '../../components/Spinner';

const BookingsListPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Re-usable function to fetch data
    const fetchBookings = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/bookings', config);
            setBookings(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    // 2. Create the delete handler function
    const deleteHandler = async (id) => {
        // Add a confirmation dialog for safety
        if (window.confirm('Are you sure you want to delete this booking request?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                
                await axios.delete(`http://localhost:5000/api/bookings/${id}`, config);
                
                // Refetch the bookings list to show the change immediately
                fetchBookings(); 
            } catch (error) {
                console.error('Error deleting booking:', error);
                alert('Could not delete booking request.');
            }
        }
    };

    return (
        <Container fluid>
            <h1>Booking Requests</h1>
            {loading ? <Spinner /> : (
                <Table striped bordered hover responsive className="table-sm mt-4 table-to-card">
                    <thead>
                        <tr><th>DATE</th><th>PROPERTY</th><th>VISIT DATE</th><th>NAME</th><th>EMAIL</th><th>PHONE</th><th>ACTIONS</th></tr>
                    </thead>
                    <tbody>
                        {bookings.map(booking => (
                            <tr key={booking._id}>
                                <td data-label="Date">{new Date(booking.createdAt).toLocaleDateString()}</td>
                                <td data-label="Property">{booking.property?.title || 'N/A'}</td>
                                <td data-label="Visit Date">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                                <td data-label="Name">{booking.name}</td>
                                <td data-label="Email"><a href={`mailto:${booking.email}`}>{booking.email}</a></td>
                                <td data-label="Phone"><a href={`tel:${booking.phone}`}>{booking.phone}</a></td>
                                <td data-label="Actions">
                                    <Button variant="danger" className="btn-sm" onClick={() => deleteHandler(booking._id)}>
                                        <i className="fas fa-trash"></i>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default BookingsListPage;