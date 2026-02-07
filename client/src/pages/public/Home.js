import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaSearch, FaHome, FaBuilding, FaUsers, FaCheckCircle } from 'react-icons/fa';
import { propertyAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './Home.css';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState({
    location: '',
    propertyType: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchFeaturedProperties();
  }, []);

  const fetchFeaturedProperties = async () => {
    try {
      const response = await propertyAPI.getFeatured();
      setFeaturedProperties(response.data.data);
    } catch (error) {
      toast.error('Failed to load featured properties');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchQuery.location) queryParams.append('city', searchQuery.location);
    if (searchQuery.propertyType) queryParams.append('propertyType', searchQuery.propertyType);
    if (searchQuery.minPrice) queryParams.append('minPrice', searchQuery.minPrice);
    if (searchQuery.maxPrice) queryParams.append('maxPrice', searchQuery.maxPrice);
    window.location.href = `/properties?${queryParams.toString()}`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(price);
  };

  return (
    <>
      <Helmet>
        <title>RealEstate Pro - Find Your Dream Property</title>
        <meta name="description" content="Find your dream property with RealEstate Pro. Browse houses, apartments, and commercial properties across Nigeria." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">Find Your Dream Property</h1>
              <p className="hero-subtitle">
                Discover the best properties across Nigeria with our expert team
              </p>

              {/* Search Form */}
              <form className="search-form" onSubmit={handleSearch}>
                <div className="search-inputs">
                  <input
                    type="text"
                    placeholder="Location (e.g., Lagos, Abuja)"
                    value={searchQuery.location}
                    onChange={(e) => setSearchQuery({...searchQuery, location: e.target.value})}
                    className="search-input"
                  />
                  <select
                    value={searchQuery.propertyType}
                    onChange={(e) => setSearchQuery({...searchQuery, propertyType: e.target.value})}
                    className="search-select"
                  >
                    <option value="">Property Type</option>
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Land">Land</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={searchQuery.minPrice}
                    onChange={(e) => setSearchQuery({...searchQuery, minPrice: e.target.value})}
                    className="search-input"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={searchQuery.maxPrice}
                    onChange={(e) => setSearchQuery({...searchQuery, maxPrice: e.target.value})}
                    className="search-input"
                  />
                  <button type="submit" className="btn btn-primary">
                    <FaSearch /> Search
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-5">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <FaHome className="feature-icon" />
              <h3>Wide Selection</h3>
              <p>Browse thousands of properties across different locations and price ranges</p>
            </div>
            <div className="feature-card">
              <FaUsers className="feature-icon" />
              <h3>Expert Agents</h3>
              <p>Our experienced agents are ready to help you find the perfect property</p>
            </div>
            <div className="feature-card">
              <FaCheckCircle className="feature-icon" />
              <h3>Verified Listings</h3>
              <p>All properties are verified to ensure accuracy and legitimacy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured-properties py-5">
        <div className="container">
          <div className="section-header text-center">
            <h2>Featured Properties</h2>
            <p>Handpicked properties just for you</p>
          </div>

          {loading ? (
            <div className="spinner"></div>
          ) : (
            <>
              <div className="grid grid-3">
                {featuredProperties.slice(0, 6).map(property => (
                  <div key={property._id} className="card property-card">
                    <Link to={`/properties/${property._id}`}>
                      <img 
                        src={property.images[0]?.url || '/placeholder-property.jpg'} 
                        alt={property.title}
                        className="card-img"
                      />
                      <div className="property-badge">{property.status}</div>
                    </Link>
                    <div className="card-body">
                      <div className="property-price">{formatPrice(property.price)}</div>
                      <h3 className="property-title">
                        <Link to={`/properties/${property._id}`}>{property.title}</Link>
                      </h3>
                      <p className="property-location">
                        {property.location.city}, {property.location.state}
                      </p>
                      <div className="property-features">
                        <span>{property.features.bedrooms} Beds</span>
                        <span>{property.features.bathrooms} Baths</span>
                        <span>{property.features.area} {property.features.areaUnit}</span>
                      </div>
                      <Link to={`/properties/${property._id}`} className="btn btn-outline btn-block mt-2">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-4">
                <Link to="/properties" className="btn btn-primary">
                  View All Properties
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container text-center">
          <h2>Ready to Find Your Dream Home?</h2>
          <p>Contact our expert agents today</p>
          <div className="cta-buttons mt-3">
            <Link to="/properties" className="btn btn-primary">
              Browse Properties
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
