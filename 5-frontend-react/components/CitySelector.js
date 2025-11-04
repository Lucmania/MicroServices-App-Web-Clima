
'use client'

export default function CitySelector({ cities, selectedCity, onCityChange }) {
  const cityEmojis = {
    'Shanghai': '🇨🇳',
    'Berlin': '🇩🇪',
    'Rio de Janeiro': '🇧🇷'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        🌍 Selecciona una Ciudad
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => onCityChange(city)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 ${
              selectedCity === city
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 shadow-md'
                : 'border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <div className="text-4xl mb-2">{cityEmojis[city]}</div>
            <div className="font-semibold text-gray-900 dark:text-white">
              {city}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
