const express = require('express');
const router = express.Router();
const { validateObjectIdParam } = require('../middlewares/validation.middleware');

const {
  createProvider,
  getProviders,
  updateProvider,
  deleteProvider,
  getAvailableProviders,
  getProvidersByService
} = require('../controllers/providers.controller');

router.post('/', createProvider);
router.get('/available/:serviceId/:fecha', getAvailableProviders);
router.get('/service/:serviceId', getProvidersByService);
router.get('/', getProviders);
router.put('/:id', validateObjectIdParam('id'), updateProvider);
router.delete('/:id', validateObjectIdParam('id'), deleteProvider);

module.exports = router;
