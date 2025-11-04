# 🌡️ Sistema de Microservicios - Monitoreo de Temperatura

## 天气在你手中 (El clima en tu mano)

Sistema completo de microservicios para monitoreo de temperatura en tiempo real con arquitectura distribuida, comunicación WebSocket, REST API, PostgreSQL y frontend interactivo con gráficos.

---

## 📋 Descripción

Este proyecto implementa una arquitectura de microservicios completa para recolectar, procesar, almacenar y visualizar datos de temperatura de diferentes ciudades del mundo (Shanghai, Berlín, Río de Janeiro) usando la API de OpenWeather.

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────────────┐
│                     ARQUITECTURA DE MICROSERVICIOS                  │
└─────────────────────────────────────────────────────────────────────┘

1. WebSocket Cliente                      5. Frontend NextJS
   ├─ OpenWeather API                        ├─ React 18
   ├─ Genera temperaturas                    ├─ Gráficos Recharts
   └─ Envía por WebSocket                    ├─ Tailwind CSS
          │                                   └─ Visualización
          │ WebSocket                              ▲
          ▼                                        │ HTTP GET
2. WebSocket Server                                │
   ├─ Recibe datos WS                              │
   └─ Cliente REST                                 │
          │                                        │
          │ HTTP POST                              │
          ▼                                        │
3. Webhook Service                                 │
   ├─ Recibe POST                                  │
   └─ Cliente REST                                 │
          │                                        │
          │ HTTP POST                              │
          ▼                                        │
4. REST API                                        │
   ├─ Express.js                                   │
   ├─ PostgreSQL ◄──────────────────────────────────┘
   ├─ Sequelize ORM
   ├─ JWT Auth
   └─ CRUD Endpoints
```

---

## 🚀 Microservicios

### 1️⃣ WebSocket Cliente (Puerto: Cliente)
**Tecnologías**: Node.js, ws, axios
- ✅ Obtiene temperaturas reales de OpenWeather API
- ✅ Monitorea 3 ciudades: Shanghai, Berlín, Río de Janeiro
- ✅ Modo test: 1 medición cada 5 segundos
- ✅ Modo production: 1 medición cada 30 minutos
- ✅ Reconexión automática

### 2️⃣ WebSocket Server + REST Client (Puerto: 3002)
**Tecnologías**: Node.js, ws, axios
- ✅ Servidor WebSocket para recibir datos del cliente
- ✅ Cliente REST que reenvía datos al webhook
- ✅ Manejo de múltiples clientes simultáneos
- ✅ Estadísticas en tiempo real

### 3️⃣ Webhook + REST Client (Puerto: 3003)
**Tecnologías**: Node.js, Express, axios
- ✅ Recibe POST del WebSocket Server
- ✅ Valida datos recibidos
- ✅ Reenvía datos a la REST API
- ✅ Health check endpoints

### 4️⃣ REST API + PostgreSQL (Puerto: 3004)
**Tecnologías**: Node.js, Express, Sequelize, PostgreSQL, JWT
- ✅ API REST completa
- ✅ Base de datos PostgreSQL con Sequelize ORM
- ✅ Autenticación JWT
- ✅ Endpoints CRUD de temperaturas
- ✅ Endpoints de estadísticas
- ✅ Paginación y filtros
- ✅ Rate limiting y seguridad (Helmet)

### 5️⃣ Frontend NextJS (Puerto: 3000)
**Tecnologías**: Next.js 14, React 18, Recharts, Tailwind CSS
- ✅ SPA con Next.js
- ✅ Gráficos interactivos de temperatura/tiempo
- ✅ Selector de ciudades con banderas
- ✅ Estadísticas en tiempo real (min, max, avg)
- ✅ Auto-refresh cada 30 segundos
- ✅ Diseño responsive
- ✅ Modo claro/oscuro automático

---

## 📁 Estructura del Proyecto

```
temperatura-microservicios/
│
├── 1-websocket-cliente/           # Microservicio 1
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 2-websocket-server/            # Microservicio 2
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 3-webhook-service/             # Microservicio 3
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 4-rest-api/                    # Microservicio 4
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Temperature.js
│   │   └── User.js
│   ├── controllers/
│   │   ├── temperature.controller.js
│   │   └── auth.controller.js
│   ├── routes/
│   │   ├── temperature.routes.js
│   │   └── auth.routes.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── scripts/
│   │   └── init-db.js
│   ├── database.sql
│   └── README.md
│
├── 5-frontend-react/              # Microservicio 5
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   ├── components/
│   │   ├── TemperatureChart.js
│   │   ├── CitySelector.js
│   │   └── StatsCard.js
│   ├── utils/
│   │   └── api.js
│   ├── package.json
│   ├── .env.example
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── README.md
│
├── INSTRUCCIONES.md               # Guía paso a paso detallada ⭐
└── README.md                      # Este archivo
```

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **WebSocket (ws)** - Comunicación en tiempo real
- **PostgreSQL** - Base de datos relacional
- **Sequelize** - ORM para PostgreSQL
- **JWT** - Autenticación
- **Axios** - Cliente HTTP
- **Bcrypt** - Hash de contraseñas

### Frontend
- **Next.js 14** - Framework de React
- **React 18** - Librería de UI
- **Recharts** - Gráficos interactivos
- **Tailwind CSS** - Framework de estilos
- **date-fns** - Manejo de fechas

### APIs Externas
- **OpenWeather API** - Datos meteorológicos reales

---

## 📦 Requisitos

- **Node.js** v18 o superior
- **PostgreSQL** v14 o superior
- **npm** v9 o superior
- **PGAdmin4** (opcional, recomendado)
- **OpenWeather API Key** (incluida: `74d639a1dce0d8925c5ff34b3e8b4524`)

---

## 🚀 Instalación Rápida

### 1. Clonar/Descargar el proyecto
```bash
cd temperatura-microservicios
```

### 2. Instalar dependencias en todos los microservicios
```bash
# Microservicio 1
cd 1-websocket-cliente && npm install && cd ..

