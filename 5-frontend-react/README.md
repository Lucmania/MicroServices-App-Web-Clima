# Microservicio 5 - Frontend NextJS con React

## Descripción
SPA (Single Page Application) desarrollada con Next.js y React para visualizar datos de temperatura en tiempo real con gráficos interactivos.

## Características
- ✅ Interfaz moderna con Next.js 14 y React 18
- ✅ Gráficos interactivos con Recharts
- ✅ Diseño responsive con Tailwind CSS
- ✅ Selector de ciudades (Shanghai, Berlín, Río de Janeiro)
- ✅ Estadísticas en tiempo real (min, max, avg)
- ✅ Auto-refresh cada 30 segundos
- ✅ Modo claro/oscuro automático
- ✅ Visualización de temperatura y humedad
- ✅ Tooltips informativos

## Puerto
**3000** (HTTP Server - Next.js)

## Instalación
```bash
npm install
```

## Configuración
Copiar `.env.example` a `.env.local` y configurar:

```env
NEXT_PUBLIC_API_URL=http://localhost:3004/api
```

## Ejecución

### Modo desarrollo (con hot reload)
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador

### Modo producción
```bash
# Build
npm run build

# Start
npm run start
```

## Estructura del Proyecto

```
5-frontend-react/
├── app/
│   ├── layout.js          # Layout principal
│   ├── page.js            # Página principal
│   └── globals.css        # Estilos globales
├── components/
│   ├── TemperatureChart.js   # Gráfico de temperaturas
│   ├── CitySelector.js       # Selector de ciudades
│   └── StatsCard.js          # Tarjeta de estadísticas
├── utils/
│   └── api.js             # Funciones de API
├── package.json
├── next.config.js
├── tailwind.config.js
└── .env.example
```

## Componentes

### TemperatureChart
Gráfico de líneas que muestra:
- Temperatura en el tiempo (línea azul)
- Humedad en el tiempo (línea verde)
- Tooltips interactivos con detalles
- Ejes con formato de fecha personalizado

### CitySelector
Selector visual de ciudades con:
- Banderas de cada país
- Estados activo/inactivo
- Diseño responsive

### StatsCard
Tarjeta de estadísticas que muestra:
- Número total de mediciones
- Temperatura mínima
- Temperatura máxima
- Temperatura promedio

## Funcionalidades

### Auto-refresh
Los datos se actualizan automáticamente cada 30 segundos

### Manejo de errores
- Muestra mensajes de error si la API no está disponible
- Estados de carga mientras se obtienen los datos
- Mensaje cuando no hay datos disponibles

### Responsive Design
- Adapta el layout para móviles, tablets y desktop
- Gráficos que se ajustan al tamaño de pantalla
- Grid responsive en selector de ciudades

## Dependencias Principales

- **Next.js 14**: Framework de React
- **React 18**: Librería de UI
- **Recharts**: Librería de gráficos
- **Tailwind CSS**: Framework de estilos
- **Axios**: Cliente HTTP
- **date-fns**: Manejo de fechas

## Conexión con la API

El frontend consume los siguientes endpoints de la REST API:

- `GET /api/temperaturas/:ciudad` - Obtiene temperaturas por ciudad
- `GET /api/temperaturas/stats/:ciudad` - Obtiene estadísticas por ciudad

## Personalización

### Cambiar ciudades
Edita el array `CITIES` en `app/page.js`:
```javascript
const CITIES = ['Shanghai', 'Berlin', 'Rio de Janeiro']
```

### Cambiar intervalo de actualización
Modifica el intervalo en `app/page.js`:
```javascript
setInterval(() => {
  // ...
}, 30000) // 30 segundos
```

### Cambiar colores del gráfico
Edita las propiedades `stroke` en `components/TemperatureChart.js`:
```javascript
<Line stroke="#3b82f6" /> // Color azul
```

## Notas

- Asegúrate de que la REST API (Microservicio 4) esté ejecutándose en el puerto 3004
- Los datos se muestran en orden cronológico inverso (más recientes primero)
- El gráfico muestra hasta las últimas 100 mediciones por ciudad
- Compatible con temas claro y oscuro del sistema operativo
