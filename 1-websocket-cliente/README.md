
# Microservicio 1 - WebSocket Cliente

## Descripción
Cliente WebSocket que genera datos de temperatura en tiempo real usando OpenWeather API y los envía al servidor WebSocket (Microservicio 2).

## Características
- ✅ Obtiene temperaturas reales de OpenWeather API
- ✅ Monitorea 3 ciudades: Shanghai, Berlín, Río de Janeiro
- ✅ Modo test: 1 medición cada 5 segundos
- ✅ Modo production: 1 medición cada 30 minutos
- ✅ Reconexión automática si se pierde la conexión
- ✅ Formato: temperatura en °C y timestamp UTC

## Puerto
Este servicio NO expone puerto (es un cliente que se conecta al puerto 3002)

## Instalación
```bash
npm install
```

## Configuración
Copiar `.env.example` a `.env` y configurar:

```env
WS_SERVER_URL=ws://localhost:3002
OPENWEATHER_API_KEY=74d639a1dce0d8925c5ff34b3e8b4524
MODE=test  # o production
CITIES=Shanghai,Berlin,Rio de Janeiro
```

## Ejecución
```bash
# Modo normal
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Formato de datos enviados
```json
{
  "ciudad": "Shanghai",
  "temperatura_celsius": 25.4,
  "timestamp_utc": "2024-11-03T10:30:00.000Z",
  "humidity": 65,
  "description": "clear sky"
}
```

## Dependencias
- `ws`: Cliente WebSocket
- `axios`: Peticiones HTTP a OpenWeather API
- `dotenv`: Variables de entorno
