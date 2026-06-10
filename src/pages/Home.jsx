import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import './Home.css';

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    price: 398.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    title: 'Apple Watch Series 9 (GPS, 41mm)',
    price: 399.00,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    title: 'Minimalist Ceramic Coffee Mug',
    price: 24.00,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 4,
    title: 'Premium Leather Weekend Duffel Bag',
    price: 185.00,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 5,
    title: 'Ergonomic Desk Chair with Lumbar Support',
    price: 299.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 6,
    title: 'Mechanical Keyboard with RGB Lighting',
    price: 129.50,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600'
  }
];

const Home = () => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  return (
    <div className="home-page">
      <HeroSection />
      
      <section id="products" className="products-section container">
        <div className="section-header">
          <h2 className="section-title">Trending Now</h2>
          <p className="section-subtitle">Discover our most popular premium selections.</p>
        </div>
        
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
