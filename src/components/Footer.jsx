import React from 'react';
import { ShoppingBag, Mail, MessageCircle, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <ShoppingBag className="logo-icon" />
            <span className="text-gradient">Lumina</span>
          </div>
          <p className="footer-desc">
            Redefining the standard of premium e-commerce experiences.
          </p>
        </div>
        
        <div className="footer-links-group">
          <h4>Shop</h4>
          <ul>
            <li><a href="#">All Products</a></li>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Featured</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Support</h4>
          <ul>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#" aria-label="Contact"><Mail size={20} /></a>
            <a href="#" aria-label="Community"><MessageCircle size={20} /></a>
            <a href="#" aria-label="Website"><Globe size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Lumina. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
