import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaHome, FaUsers, FaEnvelope, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { propertyAPI, agentAPI, leadAPI } from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({ properties: 0, agents: 0, leads: 0, newLeads: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [props, agents, leads] = await Promise.all([
        propertyAPI.getAll({ limit: 1 }),
        agentAPI.getAll({ limit: 1 }),
        leadAPI.getStats()
      ]);
      setStats({
        properties: props.data.total,
        agents: agents.data.total,
        leads: leads.data.data.totalLeads,
        newLeads: leads.data.data.newLeads
      });
    } catch (error) {
      console.error('Failed to fetch stats');
    }
  };

  return (
    <>
      <Helmet><title>Admin Dashboard - RealEstate Pro</title></Helmet>
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-brand">
            <h2>RealEstate Pro</h2>
            <p>Admin Panel</p>
          </div>
          <nav className="admin-nav">
            <Link to="/admin" className="nav-item active"><FaHome /> Dashboard</Link>
            <Link to="/admin/properties" className="nav-item"><FaHome /> Properties</Link>
            <Link to="/admin/agents" className="nav-item"><FaUsers /> Agents</Link>
            <Link to="/admin/leads" className="nav-item"><FaEnvelope /> Leads</Link>
          </nav>
          <div className="admin-user">
            <p>{user?.name}</p>
            <button onClick={logout} className="btn btn-danger btn-block"><FaSignOutAlt /> Logout</button>
          </div>
        </aside>
        <main className="admin-main">
          <div className="admin-header">
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.name}</p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Properties</h3>
              <p className="stat-number">{stats.properties}</p>
              <Link to="/admin/properties">View All →</Link>
            </div>
            <div className="stat-card">
              <h3>Agents</h3>
              <p className="stat-number">{stats.agents}</p>
              <Link to="/admin/agents">View All →</Link>
            </div>
            <div className="stat-card">
              <h3>Total Leads</h3>
              <p className="stat-number">{stats.leads}</p>
              <Link to="/admin/leads">View All →</Link>
            </div>
            <div className="stat-card highlight">
              <h3>New Leads</h3>
              <p className="stat-number">{stats.newLeads}</p>
              <Link to="/admin/leads">View All →</Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;
