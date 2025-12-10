
import React from 'react'

export default function Cart({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center',
          color: '#343a40',
          marginBottom: '2rem',
          fontSize: '2rem'
        }}>🛍️ Shopping Cart</h2>
        <div style={{
          textAlign: 'center',
          backgroundColor: 'white',
          padding: '3rem',
          borderRadius: '10px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '1.2rem',
            color: '#666',
            margin: 0
          }}>Your cart is empty 😢</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{
        textAlign: 'center',
        color: '#343a40',
        marginBottom: '2rem',
        fontSize: '2rem'
      }}>🛍️ Shopping Cart</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cart.map((item, index) => (
          <div 
            key={`${item._id}-${index}`}
            className="cart-item"
            style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              padding: '1.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              transition: 'all 0.3s',
              flexWrap: 'wrap'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }}
          >
            <img 
              src={item.image} 
              alt={item.name} 
              style={{
                width: '100px',
                height: '100px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{
                color: '#343a40',
                margin: '0 0 0.5rem 0',
                fontSize: '1.2rem'
              }}>{item.name}</h3>
              <p style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                color: '#28a745',
                margin: 0
              }}>Rs.{item.price}</p>
            </div>
            <button 
              onClick={() => removeFromCart(item._id)}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 8px rgba(220,53,69,0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Remove
            </button>
          </div>
        ))}
        
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px',
          textAlign: 'center',
          marginTop: '1rem'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#343a40',
            margin: 0
          }}>Total: Rs.{getTotalPrice()}</h3>
        </div>
      </div>
    </div>
  )
}

