const mongoose = require('mongoose');

const rentSchema = new mongoose.Schema({
  name: String,
  amount: Number,
  duedate: String,
  notes: String,
  paymentMethod: String,
  date: Date,
  status: {
    type: String,
    enum: ['paid', 'pending', 'overdue'],
    default: 'pending'
  }
}, { timestamps: true });

rentSchema.set('toJSON', {
  virtuals: true,
  transform: (_, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('Rent', rentSchema);
