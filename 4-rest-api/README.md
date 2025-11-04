
# Microservicio 4 - REST API + PostgreSQL

## Descripción
API REST con Express.js y PostgreSQL para almacenar y consultar datos de temperatura. Incluye autenticación JWT y endpoints protegidos.

## Características
- ✅ API REST completa con Express
- ✅ Base de datos PostgreSQL con Sequelize ORM
- ✅ Autenticación JWT
- ✅ CRUD de temperaturas
- ✅ Endpoints de estadísticas
- ✅ Paginación y filtros
- ✅ Rate limiting
- ✅ Helmet para seguridad
- ✅ CORS habilitado

## Puerto
**3004** (HTTP Server)

## Instalación
```bash
npm install
```

## Configuración Base de Datos

### 1. Instalar PostgreSQL
Ver INSTRUCCIONES.md en la raíz del proyecto

### 2. Crear base de datos
Usar PGAdmin4 o ejecutar en terminal:
```sql
CREATE DATABASE temperaturas_db;
```

### 3. Configurar .env
Copiar `.env.example` a `.env` y configurar:

```env
PORT=3004
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=temperaturas_db
DB_USER=postgres
DB_PASSWORD=tu_password

JWT_SECRET=tu_secreto_super_seguro
JWT_EXPIRATION=24h
```

## Ejecución
```bash
# Modo normal
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Endpoints

### Autenticación

#### POST /api/auth/register
Registrar nuevo usuario

**Body:**
```json
{
  "username": "usuario",
  "email": "usuario@example.com",
  "password": "password123"
}
```

#### POST /api/auth/login
Iniciar sesión

**Body:**
```json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "userId": 1,
    "username": "usuario",
    "email": "usuario@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Temperaturas

#### POST /api/temperaturas
Crear nueva temperatura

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

#### GET /api/temperaturas
Obtener todas las temperaturas (con paginación)

**Query params:**
- `page`: Página (default: 1)
- `limit`: Resultados por página (default: 100)
- `ciudad`: Filtrar por ciudad
- `desde`: Fecha desde (ISO 8601)
- `hasta`: Fecha hasta (ISO 8601)
- `orderBy`: Campo para ordenar (default: timestamp_utc)
- `order`: ASC o DESC (default: DESC)

**Ejemplo:**
```
GET /api/temperaturas?ciudad=Shanghai&limit=50&page=1
```

#### GET /api/temperaturas/:ciudad
Obtener temperaturas por ciudad

**Ejemplo:**
```
GET /api/temperaturas/Shanghai
GET /api/temperaturas/Berlin
```

#### GET /api/temperaturas/id/:id
Obtener temperatura por ID

**Ejemplo:**
```
GET /api/temperaturas/id/123
```

#### GET /api/temperaturas/stats/:ciudad
Obtener estadísticas por ciudad

**Ejemplo:**
```
GET /api/temperaturas/stats/Shanghai
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "ciudad": "Shanghai",
    "count": 288,
    "min": 18.5,
    "max": 32.1,
    "avg": 24.8
  }
}
```

### Otros

#### GET /health
Health check del servicio

#### GET /
Información del servicio

## Estructura de la Base de Datos

### Tabla: temperaturas
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | ID autoincremental (PK) |
| ciudad | VARCHAR(100) | Nombre de la ciudad |
| temperatura_celsius | FLOAT | Temperatura en °C |
| timestamp_utc | TIMESTAMP | Timestamp UTC |
| humidity | FLOAT | Humedad (opcional) |
| description | VARCHAR(255) | Descripción (opcional) |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

### Tabla: users
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | ID autoincremental (PK) |
| username | VARCHAR(50) | Nombre de usuario (único) |
| email | VARCHAR(100) | Email (único) |
| password | VARCHAR(255) | Contraseña hasheada |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

## Dependencias
- `express`: Framework web
- `sequelize`: ORM para PostgreSQL
- `pg`: Driver de PostgreSQL
- `jsonwebtoken`: Autenticación JWT
- `bcryptjs`: Hash de contraseñas
- `cors`: CORS middleware
- `helmet`: Seguridad HTTP
- `express-rate-limit`: Rate limiting
- `dotenv`: Variables de entorno

## Notas
- Por defecto, las rutas de temperaturas están públicas para facilitar pruebas
- En producción, descomentar `authMiddleware` en `routes/temperature.routes.js`
- Las tablas se crean automáticamente al iniciar el servidor
- El servidor sincroniza los modelos con la base de datos al iniciar
