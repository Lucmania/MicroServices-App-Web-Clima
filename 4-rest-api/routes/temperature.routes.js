
/**
 * Rutas de Temperaturas
 */

const express = require('express');
const router = express.Router();
const temperatureController = require('../controllers/temperature.controller');
const authMiddleware = require('../middleware/auth.middleware');

// POST sin autenticación para permitir comunicación interna entre microservicios (webhook -> REST API)
router.post('/', temperatureController.createTemperature);

// Rutas GET protegidas con autenticación JWT para el frontend
router.get('/', authMiddleware, temperatureController.getAllTemperatures);
router.get('/csv/:ciudad', authMiddleware, temperatureController.exportTemperaturesToCSV);
router.get('/stats/:ciudad', authMiddleware, temperatureController.getStatisticsByCity);
router.get('/id/:id', authMiddleware, temperatureController.getTemperatureById);
router.get('/:ciudad', authMiddleware, temperatureController.getTemperaturesByCity);

module.exports = router;
