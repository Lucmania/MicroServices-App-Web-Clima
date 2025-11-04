
/**
 * Controlador de Temperaturas
 */

const Temperature = require('../models/Temperature');
const { Op } = require('sequelize');

/**
 * Crear nueva temperatura
 */
exports.createTemperature = async (req, res) => {
  try {
    const { ciudad, temperatura_celsius, timestamp_utc, humidity, description } = req.body;
    
    // Validar datos requeridos
    if (!ciudad || temperatura_celsius === undefined || !timestamp_utc) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Se requieren: ciudad, temperatura_celsius, timestamp_utc'
      });
    }
    
    // Crear registro
    const temperature = await Temperature.create({
      ciudad,
      temperatura_celsius,
      timestamp_utc,
      humidity,
      description
    });
    
    console.log(`✅ Temperatura guardada: ${ciudad} - ${temperatura_celsius}°C`);
    
    res.status(201).json({
      success: true,
      message: 'Temperatura guardada correctamente',
      data: temperature
    });
    
  } catch (error) {
    console.error('❌ Error guardando temperatura:', error);
    res.status(500).json({
      success: false,
      error: 'Error guardando temperatura',
      message: error.message
    });
  }
};

/**
 * Obtener todas las temperaturas (con paginación y filtros)
 */
exports.getAllTemperatures = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 100, 
      ciudad, 
      desde, 
      hasta,
      orderBy = 'timestamp_utc',
      order = 'DESC'
    } = req.query;
    
    // Construir filtros
    const where = {};
    
    if (ciudad) {
      where.ciudad = ciudad;
    }
    
    if (desde || hasta) {
      where.timestamp_utc = {};
      if (desde) where.timestamp_utc[Op.gte] = new Date(desde);
      if (hasta) where.timestamp_utc[Op.lte] = new Date(hasta);
    }
    
    // Calcular offset
    const offset = (page - 1) * limit;
    
    // Consultar base de datos
    const { count, rows } = await Temperature.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[orderBy, order]]
    });
    
    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    });
    
  } catch (error) {
    console.error('❌ Error obteniendo temperaturas:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo temperaturas',
      message: error.message
    });
  }
};

/**
 * Obtener temperaturas por ciudad
 */
exports.getTemperaturesByCity = async (req, res) => {
  try {
    const { ciudad } = req.params;
    const { limit = 100, desde, hasta, last24Hours = 'false' } = req.query;
    
    // Construir filtros
    const where = { ciudad };
    
    // Si se solicita las últimas 24 horas
    if (last24Hours === 'true') {
      const now = new Date();
      const yesterday = new Date(now.getTime() - (24 * 60 * 60 * 1000));
      where.timestamp_utc = {
        [Op.gte]: yesterday,
        [Op.lte]: now
      };
    } else if (desde || hasta) {
      where.timestamp_utc = {};
      if (desde) where.timestamp_utc[Op.gte] = new Date(desde);
      if (hasta) where.timestamp_utc[Op.lte] = new Date(hasta);
    }
    
    const temperatures = await Temperature.findAll({
      where,
      limit: last24Hours === 'true' ? null : parseInt(limit),
      order: [['timestamp_utc', 'DESC']]
    });
    
    res.json({
      success: true,
      ciudad,
      count: temperatures.length,
      data: temperatures
    });
    
  } catch (error) {
    console.error('❌ Error obteniendo temperaturas por ciudad:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo temperaturas',
      message: error.message
    });
  }
};

/**
 * Obtener temperatura por ID
 */
exports.getTemperatureById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const temperature = await Temperature.findByPk(id);
    
    if (!temperature) {
      return res.status(404).json({
        success: false,
        error: 'No encontrado',
        message: 'Temperatura no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: temperature
    });
    
  } catch (error) {
    console.error('❌ Error obteniendo temperatura:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo temperatura',
      message: error.message
    });
  }
};

/**
 * Obtener estadísticas por ciudad
 */
exports.getStatisticsByCity = async (req, res) => {
  try {
    const { ciudad } = req.params;
    const { last24Hours = 'false' } = req.query;
    
    // Construir filtros
    const where = { ciudad };
    
    // Si se solicita las últimas 24 horas
    if (last24Hours === 'true') {
      const now = new Date();
      const yesterday = new Date(now.getTime() - (24 * 60 * 60 * 1000));
      where.timestamp_utc = {
        [Op.gte]: yesterday,
        [Op.lte]: now
      };
    }
    
    const temperatures = await Temperature.findAll({
      where,
      attributes: ['temperatura_celsius'],
      raw: true
    });
    
    if (temperatures.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No hay datos',
        message: `No hay datos para la ciudad ${ciudad}`
      });
    }
    
    const temps = temperatures.map(t => t.temperatura_celsius);
    
    const stats = {
      ciudad,
      count: temps.length,
      min: Math.min(...temps),
      max: Math.max(...temps),
      avg: temps.reduce((a, b) => a + b, 0) / temps.length,
      period: last24Hours === 'true' ? 'last_24_hours' : 'all_time'
    };
    
    res.json({
      success: true,
      data: stats
    });
    
  } catch (error) {
    console.error('❌ Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo estadísticas',
      message: error.message
    });
  }
};

