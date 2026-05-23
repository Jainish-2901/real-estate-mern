import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

import StatCard from './StatCard';
import ChartComponent from './ChartComponent';
import Spinner from '../../components/Spinner';

const DashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState('week');

    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        const fetchStats = async () => {
            if (!userInfo || !userInfo.token) {
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                const { data } = await axios.get(`/api/dashboard/stats?period=${period}`, config);
                setStats(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch dashboard stats:', error);
                setLoading(false);
            }
        };

        fetchStats();
    }, [period, userInfo?.token]); 

    if (!userInfo) {
        return (
            <Container fluid>
                <h1>Access Denied</h1>
                <p>Please log in to view the dashboard.</p>
            </Container>
        );
    }

    return (
        <Container fluid>
            <Row className="align-items-center mb-4">
                <Col>
                    <h1>Admin Dashboard</h1>
                    <p className="lead">Welcome back, {userInfo.name}!</p>
                </Col>
            </Row>
            
            {loading || !stats ? <Spinner /> : (
                <>
                    {/* --- STAT CARDS ROW (UPDATED) --- */}
                    <Row className="mb-4">
                        <Col lg={3} md={6} className="mb-3">
                            <StatCard title="Total Properties" value={stats.totalProperties} icon="fa-building" color="#17a2b8"/>
                        </Col>
                        <Col lg={3} md={6} className="mb-3">
                            <StatCard title="Active New Listings" value={stats.totalNewListings} icon="fa-certificate" color="#dc3545"/>
                        </Col>
                        <Col lg={3} md={6} className="mb-3">
                            <StatCard title="Total Bookings" value={stats.totalBookings} icon="fa-calendar-check" color="#28a745"/>
                        </Col>
                        <Col lg={3} md={6} className="mb-3">
                            <StatCard title="Total Messages" value={stats.totalMessages} icon="fa-envelope-open-text" color="#ffc107"/>
                        </Col>
                    </Row>

                    {/* Chart Section */}
                    <Row>
                        <Col>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4>Recent Activity</h4>
                                <Form.Group controlId="periodSelect" style={{ width: '150px' }}>
                                    <Form.Select 
                                        aria-label="Select time period"
                                        value={period}
                                        onChange={(e) => setPeriod(e.target.value)}
                                    >
                                        <option value="day">Last Day</option>
                                        <option value="week">Last 7 Days</option>
                                        <option value="month">Last 31 Days</option>
                                        <option value="year">Last Year</option>
                                    </Form.Select>
                                </Form.Group>
                            </div>

                            <div className="bg-white p-3 rounded shadow-sm">
                                {/* --- PASS NEW DATA TO CHART COMPONENT --- */}
                                 <div className="chart-container">
                                    <ChartComponent 
                                        bookingsData={stats.bookingsGraphData} 
                                        messagesData={stats.messagesGraphData}
                                        propertiesData={stats.propertiesGraphData}
                                        newListingsData={stats.newListingsGraphData}
                                        period={period}
                                    />
                                </div>
                            </div>
                        </Col>
                    </Row>
                </>
            )}
        </Container>
    );
};

export default DashboardPage;