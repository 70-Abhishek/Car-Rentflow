import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './UserDashboard.css';

function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(userData);
    const token = localStorage.getItem('token');
    if (token && userData.id) {
      axios.get(`/api/bookings/user/${userData.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          setBookings(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/bookings/${id}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(bookings.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
    } catch (err) {
      alert('Cancellation failed. Please try again.');
    }
  };

  // Filter bookings based on active tab
  const getFilteredBookings = () => {
    if (activeTab === 'all') return bookings;
    return bookings.filter(b => b.status === activeTab);
  };

  const filteredBookings = getFilteredBookings();

  // Calculate stats
  const stats = {
    total: bookings.length,
    active: bookings.filter(b => ['confirmed', 'in-progress'].includes(b.status)).length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>My Dashboard</h1>
          <p>Manage your bookings and profile</p>
        </div>
      </div>

      <div className="dashboard-container">
        {/* User Profile Card */}
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="profile-info">
              <h2>{user.name || 'User'}</h2>
              <p className="profile-email">
                <i className="ti ti-mail"></i>
                {user.email}
              </p>
              <p className="profile-role">
                <i className="ti ti-badge"></i>
                {user.role || 'Customer'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total">
              <i className="ti ti-calendar"></i>
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Bookings</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon active">
              <i className="ti ti-car"></i>
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.active}</div>
              <div className="stat-label">Active Bookings</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed">
              <i className="ti ti-check"></i>
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon cancelled">
              <i className="ti ti-x"></i>
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.cancelled}</div>
              <div className="stat-label">Cancelled</div>
            </div>
          </div>
        </div>

        {/* Bookings Section */}
        <div className="bookings-section">
          <div className="section-header">
            <h2>My Bookings</h2>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All ({bookings.length})
            </button>
            <button 
              className={`tab ${activeTab === 'confirmed' ? 'active' : ''}`}
              onClick={() => setActiveTab('confirmed')}
            >
              Confirmed
            </button>
            <button 
              className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveTab('completed')}
            >
              Completed
            </button>
            <button 
              className={`tab ${activeTab === 'cancelled' ? 'active' : ''}`}
              onClick={() => setActiveTab('cancelled')}
            >
              Cancelled
            </button>
          </div>

          {/* Bookings List */}
          {filteredBookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="ti ti-car"></i>
              </div>
              <h3>No Bookings Found</h3>
              <p>
                {activeTab === 'all' 
                  ? 'You haven\'t made any bookings yet. Start exploring our fleet!' 
                  : `No ${activeTab} bookings yet.`}
              </p>
              <button className="btn btn-primary">
                <i className="ti ti-search"></i>
                Browse Cars
              </button>
            </div>
          ) : (
            <div className="booking-grid">
              {filteredBookings.map((booking, index) => (
                <div 
                  key={booking._id} 
                  className="booking-card"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Car Info */}
                  <div className="booking-header">
                    <h3 className="booking-car-name">{booking.carId?.name || 'Unknown Car'}</h3>
                    <span className={`status-badge status-${booking.status}`}>
                      {booking.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Booking Details */}
                  <div className="booking-details">
                    <div className="detail-row">
                      <div className="detail-item">
                        <i className="ti ti-calendar-event"></i>
                        <div>
                          <span className="detail-label">Pickup</span>
                          <span className="detail-value">
                            {new Date(booking.pickupDate).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="detail-item">
                        <i className="ti ti-calendar-check"></i>
                        <div>
                          <span className="detail-label">Return</span>
                          <span className="detail-value">
                            {new Date(booking.returnDate).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Duration & Cost */}
                    <div className="booking-meta">
                      <div className="meta-item">
                        <span className="meta-label">Duration</span>
                        <span className="meta-value">
                          {Math.ceil((new Date(booking.returnDate) - new Date(booking.pickupDate)) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Cost</span>
                        <span className="meta-value price">₹{booking.totalCost?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="booking-actions">
                    <Link
                      to={`/cars/${booking.carId?._id || booking.carId}`}
                      className="btn btn-secondary btn-sm"
                    >
                      <i className="ti ti-eye"></i>
                      View Details
                    </Link>

                    {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                      <button 
                        onClick={() => cancelBooking(booking._id)} 
                        className="btn btn-outline btn-sm btn-danger"
                      >
                        <i className="ti ti-trash"></i>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;

// --------------------------------------------------------