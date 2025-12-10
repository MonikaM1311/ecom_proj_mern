import { useEffect, useState } from 'react'
import './App.css'
import { Link, Route, Routes } from "react-router-dom"
import Products from './components/Products'
import Product from './components/Product'
import Cart from './components/Cart'
import BuyNow from './components/BuyNow'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const [cart, setCart] = useState([])
  const [user, setUser] = useState(localStorage.getItem('user'))
  
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])
  
  useEffect(() => {
    setUser(localStorage.getItem('user'))
  }, [])
  
  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('password')
    setUser(null)
    alert('Logged out successfully!')
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <header style={{
        backgroundColor: '#343a40',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <Link to="/" style={{
          textDecoration: 'none',
          color: 'white'
        }}>
          <h1 style={{
            margin: 0,
            fontSize: '1.8rem',
            fontWeight: 'bold'
          }}>🛒 Online Store</h1>
        </Link>
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          {user ? (
            <button 
              onClick={handleLogout}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '5px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer'
              }}
            >🚪 Logout</button>
          ) : (
            <Link 
              to="/login" 
              style={{
                textDecoration: 'none',
                backgroundColor: '#28a745',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >🔐 Login</Link>
          )}
          <Link 
            to="/cart" 
            style={{
              textDecoration: 'none',
              backgroundColor: '#007bff',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              fontWeight: 'bold'
            }}
          >🛍️ Cart ({cart.length})</Link>
        </div>
      </header>
      <main style={{ padding: '2rem' }}>
        <Routes>
          <Route path="/" element={<Products cart={cart} setCart={setCart}/>}/>
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={
            <ProtectedRoute>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }/>
          <Route path="/buynow/:id" element={
            <ProtectedRoute>
              <BuyNow />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}

export default App