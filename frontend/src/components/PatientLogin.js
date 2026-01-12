import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { startAuthentication } from '@simplewebauthn/browser';
import api from '../services/api';

function PatientLogin() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Step 1: Get authentication options from server
      const optionsRes = await api.post('/auth/login-options', { username });
      const options = optionsRes.data;

      // Step 2: Prompt user for biometric/security key
      const credential = await startAuthentication(options);

      // Step 3: Verify authentication with server
      const verifyRes = await api.post('/auth/login-verify', {
        username,
        credential,
      });

      // Step 4: Store token and user info
      localStorage.setItem('token', verifyRes.data.token);
      localStorage.setItem('user', JSON.stringify(verifyRes.data.user));

      // Step 5: Redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      
      if (err.name === 'NotAllowedError') {
        setError('Authentication cancelled or timed out');
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Patient Login</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="fingerprint-btn"
            disabled={loading || !username}
          >
            {loading ? (
              '🔄 Authenticating...'
            ) : (
              <>
                👆 Use Fingerprint/FaceID
              </>
            )}
          </button>
        </form>

        <div className="link-text">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
        
        <div className="link-text">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default PatientLogin;