
/**
 * Utilidades para interactuar con la REST API
 */

import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3004/api'

// Configurar axios para incluir el token JWT en todas las peticiones
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para manejar errores 401 (token expirado)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido - limpiar localStorage y redirigir a login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

/**
 * ========================
 * AUTENTICACIÓN
 * ========================
 */

/**
 * Registrar nuevo usuario
 */
export async function register(username, email, password) {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      username,
      email,
      password
    })
    
    if (response.data.success) {
      const { token, userId, username: userName, email: userEmail } = response.data.data
      
      // Guardar token y datos de usuario en localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify({ userId, username: userName, email: userEmail }))
      
      return response.data.data
    }
    
    throw new Error(response.data.message || 'Error en el registro')
  } catch (error) {
    console.error('Error registering:', error)
    throw error
  }
}

/**
 * Iniciar sesión
 */
export async function login(email, password) {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password
    })
    
    if (response.data.success) {
      const { token, userId, username, email: userEmail } = response.data.data
      
      // Guardar token y datos de usuario en localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify({ userId, username, email: userEmail }))
      
      return response.data.data
    }
    
    throw new Error(response.data.message || 'Error en el login')
  } catch (error) {
    console.error('Error logging in:', error)
    throw error
  }
}

/**
 * Cerrar sesión
 */
export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

/**
 * Verificar si el usuario está autenticado
 */
export function isAuthenticated() {
  return !!localStorage.getItem('token')
}

/**
 * Obtener datos del usuario actual
 */
export function getCurrentUser() {
  const userStr = localStorage.getItem('user')
  return userStr ? JSON.parse(userStr) : null
}

/**
 * ========================
 * TEMPERATURAS
 * ========================
 */

/**
 * Obtener temperaturas por ciudad
 */
export async function fetchTemperatures(city, limit = 100, last24Hours = false) {
  try {
    const params = last24Hours ? { last24Hours: 'true' } : { limit }
    const response = await axios.get(`${API_URL}/temperaturas/${encodeURIComponent(city)}`, {
      params
    })
    
    if (response.data.success) {
      return response.data.data
    }
    
    throw new Error(response.data.message || 'Error obteniendo temperaturas')
  } catch (error) {
    console.error('Error fetching temperatures:', error)
    throw error
  }
}

/**
 * Obtener estadísticas por ciudad
 */
export async function fetchStats(city, last24Hours = false) {
  try {
    const params = last24Hours ? { last24Hours: 'true' } : {}
    const response = await axios.get(`${API_URL}/temperaturas/stats/${encodeURIComponent(city)}`, {
      params
    })
    
    if (response.data.success) {
      return response.data.data
    }
    
    throw new Error(response.data.message || 'Error obteniendo estadísticas')
  } catch (error) {
    console.error('Error fetching stats:', error)
    return null
  }
}

/**
 * Exportar temperaturas en formato CSV
 */
export async function exportToCSV(city, last24Hours = false) {
  try {
    const params = last24Hours ? { last24Hours: 'true' } : {}
    const response = await axios.get(`${API_URL}/temperaturas/csv/${encodeURIComponent(city)}`, {
      params,
      responseType: 'blob'
    })
    
    // Crear un enlace para descargar el archivo
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `temperature_data_${city}_${Date.now()}.csv`)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
    
    return true
  } catch (error) {
    console.error('Error exporting CSV:', error)
    throw error
  }
}

/**
 * Obtener todas las temperaturas con filtros
 */
export async function fetchAllTemperatures(filters = {}) {
  try {
    const response = await axios.get(`${API_URL}/temperaturas`, {
      params: filters
    })
    
    if (response.data.success) {
      return response.data
    }
    
    throw new Error(response.data.message || 'Error obteniendo temperaturas')
  } catch (error) {
    console.error('Error fetching all temperatures:', error)
    throw error
  }
}
