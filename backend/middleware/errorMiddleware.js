
const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode >= 400
        ? res.statusCode
        : 500;

    let message = err.message || 'Internal Server Error';

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(', ');
    }

    // Invalid MongoDB ID
    if (err.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid ID';
    }

    // Duplicate email or other unique field
    if (err.code === 11000) {
        statusCode = 409;
        message = 'This value already exists';
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;
