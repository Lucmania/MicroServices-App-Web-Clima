
@echo off
REM Script para instalar dependencias en todos los microservicios (Windows)
REM Uso: install-all.bat

echo.
echo ============================================
echo  Instalando dependencias - Microservicios
echo ============================================
echo.

REM Microservicio 1
echo [1/5] Instalando Microservicio 1 - WebSocket Cliente...
cd 1-websocket-cliente
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo instalando Microservicio 1
    pause
    exit /b 1
)
echo OK: Microservicio 1 instalado
cd ..
echo.

REM Microservicio 2
echo [2/5] Instalando Microservicio 2 - WebSocket Server...
cd 2-websocket-server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo instalando Microservicio 2
    pause
    exit /b 1
)
echo OK: Microservicio 2 instalado
cd ..
echo.

REM Microservicio 3
echo [3/5] Instalando Microservicio 3 - Webhook Service...
cd 3-webhook-service
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo instalando Microservicio 3
    pause
    exit /b 1
)
echo OK: Microservicio 3 instalado
cd ..
echo.

REM Microservicio 4
echo [4/5] Instalando Microservicio 4 - REST API...
cd 4-rest-api
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo instalando Microservicio 4
    pause
    exit /b 1
)
echo OK: Microservicio 4 instalado
cd ..
echo.

REM Microservicio 5
echo [5/5] Instalando Microservicio 5 - Frontend React...
cd 5-frontend-react
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo instalando Microservicio 5
    pause
    exit /b 1
)
echo OK: Microservicio 5 instalado
cd ..
echo.

echo.
echo ============================================
echo  INSTALACION COMPLETADA EXITOSAMENTE
echo ============================================
echo.
echo Proximos pasos:
echo 1. Configurar PostgreSQL (crear base de datos temperaturas_db)
echo 2. Copiar .env.example a .env en cada microservicio
echo 3. Editar los archivos .env con tus credenciales
echo 4. Ejecutar los microservicios en orden (ver INSTRUCCIONES.md)
echo.
pause
