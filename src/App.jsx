/* import './App.css'
import {Link, Route, Routes} from "react-router-dom";
import Products from './components/Products';
import Product from './components/Product';
import { useState } from 'react';
import { useEffect } from 'react';

function App() {

  const [cart,setCart]= useState([]);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  },[cart]);
  
  return (
    <>
     <div >
      <header>
      <Link to="/"><h1> MERN Ecommerce Project</h1></Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Products cart={cart} setCart={setCart} />}/>
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </main>
     </div>
    </>
  )
}

export default App */

import { use, useEffect, useState } from 'react'

import './App.css'
import {Link, Route, Routes} from "react-router-dom";
import Products from './components/Products';
import Product from './components/Product';
import Cart from './components/Cart';
import BuyNow from './components/BuyNow';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const[cart,setCart]=useState([]);
  const[user,setUser]=useState(localStorage.getItem('user'));
  
  useEffect(()=>{
    localStorage.setItem("cart",JSON.stringify(cart));
  },[cart]);
  
  useEffect(()=>{
    setUser(localStorage.getItem('user'));
  },[]);
  
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('password');
    setUser(null);
    alert('Logged out successfully!');
  };
  return (
    <>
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
                textDecoration: 'none',
                backgroundColor: '#dc3545',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '5px',
                fontWeight: 'bold',
                transition: 'all 0.3s',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#c82333';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc3545';
                e.target.style.transform = 'translateY(0)';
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
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#1e7e34';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#28a745';
                e.target.style.transform = 'translateY(0)';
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
              fontWeight: 'bold',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#0056b3';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#007bff';
              e.target.style.transform = 'translateY(0)';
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
    </>
  )
}

export default App