
#!/bin/bash

# Script para instalar dependencias en todos los microservicios
# Uso: ./install-all.sh

echo "🚀 Instalando dependencias en todos los microservicios..."
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Microservicio 1
echo -e "${YELLOW}📦 Instalando Microservicio 1 - WebSocket Cliente...${NC}"
cd 1-websocket-cliente
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Microservicio 1 instalado${NC}"
else
    echo "❌ Error instalando Microservicio 1"
    exit 1
fi
cd ..
echo ""

# Microservicio 2
echo -e "${YELLOW}📦 Instalando Microservicio 2 - WebSocket Server...${NC}"
cd 2-websocket-server
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Microservicio 2 instalado${NC}"
else
    echo "❌ Error instalando Microservicio 2"
    exit 1
fi
cd ..
echo ""

# Microservicio 3
echo -e "${YELLOW}📦 Instalando Microservicio 3 - Webhook Service...${NC}"
cd 3-webhook-service
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Microservicio 3 instalado${NC}"
else
    echo "❌ Error instalando Microservicio 3"
    exit 1
fi
cd ..
echo ""

# Microservicio 4
echo -e "${YELLOW}📦 Instalando Microservicio 4 - REST API...${NC}"
cd 4-rest-api
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Microservicio 4 instalado${NC}"
else
    echo "❌ Error instalando Microservicio 4"
    exit 1
fi
cd ..
echo ""

# Microservicio 5
echo -e "${YELLOW}📦 Instalando Microservicio 5 - Frontend React...${NC}"
cd 5-frontend-react
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Microservicio 5 instalado${NC}"
else
    echo "❌ Error instalando Microservicio 5"
    exit 1
fi
cd ..
echo ""

echo -e "${GREEN}🎉 ¡Todas las dependencias instaladas correctamente!${NC}"
echo ""
echo "📝 Próximos pasos:"
echo "1. Configurar PostgreSQL (crear base de datos temperaturas_db)"
echo "2. Copiar .env.example a .env en cada microservicio"
echo "3. Editar los archivos .env con tus credenciales"
echo "4. Ejecutar los microservicios en orden (ver INSTRUCCIONES.md)"
echo ""
