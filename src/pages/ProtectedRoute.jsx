import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute() {
    const isLoggedin = localStorage.getItem("user");
  return (
    <div>{isLoggedin ? children : <Navigate to="/login"/>}
    </div>
  )
}
