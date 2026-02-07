import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { agentAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AgentDetail = () => {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgent();
  }, [id]);

  const fetchAgent = async () => {
    try {
      const response = await agentAPI.getOne(id);
      setAgent(response.data.data.agent);
      setProperties(response.data.data.properties);
    } catch (error) {
      toast.error('Failed to load agent details');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  };

  if (loading) return <div className="spinner"></div>;
  if (!agent) return <div className="container py-5 text-center"><h2>Agent not found</h2></div>;

  return (
    <>
      <Helmet>
        <title>{agent.name} - RealEstate Pro</title>
        <meta name="description" content={agent.bio} />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>{agent.name}</h1>
          <p>{agent.specialization}</p>
        </div>
      </div>

      <div className="container py-5">
        <div className="grid grid-2">
          <div>
            <img src={agent.photo || '/default-avatar.png'} alt={agent.name} style={{width: '100%', borderRadius: '8px'}} />
          </div>
          <div>
            <h2>About {agent.name}</h2>
            <p>{agent.bio}</p>
            <div style={{marginTop: '2rem'}}>
              <p><strong>Experience:</strong> {agent.experience} years</p>
              <p><strong>Properties Sold:</strong> {agent.propertiesSold}</p>
            </div>
            <div style={{marginTop: '2rem'}}>
              <a href={`tel:${agent.phone}`} className="btn btn-outline btn-block"><FaPhone /> {agent.phone}</a>
              <a href={`mailto:${agent.email}`} className="btn btn-outline btn-block mt-2"><FaEnvelope /> {agent.email}</a>
              {agent.whatsapp && (
                <a href={`https://wa.me/${agent.whatsapp}`} className="btn btn-success btn-block mt-2" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        <h2 className="mt-5 mb-3">Properties by {agent.name}</h2>
        <div className="grid grid-3">
          {properties.map(property => (
            <div key={property._id} className="card">
              <Link to={`/properties/${property._id}`}>
                <img src={property.images[0]?.url || '/placeholder-property.jpg'} alt={property.title} className="card-img" />
              </Link>
              <div className="card-body">
                <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-color)'}}>{formatPrice(property.price)}</div>
                <h3><Link to={`/properties/${property._id}`}>{property.title}</Link></h3>
                <p>{property.location.city}, {property.location.state}</p>
                <Link to={`/properties/${property._id}`} className="btn btn-outline btn-block">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AgentDetail;
