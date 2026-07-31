import React from 'react'
import { Navigate, Outlet } from 'react-router'

export function ProtectedRoute() {
  const token = localStorage.getItem('stars_token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
