
/**
 * MICROSERVICIO 2 - WebSocket Server + REST Client
 * ================================================
 * Este servicio actúa como:
 * 1. Servidor WebSocket que recibe datos del cliente (Microservicio 1)
 * 2. Cliente REST que envía los datos por POST al webhook (Microservicio 3)
 * 
 * Puerto: 3002
 */

require('dotenv').config();
const WebSocket = require('ws');
const axios = require('axios');

// Configuración
const PORT = process.env.PORT || 3002;
const WEBHOOK_URL = process.env.WEBHOOK_URL || 'http://localhost:3003/webhook';

// Estadísticas
let stats = {
  messagesReceived: 0,
  messagesSent: 0,
  errors: 0,
  connectedClients: 0
};

/**
 * Envía datos al webhook mediante POST
 * @param {object} data - Datos de temperatura a enviar
 */
async function sendToWebhook(data) {
  try {
    const response = await axios.post(WEBHOOK_URL, data, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 5000
    });
    
    stats.messagesSent++;
    console.log(`✅ Datos enviados al webhook: ${data.ciudad} - ${data.temperatura_celsius}°C`);
    console.log(`   Respuesta del webhook: ${response.status} ${response.statusText}`);
    
    return response.data;
  } catch (error) {
    stats.errors++;
    console.error('❌ Error enviando al webhook:', error.message);
    
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Data: ${JSON.stringify(error.response.data)}`);
    }
    
    throw error;
  }
}

/**
 * Crea y configura el servidor WebSocket
 */
function createWebSocketServer() {
  const wss = new WebSocket.Server({ port: PORT });
  
  console.log(`✅ Servidor WebSocket iniciado en puerto ${PORT}`);
  
  wss.on('connection', (ws, req) => {
    stats.connectedClients++;
    const clientIp = req.socket.remoteAddress;
    
    console.log(`\n🔌 Nuevo cliente conectado desde ${clientIp}`);
    console.log(`   Total clientes conectados: ${stats.connectedClients}`);
    
    // Enviar mensaje de bienvenida
    ws.send(JSON.stringify({
      type: 'connection',
      message: 'Conectado al servidor WebSocket',
      timestamp: new Date().toISOString()
    }));
    
    // Manejo de mensajes recibidos
    ws.on('message', async (message) => {
      try {
        const data = JSON.parse(message.toString());
        stats.messagesReceived++;
        
        console.log(`\n📨 Mensaje recibido (Total: ${stats.messagesReceived}):`);
        console.log(`   Ciudad: ${data.ciudad}`);
        console.log(`   Temperatura: ${data.temperatura_celsius}°C`);
        console.log(`   Timestamp: ${data.timestamp_utc}`);
        
        // Enviar datos al webhook (Microservicio 3)
        try {
          await sendToWebhook(data);
          
          // Confirmar al cliente que se procesó correctamente
          ws.send(JSON.stringify({
            type: 'success',
            message: 'Datos procesados correctamente',
            timestamp: new Date().toISOString()
          }));
        } catch (error) {
          // Notificar error al cliente
          ws.send(JSON.stringify({
            type: 'error',
            message: 'Error procesando datos',
            error: error.message,
            timestamp: new Date().toISOString()
          }));
        }
        
      } catch (error) {
        stats.errors++;
        console.error('❌ Error procesando mensaje:', error.message);
        
        ws.send(JSON.stringify({
          type: 'error',
          message: 'Error parseando mensaje',
          error: error.message,
          timestamp: new Date().toISOString()
        }));
      }
    });
    
    // Manejo de errores del cliente
    ws.on('error', (error) => {
      console.error('❌ Error en conexión WebSocket:', error.message);
      stats.errors++;
    });
    
    // Manejo de desconexión
    ws.on('close', () => {
      stats.connectedClients--;
      console.log(`\n🔌 Cliente desconectado`);
      console.log(`   Clientes restantes: ${stats.connectedClients}`);
    });
  });
  
  // Manejo de errores del servidor
  wss.on('error', (error) => {
    console.error('❌ Error en servidor WebSocket:', error.message);
  });
  
  return wss;
}

/**
 * Muestra estadísticas periódicamente
 */
function startStatsReporting() {
  setInterval(() => {
    console.log('\n📊 === ESTADÍSTICAS ===');
    console.log(`   Clientes conectados: ${stats.connectedClients}`);
    console.log(`   Mensajes recibidos: ${stats.messagesReceived}`);
    console.log(`   Mensajes enviados: ${stats.messagesSent}`);
    console.log(`   Errores: ${stats.errors}`);
    console.log('=======================\n');
  }, 60000); // Cada 60 segundos
}

/**
 * Manejo de cierre graceful
 */
function gracefulShutdown() {
  console.log('\n🛑 Cerrando servidor WebSocket...');
  
  if (wss) {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: 'shutdown',
          message: 'Servidor cerrando',
          timestamp: new Date().toISOString()
        }));
        client.close();
      }
    });
    
    wss.close(() => {
      console.log('✅ Servidor cerrado correctamente');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

// Capturar señales de terminación
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// Iniciar servidor
console.log('🚀 Iniciando WebSocket Server + REST Client');
console.log('============================================');
console.log(`📍 Puerto WebSocket: ${PORT}`);
console.log(`📍 Webhook URL: ${WEBHOOK_URL}`);
console.log('============================================\n');

const wss = createWebSocketServer();
startStatsReporting();
