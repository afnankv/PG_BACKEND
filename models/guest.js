const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    contact: { type: String, required: true },
    location: { type: String, required: true },

    dob: { type: Date },
    joinDate: { type: Date, required: true },

    guardianName: { type: String },
    guardianContact: { type: String },

    emergencyContactName: { type: String },
    emergencyContactRelation: { type: String },
    emergencyContactNumber: { type: String },

    occupation: { type: String },
    occupationCourse: { type: String },
 
              amountPaid: { type: String },
    paymentCycle: { type: String },

    depositAmount: { type: Number },

    foodPreference: { type: String },
    stayStatus: { type: String },

    expectedDateFrom: { type: Date },
    expectedDateTo: { type: Date },

    fileUrl: { type: String },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
  },
  { timestamps: true }
);

// Convert _id → id
guestSchema.set('toJSON', {
  transform: (_, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});

module.exports = mongoose.model('Guest', guestSchema);
