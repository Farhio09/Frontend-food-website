import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="cart-page container empty-cart">
                <div className="glass empty-cart-content">
                    <h2>Your Cart is Empty</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <h2 className="section-title">Your <span className="text-primary">Cart</span></h2>

            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item glass">
                            <img src={item.image} alt={item.name} className="cart-item-img" />
                            <div className="cart-item-details">
                                <h3>{item.name}</h3>
                                <p className="item-price">${item.price}</p>
                            </div>
                            <div className="cart-item-actions">
                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary glass">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery Fee</span>
                        <span>$5.00</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${(cartTotal + 5).toFixed(2)}</span>
                    </div>

                    <button
                        className="btn btn-primary btn-full checkout-btn"
                        onClick={() => navigate('/checkout')}
                    >
                        Proceed to Checkout
                    </button>
                    <button
                        className="btn btn-outline btn-full"
                        onClick={clearCart}
                    >
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
