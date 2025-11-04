
'use client'

export default function StatsCard({ stats }) {
  if (!stats) return null

  const { ciudad, count, min, max, avg } = stats

  const statItems = [
    { label: 'Mediciones', value: count, icon: '📊', color: 'blue' },
    { label: 'Temp. Mínima', value: `${min.toFixed(1)}°C`, icon: '❄️', color: 'cyan' },
    { label: 'Temp. Máxima', value: `${max.toFixed(1)}°C`, icon: '🔥', color: 'red' },
    { label: 'Temp. Promedio', value: `${avg.toFixed(1)}°C`, icon: '📈', color: 'green' },
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          📈 Estadísticas - {ciudad}
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Últimas 24 horas
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statItems.map((item, index) => (
          <div 
            key={index}
            className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
          >
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              {item.label}
            </div>
            <div className={`text-2xl font-bold text-${item.color}-600 dark:text-${item.color}-400`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
