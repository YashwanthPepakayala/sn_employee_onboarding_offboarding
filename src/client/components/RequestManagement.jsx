import React, { useState, useEffect } from 'react';
import './RequestManagement.css';
import EmployeeService from '../services/EmployeeService';

const RequestManagement = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadRequests();
    }, [filter]);

    const loadRequests = async () => {
        try {
            setLoading(true);
            // Use mock data for now since API integration is not complete
            const data = EmployeeService.getMockAllRequests();
            setRequests(data);
        } catch (error) {
            console.error('Error loading requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateRequestStatus = async (requestId, status) => {
        try {
            await EmployeeService.updateRequestStatus(requestId, status);
            loadRequests(); // Refresh the list
        } catch (error) {
            console.error('Error updating request:', error);
        }
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'pending': return '#ff6b6b';
            case 'in_progress': return '#ffd93d';
            case 'completed': return '#6bcf7f';
            case 'approved': return '#4dabf7';
            case 'rejected': return '#ff5722';
            default: return '#64748b';
        }
    };

    const getRequestTypeIcon = (type) => {
        switch (type) {
            case 'onboarding': return '🚀';
            case 'offboarding': return '📋';
            case 'device': return '💻';
            case 'access': return '🔐';
            default: return '📄';
        }
    };

    const filteredRequests = requests.filter(request =>
        request.employee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="request-management">
                <div className="neon-loading">
                    <div className="loading-spinner"></div>
                    <p>Loading requests...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="request-management">
            <div className="request-header">
                <div className="header-content">
                    <h1 className="page-title">Request Management</h1>
                    <p className="page-subtitle">Monitor and manage all employee lifecycle requests</p>
                </div>
                
                <div className="header-actions">
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search employees or departments..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="neon-search"
                        />
                        <span className="search-icon">🔍</span>
                    </div>
                </div>
            </div>

            <div className="filter-tabs">
                {[
                    { key: 'all', label: 'All Requests', count: requests.length },
                    { key: 'pending', label: 'Pending', count: requests.filter(r => r.status === 'pending').length },
                    { key: 'in_progress', label: 'In Progress', count: requests.filter(r => r.status === 'in_progress').length },
                    { key: 'completed', label: 'Completed', count: requests.filter(r => r.status === 'completed').length }
                ].map(tab => (
                    <button
                        key={tab.key}
                        className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
                        onClick={() => setFilter(tab.key)}
                    >
                        {tab.label}
                        <span className="tab-count">{tab.count}</span>
                    </button>
                ))}
            </div>

            <div className="requests-grid">
                {filteredRequests.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📋</div>
                        <h3>No requests found</h3>
                        <p>No requests match your current filters</p>
                    </div>
                ) : (
                    filteredRequests.map(request => (
                        <div key={request.id} className="request-card">
                            <div className="request-card-header">
                                <div className="request-info">
                                    <span className="request-icon">
                                        {getRequestTypeIcon(request.type)}
                                    </span>
                                    <div className="request-details">
                                        <h3 className="employee-name">{request.employee_name}</h3>
                                        <p className="request-type">{request.type.charAt(0).toUpperCase() + request.type.slice(1)} Request</p>
                                    </div>
                                </div>
                                <div 
                                    className="status-badge"
                                    style={{ 
                                        backgroundColor: getStatusColor(request.status) + '20',
                                        borderColor: getStatusColor(request.status),
                                        color: getStatusColor(request.status)
                                    }}
                                >
                                    {request.status.replace('_', ' ').toUpperCase()}
                                </div>
                            </div>

                            <div className="request-metadata">
                                <div className="metadata-item">
                                    <span className="metadata-label">Department:</span>
                                    <span className="metadata-value">{request.department}</span>
                                </div>
                                <div className="metadata-item">
                                    <span className="metadata-label">Position:</span>
                                    <span className="metadata-value">{request.position || 'N/A'}</span>
                                </div>
                                <div className="metadata-item">
                                    <span className="metadata-label">Start Date:</span>
                                    <span className="metadata-value">{request.start_date || request.end_date}</span>
                                </div>
                                <div className="metadata-item">
                                    <span className="metadata-label">Priority:</span>
                                    <span className={`priority-badge priority-${request.priority}`}>
                                        {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                                    </span>
                                </div>
                            </div>

                            <div className="progress-section">
                                <div className="progress-header">
                                    <span className="progress-label">Progress</span>
                                    <span className="progress-percentage">{request.progress}%</span>
                                </div>
                                <div className="neon-progress-bar">
                                    <div 
                                        className="progress-fill"
                                        style={{ width: `${request.progress}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="request-actions">
                                {request.status === 'pending' && (
                                    <>
                                        <button 
                                            className="action-btn approve"
                                            onClick={() => updateRequestStatus(request.id, 'approved')}
                                        >
                                            ✓ Approve
                                        </button>
                                        <button 
                                            className="action-btn reject"
                                            onClick={() => updateRequestStatus(request.id, 'rejected')}
                                        >
                                            ✗ Reject
                                        </button>
                                    </>
                                )}
                                {request.status === 'approved' && (
                                    <button 
                                        className="action-btn start"
                                        onClick={() => updateRequestStatus(request.id, 'in_progress')}
                                    >
                                        🚀 Start Process
                                    </button>
                                )}
                                {request.status === 'in_progress' && (
                                    <button 
                                        className="action-btn complete"
                                        onClick={() => updateRequestStatus(request.id, 'completed')}
                                    >
                                        ✅ Mark Complete
                                    </button>
                                )}
                                <button className="action-btn secondary">
                                    👁️ View Details
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="bulk-actions">
                <div className="bulk-actions-header">
                    <h3>Bulk Operations</h3>
                    <p>Manage multiple requests simultaneously</p>
                </div>
                <div className="bulk-buttons">
                    <button className="bulk-btn">
                        📊 Export Reports
                    </button>
                    <button className="bulk-btn">
                        📧 Send Notifications
                    </button>
                    <button className="bulk-btn">
                        🔄 Sync Status
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RequestManagement;