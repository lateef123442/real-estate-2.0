import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaBed, FaBath, FaRuler, FaCar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaHeart, FaShare } from 'react-icons/fa';
import { propertyAPI, leadAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './PropertyDetail.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await propertyAPI.getOne(id);
      setProperty(response.data.data);
    } catch (error) {
      toast.error('Failed to load property details');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(price);
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    try {
      await leadAPI.create({
        ...inquiryData,
        propertyInterest: property._id,
        leadType: 'Property Inquiry',
        source: 'Website'
      });
      toast.success('Inquiry sent successfully! We will contact you soon.');
      setShowInquiryForm(false);
      setInquiryData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Failed to send inquiry. Please try again.');
    }
  };

  const handleWhatsApp = () => {
    const phone = property.agent.whatsapp || property.agent.phone.replace(/\s/g, '');
    const message = `Hi, I'm interested in: ${property.title}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (!property) {
    return (
      <div className="container py-5 text-center">
        <h2>Property not found</h2>
        <Link to="/properties" className="btn btn-primary mt-3">Back to Properties</Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{property.title} - RealEstate Pro</title>
        <meta name="description" content={property.description.substring(0, 160)} />
      </Helmet>

      <div className="property-detail">
        {/* Image Gallery */}
        <div className="property-gallery">
          <div className="main-image">
            <img 
              src={property.images[selectedImage]?.url || '/placeholder-property.jpg'} 
              alt={property.title}
            />
            <div className="image-actions">
              <button onClick={handleShare} className="action-btn">
                <FaShare /> Share
              </button>
              <button className="action-btn">
                <FaHeart /> Save
              </button>
            </div>
          </div>
          <div className="thumbnail-gallery">
            {property.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={`View ${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="container py-4">
          <div className="property-layout">
            {/* Main Content */}
            <div className="property-main">
              <div className="property-header">
                <div>
                  <h1>{property.title}</h1>
                  <p className="property-location">
                    <FaMapMarkerAlt /> {property.location.address}, {property.location.city}, {property.location.state}
                  </p>
                </div>
                <div className="property-price-badge">
                  <div className="price">{formatPrice(property.price)}</div>
                  <div className="status">{property.status}</div>
                </div>
              </div>

              {/* Key Features */}
              <div className="property-features-grid">
                <div className="feature-item">
                  <FaBed />
                  <span>{property.features.bedrooms} Bedrooms</span>
                </div>
                <div className="feature-item">
                  <FaBath />
                  <span>{property.features.bathrooms} Bathrooms</span>
                </div>
                <div className="feature-item">
                  <FaRuler />
                  <span>{property.features.area} {property.features.areaUnit}</span>
                </div>
                <div className="feature-item">
                  <FaCar />
                  <span>{property.features.parking} Parking</span>
                </div>
              </div>

              {/* Description */}
              <div className="property-section">
                <h2>Description</h2>
                <p>{property.description}</p>
              </div>

              {/* Property Details */}
              <div className="property-section">
                <h2>Property Details</h2>
                <div className="details-grid">
                  <div className="detail-item">
                    <strong>Property Type:</strong>
                    <span>{property.propertyType}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Status:</strong>
                    <span>{property.status}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Bedrooms:</strong>
                    <span>{property.features.bedrooms}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Bathrooms:</strong>
                    <span>{property.features.bathrooms}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Area:</strong>
                    <span>{property.features.area} {property.features.areaUnit}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Parking:</strong>
                    <span>{property.features.parking} spaces</span>
                  </div>
                  {property.features.yearBuilt && (
                    <div className="detail-item">
                      <strong>Year Built:</strong>
                      <span>{property.features.yearBuilt}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="property-section">
                  <h2>Amenities</h2>
                  <div className="amenities-list">
                    {property.amenities.map((amenity, index) => (
                      <span key={index} className="amenity-tag">{amenity}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="property-section">
                <h2>Location</h2>
                <p><strong>Address:</strong> {property.location.address}</p>
                <p><strong>City:</strong> {property.location.city}</p>
                <p><strong>State:</strong> {property.location.state}</p>
                {property.location.zipCode && (
                  <p><strong>Zip Code:</strong> {property.location.zipCode}</p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="property-sidebar">
              {/* Agent Card */}
              <div className="agent-card card">
                <h3>Contact Agent</h3>
                <div className="agent-info">
                  <img 
                    src={property.agent.photo || '/default-avatar.png'} 
                    alt={property.agent.name}
                    className="agent-photo"
                  />
                  <div>
                    <h4>{property.agent.name}</h4>
                    <p className="agent-specialization">{property.agent.specialization}</p>
                  </div>
                </div>
                
                <div className="agent-bio">
                  <p>{property.agent.bio}</p>
                </div>

                <div className="agent-contact">
                  <a href={`tel:${property.agent.phone}`} className="btn btn-outline btn-block">
                    <FaPhone /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="btn btn-outline btn-block">
                    <FaEnvelope /> Email Agent
                  </a>
                  <button onClick={handleWhatsApp} className="btn btn-success btn-block">
                    <FaWhatsapp /> WhatsApp
                  </button>
                </div>

                <Link to={`/agents/${property.agent._id}`} className="view-profile">
                  View Full Profile →
                </Link>
              </div>

              {/* Inquiry Form */}
              <div className="inquiry-card card">
                <h3>Request Information</h3>
                {!showInquiryForm ? (
                  <button 
                    onClick={() => setShowInquiryForm(true)} 
                    className="btn btn-primary btn-block"
                  >
                    Send Inquiry
                  </button>
                ) : (
                  <form onSubmit={handleInquirySubmit}>
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={inquiryData.name}
                        onChange={(e) => setInquiryData({...inquiryData, name: e.target.value})}
                        required
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={inquiryData.email}
                        onChange={(e) => setInquiryData({...inquiryData, email: e.target.value})}
                        required
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="tel"
                        placeholder="Your Phone"
                        value={inquiryData.phone}
                        onChange={(e) => setInquiryData({...inquiryData, phone: e.target.value})}
                        required
                        className="form-control"
                      />
                    </div>
                    <div className="form-group">
                      <textarea
                        placeholder="Your Message"
                        value={inquiryData.message}
                        onChange={(e) => setInquiryData({...inquiryData, message: e.target.value})}
                        rows="4"
                        className="form-control"
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">
                      Send Inquiry
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setShowInquiryForm(false)}
                      className="btn btn-secondary btn-block mt-2"
                    >
                      Cancel
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyDetail;