/**
 * Traducir descripción del clima de inglés a español
 */
const translateWeatherDescription = (description) => {
  if (!description) return '';
  
  const translations = {
    // Cielo despejado
    'clear sky': 'cielo despejado',
    'clear': 'despejado',
    
    // Nubes
    'few clouds': 'pocas nubes',
    'scattered clouds': 'nubes dispersas',
    'broken clouds': 'nubes rotas',
    'overcast clouds': 'nublado',
    'partly cloudy': 'parcialmente nublado',
    'mostly cloudy': 'mayormente nublado',
    'cloudy': 'nublado',
    
    // Lluvia
    'light rain': 'lluvia ligera',
    'moderate rain': 'lluvia moderada',
    'heavy rain': 'lluvia fuerte',
    'very heavy rain': 'lluvia muy fuerte',
    'extreme rain': 'lluvia extrema',
    'freezing rain': 'lluvia helada',
    'light intensity drizzle': 'llovizna de intensidad ligera',
    'drizzle': 'llovizna',
    'heavy intensity drizzle': 'llovizna de intensidad fuerte',
    'rain': 'lluvia',
    'shower rain': 'chubascos',
    'ragged shower rain': 'chubascos irregulares',
    
    // Tormenta
    'thunderstorm': 'tormenta eléctrica',
    'thunderstorm with light rain': 'tormenta con lluvia ligera',
    'thunderstorm with rain': 'tormenta con lluvia',
    'thunderstorm with heavy rain': 'tormenta con lluvia fuerte',
    'light thunderstorm': 'tormenta ligera',
    'heavy thunderstorm': 'tormenta fuerte',
    'ragged thunderstorm': 'tormenta irregular',
    
    // Nieve
    'light snow': 'nieve ligera',
    'snow': 'nieve',
    'heavy snow': 'nieve fuerte',
    'sleet': 'aguanieve',
    'light shower sleet': 'aguanieve ligera',
    'shower sleet': 'aguanieve',
    'light rain and snow': 'lluvia y nieve ligera',
    'rain and snow': 'lluvia y nieve',
    'light shower snow': 'nevada ligera',
    'shower snow': 'nevada',
    'heavy shower snow': 'nevada fuerte',
    
    // Atmósfera
    'mist': 'neblina',
    'smoke': 'humo',
    'haze': 'bruma',
    'sand/dust whirls': 'remolinos de arena/polvo',
    'fog': 'niebla',
    'sand': 'arena',
    'dust': 'polvo',
    'volcanic ash': 'ceniza volcánica',
    'squalls': 'ráfagas',
    'tornado': 'tornado'
  };
  
  const lowerDesc = description.toLowerCase().trim();
  return translations[lowerDesc] || description;
};

/**
 * Exportar temperaturas por ciudad en formato CSV
 */
exports.exportTemperaturesToCSV = async (req, res) => {
  try {
    const { ciudad } = req.params;
    const { last24Hours = 'false' } = req.query;
    
    // Construir filtros
    const where = { ciudad };
    
    // Si se solicita las últimas 24 horas
    if (last24Hours === 'true') {
      const now = new Date();
      const yesterday = new Date(now.getTime() - (24 * 60 * 60 * 1000));
      where.timestamp_utc = {
        [Op.gte]: yesterday,
        [Op.lte]: now
      };
    }
    
    const temperatures = await Temperature.findAll({
      where,
      order: [['timestamp_utc', 'ASC']]
    });
    
    if (temperatures.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No hay datos',
        message: `No hay datos para la ciudad ${ciudad}`
      });
    }
    
    // Crear CSV con formato correcto para Power BI
    // IMPORTANTE: Los campos de texto deben ir entre comillas, los numéricos NO
    const csvHeader = 'Timestamp,City,Temperature_Celsius,Humidity_Percent,Description\n';
    const csvRows = temperatures.map(t => {
      // Formatear valores numéricos (SIN comillas para que Power BI los reconozca como números)
      const tempFormatted = parseFloat(t.temperatura_celsius).toFixed(2);
      const humidityFormatted = t.humidity ? parseFloat(t.humidity).toFixed(1) : '';
      
      // Formatear campos de texto (CON comillas para manejar caracteres especiales)
      const timestampQuoted = `"${t.timestamp_utc}"`;
      const cityQuoted = `"${t.ciudad}"`;
      const descriptionSpanish = translateWeatherDescription(t.description);
      const descriptionQuoted = `"${descriptionSpanish.replace(/"/g, '""')}"`;  // Escapar comillas dobles
      
      // Formato: "texto","texto",numero,numero,"texto"
      return `${timestampQuoted},${cityQuoted},${tempFormatted},${humidityFormatted},${descriptionQuoted}`;
    }).join('\n');
    
    const csv = csvHeader + csvRows;
    
    // Configurar headers para descarga
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="temperature_data_${ciudad}_${Date.now()}.csv"`);
    
    res.send(csv);
    
    console.log(`✅ CSV exportado: ${ciudad} - ${temperatures.length} registros`);
    
  } catch (error) {
    console.error('❌ Error exportando CSV:', error);
    res.status(500).json({
      success: false,
      error: 'Error exportando CSV',
      message: error.message
    });
  }
};

