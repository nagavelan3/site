import React from 'react';
import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <div className="hero">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover the <span className="text-gradient">Future</span> of Shopping
          </h1>
          <p className="hero-subtitle">
            Experience premium quality products with an unmatched aesthetic. Elevate your lifestyle today.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn-primary">
              Shop Now <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="glass hero-glass-card">
            <img 
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Headphones" 
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
