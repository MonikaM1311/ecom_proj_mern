import React, { useEffect, useState } from 'react'
import { Link, Route, Routes } from "react-router-dom"
import Products from './components/Products'
import Product from './components/Product'
import Cart from './components/Cart'
import BuyNow from './components/BuyNow'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Shipping from './components/Shipping'
import AIAssistant from './components/AIAssistant'

function App() {
  const [cart, setCart] = useState([])
  const [user, setUser] = useState(null)
  
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])
  
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    setUser(storedUser)
  }, [])
  
  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('password')
    setUser(null)
    alert('Logged out successfully!')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header style={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <Link to="/" style={{
          textDecoration: 'none',
          color: 'white'
        }}>
          <h1 style={{
            margin: 0,
            fontSize: '1.8rem',
            fontWeight: 'bold'
          }}>🛒 Buy And Sell </h1>
        </Link>
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          alignItems: 'center'
        }}>
          {user ? (
            <button 
              onClick={handleLogout}
              style={{
                background: 'linear-gradient(45deg, #ff4757, #ff3742)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '25px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(255,71,87,0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 8px 25px rgba(255,71,87,0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(255,71,87,0.4)';
              }}
            >🚪 Logout</button>
          ) : (
            <Link 
              to="/login" 
              style={{
                textDecoration: 'none',
                background: 'linear-gradient(45deg, #2ed573, #1dd1a1)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '25px',
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(46,213,115,0.4)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 8px 25px rgba(46,213,115,0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(46,213,115,0.4)';
              }}
            >🔐 Login</Link>
          )}
          <Link 
            to="/cart" 
            style={{
              textDecoration: 'none',
              background: 'linear-gradient(45deg, #3742fa, #2f3542)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '25px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(55,66,250,0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 8px 25px rgba(55,66,250,0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(55,66,250,0.4)';
            }}
          >🛍️ Cart ({cart.length})</Link>
        </div>
      </header>
      <main style={{ 
        padding: '3rem 2rem',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: 'calc(100vh - 200px)'
      }}>
        <Routes>
          <Route path="/" element={<Products cart={cart} setCart={setCart}/>}/>
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={
            <ProtectedRoute>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }/>
          <Route path="/shipping/:id" element={
            <ProtectedRoute>
              <Shipping />
            </ProtectedRoute>
          } />
          <Route path="/buynow/:id" element={
            <ProtectedRoute>
              <BuyNow />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<Login setUser={setUser} />} />
        </Routes>
      </main>
      
      <footer style={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        color: 'white',
        padding: '3rem 2rem 2rem 2rem',
        marginTop: 'auto'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '1rem',
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>🛒BuyAndSell</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
              Your premium destination for quality products. 
              Shop with confidence and enjoy our exceptional service.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#4ecdc4' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/" style={{
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#4ecdc4';
                e.target.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = 'rgba(255,255,255,0.8)';
                e.target.style.transform = 'translateX(0)';
              }}
              >Home</Link>
              <Link to="/cart" style={{
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#4ecdc4';
                e.target.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = 'rgba(255,255,255,0.8)';
                e.target.style.transform = 'translateX(0)';
              }}
              >Cart</Link>
            </div>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#4ecdc4' }}>Contact Info</h4>
            <div style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.8' }}>
              <p>📞 +91 7200611502</p>
              <p>✉️ info@buyandsell.com</p>
              <p>📍 123 Commerce St, Chennai</p>
            </div>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.2)',
          marginTop: '2rem',
          paddingTop: '1rem',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.6)'
        }}>
          <p>© 2025 BuyAndSell. All rights reserved.</p>
        </div>
      </footer>
      <AIAssistant />
    </div>
  )
}

export default App