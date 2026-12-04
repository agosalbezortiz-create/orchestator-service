const express = require('express');
const controller = require('../controllers/orchestrator.controller');

const router = express.Router();

// Comprobar el estado del microservicio
router.get('/health', controller.health);

// Coordinar la adquisición y almacenamiento de una nueva muestra
router.post('/samples', controller.createSample);

module.exports = router;