# Microservicio 2
cd 2-websocket-server && npm install && cd ..

# Microservicio 3
cd 3-webhook-service && npm install && cd ..

# Microservicio 4
cd 4-rest-api && npm install && cd ..

# Microservicio 5
cd 5-frontend-react && npm install && cd ..
```

### 3. Configurar PostgreSQL
```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE temperaturas_db;
\q
```

### 4. Configurar variables de entorno
Copiar `.env.example` a `.env` en cada microservicio y configurar las credenciales.

**⚠️ IMPORTANTE**: Editar `4-rest-api/.env` con tu contraseña de PostgreSQL

### 5. Ejecutar microservicios (en orden)

**Terminal 1**: REST API
```bash
cd 4-rest-api
npm start
```

**Terminal 2**: Webhook Service
```bash
cd 3-webhook-service
npm start
```

**Terminal 3**: WebSocket Server
```bash
cd 2-websocket-server
npm start
```

**Terminal 4**: WebSocket Cliente
```bash
cd 1-websocket-cliente
npm start
```

**Terminal 5**: Frontend
```bash
cd 5-frontend-react
npm run dev
```

### 6. Abrir en el navegador
```
http://localhost:3000
```

---

## 📚 Documentación Completa

Para instrucciones detalladas paso a paso, consulta:

### 📖 [INSTRUCCIONES.md](./INSTRUCCIONES.md)

Este archivo incluye:
- ✅ Instalación detallada de PostgreSQL (Windows, macOS, Linux)
- ✅ Configuración de PGAdmin4
- ✅ Creación de base de datos paso a paso
- ✅ Configuración de cada microservicio
- ✅ Orden de ejecución
- ✅ Troubleshooting completo
- ✅ Comandos útiles

---

## 🧪 Modo Test vs Producción

### Modo Test (Development)
```env
# En 1-websocket-cliente/.env
MODE=test
```
- ⏱️ Intervalo: 5 segundos
- 🎯 Propósito: Verificar funcionamiento
- ⏰ Duración: 24 horas
- 📊 Mediciones: ~17,280 por ciudad

### Modo Production
```env
# En 1-websocket-cliente/.env
MODE=production
```
- ⏱️ Intervalo: 30 minutos
- 🎯 Propósito: Recolección real
- ⏰ Duración: 1 semana
- 📊 Mediciones: 336 por ciudad

---

## 🌍 Ciudades Monitoreadas

1. **Shanghai** 🇨🇳 - China
2. **Berlin** 🇩🇪 - Alemania
3. **Rio de Janeiro** 🇧🇷 - Brasil

*Configurables en `1-websocket-cliente/.env`*

---

## 📊 Endpoints de la REST API

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Temperaturas
- `POST /api/temperaturas` - Crear temperatura
- `GET /api/temperaturas` - Listar todas (con paginación)
- `GET /api/temperaturas/:ciudad` - Por ciudad
- `GET /api/temperaturas/id/:id` - Por ID
- `GET /api/temperaturas/stats/:ciudad` - Estadísticas

### Utilidades
- `GET /health` - Health check
- `GET /` - Información del servicio

---

## 🎨 Características del Frontend

- 📊 **Gráficos interactivos** con Recharts
- 🏙️ **Selector de ciudades** con banderas
- 📈 **Estadísticas en tiempo real** (min, max, promedio)
- 🔄 **Auto-refresh** cada 30 segundos
- 📱 **Diseño responsive** para móviles y desktop
- 🌓 **Modo claro/oscuro** automático
- 💧 **Visualización de humedad**
- 🎯 **Tooltips informativos**

---

## 🔒 Seguridad

- ✅ **JWT** para autenticación
- ✅ **Bcrypt** para hash de contraseñas
- ✅ **Helmet** para headers de seguridad HTTP
- ✅ **Rate Limiting** para prevenir abuso
- ✅ **CORS** configurado
- ✅ **Validación** de datos en todos los endpoints

---

## 📈 Base de Datos

### Tablas

#### `temperaturas`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | PK autoincremental |
| ciudad | VARCHAR(100) | Nombre de la ciudad |
| temperatura_celsius | FLOAT | Temperatura en °C |
| timestamp_utc | TIMESTAMP | Timestamp UTC |
| humidity | FLOAT | Humedad (%) |
| description | VARCHAR(255) | Descripción del clima |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

#### `users`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | PK autoincremental |
| username | VARCHAR(50) | Nombre de usuario |
| email | VARCHAR(100) | Email único |
| password | VARCHAR(255) | Contraseña hasheada |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

---

## 🐛 Troubleshooting

### Problema común 1: PostgreSQL no conecta
```bash
# Verificar que PostgreSQL esté corriendo
sudo systemctl status postgresql  # Linux
brew services list  # macOS

