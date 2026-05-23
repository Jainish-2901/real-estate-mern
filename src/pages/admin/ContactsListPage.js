import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Container, Button } from 'react-bootstrap'; 
import Spinner from '../../components/Spinner';

const ContactsListPage = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            setLoading(true);
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/contacts', config);
            setMessages(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    // --- NEW DELETE HANDLER ---
    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`http://localhost:5000/api/contacts/${id}`, config);
                // Refresh the list after deleting
                fetchMessages();
            } catch (error) {
                console.error('Error deleting message:', error);
                alert('Could not delete message.');
            }
        }
    };

    return (
        <Container fluid>
            <h1>Contact Messages</h1>
            {loading ? <Spinner /> : (
                <Table striped bordered hover responsive className="table-sm mt-4 table-to-card">
                    <thead>
                        <tr><th>DATE</th><th>NAME</th><th>EMAIL</th><th>PHONE</th><th>SUBJECT</th><th>MESSAGE</th><th>ACTIONS</th></tr>
                    </thead>
                    <tbody>
                        {messages.map(msg => (
                            <tr key={msg._id}>
                                <td data-label="Date">{new Date(msg.createdAt).toLocaleDateString()}</td>
                                <td data-label="Name">{msg.name}</td>
                                <td data-label="Email"><a href={`mailto:${msg.email}`}>{msg.email}</a></td>
                                <td data-label="Phone">{msg.phone ? <a href={`tel:${msg.phone}`}>{msg.phone}</a> : 'N/A'}</td>
                                <td data-label="Subject">{msg.subject}</td>
                                <td data-label="Message">{msg.message}</td>
                                <td data-label="Actions">
                                    <Button 
                                        variant="danger" 
                                        className="btn-sm" 
                                        onClick={() => deleteHandler(msg._id)}
                                    >
                                        <i className="fas fa-trash"></i>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    )
};
export default ContactsListPage;