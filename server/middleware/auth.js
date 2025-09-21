const jwt = require('jsonwebtoken');
const UserModel = require("../models/user");

const checkAuth = async (req, res, next) => {
    try {
        
        const token = req.cookies?.token || req.headers['authorization']?.split(' ')[1];

        if (!token) return res.status(401).json({ message: "Unauthorized" });

        
        const decoded = jwt.verify(token, 'Sachin@1016jfjsdf');

        
        const user = await UserModel.findById(decoded.ID);
        if (!user) return res.status(401).json({ message: "User not found" });

        
        req.user = user;
        next();
    } catch (err) {
        console.error(err);
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = checkAuth;
