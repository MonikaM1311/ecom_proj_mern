import React from 'react'
import { products } from "../utils/api"
import { Link, useNavigate } from 'react-router-dom'

export default function Products({ setCart, cart }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [priceRange, setPriceRange] = React.useState('All');
  const [sortBy, setSortBy] = React.useState('name');

  const addToCart = (item) => {
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Please login first to add items to cart!');
      navigate('/login');
      return;
    }
    setCart([...cart, item]);
  };

  const categories = ['All', 'Electronics', 'Accessories', 'Gaming', 'Photography'];
  const priceRanges = ['All', 'Under ₹5000', '₹5000-₹25000', '₹25000-₹50000', 'Above ₹50000'];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || 
      (selectedCategory === 'Electronics' && ['Laptop', 'Smartphone', 'Tablet', 'DSLR Camera'].includes(product.name)) ||
      (selectedCategory === 'Accessories' && ['Headphones', 'Power Bank', 'Bluetooth Speaker'].includes(product.name)) ||
      (selectedCategory === 'Gaming' && ['Gaming Keyboard', 'Wireless Mouse'].includes(product.name)) ||
      (selectedCategory === 'Photography' && ['DSLR Camera'].includes(product.name));
    
    const priceMatch = priceRange === 'All' ||
      (priceRange === 'Under ₹5000' && product.price < 5000) ||
      (priceRange === '₹5000-₹25000' && product.price >= 5000 && product.price <= 25000) ||
      (priceRange === '₹25000-₹50000' && product.price >= 25000 && product.price <= 50000) ||
      (priceRange === 'Above ₹50000' && product.price > 50000);
    
    return categoryMatch && priceMatch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return a.name.localeCompare(b.name);
  });

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Hero Section with Offers */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '25px',
        padding: '3rem 2rem',
        marginBottom: '3rem',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '900',
          marginBottom: '1rem',
          textShadow: '0 4px 8px rgba(0,0,0,0.3)'
        }}>🎉 MEGA SALE EVENT! 🎉</h1>
        <p style={{
          fontSize: '1.3rem',
          marginBottom: '2rem',
          opacity: '0.9'
        }}>Up to 70% OFF on Premium Electronics & Accessories</p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '1rem 1.5rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
            <div style={{ fontWeight: '700' }}>FREE SHIPPING</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>On orders above ₹2000</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '1rem 1.5rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎁</div>
            <div style={{ fontWeight: '700' }}>GIFT VOUCHERS</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>Worth ₹500 on every purchase</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '1rem 1.5rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔄</div>
            <div style={{ fontWeight: '700' }}>30-DAY RETURN</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>No questions asked</div>
          </div>
        </div>
      </div>

      {/* Flash Deals Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
          borderRadius: '20px',
          padding: '2rem',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💻</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>LAPTOP DEALS</h3>
          <p style={{ fontSize: '2rem', fontWeight: '900', margin: '0.5rem 0' }}>50% OFF</p>
          <p style={{ opacity: '0.9' }}>Starting from ₹25,000</p>
        </div>
        <div style={{
          background: 'linear-gradient(45deg, #2ed573, #1dd1a1)',
          borderRadius: '20px',
          padding: '2rem',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📱</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>SMARTPHONE FEST</h3>
          <p style={{ fontSize: '2rem', fontWeight: '900', margin: '0.5rem 0' }}>40% OFF</p>
          <p style={{ opacity: '0.9' }}>Latest 5G Models</p>
        </div>
        <div style={{
          background: 'linear-gradient(45deg, #3742fa, #2f3542)',
          borderRadius: '20px',
          padding: '2rem',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎧</div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>AUDIO BONANZA</h3>
          <p style={{ fontSize: '2rem', fontWeight: '900', margin: '0.5rem 0' }}>60% OFF</p>
          <p style={{ opacity: '0.9' }}>Premium Headphones</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '800',
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem'
        }}>🛍️ Featured Products</h2>
        <p style={{
          fontSize: '1rem',
          color: '#666',
          fontWeight: '500'
        }}>Handpicked items just for you</p>
      </div>

      {/* Filters Section */}
      <div style={{
        background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
        borderRadius: '20px',
        padding: '2rem',
        marginBottom: '3rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.8)'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>🔍 Filter & Sort</h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#2c3e50',
              marginBottom: '0.5rem'
            }}>📂 Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e9ecef',
                borderRadius: '10px',
                fontSize: '1rem',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#2c3e50',
              marginBottom: '0.5rem'
            }}>💰 Price Range</label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e9ecef',
                borderRadius: '10px',
                fontSize: '1rem',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              {priceRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#2c3e50',
              marginBottom: '0.5rem'
            }}>🔄 Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e9ecef',
                borderRadius: '10px',
                fontSize: '1rem',
                background: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
            </select>
          </div>
        </div>
        
        <div style={{
          textAlign: 'center',
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(102,126,234,0.05)',
          borderRadius: '10px'
        }}>
           <p style={{
            margin: 0,
            fontSize: '1rem',
            color: '#667eea',
            fontWeight: '600'
          }}>📊 Showing {filteredProducts.length} of {products.length} products</p>
        </div>
      </div> 

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.2rem',
        padding: '1rem'
      }}>
        {filteredProducts.map(p => (
          <div 
            key={p._id}
            style={{
              background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
              borderRadius: '15px',
              padding: '1.2rem',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              textAlign: 'center',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              border: '1px solid rgba(255,255,255,0.8)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }}
          >
            <div style={{
              position: 'relative',
              marginBottom: '1rem',
              overflow: 'hidden',
              borderRadius: '12px'
            }}>
              <img 
                src={p.image} 
                alt={p.name} 
                style={{
                  width: '100%',
                  height: '140px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
              <div style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                background: 'linear-gradient(45deg, #d5adadff, #ee5a24)',
                color: 'white',
                padding: '0.3rem 0.6rem',
                borderRadius: '15px',
                fontSize: '0.7rem',
                fontWeight: '700'
              }}>SALE</div>
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '0.3rem 0.6rem',
                borderRadius: '15px',
                fontSize: '0.7rem',
                fontWeight: '700'
              }}>-{Math.floor(Math.random() * 30 + 20)}%</div>
            </div>
            
            <h3 style={{
              color: '#2c3e50',
              margin: '0.5rem 0 0.8rem 0',
              fontSize: '1rem',
              fontWeight: '600',
              lineHeight: '1.3',
              height: '2.6rem',
              overflow: 'hidden'
            }}>{p.name}</h3>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '0.8rem'
            }}>
              <span style={{
                fontSize: '1.3rem',
                fontWeight: '800',
                background: 'linear-gradient(45deg, #2ed573, #1dd1a1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>₹{p.price}</span>
              <span style={{
                fontSize: '0.9rem',
                color: '#95a5a6',
                textDecoration: 'line-through'
              }}>₹{Math.floor(p.price * 1.3)}</span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '1rem'
            }}>
              <div style={{ color: '#ffa500', fontSize: '0.8rem' }}>⭐⭐⭐⭐⭐</div>
              <span style={{ fontSize: '0.7rem', color: '#666' }}>(4.{Math.floor(Math.random() * 9 + 1)})</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Link 
                to={`/product/${p._id}`}
                style={{
                  textDecoration: 'none',
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  color: 'white',
                  padding: '0.7rem 1rem',
                  borderRadius: '20px',
                  textAlign: 'center',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(102,126,234,0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102,126,234,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102,126,234,0.3)';
                }}
              >
                View Details
              </Link>
              <button 
                onClick={() => addToCart(p)}
                style={{
                  background: 'linear-gradient(45deg, #da8484ff, #ee5a24)',
                  color: 'white',
                  border: 'none',
                  padding: '0.7rem 1rem',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(255,107,107,0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(255,107,107,0.3)';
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