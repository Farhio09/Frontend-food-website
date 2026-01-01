import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const heroImage = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-bg">
                    <img src={heroImage} alt="Delicious Food" />
                    <div className="overlay"></div>
                </div>

                <div className="container hero-content">
                    <h1 className="hero-title">
                        Taste the <span className="text-primary">Extraordinary</span>
                    </h1>
                    <p className="hero-subtitle">
                        Premium ingredients, masterfully crafted. Delivered to your doorstep in minutes.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/menu" className="btn btn-primary btn-lg">Order Now</Link>
                        <Link to="/menu" className="btn btn-outline btn-lg">View Menu</Link>
                    </div>
                </div>
            </section>

            <section className="features-section container">
                <div className="feature-card glass">
                    <h3>Fast Delivery</h3>
                    <p>Hot and fresh food delivered in under 30 minutes.</p>
                </div>
                <div className="feature-card glass">
                    <h3>Fresh Ingredients</h3>
                    <p>We use only the finest, locally sourced ingredients.</p>
                </div>
                <div className="feature-card glass">
                    <h3>Master Chefs</h3>
                    <p>Dishes crafted by award-winning culinary experts.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
