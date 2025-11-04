
/**
 * MICROSERVICIO 3 - Webhook + REST Client
 * =======================================
 * Este servicio actúa como:
 * 1. Webhook que recibe POST del WebSocket Server (Microservicio 2)
 * 2. Cliente REST que reenvía los datos por POST a la REST API (Microservicio 4)
 * 
 * Puerto: 3003
 */

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

// Configuración
const PORT = process.env.PORT || 3003;
const REST_API_URL = process.env.REST_API_URL || 'http://localhost:3004/api/temperaturas';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Estadísticas
let stats = {
  requestsReceived: 0,
  requestsSent: 0,
  errors: 0,
  lastRequest: null
};

/**
 * Middleware para logging de peticiones
 */
app.use((req, res, next) => {
  console.log(`\n📨 ${req.method} ${req.path}`);
  console.log(`   IP: ${req.ip}`);
  console.log(`   Timestamp: ${new Date().toISOString()}`);
  next();
});

/**
 * Envía datos a la REST API
 * @param {object} data - Datos de temperatura
 */
async function sendToRestAPI(data) {
  try {
    const response = await axios.post(REST_API_URL, data, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
    
    stats.requestsSent++;
    console.log(`✅ Datos enviados a REST API: ${data.ciudad} - ${data.temperatura_celsius}°C`);
    console.log(`   Respuesta: ${response.status} ${response.statusText}`);
    
    return response.data;
  } catch (error) {
    stats.errors++;
    console.error('❌ Error enviando a REST API:', error.message);
    
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Data: ${JSON.stringify(error.response.data)}`);
    }
    
    throw error;
  }
}

/**
 * POST /webhook - Recibe datos de temperatura
 */
app.post('/webhook', async (req, res) => {
  try {
    stats.requestsReceived++;
    stats.lastRequest = new Date().toISOString();
    
    const data = req.body;
    
    // Validar datos recibidos
    if (!data.ciudad || data.temperatura_celsius === undefined || !data.timestamp_utc) {
      console.error('❌ Datos incompletos recibidos:', data);
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Se requieren: ciudad, temperatura_celsius, timestamp_utc'
      });
    }
    
    console.log(`📊 Datos recibidos:`);
    console.log(`   Ciudad: ${data.ciudad}`);
    console.log(`   Temperatura: ${data.temperatura_celsius}°C`);
    console.log(`   Timestamp: ${data.timestamp_utc}`);
    
    // Reenviar a la REST API
    try {
      const apiResponse = await sendToRestAPI(data);
      
      // Responder con éxito
      res.status(200).json({
        success: true,
        message: 'Datos recibidos y reenviados correctamente',
        data: apiResponse,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      // Error al enviar a REST API
      res.status(502).json({
        success: false,
        error: 'Error comunicándose con REST API',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
    
  } catch (error) {
    stats.errors++;
    console.error('❌ Error procesando webhook:', error.message);
    
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

/**
 * GET /health - Health check endpoint
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'Webhook Service',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    stats: stats
  });
});

/**
 * GET /stats - Estadísticas del servicio
 */
app.get('/stats', (req, res) => {
  res.status(200).json({
    service: 'Webhook Service',
    stats: stats,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET / - Información del servicio
 */
app.get('/', (req, res) => {
  res.status(200).json({
    service: 'Webhook Service + REST Client',
    version: '1.0.0',
    description: 'Recibe datos por POST y los reenvía a la REST API',
    endpoints: {
      webhook: 'POST /webhook',
      health: 'GET /health',
      stats: 'GET /stats'
    },
    stats: stats
  });
});

/**
 * Middleware de manejo de errores
 */
app.use((err, req, res, next) => {
  console.error('❌ Error no manejado:', err);
  stats.errors++;
  
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: err.message
  });
});

/**
 * Manejo de rutas no encontradas
 */
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    message: `La ruta ${req.method} ${req.originalUrl} no existe`,
    availableEndpoints: {
      webhook: 'POST /webhook',
      health: 'GET /health',
      stats: 'GET /stats',
      info: 'GET /'
    }
  });
});

/**
 * Muestra estadísticas periódicamente
 */
function startStatsReporting() {
  setInterval(() => {
    console.log('\n📊 === ESTADÍSTICAS ===');
    console.log(`   Requests recibidos: ${stats.requestsReceived}`);
    console.log(`   Requests enviados: ${stats.requestsSent}`);
    console.log(`   Errores: ${stats.errors}`);
    console.log(`   Último request: ${stats.lastRequest || 'N/A'}`);
    console.log('=======================\n');
  }, 60000); // Cada 60 segundos
}

/**
 * Manejo de cierre graceful
 */
function gracefulShutdown() {
  console.log('\n🛑 Cerrando Webhook Service...');
  
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
  
  // Forzar cierre después de 10 segundos
  setTimeout(() => {
    console.error('❌ Forzando cierre del servidor');
    process.exit(1);
  }, 10000);
}

// Capturar señales de terminación
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log('🚀 Iniciando Webhook Service + REST Client');
  console.log('===========================================');
  console.log(`✅ Servidor escuchando en puerto ${PORT}`);
  console.log(`📍 Webhook URL: http://localhost:${PORT}/webhook`);
  console.log(`📍 REST API URL: ${REST_API_URL}`);
  console.log(`📍 Health Check: http://localhost:${PORT}/health`);
  console.log('===========================================\n');
  
  startStatsReporting();
});
