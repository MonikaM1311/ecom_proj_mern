import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const user = localStorage.getItem('user');
  
  if (!user) {
    alert('Please login first to access this page!');
    return <Navigate to="/login" replace />;
  }
  
  return children;
}