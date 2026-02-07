import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FaHome, FaKey, FaSearch, FaHandshake, FaFileContract, FaChartLine } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaSearch />,
      title: 'Property Search',
      description: 'Find your perfect property from our extensive database. Use advanced filters to narrow down your search by location, price, type, and features.',
      features: ['Advanced search filters', 'Personalized recommendations', 'Virtual tours', 'Neighborhood insights']
    },
    {
      icon: <FaHome />,
      title: 'Property Sales',
      description: 'Selling your property? We provide comprehensive marketing and sales support to get the best value for your property.',
      features: ['Professional photography', 'Market analysis', 'Pricing strategy', 'Negotiation support']
    },
    {
      icon: <FaKey />,
      title: 'Property Rentals',
      description: 'Looking for a rental property or want to rent out your property? We handle all aspects of rental management.',
      features: ['Tenant screening', 'Lease agreements', 'Rent collection', 'Property maintenance']
    },
    {
      icon: <FaHandshake />,
      title: 'Buyer Representation',
      description: 'Let our expert agents represent you in property purchases. We negotiate on your behalf to secure the best deals.',
      features: ['Property tours', 'Due diligence', 'Price negotiation', 'Transaction management']
    },
    {
      icon: <FaFileContract />,
      title: 'Legal Documentation',
      description: 'Navigate the complexities of property documentation with our legal support services.',
      features: ['Title verification', 'Contract review', 'Transfer documentation', 'Legal compliance']
    },
    {
      icon: <FaChartLine />,
      title: 'Investment Consulting',
      description: 'Make informed investment decisions with our market insights and property investment advice.',
      features: ['Market analysis', 'ROI projections', 'Portfolio management', 'Investment strategies']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - RealEstate Pro</title>
        <meta name="description" content="Explore our comprehensive real estate services including property search, sales, rentals, and investment consulting." />
      </Helmet>

      <div className="services-page">
        <div className="page-header">
          <div className="container">
            <h1>Our Services</h1>
            <p>Comprehensive real estate solutions tailored to your needs</p>
          </div>
        </div>

        <div className="container py-5">
          <div className="services-intro">
            <h2>What We Offer</h2>
            <p>
              At RealEstate Pro, we provide end-to-end real estate services designed to make your
              property journey smooth and successful. Whether you're buying, selling, renting, or investing,
              our expert team is here to assist you every step of the way.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="cta-section">
            <h2>Ready to Get Started?</h2>
            <p>Let us help you achieve your real estate goals</p>
            <div className="cta-buttons">
              <Link to="/properties" className="btn btn-primary">Browse Properties</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
