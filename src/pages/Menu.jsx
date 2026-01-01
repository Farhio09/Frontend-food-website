import React from 'react';
import { useCart } from '../context/CartContext';
import './Menu.css';

const MENU_ITEMS = [
    {
        id: 1,
        name: 'Classic Burger',
        description: 'Juicy beef patty with cheddar, lettuce, tomato, and our secret sauce.',
        price: 12.99,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: 2,
        name: 'Truffle Mushroom Burger',
        description: 'Premium beef with truffle mayo, sautéed mushrooms, and swiss cheese.',
        price: 15.99,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: 3,
        name: 'Margherita Pizza',
        description: 'Fresh basil, mozzarella di bufala, and san marzano tomato sauce.',
        price: 14.99,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: 4,
        name: 'Pepperoni Feast',
        description: 'Double pepperoni with extra mozzarella cheese.',
        price: 16.99,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: 5,
        name: 'Dragon Roll',
        description: 'Shrimp tempura, avocado, cucumber, topped with eel and unagi sauce.',
        price: 18.99,
        category: 'Sushi',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: 6,
        name: 'Spicy Tuna Roll',
        description: 'Fresh tuna mixed with spicy mayo and cucumber.',
        price: 13.99,
        category: 'Sushi',
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
];

const Menu = () => {
    const { addToCart } = useCart();

    return (
        <div className="menu-page container">
            <h2 className="section-title">Our <span className="text-primary">Menu</span></h2>

            <div className="menu-grid">
                {MENU_ITEMS.map(item => (
                    <div key={item.id} className="menu-card glass">
                        <div className="menu-img-container">
                            <img src={item.image} alt={item.name} className="menu-img" />
                            <span className="category-tag">{item.category}</span>
                        </div>
                        <div className="menu-content">
                            <div className="menu-header">
                                <h3>{item.name}</h3>
                                <span className="price">${item.price}</span>
                            </div>
                            <p className="description">{item.description}</p>
                            <button
                                className="btn btn-primary btn-full"
                                onClick={() => addToCart(item)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
