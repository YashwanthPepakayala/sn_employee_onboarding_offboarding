import React, { useState, useEffect } from 'react';
import EmployeeService from '../services/EmployeeService.js';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOnboarding: 0,
    totalOffboarding: 0,
    pendingRequests: 0,
    completedThisWeek: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Load statistics using mock data for now
      const dashboardStats = EmployeeService.getMockDashboardStats();
      setStats({
        totalOnboarding: dashboardStats.totalOnboarding,
        totalOffboarding: dashboardStats.totalOffboarding,
        pendingRequests: dashboardStats.pendingRequests,
        completedThisWeek: dashboardStats.completedToday
      });

      // Load recent activity
      const activity = EmployeeService.getMockRecentActivity();
      setRecentActivity(activity);

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'var(--neon-green)';
      case 'in_progress': return 'var(--neon-blue)';
      case 'pending': return 'var(--neon-orange)';
      case 'cancelled': return 'var(--text-muted)';
      default: return 'var(--neon-cyan)';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'var(--neon-pink)';
      case 'high': return 'var(--neon-orange)';
      case 'medium': return 'var(--neon-blue)';
      case 'low': return 'var(--neon-green)';
      default: return 'var(--text-muted)';
    }
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner-small">
          <div className="spinner-ring"></div>
        </div>
        <p>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title text-gradient">Employee Lifecycle Analytics</h1>
        <p className="dashboard-subtitle">Real-time insights into your workforce management</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card glass-effect">
          <div className="stat-icon onboarding">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
              <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="2"/>
              <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.totalOnboarding}</h3>
            <p className="stat-label">Total Onboarding</p>
            <div className="stat-trend positive">
              <span>+12%</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke="currentColor" strokeWidth="2"/>
                <polyline points="17 6 23 6 23 12" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card glass-effect">
          <div className="stat-icon offboarding">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
              <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.totalOffboarding}</h3>
            <p className="stat-label">Total Offboarding</p>
            <div className="stat-trend negative">
              <span>-8%</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" stroke="currentColor" strokeWidth="2"/>
                <polyline points="17 18 23 18 23 12" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card glass-effect">
          <div className="stat-icon pending">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.pendingRequests}</h3>
            <p className="stat-label">Pending Requests</p>
            <div className="stat-trend neutral">
              <span>Active</span>
            </div>
          </div>
        </div>

        <div className="stat-card glass-effect">
          <div className="stat-icon completed">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.completedThisWeek}</h3>
            <p className="stat-label">Completed This Week</p>
            <div className="stat-trend positive">
              <span>+24%</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-content">
        <div className="activity-section glass-effect">
          <div className="section-header">
            <h2 className="section-title">Recent Activity</h2>
            <button className="refresh-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <polyline points="23 4 23 10 17 10" stroke="currentColor" strokeWidth="2"/>
                <path d="M20.49 15C19.9828 16.8393 18.9228 18.4804 17.4612 19.7006C15.9997 20.9207 14.2161 21.6582 12.3369 21.8084C10.4577 21.9585 8.57618 21.5142 6.94341 20.5332C5.31064 19.5522 4.00987 18.0808 3.22 16.31C2.43013 14.5392 2.18705 12.5616 2.51898 10.6389C2.85091 8.71627 3.74665 6.94563 5.08384 5.54575C6.42104 4.14587 8.14248 3.17876 10.0281 2.76377C11.9138 2.34878 13.8844 2.50191 15.68 3.20005L23 10" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
          </div>
          
          <div className="activity-list">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon" style={{ color: activity.type === 'onboarding' ? 'var(--neon-green)' : 'var(--neon-orange)' }}>
                    {activity.type === 'onboarding' ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="2"/>
                        <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    )}
                  </div>
                  <div className="activity-content">
                    <p className="activity-title">
                      <span className="employee-name">{activity.employee}</span>
                      <span className="activity-type">
                        {activity.type === 'onboarding' ? 'Onboarding' : 'Offboarding'}
                      </span>
                    </p>
                    <div className="activity-meta">
                      <span className="activity-status" style={{ color: getStatusColor(activity.status) }}>
                        {activity.status.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="activity-date">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-activity">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
                </svg>
                <p>No recent activity</p>
                <span>Activity will appear here as employees are processed</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions glass-effect">
          <div className="section-header">
            <h2 className="section-title">Quick Actions</h2>
          </div>
          
          <div className="action-grid">
            <button className="action-card onboarding">
              <div className="action-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="2"/>
                  <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <span>New Onboarding</span>
            </button>
            
            <button className="action-card offboarding">
              <div className="action-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <span>New Offboarding</span>
            </button>
            
            <button className="action-card reports">
              <div className="action-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2"/>
                  <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <span>View Reports</span>
            </button>
            
            <button className="action-card settings">
              <div className="action-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M19.4 15c-.3 0-.6-.1-.9-.3l-.6-.4c-.3-.2-.7-.2-1 0s-.4.7-.2 1l.4.6c.2.3.3.6.3.9 0 .6-.4 1-1 1h-1.2c-.4 0-.7.3-.7.7v1.2c0 .6-.4 1-1 1s-1-.4-1-1v-1.2c0-.4-.3-.7-.7-.7H11c-.6 0-1-.4-1-1s.4-1 1-1h1.2c.4 0 .7-.3.7-.7V11c0-.6.4-1 1-1s1 .4 1 1v1.2c0 .4.3.7.7.7H16c.6 0 1 .4 1 1z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;