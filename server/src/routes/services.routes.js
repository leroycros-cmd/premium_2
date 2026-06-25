const express = require('express');
const router = express.Router();
const { validateObjectIdParam } = require('../middlewares/validation.middleware');


const {
  createService,
  getServices,
  updateService,
  deleteService
} = require('../controllers/services.controller');

router.post('/', createService); // Ruta para crear un servicio. vine del controller el POST
router.get('/', getServices);   // Ruta para obtener todos los servicios el GET
router.put('/:id', validateObjectIdParam('id'), updateService);
router.delete('/:id', validateObjectIdParam('id'), deleteService);

module.exports = router;