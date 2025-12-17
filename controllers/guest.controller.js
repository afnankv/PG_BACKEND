const Guest = require('../models/guest');

// POST /add/guests
exports.createGuest = async (req, res) => {
  try {
    const guest = new Guest(req.body);
    const savedGuest = await guest.save();
    res.status(201).json(savedGuest);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create guest' });
  }
};

// GET /getDetailsof/guests
exports.getGuests = async (req, res) => {
  try {
    const guests = await Guest.find().sort({ createdAt: -1 });
    res.json(guests);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch guests' });
  }
};

// GET /getDetailsof/guests/:id
exports.getGuestById = async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);
    if (!guest) {
      return res.status(404).json({ message: 'Guest not found' });
    }
    res.json(guest);
  } catch (err) {
    res.status(400).json({ message: 'Invalid guest ID' });
  }
};

// PUT /getDetailsof/guests/:id
exports.updateGuest = async (req, res) => {
  try {
    const updatedGuest = await Guest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedGuest) {
      return res.status(404).json({ message: 'Guest not found' });
    }

    res.json(updatedGuest);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update guest' });
  }
};

// DELETE /delete/guests/:id
exports.deleteGuest = async (req, res) => {
  try {
    const deleted = await Guest.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Guest not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete guest' });
  }
};
