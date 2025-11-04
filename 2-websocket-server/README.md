
# Microservicio 2 - WebSocket Server + REST Client

## Descripción
Servidor WebSocket que recibe datos del cliente (Microservicio 1) y los reenvía mediante POST HTTP al webhook (Microservicio 3).

## Características
- ✅ Servidor WebSocket en puerto 3002
- ✅ Recibe datos de temperatura del cliente
- ✅ Envía datos por POST al webhook
- ✅ Manejo de múltiples clientes simultáneos
- ✅ Reconexión automática
- ✅ Estadísticas en tiempo real
- ✅ Confirmaciones al cliente

## Puerto
**3002** (WebSocket Server)

## Instalación
```bash
npm install
```

## Configuración
Copiar `.env.example` a `.env` y configurar:

```env
PORT=3002
WEBHOOK_URL=http://localhost:3003/webhook
```

## Ejecución
```bash
# Modo normal
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Flujo de datos
1. Recibe datos por WebSocket del cliente
2. Parsea el mensaje JSON
3. Envía los datos por POST al webhook
4. Confirma la recepción al cliente

## Formato de mensajes

### Recibido del cliente:
```json
{
  "ciudad": "Shanghai",
  "temperatura_celsius": 25.4,
  "timestamp_utc": "2024-11-03T10:30:00.000Z",
  "humidity": 65,
  "description": "clear sky"
}
```

### Enviado al webhook:
Mismo formato (reenvío directo)

## Dependencias
- `ws`: Servidor WebSocket
- `axios`: Cliente HTTP para POST al webhook
- `dotenv`: Variables de entorno
