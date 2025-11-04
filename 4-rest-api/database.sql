
-- Script SQL para crear la base de datos y tablas manualmente
-- Ejecutar en PGAdmin4 o psql

-- 1. Crear base de datos (ejecutar como superusuario)
CREATE DATABASE temperaturas_db;

-- 2. Conectar a la base de datos temperaturas_db
\c temperaturas_db

-- 3. Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Crear tabla de temperaturas
CREATE TABLE IF NOT EXISTS temperaturas (
    id SERIAL PRIMARY KEY,
    ciudad VARCHAR(100) NOT NULL,
    temperatura_celsius FLOAT NOT NULL,
    timestamp_utc TIMESTAMP WITH TIME ZONE NOT NULL,
    humidity FLOAT,
    description VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Crear índices para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_ciudad ON temperaturas(ciudad);
CREATE INDEX IF NOT EXISTS idx_timestamp ON temperaturas(timestamp_utc);
CREATE INDEX IF NOT EXISTS idx_ciudad_timestamp ON temperaturas(ciudad, timestamp_utc);

-- 6. Insertar usuario de prueba (opcional)
-- Nota: la contraseña debe ser hasheada por la aplicación
-- Este es solo un ejemplo - usar el endpoint /api/auth/register en su lugar

-- 7. Verificar tablas creadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- 8. Verificar estructura de tabla temperaturas
\d temperaturas

-- 9. Verificar estructura de tabla users
\d users

-- Queries útiles para administración:

-- Contar registros por ciudad
SELECT ciudad, COUNT(*) as total 
FROM temperaturas 
GROUP BY ciudad 
ORDER BY total DESC;

-- Estadísticas de temperatura por ciudad
SELECT 
    ciudad,
    COUNT(*) as mediciones,
    ROUND(AVG(temperatura_celsius)::numeric, 2) as temp_promedio,
    ROUND(MIN(temperatura_celsius)::numeric, 2) as temp_minima,
    ROUND(MAX(temperatura_celsius)::numeric, 2) as temp_maxima
FROM temperaturas
GROUP BY ciudad;

-- Últimas 10 mediciones
SELECT * FROM temperaturas 
ORDER BY timestamp_utc DESC 
LIMIT 10;

-- Limpiar datos de prueba (usar con precaución)
-- TRUNCATE TABLE temperaturas CASCADE;
-- TRUNCATE TABLE users CASCADE;

-- Eliminar base de datos (usar con precaución)
-- DROP DATABASE temperaturas_db;
