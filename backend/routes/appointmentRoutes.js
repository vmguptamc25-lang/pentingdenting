const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// GET all appointments (Admin view)
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ createdAt: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE visit status and note
router.put('/:id', async (req, res) => {
    try {
        const { visitStatus, note } = req.body;

        const updatedAppointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { visitStatus, note },
            { new: true }
        );

        res.json(updatedAppointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
