
'use client'

import { useState, useEffect } from 'react'
import TemperatureChart from '../components/TemperatureChart'
import CitySelector from '../components/CitySelector'
import StatsCard from '../components/StatsCard'
import ProtectedRoute from '../components/ProtectedRoute'
import { fetchTemperatures, fetchStats, exportToCSV } from '../utils/api'
import { useAuth } from '../context/AuthContext'

const CITIES = ['Shanghai', 'Berlin', 'Rio de Janeiro']

function DashboardContent() {
  const { user, logout } = useAuth()
  const [selectedCity, setSelectedCity] = useState('Shanghai')
  const [temperatureData, setTemperatureData] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  // Cargar datos de temperatura (últimas 24 horas)
  const loadTemperatures = async (city) => {
    setLoading(true)
    setError(null)
    
    try {
      const data = await fetchTemperatures(city, 100, true) // true = last 24 hours
      setTemperatureData(data)
      setLastUpdate(new Date())
    } catch (err) {
      setError('Error cargando temperaturas: ' + err.message)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Cargar estadísticas (últimas 24 horas)
  const loadStats = async (city) => {
    try {
      const data = await fetchStats(city, true) // true = last 24 hours
      setStats(data)
    } catch (err) {
      console.error('Error cargando estadísticas:', err)
    }
  }

  // Exportar a CSV
  const handleExportCSV = async () => {
    try {
      await exportToCSV(selectedCity, true) // true = last 24 hours
    } catch (err) {
      setError('Error exportando CSV: ' + err.message)
      console.error(err)
    }
  }

  // Efecto para cargar datos cuando cambia la ciudad
  useEffect(() => {
    loadTemperatures(selectedCity)
    loadStats(selectedCity)
  }, [selectedCity])

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      loadTemperatures(selectedCity)
      loadStats(selectedCity)
    }, 30000)

    return () => clearInterval(interval)
  }, [selectedCity])

  const handleCityChange = (city) => {
    setSelectedCity(city)
  }

  const handleRefresh = () => {
    loadTemperatures(selectedCity)
    loadStats(selectedCity)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                🌡️ 天气在你手中
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                Sistema de Monitoreo de Temperatura en Tiempo Real
              </p>
              {user && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  👤 {user.username} ({user.email})
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExportCSV}
                disabled={loading || temperatureData.length === 0}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Exportar datos a CSV para Power BI"
              >
                📊 Exportar CSV
              </button>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '🔄 Actualizando...' : '🔄 Actualizar'}
              </button>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow transition-colors"
                title="Cerrar sesión"
              >
                🚪 Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Selector de ciudad */}
        <CitySelector
          cities={CITIES}
          selectedCity={selectedCity}
          onCityChange={handleCityChange}
        />

        {/* Última actualización */}
        {lastUpdate && (
          <div className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">
            Última actualización: {lastUpdate.toLocaleString('es-ES')}
          </div>
        )}

        {/* Estadísticas */}
        {stats && <StatsCard stats={stats} />}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Gráfico */}
        {loading && temperatureData.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Cargando datos...</p>
          </div>
        ) : (
          <TemperatureChart data={temperatureData} city={selectedCity} />
        )}

        {/* Mensaje si no hay datos */}
        {!loading && temperatureData.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              No hay datos disponibles para {selectedCity}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Asegúrate de que los microservicios estén ejecutándose
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 shadow-md mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Sistema de Microservicios - Monitoreo de Temperatura © 2024
          </p>
        </div>
      </footer>
    </main>
  )
}

// Exportar el componente envuelto en ProtectedRoute
export default function Home() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
