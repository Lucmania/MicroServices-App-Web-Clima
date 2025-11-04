
#!/bin/bash

# Script para copiar archivos .env.example a .env en todos los microservicios
# Uso: ./setup-env.sh

echo "🔧 Configurando archivos .env en todos los microservicios..."
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Microservicio 1
if [ ! -f "1-websocket-cliente/.env" ]; then
    cp 1-websocket-cliente/.env.example 1-websocket-cliente/.env
    echo -e "${GREEN}✅ Creado 1-websocket-cliente/.env${NC}"
else
    echo -e "${YELLOW}⚠️  1-websocket-cliente/.env ya existe (no se sobrescribió)${NC}"
fi

# Microservicio 2
if [ ! -f "2-websocket-server/.env" ]; then
    cp 2-websocket-server/.env.example 2-websocket-server/.env
    echo -e "${GREEN}✅ Creado 2-websocket-server/.env${NC}"
else
    echo -e "${YELLOW}⚠️  2-websocket-server/.env ya existe (no se sobrescribió)${NC}"
fi

# Microservicio 3
if [ ! -f "3-webhook-service/.env" ]; then
    cp 3-webhook-service/.env.example 3-webhook-service/.env
    echo -e "${GREEN}✅ Creado 3-webhook-service/.env${NC}"
else
    echo -e "${YELLOW}⚠️  3-webhook-service/.env ya existe (no se sobrescribió)${NC}"
fi

# Microservicio 4
if [ ! -f "4-rest-api/.env" ]; then
    cp 4-rest-api/.env.example 4-rest-api/.env
    echo -e "${GREEN}✅ Creado 4-rest-api/.env${NC}"
    echo -e "${YELLOW}⚠️  IMPORTANTE: Edita 4-rest-api/.env y configura DB_PASSWORD${NC}"
else
    echo -e "${YELLOW}⚠️  4-rest-api/.env ya existe (no se sobrescribió)${NC}"
fi

# Microservicio 5
if [ ! -f "5-frontend-react/.env.local" ]; then
    cp 5-frontend-react/.env.example 5-frontend-react/.env.local
    echo -e "${GREEN}✅ Creado 5-frontend-react/.env.local${NC}"
else
    echo -e "${YELLOW}⚠️  5-frontend-react/.env.local ya existe (no se sobrescribió)${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Archivos .env configurados${NC}"
echo ""
echo "📝 Próximos pasos:"
echo "1. Edita 4-rest-api/.env y configura DB_PASSWORD con tu contraseña de PostgreSQL"
echo "2. Revisa y ajusta otros parámetros si es necesario"
echo "3. Ejecuta los microservicios en orden (ver INSTRUCCIONES.md)"
echo ""
