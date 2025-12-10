import React, { useState } from 'react'

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hi! I\'m your shopping assistant. How can I help you today?' }
    ]);
    const [inputMessage, setInputMessage] = useState('');

    const predefinedResponses = {
        'hello': 'Hello! Welcome to our store. How can I assist you with your shopping today?',
        'hi': 'Hi there! I\'m here to help you find the perfect products. What are you looking for?',
        'help': 'I can help you with:\n• Product recommendations\n• Order tracking\n• Shipping information\n• Return policy\n• Technical support',
        'products': 'We have amazing products including laptops, smartphones, headphones, and more! What category interests you?',
        'laptop': 'Our laptops start from ₹25,000 with great features like high performance processors and long battery life. Check out our laptop deals!',
        'smartphone': 'We have the latest 5G smartphones with amazing cameras and performance. Prices start from ₹15,000. Want to see our smartphone collection?',
        'headphones': 'Our premium headphones offer noise cancellation and superior sound quality. Perfect for music lovers! Prices start from ₹1,500.',
        'shipping': 'We offer FREE shipping on orders above ₹2,000! Standard delivery takes 3-5 business days.',
        'return': 'We have a hassle-free 30-day return policy. No questions asked!',
        'payment': 'We accept all major credit cards, debit cards, UPI, and cash on delivery.',
        'offers': 'Current offers: Up to 70% OFF on electronics, FREE shipping above ₹2,000, and gift vouchers worth ₹500!',
        'contact': 'You can reach us at:\n📞 +1 (555) 123-4567\n✉️ info@onlinestore.com\n📍 123 Commerce St, City'
    };

    const handleSendMessage = () => {
        if (inputMessage.trim() === '') return;

        const userMessage = { type: 'user', text: inputMessage };
        setMessages(prev => [...prev, userMessage]);

        // Simple AI response logic
        setTimeout(() => {
            const lowerInput = inputMessage.toLowerCase();
            let botResponse = 'I understand you\'re asking about "' + inputMessage + '". Let me help you with that! For specific product details, please browse our catalog or contact our support team.';

            // Check for predefined responses
            for (const [key, response] of Object.entries(predefinedResponses)) {
                if (lowerInput.includes(key)) {
                    botResponse = response;
                    break;
                }
            }

            const botMessage = { type: 'bot', text: botResponse };
            setMessages(prev => [...prev, botMessage]);
        }, 1000);

        setInputMessage('');
    };

    const quickQuestions = [
        'Show me laptops',
        'Shipping info',
        'Current offers',
        'Return policy',
        'Contact support'
    ];

    return (
        <>
            {/* AI Assistant Button */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 8px 25px rgba(102,126,234,0.4)',
                    transition: 'all 0.3s ease',
                    zIndex: 1000,
                    fontSize: '1.5rem'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                    e.target.style.boxShadow = '0 12px 35px rgba(102,126,234,0.6)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102,126,234,0.4)';
                }}
            >
                {isOpen ? '✕' : '🤖'}
            </div>

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '90px',
                    right: '20px',
                    width: '350px',
                    height: '500px',
                    background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
                    borderRadius: '20px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden'
                }}>
                    {/* Header */}
                    <div style={{
                        background: 'linear-gradient(45deg, #667eea, #764ba2)',
                        color: 'white',
                        padding: '1rem',
                        textAlign: 'center',
                        fontWeight: '700'
                    }}>
                        🤖 AI Shopping Assistant
                    </div>

                    {/* Messages */}
                    <div style={{
                        flex: 1,
                        padding: '1rem',
                        overflowY: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.8rem'
                    }}>
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                style={{
                                    alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start',
                                    background: message.type === 'user' 
                                        ? 'linear-gradient(45deg, #667eea, #764ba2)' 
                                        : '#f1f3f4',
                                    color: message.type === 'user' ? 'white' : '#333',
                                    padding: '0.8rem',
                                    borderRadius: '15px',
                                    maxWidth: '80%',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.4',
                                    whiteSpace: 'pre-line'
                                }}
                            >
                                {message.text}
                            </div>
                        ))}
                    </div>

                    {/* Quick Questions */}
                    <div style={{
                        padding: '0.5rem 1rem',
                        display: 'flex',
                        gap: '0.5rem',
                        flexWrap: 'wrap'
                    }}>
                        {quickQuestions.map((question, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setInputMessage(question);
                                    setTimeout(() => handleSendMessage(), 100);
                                }}
                                style={{
                                    background: 'rgba(102,126,234,0.1)',
                                    border: '1px solid rgba(102,126,234,0.3)',
                                    borderRadius: '15px',
                                    padding: '0.4rem 0.8rem',
                                    fontSize: '0.8rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'rgba(102,126,234,0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'rgba(102,126,234,0.1)';
                                }}
                            >
                                {question}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{
                        padding: '1rem',
                        borderTop: '1px solid #e9ecef',
                        display: 'flex',
                        gap: '0.5rem'
                    }}>
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Type your message..."
                            style={{
                                flex: 1,
                                padding: '0.8rem',
                                border: '2px solid #e9ecef',
                                borderRadius: '20px',
                                outline: 'none',
                                fontSize: '0.9rem'
                            }}
                        />
                        <button
                            onClick={handleSendMessage}
                            style={{
                                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}