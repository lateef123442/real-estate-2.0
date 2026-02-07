import React from 'react';
import { Helmet } from 'react-helmet';
import { FaCheckCircle, FaUsers, FaHome, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - RealEstate Pro</title>
        <meta name="description" content="Learn about RealEstate Pro - Nigeria's leading property platform connecting buyers, sellers, and renters." />
      </Helmet>

      <div className="about-page">
        <div className="page-header">
          <div className="container">
            <h1>About RealEstate Pro</h1>
            <p>Your trusted partner in finding the perfect property</p>
          </div>
        </div>

        <div className="container py-5">
          <div className="about-content">
            <section className="about-section">
              <h2>Who We Are</h2>
              <p>
                RealEstate Pro is Nigeria's leading property platform, dedicated to making property
                transactions seamless and transparent. Since our inception in 2020, we have helped
                thousands of clients find their dream homes and investment properties across Nigeria.
              </p>
              <p>
                With a team of experienced real estate professionals and a commitment to excellence,
                we provide comprehensive property solutions for buying, selling, and renting residential
                and commercial properties.
              </p>
            </section>

            <section className="about-section">
              <h2>Our Mission</h2>
              <p>
                To revolutionize the Nigerian real estate market by providing transparent, efficient,
                and accessible property solutions that empower our clients to make informed decisions.
              </p>
            </section>

            <section className="about-section">
              <h2>Our Vision</h2>
              <p>
                To become Africa's most trusted and innovative real estate platform, setting new
                standards for customer service and property transactions across the continent.
              </p>
            </section>

            <section className="stats-section">
              <div className="grid grid-4">
                <div className="stat-card">
                  <FaHome className="stat-icon" />
                  <h3>1000+</h3>
                  <p>Properties Listed</p>
                </div>
                <div className="stat-card">
                  <FaUsers className="stat-icon" />
                  <h3>500+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className="stat-card">
                  <FaCheckCircle className="stat-icon" />
                  <h3>300+</h3>
                  <p>Successful Deals</p>
                </div>
                <div className="stat-card">
                  <FaAward className="stat-icon" />
                  <h3>10+</h3>
                  <p>Years Experience</p>
                </div>
              </div>
            </section>

            <section className="about-section">
              <h2>Why Choose Us</h2>
              <div className="grid grid-3 mt-3">
                <div className="feature-box">
                  <h3>Expert Team</h3>
                  <p>Our certified agents have deep knowledge of the Nigerian property market.</p>
                </div>
                <div className="feature-box">
                  <h3>Verified Listings</h3>
                  <p>All properties are thoroughly verified to ensure authenticity and accuracy.</p>
                </div>
                <div className="feature-box">
                  <h3>Transparent Process</h3>
                  <p>No hidden fees or surprises. We believe in complete transparency.</p>
                </div>
                <div className="feature-box">
                  <h3>Wide Selection</h3>
                  <p>Access thousands of properties across different locations and price ranges.</p>
                </div>
                <div className="feature-box">
                  <h3>Personalized Service</h3>
                  <p>Dedicated agents to guide you through every step of your property journey.</p>
                </div>
                <div className="feature-box">
                  <h3>After-Sales Support</h3>
                  <p>Our commitment continues even after the deal is closed.</p>
                </div>
              </div>
            </section>

            <section className="about-section">
              <h2>Our Values</h2>
              <ul className="values-list">
                <li><FaCheckCircle /> <strong>Integrity:</strong> We uphold the highest ethical standards in all our dealings.</li>
                <li><FaCheckCircle /> <strong>Excellence:</strong> We strive for excellence in every service we provide.</li>
                <li><FaCheckCircle /> <strong>Customer Focus:</strong> Our clients' needs always come first.</li>
                <li><FaCheckCircle /> <strong>Innovation:</strong> We embrace technology to improve our services.</li>
                <li><FaCheckCircle /> <strong>Trust:</strong> We build lasting relationships based on trust and reliability.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