# Verificar credenciales en 4-rest-api/.env
```

### Problema común 2: Puerto en uso
```bash
# Encontrar proceso
lsof -i :3000  # Linux/macOS
netstat -ano | findstr :3000  # Windows

# Matar proceso
kill -9 <PID>  # Linux/macOS
taskkill /PID <PID> /F  # Windows
```

### Problema común 3: No hay datos en el frontend
1. Verifica que todos los microservicios estén ejecutándose
2. Revisa los logs de cada terminal en busca de errores
3. Verifica en PGAdmin que hay datos en la tabla `temperaturas`
4. Espera unos segundos para que se generen datos (modo test: 5 seg)

**Ver más en**: [INSTRUCCIONES.md - Sección Troubleshooting](./INSTRUCCIONES.md#9-troubleshooting)

---

## 📞 Comandos Útiles

### Ver datos en PostgreSQL
```sql
-- Conectar
psql -U postgres -d temperaturas_db

-- Ver últimas mediciones
SELECT * FROM temperaturas ORDER BY timestamp_utc DESC LIMIT 10;

-- Estadísticas por ciudad
SELECT 
    ciudad,
    COUNT(*) as mediciones,
    ROUND(AVG(temperatura_celsius)::numeric, 2) as promedio,
    ROUND(MIN(temperatura_celsius)::numeric, 2) as minima,
    ROUND(MAX(temperatura_celsius)::numeric, 2) as maxima
