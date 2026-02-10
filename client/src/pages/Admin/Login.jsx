import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import './Admin.css';

function AdminLogin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Clear title on mount
    document.title = 'Construction Company - Admin Authentication';

    // Check if already logged in
    const token = localStorage.getItem('adminToken');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Ensure we hit the correct API endpoint
      const response = await axios.post('/api/admin/login', credentials);
      localStorage.setItem('adminToken', response.data.token);
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      setError(error.response?.data?.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="al-wrapper">
      <div className="al-overlay"></div>

      <motion.div
        className="al-card"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="al-header">
          <h1>ADMIN PORTAL</h1>
          <p>AUTHENTICATION REQUIRED</p>
        </div>

        <form onSubmit={handleSubmit} className="al-form">
          {error && (
            <motion.div
              className="al-error"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <i className="fa-solid fa-triangle-exclamation"></i> {error}
            </motion.div>
          )}

          <div className="al-group">
            <label>IDENTITY</label>
            <div className="al-input-wrapper">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                placeholder="Username"
                required
              />
            </div>
          </div>

          <div className="al-group">
            <label>SECURITY KEY</label>
            <div className="al-input-wrapper">
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </div>
          </div>

          <button type="submit" className="al-submit" disabled={loading}>
            {loading ? (
              <span className="al-loader"></span>
            ) : (
              <>ESTABLISH CONNECTION <i className="fa-solid fa-arrow-right"></i></>
            )}
          </button>
        </form>

        <div className="al-footer">
          <p>SYSTEM ACCESS LEVEL: 09</p>
          <div className="al-line"></div>
          <span>&copy; Construction Company SYSTEMS</span>
        </div>
      </motion.div>
    </div>
  );
}

export default AdminLogin;