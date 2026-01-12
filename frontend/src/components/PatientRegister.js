import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { startRegistration } from '@simplewebauthn/browser';
import api from '../services/api';

function PatientRegister() {
  const [formData, setFormData] = useState({
    username: '',
    displayName: '',
    age: '',
    bloodType: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Step 1: Get registration options from server
      const optionsRes = await api.post('/auth/register-options', {
        username: formData.username,
        displayName: formData.displayName,
      });
      const options = optionsRes.data;

      // Step 2: Prompt user to create credential (biometric/security key)
      const credential = await startRegistration(options);

      // Step 3: Verify registration with server
      await api.post('/auth/register-verify', {
        username: formData.username,
        displayName: formData.displayName,
        age: formData.age || null,
        bloodType: formData.bloodType || null,
        address: formData.address || null,
        credential,
      });

      setSuccess('Registration successful! Redirecting to login...');
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error('Registration error:', err);
      
      if (err.name === 'NotAllowedError') {
        setError('Registration cancelled or device not supported');
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Patient Registration</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="username">Username *</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a unique username"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="displayName">Full Name *</label>
            <input
              type="text"
              id="displayName"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="Your full name"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Your age"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="bloodType">Blood Type</label>
            <input
              type="text"
              id="bloodType"
              name="bloodType"
              value={formData.bloodType}
              onChange={handleChange}
              placeholder="e.g., O+, A-, AB+"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your address"
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="fingerprint-btn"
            disabled={loading || !formData.username || !formData.displayName}
          >
            {loading ? (
              '🔄 Registering...'
            ) : (
              <>
                👆 Register with Fingerprint/FaceID
              </>
            )}
          </button>
        </form>

        <div className="link-text">
          Already have an account? <Link to="/login">Login</Link>
        </div>
        
        <div className="link-text">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default PatientRegister;