import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, setCartItems } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    // Note: setCartItems needs to be exported from context if we want to clear it here,
    // For this mock, we just show success.
  };

  if (isSuccess) {
    return (
      <div className="checkout-page success-container">
        <div className="glass success-card">
          <CheckCircle size={64} className="text-gradient success-icon" />
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with Lumina. Your premium items are on their way.</p>
          <Link to="/" className="btn-primary mt-6">Return to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page container">
      <h1 className="checkout-title">Checkout</h1>
      
      <div className="checkout-content">
        <div className="checkout-form glass">
          <h2>Shipping Information</h2>
          <form onSubmit={handleCheckout}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label>Shipping Address</label>
              <input type="text" required placeholder="123 Premium St." />
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label>City</label>
                <input type="text" required placeholder="New York" />
              </div>
              <div className="form-group half">
                <label>Zip Code</label>
                <input type="text" required placeholder="10001" />
              </div>
            </div>
            
            <h2 className="mt-6">Payment Method</h2>
            <div className="form-group">
              <label>Card Number</label>
              <input type="text" required placeholder="0000 0000 0000 0000" />
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label>Expiry Date</label>
                <input type="text" required placeholder="MM/YY" />
              </div>
              <div className="form-group half">
                <label>CVV</label>
                <input type="text" required placeholder="123" />
              </div>
            </div>

            <button type="submit" className="btn-primary submit-btn">
              Pay ${cartTotal.toFixed(2)}
            </button>
          </form>
        </div>

        <div className="checkout-summary glass">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-info">
                  <span className="summary-item-title">{item.title}</span>
                  <span className="summary-item-qty">x{item.quantity}</span>
                </div>
                <span className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span className="text-gradient">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
