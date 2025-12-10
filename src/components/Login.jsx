import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
  
export default function Login() {
    const [email,setEmail] =useState("");
    const [password,setPassword] =useState("");
    const navigate = useNavigate();
    const handleLogin = () => {
        if (!email || !password) {
            alert('Please enter both email and password!');
            return;
        }
        localStorage.setItem("user", email);
        localStorage.setItem("password", password);
        alert('Login successful!');
        window.location.href = '/';
    };
  return (
    <div 
      className="login-container"
      style={{
        maxWidth: '400px',
        margin: '2rem auto',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s, box-shadow 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      }}
    >
      <h2 style={{
        textAlign: 'center',
        color: '#343a40',
        marginBottom: '2rem',
        fontSize: '1.8rem'
      }}>🔐 Login</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="email" 
          placeholder='Enter Email' 
          onChange={(e)=>setEmail(e.target.value)}
          style={{
            padding: '0.75rem',
            border: '2px solid #e9ecef',
            borderRadius: '5px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#007bff'}
          onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
        />
        <input 
          type="password" 
          placeholder='Password'
          onChange={(e)=>setPassword(e.target.value)}
          style={{
            padding: '0.75rem',
            border: '2px solid #e9ecef',
            borderRadius: '5px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#007bff'}
          onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
        />
        <button 
          onClick={handleLogin}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '0.75rem',
            borderRadius: '5px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '1rem',
            transition: 'all 0.3s',
            width: '100%'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#0056b3';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 8px rgba(0,123,255,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#007bff';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >Login</button>
      </div>
    </div>
  )
}
