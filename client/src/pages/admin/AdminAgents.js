import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaHome, FaUsers, FaEnvelope, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { agentAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

const AdminAgents = () => {
  const { logout } = useAuth();
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const response = await agentAPI.getAll();
      setAgents(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch agents');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this agent?')) {
      try {
        await agentAPI.delete(id);
        toast.success('Agent deleted');
        fetchAgents();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <>
      <Helmet><title>Manage Agents - Admin</title></Helmet>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand"><h2>RealEstate Pro</h2><p>Admin Panel</p></div>
          <nav className="admin-nav">
            <Link to="/admin" className="nav-item"><FaHome /> Dashboard</Link>
            <Link to="/admin/properties" className="nav-item"><FaHome /> Properties</Link>
            <Link to="/admin/agents" className="nav-item active"><FaUsers /> Agents</Link>
            <Link to="/admin/leads" className="nav-item"><FaEnvelope /> Leads</Link>
          </nav>
          <div className="admin-user">
            <button onClick={logout} className="btn btn-danger btn-block">Logout</button>
          </div>
        </aside>
        <main className="admin-main">
          <div className="admin-header">
            <h1>Agents</h1>
          </div>
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Specialization</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {agents.map(agent => (
                  <tr key={agent._id}>
                    <td>{agent.name}</td>
                    <td>{agent.email}</td>
                    <td>{agent.phone}</td>
                    <td>{agent.specialization}</td>
                    <td>
                      <button onClick={() => handleDelete(agent._id)} className="btn-icon btn-danger"><FaTrash /></button>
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

export default AdminAgents;
