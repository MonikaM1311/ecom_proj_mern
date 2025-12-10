
import React from 'react'
import { products } from "../utils/api"
import { Link, useNavigate } from 'react-router-dom'

export default function Products({ setCart, cart }) {
  const navigate = useNavigate();

  const addToCart = (item) => {
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Please login first to add items to cart!');
      navigate('/login');
      return;
    }
    setCart([...cart, item]);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{
        textAlign: 'center',
        color: '#343a40',
        marginBottom: '2rem',
        fontSize: '2rem'
      }}>🛍️ All Products</h2>

      <div 
        className="product-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          padding: '1rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}
      >
        {products.map(p => (
          <div 
            key={p._id}
            className="product-card"
            style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              padding: '1.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'pointer',
              height: 'fit-content'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 8px 15px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }}
          >
            <img 
              src={p.image} 
              alt={p.name} 
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}
            />
            <h3 style={{
              color: '#343a40',
              margin: '0.5rem 0',
              fontSize: '1.2rem'
            }}>{p.name}</h3>
            <p style={{
              fontSize: '1.4rem',
              fontWeight: 'bold',
              color: '#28a745',
              margin: '0.5rem 0'
            }}>Rs.{p.price}</p>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <Link 
                to={`/product/${p._id}`}
                style={{
                  flex: 1,
                  textDecoration: 'none',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  padding: '0.5rem',
                  borderRadius: '5px',
                  textAlign: 'center',
                  fontSize: '0.9rem'
                }}
              >
                View Details
              </Link>
              <button 
                onClick={() => addToCart(p)}
                style={{
                  flex: 1,
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: 'bold'
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}