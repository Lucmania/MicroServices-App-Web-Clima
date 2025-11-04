
'use client'

/**
 * Context de Autenticación
 */

import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { login as apiLogin, register as apiRegister, logout as apiLogout, getCurrentUser, isAuthenticated as checkAuth } from '../utils/api'

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Verificar autenticación al cargar
  useEffect(() => {
    const checkAuthentication = () => {
      try {
        if (checkAuth()) {
          const currentUser = getCurrentUser()
          setUser(currentUser)
        }
      } catch (error) {
        console.error('Error checking authentication:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuthentication()
  }, [])

  // Login
  const login = async (email, password) => {
    try {
      const userData = await apiLogin(email, password)
      setUser(userData)
      router.push('/')
      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      return { 
        success: false, 
        error: error.response?.data?.message || error.message || 'Error al iniciar sesión'
      }
    }
  }

  // Register
  const register = async (username, email, password) => {
    try {
      const userData = await apiRegister(username, email, password)
      setUser(userData)
      router.push('/')
      return { success: true }
    } catch (error) {
      console.error('Register error:', error)
      return { 
        success: false, 
        error: error.response?.data?.message || error.message || 'Error al registrar usuario'
      }
    }
  }

  // Logout
  const logout = () => {
    apiLogout()
    setUser(null)
    router.push('/login')
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }
  return context
}
