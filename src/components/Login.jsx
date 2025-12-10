import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
  
export default function Login({ setUser }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    const handleLogin = () => {
        if (!email || !password) {
            alert('Please enter both email and password!');
            return;
        }
        localStorage.setItem("user", email);
        localStorage.setItem("password", password);
        setUser(email);
        alert('Login successful!');
        navigate('/');
    };

    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div style={{
                maxWidth: '500px',
                width: '100%',
                background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                padding: '3rem',
                borderRadius: '25px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                border: '1px solid rgba(255,255,255,0.8)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
            }}
            >
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(45deg, #667eea, #764ba2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem auto',
                        fontSize: '2.5rem',
                        boxShadow: '0 10px 30px rgba(102,126,234,0.3)'
                    }}>🔐</div>
                    <h2 style={{
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        background: 'linear-gradient(45deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>Welcome Back</h2>
                    <p style={{
                        color: '#666',
                        fontSize: '1.1rem',
                        fontWeight: '500'
                    }}>Sign in to your account</p>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type="email" 
                            placeholder='Enter your email' 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1.2rem 1.5rem',
                                border: '2px solid #e9ecef',
                                borderRadius: '15px',
                                fontSize: '1.1rem',
                                outline: 'none',
                                transition: 'all 0.3s ease',
                                background: 'rgba(255,255,255,0.9)',
                                boxSizing: 'border-box'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.boxShadow = '0 0 0 4px rgba(102,126,234,0.1)';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e9ecef';
                                e.target.style.boxShadow = 'none';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        />
                    </div>
                    
                    <div style={{ position: 'relative' }}>
                        <input 
                            type="password" 
                            placeholder='Enter your password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1.2rem 1.5rem',
                                border: '2px solid #e9ecef',
                                borderRadius: '15px',
                                fontSize: '1.1rem',
                                outline: 'none',
                                transition: 'all 0.3s ease',
                                background: 'rgba(255,255,255,0.9)',
                                boxSizing: 'border-box'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.boxShadow = '0 0 0 4px rgba(102,126,234,0.1)';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e9ecef';
                                e.target.style.boxShadow = 'none';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        />
                    </div>
                    
                    <button 
                        onClick={handleLogin}
                        style={{
                            width: '100%',
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            color: 'white',
                            border: 'none',
                            padding: '1.2rem 1.5rem',
                            borderRadius: '15px',
                            fontSize: '1.2rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            marginTop: '1.5rem',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 8px 25px rgba(102,126,234,0.4)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-3px)';
                            e.target.style.boxShadow = '0 15px 40px rgba(102,126,234,0.6)';
                            e.target.style.background = 'linear-gradient(45deg, #5a6fd8, #6a4190)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 8px 25px rgba(102,126,234,0.4)';
                            e.target.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
                        }}
                    >
                        Sign In
                    </button>
                </div>
                
                <div style={{
                    textAlign: 'center',
                    marginTop: '2rem',
                    padding: '1.5rem',
                    background: 'rgba(102,126,234,0.05)',
                    borderRadius: '15px',
                    border: '1px solid rgba(102,126,234,0.1)'
                }}>
                    <p style={{
                        color: '#666',
                        fontSize: '0.95rem',
                        margin: 0,
                        fontWeight: '500'
                    }}>
                        📝 Demo: Use any email and password to login
                    </p>
                </div>
            </div>
        </div>
    )
}