
/**
 * MICROSERVICIO 1 - WebSocket Cliente
 * ====================================
 * Este servicio genera datos de temperatura usando OpenWeather API
 * y los envía por WebSocket al servidor (Microservicio 2)
 * 
 * Características:
 * - Modo test: 1 medición cada 5 segundos
 * - Modo production: 1 medición cada 30 minutos
 * - Ciudades: Shanghai, Berlín, Río de Janeiro
 */

require('dotenv').config();
const WebSocket = require('ws');
const axios = require('axios');

// Configuración
const WS_SERVER_URL = process.env.WS_SERVER_URL || 'ws://localhost:3002';
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const MODE = process.env.MODE || 'test';
const CITIES = (process.env.CITIES || 'Shanghai,Berlin,Rio de Janeiro').split(',').map(c => c.trim());

// Intervalos de tiempo según el modo
const INTERVALS = {
  test: 5000,        // 5 segundos
  production: 1800000 // 30 minutos (30 * 60 * 1000)
};

let ws;
let reconnectTimeout;

/**
 * Obtiene la temperatura actual de una ciudad usando OpenWeather API
 * @param {string} city - Nombre de la ciudad
 * @returns {Promise<object>} - Objeto con datos de temperatura
 */
async function getTemperature(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    const response = await axios.get(url);
    
    return {
      ciudad: city,
      temperatura_celsius: response.data.main.temp,
      timestamp_utc: new Date().toISOString(),
      humidity: response.data.main.humidity,
      description: response.data.weather[0].description
    };
  } catch (error) {
    console.error(`❌ Error obteniendo temperatura para ${city}:`, error.message);
    return null;
  }
}

/**
 * Envía datos de temperatura por WebSocket
 * @param {object} data - Datos de temperatura a enviar
 */
function sendTemperatureData(data) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(data));
    console.log(`✅ Datos enviados: ${data.ciudad} - ${data.temperatura_celsius}°C`);
  } else {
    console.warn('⚠️  WebSocket no está conectado. Reintentando conexión...');
    connectWebSocket();
  }
}

/**
 * Recolecta y envía temperaturas de todas las ciudades
 */
async function collectAndSendTemperatures() {
  console.log(`\n🌡️  Recolectando temperaturas (${new Date().toISOString()})...`);
  
  for (const city of CITIES) {
    const temperatureData = await getTemperature(city);
    
    if (temperatureData) {
      sendTemperatureData(temperatureData);
    }
    
    // Pequeña pausa entre peticiones para evitar rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

/**
 * Conecta al servidor WebSocket
 */
function connectWebSocket() {
  console.log(`🔌 Intentando conectar a ${WS_SERVER_URL}...`);
  
  ws = new WebSocket(WS_SERVER_URL);
  
  ws.on('open', () => {
    console.log('✅ Conectado al servidor WebSocket');
    console.log(`📊 Modo: ${MODE.toUpperCase()}`);
    console.log(`⏱️  Intervalo: ${MODE === 'test' ? '5 segundos' : '30 minutos'}`);
    console.log(`🌍 Ciudades: ${CITIES.join(', ')}`);
    
    // Enviar primera medición inmediatamente
    collectAndSendTemperatures();
    
    // Configurar intervalo según el modo
    setInterval(collectAndSendTemperatures, INTERVALS[MODE]);
  });
  
  ws.on('error', (error) => {
    console.error('❌ Error en WebSocket:', error.message);
  });
  
  ws.on('close', () => {
    console.log('🔌 Desconectado del servidor WebSocket');
    console.log('⏳ Reintentando conexión en 5 segundos...');
    
    // Reintentar conexión después de 5 segundos
    clearTimeout(reconnectTimeout);
    reconnectTimeout = setTimeout(() => {
      connectWebSocket();
    }, 5000);
  });
  
  ws.on('message', (message) => {
    console.log('📨 Mensaje del servidor:', message.toString());
  });
}

/**
 * Manejo de cierre graceful
 */
function gracefulShutdown() {
  console.log('\n🛑 Cerrando WebSocket Cliente...');
  
  clearTimeout(reconnectTimeout);
  
  if (ws) {
    ws.close();
  }
  
  process.exit(0);
}

// Capturar señales de terminación
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// Iniciar cliente
console.log('🚀 Iniciando WebSocket Cliente - Generador de Temperaturas');
console.log('================================================');

// Verificar que tenemos la API key
if (!OPENWEATHER_API_KEY) {
  console.error('❌ ERROR: OPENWEATHER_API_KEY no está configurada');
  process.exit(1);
}

connectWebSocket();
