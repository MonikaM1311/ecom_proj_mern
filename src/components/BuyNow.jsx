import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../utils/api';

export default function BuyNow() {
    const {id} = useParams();
    const product = products.find(p => String(p._id) === id);

    if(!product) return <p>Product not found !</p>

  return (
    <div style={{
      maxWidth: '600px',
        margin: '0 auto',
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#f9f9f9',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#28a745', marginBottom: '20px' }}>Order Confirmed! 🎉</h2>
      
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: '200px',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '15px'
          }}
        />
        <h3 style={{ color: '#333', margin: '10px 0' }}>{product.name}</h3>
        <p style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#28a745',
          margin: '10px 0'
        }}>Rs.{product.price}</p>
      </div>
      
      <div style={{
        backgroundColor: '#e8f5e8',
        padding: '15px',
        borderRadius: '8px',
        border: '2px solid #28a745'
      }}>
        <p style={{ 
          fontSize: '18px', 
          color: '#155724',
          margin: '0',
          fontWeight: '500'
        }}>Thank you for shopping with us!</p>
        <p style={{ 
          fontSize: '14px', 
          color: '#666',
          margin: '5px 0 0 0'
        }}>Your order will be processed shortly.</p>
      </div>
    </div>
  )
}
