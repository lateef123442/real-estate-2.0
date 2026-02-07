import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaLock, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated) navigate('/admin');
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(formData.email, formData.password);
    if (result.success) {
      toast.success('Login successful!');
      navigate('/admin');
    } else {
      toast.error(result.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <>
      <Helmet><title>Admin Login - RealEstate Pro</title></Helmet>
      <div className="admin-login-page">
        <div className="login-container">
          <div className="login-card">
            <h1>Admin Login</h1>
            <p>Enter your credentials to access the admin panel</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label"><FaEnvelope /> Email</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="form-control" />
              </div>
              <div className="form-group">
                <label className="form-label"><FaLock /> Password</label>
                <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required className="form-control" />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary btn-block">{loading ? 'Logging in...' : 'Login'}</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
