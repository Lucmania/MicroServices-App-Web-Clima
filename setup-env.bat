
@echo off
REM Script para copiar archivos .env.example a .env en todos los microservicios (Windows)
REM Uso: setup-env.bat

echo.
echo ============================================
echo  Configurando archivos .env
echo ============================================
echo.

REM Microservicio 1
if not exist "1-websocket-cliente\.env" (
    copy "1-websocket-cliente\.env.example" "1-websocket-cliente\.env"
    echo OK: Creado 1-websocket-cliente\.env
) else (
    echo AVISO: 1-websocket-cliente\.env ya existe (no se sobrescribio^)
)

REM Microservicio 2
if not exist "2-websocket-server\.env" (
    copy "2-websocket-server\.env.example" "2-websocket-server\.env"
    echo OK: Creado 2-websocket-server\.env
) else (
    echo AVISO: 2-websocket-server\.env ya existe (no se sobrescribio^)
)

REM Microservicio 3
if not exist "3-webhook-service\.env" (
    copy "3-webhook-service\.env.example" "3-webhook-service\.env"
    echo OK: Creado 3-webhook-service\.env
) else (
    echo AVISO: 3-webhook-service\.env ya existe (no se sobrescribio^)
)

REM Microservicio 4
if not exist "4-rest-api\.env" (
    copy "4-rest-api\.env.example" "4-rest-api\.env"
    echo OK: Creado 4-rest-api\.env
    echo.
    echo IMPORTANTE: Edita 4-rest-api\.env y configura DB_PASSWORD
) else (
    echo AVISO: 4-rest-api\.env ya existe (no se sobrescribio^)
)

REM Microservicio 5
if not exist "5-frontend-react\.env.local" (
    copy "5-frontend-react\.env.example" "5-frontend-react\.env.local"
    echo OK: Creado 5-frontend-react\.env.local
) else (
    echo AVISO: 5-frontend-react\.env.local ya existe (no se sobrescribio^)
)

echo.
echo ============================================
echo  ARCHIVOS .env CONFIGURADOS
echo ============================================
echo.
echo Proximos pasos:
echo 1. Edita 4-rest-api\.env y configura DB_PASSWORD con tu contrasena de PostgreSQL
echo 2. Revisa y ajusta otros parametros si es necesario
echo 3. Ejecuta los microservicios en orden (ver INSTRUCCIONES.md)
echo.
pause
