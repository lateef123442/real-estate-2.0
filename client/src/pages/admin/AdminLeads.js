import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaHome, FaUsers, FaEnvelope, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { leadAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

const AdminLeads = () => {
  const { logout } = useAuth();
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await leadAPI.getAll();
      setLeads(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch leads');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this lead?')) {
      try {
        await leadAPI.delete(id);
        toast.success('Lead deleted');
        fetchLeads();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <>
      <Helmet><title>Manage Leads - Admin</title></Helmet>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand"><h2>RealEstate Pro</h2><p>Admin Panel</p></div>
          <nav className="admin-nav">
            <Link to="/admin" className="nav-item"><FaHome /> Dashboard</Link>
            <Link to="/admin/properties" className="nav-item"><FaHome /> Properties</Link>
            <Link to="/admin/agents" className="nav-item"><FaUsers /> Agents</Link>
            <Link to="/admin/leads" className="nav-item active"><FaEnvelope /> Leads</Link>
          </nav>
          <div className="admin-user">
            <button onClick={logout} className="btn btn-danger btn-block">Logout</button>
          </div>
        </aside>
        <main className="admin-main">
          <div className="admin-header">
            <h1>Leads</h1>
          </div>
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td><span className="badge">{lead.status}</span></td>
                    <td>
                      <button onClick={() => handleDelete(lead._id)} className="btn-icon btn-danger"><FaTrash /></button>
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

export default AdminLeads;
