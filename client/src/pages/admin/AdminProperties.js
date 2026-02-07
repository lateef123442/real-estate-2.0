import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaHome, FaUsers, FaEnvelope, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { propertyAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

const AdminProperties = () => {
  const { logout } = useAuth();
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await propertyAPI.getAll();
      setProperties(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch properties');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this property?')) {
      try {
        await propertyAPI.delete(id);
        toast.success('Property deleted');
        fetchProperties();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const formatPrice = (price) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);

  return (
    <>
      <Helmet><title>Manage Properties - Admin</title></Helmet>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand"><h2>RealEstate Pro</h2><p>Admin Panel</p></div>
          <nav className="admin-nav">
            <Link to="/admin" className="nav-item"><FaHome /> Dashboard</Link>
            <Link to="/admin/properties" className="nav-item active"><FaHome /> Properties</Link>
            <Link to="/admin/agents" className="nav-item"><FaUsers /> Agents</Link>
            <Link to="/admin/leads" className="nav-item"><FaEnvelope /> Leads</Link>
          </nav>
          <div className="admin-user">
            <button onClick={logout} className="btn btn-danger btn-block">Logout</button>
          </div>
        </aside>
        <main className="admin-main">
          <div className="admin-header">
            <h1>Properties</h1>
          </div>
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map(property => (
                  <tr key={property._id}>
                    <td>{property.title}</td>
                    <td>{property.propertyType}</td>
                    <td>{formatPrice(property.price)}</td>
                    <td><span className="badge">{property.status}</span></td>
                    <td>
                      <button onClick={() => handleDelete(property._id)} className="btn-icon btn-danger"><FaTrash /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminProperties;
