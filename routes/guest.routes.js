const express = require('express');
const router = express.Router();
const controller = require('../controllers/guest.controller');

router.post('/add/guests', controller.createGuest);
router.get('/getDetailsof/guests', controller.getGuests);
router.get('/getDetailsof/guests/:id', controller.getGuestById);
router.put('/getDetailsof/guests/:id', controller.updateGuest);
router.delete('/delete/guests/:id', controller.deleteGuest);

module.exports = router;
