const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Appointment = require('./models/Appointment');
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// Route to save appointment
app.post('/api/appointments', async (req, res) => {
    try {
        const { name, mobile, dropdown } = req.body;

        const newAppointment = new Appointment({
            name,
            mobile,
            city: dropdown
        });

        await newAppointment.save();

        res.status(201).json({
            success: true,
            message: 'Appointment booked successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
});

//appontmentroutes
app.use('/api/appointments', require('./routes/appointmentRoutes'));
//feedback routes
app.use("/api/feedback", feedbackRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
