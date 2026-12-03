
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Customer name is required'],
        trim: true
    },

    email: {
        type: String,
        required: [true, 'Customer email is required'],
        lowercase: true,
        trim: true
    },

    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },

    company: {
        type: String,
        required: [true, 'Company name is required'],
        trim: true
    },

    address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    timestamps: true
});

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;
