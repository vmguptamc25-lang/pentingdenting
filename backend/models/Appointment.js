const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    visitStatus: {
        type: String,
        enum: ['pending', 'visited', 'cancelled'], // optional but recommended
        default: 'pending'
    },
    note: {
        type: String,
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('Appointments', appointmentSchema);
