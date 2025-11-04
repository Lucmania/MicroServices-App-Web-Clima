
/**
 * MICROSERVICIO 4 - REST API + PostgreSQL
 * =======================================
 * API REST con Express y PostgreSQL para almacenar y consultar temperaturas
 * 
 * Características:
 * - Autenticación JWT
 * - CRUD de temperaturas
 * - PostgreSQL con Sequelize
 * - Endpoints protegidos
 * 
 * Puerto: 3004
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { sequelize } = require('./config/database');
const temperatureRoutes = require('./routes/temperature.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 3004;

// Configuración de rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 1000, // límite de requests por ventana
  message: 'Demasiadas peticiones desde esta IP, intenta de nuevo más tarde'
});

// Middleware
app.use(helmet()); // Seguridad
app.use(cors()); // CORS
app.use(express.json()); // Parse JSON
app.use(express.urlencoded({ extended: true }));
app.use(limiter); // Rate limiting

// Logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/temperaturas', temperatureRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    service: 'REST API - Temperaturas',
    version: '1.0.0',
    description: 'API REST para gestión de datos de temperatura',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      temperaturas: {
        create: 'POST /api/temperaturas',
        getAll: 'GET /api/temperaturas',
        getByCity: 'GET /api/temperaturas/:ciudad',
        getById: 'GET /api/temperaturas/id/:id'
      }
    },
    database: 'PostgreSQL',
    authentication: 'JWT'
  });
});

// Health check
app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      status: 'OK',
      service: 'REST API',
      database: 'Connected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      service: 'REST API',
      database: 'Disconnected',
      error: error.message
    });
  }
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    message: `La ruta ${req.method} ${req.originalUrl} no existe`
  });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: err.message
  });
});

// Función para iniciar el servidor
async function startServer() {
  try {
    // Conectar a la base de datos
    console.log('🔌 Conectando a PostgreSQL...');
    await sequelize.authenticate();
    console.log('✅ Conectado a PostgreSQL');
    
    // Sincronizar modelos con la base de datos
    console.log('🔄 Sincronizando modelos...');
    await sequelize.sync({ alter: false }); // No alterar tablas existentes
    console.log('✅ Modelos sincronizados');
    
    // Iniciar servidor
    app.listen(PORT, () => {
      console.log('🚀 Iniciando REST API + PostgreSQL');
      console.log('===================================');
      console.log(`✅ Servidor escuchando en puerto ${PORT}`);
      console.log(`📍 URL: http://localhost:${PORT}`);
      console.log(`📍 Health: http://localhost:${PORT}/health`);
      console.log(`📊 Base de datos: ${process.env.DB_NAME}`);
      console.log('===================================\n');
    });
    
  } catch (error) {
    console.error('❌ Error iniciando servidor:', error);
    process.exit(1);
  }
}

// Manejo de cierre graceful
async function gracefulShutdown() {
  console.log('\n🛑 Cerrando REST API...');
  
  try {
    await sequelize.close();
    console.log('✅ Conexión a base de datos cerrada');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error cerrando conexión:', error);
    process.exit(1);
  }
}

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// Iniciar servidor
startServer();
