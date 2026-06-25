const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const servicesRouter=require('./routes/services.routes');
const providersRouter = require('./routes/providers.routes');
const bookingsRouter = require('./routes/bookings.routes');



const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/services', servicesRouter);
app.use('/api/providers', providersRouter);
app.use('/api/bookings', bookingsRouter);

module.exports = app;