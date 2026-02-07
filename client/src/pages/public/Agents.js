import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { agentAPI } from '../../services/api';
import { toast } from 'react-toastify';

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const response = await agentAPI.getAll({ isActive: true });
      setAgents(response.data.data);
    } catch (error) {
      toast.error('Failed to load agents');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="spinner"></div>;

  return (
    <>
      <Helmet>
        <title>Our Agents - RealEstate Pro</title>
        <meta name="description" content="Meet our experienced real estate agents ready to help you find your perfect property." />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>Our Agents</h1>
          <p>Meet our team of experienced real estate professionals</p>
        </div>
      </div>

      <div className="container py-5">
        <div className="grid grid-3">
          {agents.map(agent => (
            <div key={agent._id} className="card">
              <img src={agent.photo || '/default-avatar.png'} alt={agent.name} className="card-img" />
              <div className="card-body">
                <h3 className="card-title">{agent.name}</h3>
                <p className="card-text">{agent.specialization}</p>
                <p className="card-text">{agent.bio?.substring(0, 100)}...</p>
                <div style={{marginTop: '1rem'}}>
                  <p><FaPhone /> {agent.phone}</p>
                  <p><FaEnvelope /> {agent.email}</p>
                </div>
                <Link to={`/agents/${agent._id}`} className="btn btn-primary btn-block mt-2">
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Agents;
