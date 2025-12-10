
import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../utils/api';
import { Link } from 'react-router-dom';

export default function Product() {
    const {id} = useParams();
    const product = products.find(p => String(p._id) === id);
    if(!product) return <p>Product not found !</p>
  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '10px',
      padding: '2rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div 
        className="product-detail"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}
      >
        <div>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
        </div>
        
        <div>
          <h3 style={{
            fontSize: '1.8rem',
            color: '#343a40',
            marginBottom: '1rem'
          }}>{product.name}</h3>
          
          <p style={{
            fontSize: '1rem',
            color: '#666',
            lineHeight: '1.6',
            marginBottom: '1.5rem'
          }}>{product.description}</p>
          
          <p style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#28a745',
            marginBottom: '2rem'
          }}>Rs.{product.price}</p>
          
          <Link 
            to={`/shipping/${product._id}`}
            style={{
              textDecoration: 'none',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              display: 'inline-block',
              transition: 'all 0.3s',
              textAlign: 'center'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#1e7e34';
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 6px 12px rgba(40,167,69,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#28a745';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            🛍️ Buy Now
          </Link>
        </div>
      </div>
    </div>
  )
}