FROM temperaturas
GROUP BY ciudad;
```

### Limpiar datos de prueba
```sql
TRUNCATE TABLE temperaturas CASCADE;
```

---

## 🎯 Objetivos Cumplidos

- ✅ Arquitectura de microservicios completa (5 servicios)
- ✅ Comunicación WebSocket en tiempo real
- ✅ REST API con Express y PostgreSQL
- ✅ Autenticación JWT
- ✅ Frontend moderno con Next.js y React
- ✅ Gráficos interactivos con Recharts
- ✅ Datos reales de OpenWeather API
- ✅ 3 ciudades monitoreadas (configurables)
- ✅ Modo test y producción
- ✅ Base de datos PostgreSQL local
- ✅ Documentación completa
- ✅ Código limpio y comentado
- ✅ Manejo de errores robusto
- ✅ Reconexión automática
- ✅ Health checks

---

## 📝 Notas Importantes

1. **Orden de inicio**: Los microservicios deben iniciarse en el orden especificado (4 → 3 → 2 → 1 → 5)
2. **PostgreSQL**: Debe estar instalado y corriendo ANTES de iniciar los microservicios
3. **API Key**: La API key de OpenWeather está incluida y configurada
4. **Modo test**: Recomendado para verificar que todo funciona (5 seg)
5. **Modo production**: Usar solo después de verificar el sistema (30 min)
6. **Puertos**: Asegúrate de que los puertos 3000-3004 estén libres
7. **Node.js**: Versión 18 o superior requerida

---

## 🎓 Aprendizajes del Proyecto

Este proyecto demuestra:
- 🏗️ **Arquitectura de Microservicios** - Servicios desacoplados e independientes
- 🔌 **WebSockets** - Comunicación bidireccional en tiempo real
- 🌐 **REST API** - Arquitectura REST con mejores prácticas
- 💾 **Bases de Datos** - PostgreSQL con ORM (Sequelize)
- 🔐 **Autenticación** - JWT y seguridad
- ⚛️ **Frontend Moderno** - Next.js, React, Tailwind CSS
- 📊 **Visualización de Datos** - Gráficos interactivos
- 🛠️ **DevOps** - Manejo de múltiples servicios
- 🐛 **Debugging** - Logs y troubleshooting

---

## 👥 Contribuciones

Este proyecto fue desarrollado como parte del TP3 - Microservicios para la empresa:

### 天气在你手中 (tiānqì zài nǐ shǒu zhōng)
**"El clima en tu mano"**

Una startup China en expansión internacional.

---

## 📄 Licencia

MIT License

---

## 🙏 Agradecimientos

- **OpenWeather API** por proporcionar datos meteorológicos reales
- **Node.js Community** por las excelentes librerías
- **PostgreSQL** por la robusta base de datos
- **Recharts** por los hermosos gráficos

---

## 📧 Contacto y Soporte

Para problemas o preguntas:
1. Revisa [INSTRUCCIONES.md](./INSTRUCCIONES.md)
2. Revisa la sección de Troubleshooting
3. Verifica los logs en cada terminal
4. Consulta el README de cada microservicio

---

## 🎉 ¡Empezar Ahora!

```bash
# 1. Instalar dependencias
npm install en cada microservicio

# 2. Configurar PostgreSQL
psql -U postgres -c "CREATE DATABASE temperaturas_db"

# 3. Configurar .env en cada microservicio

# 4. Iniciar servicios (en orden)
# Ver sección "Instalación Rápida" arriba

# 5. Abrir navegador
http://localhost:3000
```

---

<div align="center">

### 祝你好运应对这个挑战! 🚀

**(¡Buena suerte con este desafío!)**

---

**Made with ❤️ using Node.js, React, and PostgreSQL**

</div>
