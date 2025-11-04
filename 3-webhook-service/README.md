
# Microservicio 3 - Webhook + REST Client

## Descripción
Servicio webhook que recibe datos por POST del WebSocket Server (Microservicio 2) y los reenvía a la REST API (Microservicio 4).

## Características
- ✅ Servidor Express en puerto 3003
- ✅ Recibe datos por POST en `/webhook`
- ✅ Valida los datos recibidos
- ✅ Reenvía datos a la REST API
- ✅ Endpoints de health check y estadísticas
- ✅ Manejo de errores robusto
- ✅ CORS habilitado

## Puerto
**3003** (HTTP Server)

## Instalación
```bash
npm install
```

## Configuración
Copiar `.env.example` a `.env` y configurar:

```env
PORT=3003
REST_API_URL=http://localhost:3004/api/temperaturas
```

## Ejecución
```bash
# Modo normal
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Endpoints

### POST /webhook
Recibe datos de temperatura y los reenvía a la REST API.

**Body:**
```json
{
  "ciudad": "Shanghai",
  "temperatura_celsius": 25.4,
  "timestamp_utc": "2024-11-03T10:30:00.000Z",
  "humidity": 65,
  "description": "clear sky"
}
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "message": "Datos recibidos y reenviados correctamente",
  "data": { ... },
  "timestamp": "2024-11-03T10:30:05.000Z"
}
```

### GET /health
Health check del servicio.

### GET /stats
Estadísticas del servicio.

### GET /
Información general del servicio.

## Flujo de datos
1. Recibe POST en `/webhook`
2. Valida los datos
3. Reenvía por POST a REST API
4. Responde con confirmación

## Dependencias
- `express`: Servidor HTTP
- `axios`: Cliente HTTP para POST a REST API
- `cors`: CORS middleware
- `dotenv`: Variables de entorno
