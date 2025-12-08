import jwt from 'jsonwebtoken';
import User from '../models/user.js';

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // FIXED: use decoded.id (NOT decoded.userId)
            req.user = await User.findById(decoded.userID).select('-password');

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found"
                });
            }

            return next();

        } catch (err) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized"
            });
        }
    }

    // No token case
    return res.status(401).json({
        success: false,
        message: "No token, Not Authorized"
    });
};
