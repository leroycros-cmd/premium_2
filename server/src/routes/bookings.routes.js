const express = require('express');
const router = express.Router();
const { validateObjectIdParam } = require('../middlewares/validation.middleware');



const {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
  cancelBooking
} = require('../controllers/bookings.controller');

router.post('/', createBooking);
router.get('/', getBookings);
router.put('/:id', validateObjectIdParam('id'), updateBooking);
router.delete('/:id', validateObjectIdParam('id'), deleteBooking);
router.patch('/:id/cancel', validateObjectIdParam('id'), cancelBooking);

module.exports = router;