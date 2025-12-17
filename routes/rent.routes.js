const express = require('express');
const router = express.Router();
const controller = require('../controllers/rent.controller');

router.get('/get/payments', controller.getAll);
router.get('/payments/:id', controller.getById);
router.post('/add/payments', controller.create);
router.patch('/payments/:id', controller.update);
router.delete('/payments/:id', controller.delete);

module.exports = router;
