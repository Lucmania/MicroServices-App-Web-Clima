
'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export default function TemperatureChart({ data, city }) {
  // Preparar datos para el gráfico (invertir orden para mostrar cronológicamente)
  const chartData = data
    .slice()
    .reverse()
    .map(item => ({
      timestamp: new Date(item.timestamp_utc).getTime(),
      temperatura: parseFloat(item.temperatura_celsius.toFixed(1)),
      humidity: item.humidity ? parseFloat(item.humidity.toFixed(1)) : null,
      fullDate: item.timestamp_utc
    }))

  // Formatear fecha para el tooltip
  const formatTooltipDate = (timestamp) => {
    return format(new Date(timestamp), 'dd/MM/yyyy HH:mm:ss', { locale: es })
  }

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold text-gray-900 dark:text-white mb-2">
            {formatTooltipDate(payload[0].payload.timestamp)}
          </p>
          <p className="text-sm text-blue-600 dark:text-blue-400">
            🌡️ Temperatura: {payload[0].value}°C
          </p>
          {payload[1] && payload[1].value && (
            <p className="text-sm text-green-600 dark:text-green-400">
              💧 Humedad: {payload[1].value}%
            </p>
          )}
        </div>
      )
    }
    return null
  }

  // Formatear fecha para el eje X
  const formatXAxis = (timestamp) => {
    return format(new Date(timestamp), 'dd/MM HH:mm', { locale: es })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        📊 Temperatura en {city}
      </h2>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Mostrando las últimas 24 horas ({data.length} mediciones)
        </p>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={formatXAxis}
            angle={-45}
            textAnchor="end"
            height={80}
            stroke="#666"
          />
          <YAxis 
            label={{ value: 'Temperatura (°C)', angle: -90, position: 'insideLeft' }}
            stroke="#666"
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="temperatura" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Temperatura (°C)"
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="humidity" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Humedad (%)"
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
