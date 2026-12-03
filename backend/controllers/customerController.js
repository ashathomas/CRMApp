
const Customer = require('../models/Customer');

// CREATE CUSTOMER
exports.createCustomer = async (req, res, next) => {
    try {
        const { name, email, phone, company, address } = req.body;

        const customer = await Customer.create({
            name,
            email,
            phone,
            company,
            address,
            user: req.user._id
        });

        res.status(201).json({
            message: 'Customer created successfully',
            customer
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL CUSTOMERS
exports.getCustomers = async (req, res, next) => {
    try {
        const customers = await Customer.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: customers.length,
            customers
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE CUSTOMER
exports.updateCustomer = async (req, res, next) => {
    try {
        const { name, email, phone, company, address } = req.body;

        const customer = await Customer.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                name,
                email,
                phone,
                company,
                address
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            message: 'Customer updated successfully',
            customer
        });

    } catch (error) {
        next(error);
    }
};


// DELETE CUSTOMER
exports.deleteCustomer = async (req, res, next) => {
    try {
        const customer = await Customer.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        res.status(200).json({
            message: 'Customer deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};
