const Rent = require('../models/rent');

// GET /get/payments
exports.getAll = async (req, res) => {
  const rents = await Rent.find().sort({ createdAt: -1 });
  res.json(rents);
};

// GET /payments/:id
exports.getById = async (req, res) => {
  const rent = await Rent.findById(req.params.id);
  if (!rent) return res.status(404).json({ message: 'Not found' });
  res.json(rent);
};

// POST /add/payments
exports.create = async (req, res) => {
  const rent = new Rent(req.body);
  await rent.save();
  res.status(201).json(rent);
};

// PATCH /payments/:id
exports.update = async (req, res) => {
  const rent = await Rent.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(rent);
};

// DELETE /payments/:id
exports.delete = async (req, res) => {
  await Rent.findByIdAndDelete(req.params.id);
  res.status(204).end();
};
