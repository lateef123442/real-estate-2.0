import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaSearch, FaFilter } from 'react-icons/fa';
import { propertyAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './Properties.css';

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    propertyType: searchParams.get('propertyType') || '',
    status: searchParams.get('status') || '',
    city: searchParams.get('city') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0
  });

  useEffect(() => {
    fetchProperties();
  }, [pagination.page]);

  useEffect(() => {
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = { ...filters, page: pagination.page, limit: pagination.limit };
      const response = await propertyAPI.getAll(params);
      setProperties(response.data.data);
      setPagination(prev => ({
        ...prev,
        total: response.data.total,
        totalPages: response.data.totalPages
      }));
    } catch (error) {
      toast.error('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      propertyType: '',
      status: '',
      city: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: ''
    });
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
        <title>Properties - RealEstate Pro</title>
        <meta name="description" content="Browse our extensive collection of properties for sale and rent across Nigeria." />
      </Helmet>

      <div className="properties-page">
        <div className="properties-header">
          <div className="container">
            <h1>Find Your Perfect Property</h1>
            <p>Browse through {pagination.total} available properties</p>
          </div>
        </div>

        <div className="container py-4">
          <div className="properties-layout">
            {/* Filters Sidebar */}
            <aside className="filters-sidebar">
              <div className="filter-section">
                <h3><FaFilter /> Filters</h3>
                
                <div className="form-group">
                  <label className="form-label">Search</label>
                  <input
                    type="text"
                    name="search"
                    value={filters.search}
                    onChange={handleFilterChange}
                    placeholder="Search properties..."
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Property Type</label>
                  <select name="propertyType" value={filters.propertyType} onChange={handleFilterChange} className="form-control">
                    <option value="">All Types</option>
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Land">Land</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Office">Office</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select name="status" value={filters.status} onChange={handleFilterChange} className="form-control">
                    <option value="">All Status</option>
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="city"
                    value={filters.city}
                    onChange={handleFilterChange}
                    placeholder="City"
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price Range</label>
                  <div className="price-inputs">
                    <input
                      type="number"
                      name="minPrice"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      placeholder="Min"
                      className="form-control"
                    />
                    <span>to</span>
                    <input
                      type="number"
                      name="maxPrice"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      placeholder="Max"
                      className="form-control"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Bedrooms</label>
                  <select name="bedrooms" value={filters.bedrooms} onChange={handleFilterChange} className="form-control">
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Bathrooms</label>
                  <select name="bathrooms" value={filters.bathrooms} onChange={handleFilterChange} className="form-control">
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>

                <button onClick={clearFilters} className="btn btn-secondary btn-block">
                  Clear Filters
                </button>
              </div>
            </aside>

            {/* Properties Grid */}
            <div className="properties-content">
              {loading ? (
                <div className="spinner"></div>
              ) : properties.length === 0 ? (
                <div className="no-results">
                  <p>No properties found matching your criteria.</p>
                  <button onClick={clearFilters} className="btn btn-primary mt-3">Clear Filters</button>
                </div>
              ) : (
                <>
                  <div className="grid grid-3">
                    {properties.map(property => (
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

                  {/* Pagination */}
                  {pagination.totalPages > 1 && (
                    <div className="pagination">
                      <button 
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page === 1}
                        className="btn btn-secondary"
                      >
                        Previous
                      </button>
                      <span>Page {pagination.page} of {pagination.totalPages}</span>
                      <button 
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page === pagination.totalPages}
                        className="btn btn-secondary"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Properties;
