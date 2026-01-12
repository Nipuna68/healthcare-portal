import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                🏥 Medical Care <span className="highlight">Sri Lanka</span>
              </h1>
              <p>
                Your health records, secured with cutting-edge biometric technology. 
                No passwords, no hassle, just seamless access.
              </p>
              <div className="cta-buttons">
                <button 
                  className="btn btn-primary" 
                  onClick={() => navigate('/login')}
                >
                  Login as Patient
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => navigate('/register')}
                >
                  Get Started
                </button>
              </div>
            </div>
            
            <div className="hero-image">
              <div className="medical-card">
                <div className="card-header">Secure Access Features</div>
                <ul className="feature-list">
                  <li>Fingerprint Authentication</li>
                  <li>Face ID Recognition</li>
                  <li>No Password Required</li>
                  <li>Military-Grade Encryption</li>
                  <li>Instant Medical Records</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">
            Why Choose <span>Medical Care SL</span>?
          </h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🔐</span>
              <h3>Passwordless Security</h3>
              <p>
                Advanced FIDO2 biometric authentication ensures your medical data 
                is protected against phishing and hacking.
              </p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">⚡</span>
              <h3>Instant Access</h3>
              <p>
                Login in seconds with your fingerprint or face. No more forgotten 
                passwords or security questions.
              </p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">📱</span>
              <h3>Multi-Device Support</h3>
              <p>
                Access your records from any device - smartphone, tablet, or computer 
                with built-in biometric sensors.
              </p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">🏥</span>
              <h3>Complete Medical History</h3>
              <p>
                View all your diagnoses, prescriptions, and doctor visits in one 
                secure, organized dashboard.
              </p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">🌍</span>
              <h3>24/7 Availability</h3>
              <p>
                Access your health records anytime, anywhere. Your medical information 
                is always at your fingertips.
              </p>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">🔒</span>
              <h3>Privacy Protected</h3>
              <p>
                Your biometric data never leaves your device. We store only encrypted 
                public keys, never your actual fingerprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It <span>Works</span></h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>📝 Register</h3>
              <p>Create your account with basic information. No password needed!</p>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <h3>👆 Setup Biometric</h3>
              <p>Scan your fingerprint or face to create a secure credential.</p>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <h3>✅ Authenticate</h3>
              <p>Login instantly using your device's biometric sensor.</p>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <h3>🏥 Access Records</h3>
              <p>View your complete medical history securely on your dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="security">
        <div className="container">
          <div className="security-content">
            <div className="security-visual">
              <div className="icon">🛡️</div>
              <h3>Bank-Level Security</h3>
              <p>
                Your health data is protected with the same technology used by 
                major financial institutions worldwide.
              </p>
            </div>
            
            <div className="security-text">
              <h2>Why <span>Passwordless</span> is Safer</h2>
              <ul className="security-features">
                <li>No passwords to steal or forget</li>
                <li>Immune to phishing attacks</li>
                <li>Protected against credential stuffing</li>
                <li>Device-bound authentication</li>
                <li>End-to-end encryption</li>
                <li>Compliant with international standards</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Experience Secure Healthcare?</h2>
          <p>
            Join thousands of patients who have already made the switch to 
            passwordless authentication.
          </p>
          <div className="cta-buttons">
            <button 
              className="btn btn-primary" 
              onClick={() => navigate('/register')}
            >
              Create Free Account
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => navigate('/login')}
            >
              Patient Login
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <p>&copy; 2025 Medical Care Sri Lanka. Secure Healthcare Portal Project.</p>
          <p>Developed by W.N.S Weerakkodi - IT 3306/CS 3306</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;