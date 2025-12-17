require('dotenv').config();
const express = require('express');
const cors = require('cors');
 const connectDB = require('./db');

const authRoutes = require('./routes/auth.routes');
const guestRoutes = require('./routes/guest.routes');
        const reviewRoutes = require('./routes/review.routes');
const rentRoutes = require('./routes/rent.routes');
const app = express();

connectDB();

     app.use(cors());
app.use(express.json());

             app.use('/api/auth', authRoutes);

             
  app.use('/api/guests', guestRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/rents', rentRoutes);

const PORT = process.env.PORT || 5000;
                     app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
