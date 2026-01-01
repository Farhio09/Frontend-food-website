import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css'; // Reuse styles

const Signup = () => {
    return (
        <div className="auth-page">
            <div className="auth-container glass">
                <h2>Create Account</h2>
                <p className="auth-subtitle">Join us for delicious food</p>

                <form className="auth-form">
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" placeholder="Enter your name" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Create a password" />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">Sign Up</button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
