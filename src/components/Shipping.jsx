import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Shipping() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [shippingData, setShippingData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India'
    });

    const handleInputChange = (e) => {
        setShippingData({
            ...shippingData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (Object.values(shippingData).every(field => field.trim() !== '')) {
            localStorage.setItem('shippingAddress', JSON.stringify(shippingData));
            navigate(`/buynow/${id}`);
        } else {
            alert('Please fill all fields');
        }
    };

    return (
        <div style={{
            maxWidth: '600px',
            margin: '2rem auto',
            background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
            padding: '2.5rem',
            borderRadius: '20px',
            boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem auto',
                    fontSize: '1.8rem'
                }}>🚚</div>
                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.5rem'
                }}>Shipping Address</h2>
                <p style={{ color: '#666', fontSize: '1rem' }}>Enter your delivery details</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={shippingData.fullName}
                        onChange={handleInputChange}
                        style={{
                            padding: '1rem',
                            border: '2px solid #e9ecef',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={shippingData.email}
                        onChange={handleInputChange}
                        style={{
                            padding: '1rem',
                            border: '2px solid #e9ecef',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                </div>

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={shippingData.phone}
                    onChange={handleInputChange}
                    style={{
                        padding: '1rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                />

                <textarea
                    name="address"
                    placeholder="Complete Address"
                    value={shippingData.address}
                    onChange={handleInputChange}
                    rows="3"
                    style={{
                        padding: '1rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s',
                        resize: 'vertical'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={shippingData.city}
                        onChange={handleInputChange}
                        style={{
                            padding: '1rem',
                            border: '2px solid #e9ecef',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                    <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={shippingData.state}
                        onChange={handleInputChange}
                        style={{
                            padding: '1rem',
                            border: '2px solid #e9ecef',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                    <input
                        type="text"
                        name="pincode"
                        placeholder="Pincode"
                        value={shippingData.pincode}
                        onChange={handleInputChange}
                        style={{
                            padding: '1rem',
                            border: '2px solid #e9ecef',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        background: 'linear-gradient(45deg, #28a745, #20c997)',
                        color: 'white',
                        border: 'none',
                        padding: '1.2rem',
                        borderRadius: '15px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        marginTop: '1rem',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 6px 20px rgba(40,167,69,0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(40,167,69,0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 6px 20px rgba(40,167,69,0.3)';
                    }}
                >
                    🚀 Proceed to Payment
                </button>
            </form>
        </div>
    )
}