// src/middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
// console.log('--- Running verifyToken Middleware ---'); // <-- Log 1

    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        // console.log('verifyToken: No token provided.'); // <-- Log 2
        return res.sendStatus(401); // Unauthorized
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {

            // console.log('verifyToken: Token verification failed.', err.message); // <-- Log 3
            return res.sendStatus(403); // Forbidden
        }
        req.userId = user.userId;
        // console.log(`verifyToken: Success! User ID is ${req.userId}`); // <-- Log 4
        next();
    });
};

module.exports = verifyToken;