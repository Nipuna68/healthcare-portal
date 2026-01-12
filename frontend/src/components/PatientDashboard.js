import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function PatientDashboard() {
  const [profile, setProfile] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch profile and records in parallel
      const [profileRes, recordsRes] = await Promise.all([
        api.get('/patient/profile'),
        api.get('/patient/records'),
      ]);

      setProfile(profileRes.data.profile);
      setRecords(recordsRes.data.records);
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading your health records...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error-message" style={{ margin: '40px' }}>{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🏥 Patient Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        {/* Left Panel - Profile */}
        <div className="profile-section">
          <h2>Personal Information</h2>
          
          <div className="profile-item">
            <label>Name</label>
            <p>{profile?.display_name || 'N/A'}</p>
          </div>

          <div className="profile-item">
            <label>Username</label>
            <p>{profile?.username || 'N/A'}</p>
          </div>

          <div className="profile-item">
            <label>Age</label>
            <p>{profile?.age || 'N/A'}</p>
          </div>

          <div className="profile-item">
            <label>Blood Type</label>
            <p>{profile?.blood_type || 'N/A'}</p>
          </div>

          <div className="profile-item">
            <label>Address</label>
            <p>{profile?.address || 'N/A'}</p>
          </div>

          <div className="profile-item">
            <label>Member Since</label>
            <p>{profile?.created_at ? formatDate(profile.created_at) : 'N/A'}</p>
          </div>
        </div>

        {/* Right Panel - Medical Records */}
        <div className="records-section">
          <h2>Medical History</h2>
          
          {records.length === 0 ? (
            <p>No medical records found.</p>
          ) : (
            <table className="records-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Specialist</th>
                  <th>Doctor</th>
                  <th>Diagnosis</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.record_id}>
                    <td>{formatDate(record.date)}</td>
                    <td>{record.specialist || 'N/A'}</td>
                    <td>{record.doctor_name || 'N/A'}</td>
                    <td>{record.diagnosis}</td>
                    <td>
                      <button 
                        className="view-btn"
                        onClick={() => alert(`Details: ${record.details || 'No additional details'}`)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;